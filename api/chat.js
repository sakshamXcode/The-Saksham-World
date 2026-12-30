// POST /api/chat  { message, history }  ->  the answer as plain text, sent piece by piece
import { client, json, sameSite, tooMany, MODEL_CHAT, SYSTEM_INSTRUCTION } from './_gemini.js';

const MAX_MESSAGE = 1000;
const MAX_TURNS = 20;

const cleanHistory = (history) =>
  (Array.isArray(history) ? history : [])
    .filter((t) => (t?.role === 'user' || t?.role === 'model') && typeof t?.parts?.[0]?.text === 'string' && t.parts[0].text)
    .slice(-MAX_TURNS)
    .map((t) => ({ role: t.role, parts: [{ text: t.parts[0].text.slice(0, 4000) }] }));

export async function POST(request) {
  if (!sameSite(request)) return json({ error: 'not_allowed' }, 403);
  if (tooMany(request)) return json({ error: 'slow_down' }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, MAX_MESSAGE) : '';
  if (!message) return json({ error: 'bad_request' }, 400);

  const ai = client();
  if (!ai) return json({ error: 'no_key' }, 503);

  try {
    const chat = ai.chats.create({
      model: MODEL_CHAT,
      config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.8, maxOutputTokens: 2048 },
      history: cleanHistory(body.history),
    });
    const parts = await chat.sendMessageStream({ message });
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const part of parts) if (part.text) controller.enqueue(encoder.encode(part.text));
          controller.close();
        } catch (error) {
          console.error('chat stream failed:', error?.status || error?.name);
          controller.error(error);
        }
      },
    });
    return new Response(stream, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  } catch (error) {
    console.error('chat failed:', error?.status || error?.name);
    return json({ error: 'ai_failed' }, 502);
  }
}
