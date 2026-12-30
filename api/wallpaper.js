// GET /api/wallpaper?theme=dark|light&slot=0..4  ->  { image }
// Each picture is made once and then shared by all visitors for a day, so the page cannot use up the image quota.
import { client, json, MODEL_IMAGE } from './_gemini.js';

const PROMPTS = {
  dark: 'Abstract digital art, obsidian dark background, neon blue cybernetic lines, circuit board patterns, 8k resolution, minimalist, futuristic, low key',
  light: 'Abstract digital art, pure white and softest gray gradients, very minimal fluid shapes, high key lighting, low contrast, clean, subtle corporate aesthetic, 8k resolution',
};

export async function GET(request) {
  const query = new URL(request.url, 'http://localhost').searchParams;
  const theme = query.get('theme');
  if (!Object.hasOwn(PROMPTS, theme || '') || !/^[0-4]$/.test(query.get('slot') || '') || [...query].length !== 2) return json({ error: 'bad_request' }, 400);

  const ai = client();
  if (!ai) return json({ error: 'no_key' }, 503);

  try {
    const response = await ai.models.generateContent({
      model: MODEL_IMAGE,
      contents: { parts: [{ text: PROMPTS[theme] }] },
      config: { imageConfig: { aspectRatio: '16:9' } },
    });
    const picture = response.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!picture) return json({ error: 'no_picture' }, 502);
    return json({ image: `data:${picture.mimeType};base64,${picture.data}` }, 200, { 'cache-control': 'public, max-age=3600, s-maxage=86400' });
  } catch (error) {
    console.error('wallpaper failed:', error?.status || error?.name);
    return json({ error: 'ai_failed' }, 502);
  }
}
