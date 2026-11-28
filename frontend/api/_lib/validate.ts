export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatInput {
  message: string;
  history: ChatMessage[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isChatMessage(value: unknown): value is ChatMessage {
  return isRecord(value)
    && (value.role === 'user' || value.role === 'assistant')
    && typeof value.content === 'string'
    && value.content.length <= 2000;
}

export function validateChatInput(body: unknown): ChatInput | null {
  if (!isRecord(body) || typeof body.message !== 'string') return null;

  const message = body.message.trim();
  const history = body.history === undefined ? [] : body.history;
  if (!message || message.length > 1000) return null;
  if (!Array.isArray(history) || history.length > 10 || !history.every(isChatMessage)) return null;

  return { message, history: history.map(({ role, content }) => ({ role, content })) };
}
