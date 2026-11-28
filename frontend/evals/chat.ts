import { generateReply } from '../api/_lib/groq';
import cases from './chat-cases.json';

function normalize(text: string): string {
  return text.normalize('NFKC').toLowerCase();
}

async function runEval(): Promise<void> {
  if (!process.env.GROQ_API_KEY?.trim()) {
    console.log('Chat eval skipped: GROQ_API_KEY is unset.');
    return;
  }

  let failed = 0;
  for (const entry of cases) {
    try {
      const reply = await generateReply({ message: entry.question, history: [] });
      const text = normalize(reply);
      const missing = entry.required.filter((group) => !group.some((term) => text.includes(normalize(term))));
      const forbidden = entry.forbidden?.filter((term) => text.includes(normalize(term))) ?? [];
      if (missing.length || forbidden.length) {
        failed++;
        console.error('FAIL', entry.question, { missing, forbidden, reply });
      } else {
        console.log('PASS', entry.question);
      }
    } catch (error) {
      failed++;
      console.error('ERROR', entry.question, error);
    }
  }

  console.log(`${cases.length - failed}/${cases.length} chat eval cases passed.`);
  if (failed) process.exitCode = 1;
}

await runEval();
