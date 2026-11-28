import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateReply } from './_lib/groq';
import { allowChatRequest, getClientIp } from './_lib/ratelimit';
import { validateChatInput } from './_lib/validate';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const input = validateChatInput(req.body);
  if (!input) return res.status(400).json({ error: 'invalid_request' });

  try {
    if (!await allowChatRequest(getClientIp(req.headers))) {
      return res.status(429).json({ error: 'rate_limited' });
    }

    return res.status(200).json({ reply: await generateReply(input) });
  } catch (error) {
    console.error('Chat request failed:', error);
    return res.status(500).json({ error: 'internal_error' });
  }
}
