import Groq from 'groq-sdk';
import { portfolio } from './portfolio';
import { buildSystemPrompt } from './prompt';
import type { ChatInput } from './validate';

const systemPrompt = buildSystemPrompt(portfolio);
let client: Groq | undefined;

export async function generateReply({ message, history }: ChatInput): Promise<string> {
  client ??= new Groq({ timeout: 20_000, maxRetries: 0 });
  const model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
  const response = await client.chat.completions.create({
    model,
    ...(model === 'openai/gpt-oss-120b' || model === 'openai/gpt-oss-20b'
      ? { reasoning_effort: 'low' }
      : {}),
    messages: [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message },
    ],
    max_tokens: 512,
    temperature: 0.3,
  });

  const reply = response.choices[0]?.message.content?.trim();
  if (!reply) throw new Error('Groq returned an empty reply');
  return reply;
}
