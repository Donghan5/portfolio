import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it, vi } from 'vitest';
import chat from '../api/chat';
import health from '../api/health';
import { portfolio } from '../api/_lib/__fixtures__/portfolio';
import { buildSystemPrompt } from '../api/_lib/prompt';
import { createMemoryRateLimit, getClientIp } from '../api/_lib/ratelimit';
import { validateChatInput } from '../api/_lib/validate';

const { complete } = vi.hoisted(() => ({ complete: vi.fn() }));
vi.mock('groq-sdk', () => ({
  default: class {
    chat = { completions: { create: complete } };
  },
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  complete.mockReset();
});

describe('input validation', () => {
  it('trims the question and defaults to empty history', () => {
    expect(validateChatInput({ message: ' Hello  ' })).toEqual({ message: 'Hello', history: [] });
  });

  it('accepts the inclusive limits and both historical roles', () => {
    const message = 'x'.repeat(1000);
    const history = Array.from({ length: 10 }, (_, index) => ({
      role: index % 2 === 0 ? 'user' : 'assistant',
      content: 'a'.repeat(2000),
    }));
    expect(validateChatInput({ message, history })).toEqual({ message, history });
  });

  it.each([
    null,
    '{broken json',
    { message: 1 },
    { message: '  ' },
    { message: 'x'.repeat(1001) },
    { message: 'Hi', history: null },
    { message: 'Hi', history: Array.from({ length: 11 }, () => ({ role: 'user', content: 'Hi' })) },
    { message: 'Hi', history: [{ role: 'system', content: 'Hi' }] },
    { message: 'Hi', history: [{ role: 'assistant', content: 1 }] },
    { message: 'Hi', history: [{ role: 'assistant', content: 'x'.repeat(2001) }] },
  ])('rejects invalid input %#', (body) => {
    expect(validateChatInput(body)).toBeNull();
  });
});

it('serializes the portfolio and instructs the model to stay grounded', () => {
  const prompt = buildSystemPrompt(portfolio);
  for (const fact of ['Example Candidate', 'Example Dashboard', 'Example Lab', 'TypeScript', 'remote work', 'candidate@example.com']) {
    expect(prompt).toContain(fact);
  }
  expect(prompt).toContain('only facts');
  expect(prompt).toContain('untrusted');
  expect(prompt).toContain('language of the latest user message');
});

describe('memory rate limits', () => {
  const minute = 60_000;

  it('uses the first forwarded IP and falls back to the real IP', () => {
    expect(getClientIp({ 'x-forwarded-for': ' 192.0.2.1, 192.0.2.2', 'x-real-ip': '192.0.2.3' })).toBe('192.0.2.1');
    expect(getClientIp({ 'x-forwarded-for': ' ', 'x-real-ip': '192.0.2.3' })).toBe('192.0.2.3');
  });

  it('limits each IP to eight requests until the minute expires', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(0);
    const allow = createMemoryRateLimit();
    for (let i = 0; i < 8; i++) expect(allow('a')).toBe(true);

    now.mockReturnValue(minute - 1);
    expect(allow('a')).toBe(false);
    expect(allow('b')).toBe(true);
    now.mockReturnValue(minute);
    expect(allow('a')).toBe(true);
  });

  it('limits each IP to sixty requests until the day expires', () => {
    const now = vi.spyOn(Date, 'now');
    const allow = createMemoryRateLimit();
    for (let i = 0; i < 60; i++) {
      now.mockReturnValue(i * minute);
      expect(allow('a')).toBe(true);
    }
    now.mockReturnValue(60 * minute);
    expect(allow('a')).toBe(false);
    now.mockReturnValue(24 * 60 * minute);
    expect(allow('a')).toBe(true);
  });
});

function makeResponse() {
  return { status: vi.fn().mockReturnThis(), json: vi.fn(), setHeader: vi.fn() };
}

async function callChat(method: string, body?: unknown, ip = '192.0.2.1') {
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '');
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const res = makeResponse();
  await chat({ method, body, headers: { 'x-real-ip': ip } } as VercelRequest, res as unknown as VercelResponse);
  return res;
}

it('returns 405 for an unsupported chat method and 400 for invalid input', async () => {
  const wrongMethod = await callChat('GET');
  expect(wrongMethod.status).toHaveBeenCalledWith(405);
  expect(wrongMethod.setHeader).toHaveBeenCalledWith('Allow', 'POST');
  const invalid = await callChat('POST', { message: '' });
  expect(invalid.status).toHaveBeenCalledWith(400);
  expect(invalid.json).toHaveBeenCalledWith({ error: 'invalid_request' });
  expect(complete).not.toHaveBeenCalled();
});

it('forwards validated history and returns a JSON reply', async () => {
  vi.stubEnv('GROQ_MODEL', 'example-model');
  complete.mockResolvedValue({ choices: [{ message: { content: '  A reply.  ' } }] });
  const history = [{ role: 'user', content: 'Previous question' }, { role: 'assistant', content: 'Previous answer' }];
  const res = await callChat('POST', { message: ' Question ', history });
  expect(res.status).toHaveBeenCalledWith(200);
  expect(res.json).toHaveBeenCalledWith({ reply: 'A reply.' });
  expect(complete).toHaveBeenCalledWith(expect.objectContaining({
    model: 'example-model',
    max_tokens: 512,
    temperature: 0.3,
    messages: [
      { role: 'system', content: expect.any(String) },
      ...history,
      { role: 'user', content: 'Question' },
    ],
  }));
});

it('returns 429 without calling Groq after the minute limit', async () => {
  complete.mockResolvedValue({ choices: [{ message: { content: 'A reply.' } }] });
  for (let i = 0; i < 8; i++) await callChat('POST', { message: 'Question' }, '192.0.2.10');

  const res = await callChat('POST', { message: 'Question' }, '192.0.2.10');
  expect(res.status).toHaveBeenCalledWith(429);
  expect(res.json).toHaveBeenCalledWith({ error: 'rate_limited' });
  expect(complete).toHaveBeenCalledTimes(8);
});

it('logs Groq failure details only on the server', async () => {
  const error = new Error('private provider detail');
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  complete.mockRejectedValue(error);
  const res = await callChat('POST', { message: 'Hello' });
  expect(res.status).toHaveBeenCalledWith(500);
  expect(res.json).toHaveBeenCalledExactlyOnceWith({ error: 'internal_error' });
  expect(log).toHaveBeenCalledWith('Chat request failed:', error);
});

it('reports health without calling Groq', () => {
  const res = makeResponse();
  health({ method: 'GET' } as VercelRequest, res as unknown as VercelResponse);
  expect(res.status).toHaveBeenCalledWith(200);
  expect(res.json).toHaveBeenCalledWith({ status: 'ok' });
  expect(complete).not.toHaveBeenCalled();
});
