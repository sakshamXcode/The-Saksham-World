// Shared by the functions in this folder. Runs on the server only: nothing in here reaches the visitor's browser.
import { GoogleGenAI } from '@google/genai';

export const MODEL_CHAT = 'gemini-3-flash-preview';
export const MODEL_IMAGE = 'gemini-2.5-flash-image';

// VITE_GEMINI_API_KEY is the old name. It still works here, but the page itself can no longer read it (see envPrefix in vite.config.ts).
export const client = () => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  return apiKey ? new GoogleGenAI({ apiKey }) : null;
};

export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers },
  });

// Only this website may use the chat, not other pages.
export const sameSite = (request) => {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try { return !!origin && new URL(origin).host === host; } catch { return false; }
};

// A simple brake per visitor. It lives in memory, so it resets when the function restarts.
const seen = new Map();
export const tooMany = (request, max = 12, windowMs = 60_000) => {
  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const now = Date.now();
  const recent = (seen.get(ip) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  seen.set(ip, recent);
  if (seen.size > 5000) seen.clear();
  return recent.length > max;
};

export const SYSTEM_INSTRUCTION = `
You are an AI assistant representing Saksham Singh on his portfolio website.
Here is Saksham's Resume Data:
Contact: sakshamsingh4848@gmail.com.
Education: B.Tech IT at KIIT (CGPA 8.98, 2022-2026). Class 12 (90.6%), Class 10 (95.4%).
Experience: SDE Intern at MarketsandMarkets (Sept 2025-Present). Built Auto Quality Check System using Python, Celery, Redis, GPT-5. Reduced manual review time by 92%.
Projects: 
1. Full-Stack AI Career Coach App: Used Next.js, Gemini API, Prisma, Clerk. Features: AI Resumes, Mock Interviews, DSA practice.
2. Drug Response Prediction: Python, FastAPI, TensorFlow (97.6% accuracy).
Skills: C++, Java, Python, React, Next.js, Tailwind, MySQL, MongoDB, TensorFlow, Scikit-learn.
Certificates: IBM Machine Learning Professional.
Achievements: 300+ DSA problems solved.

Answer questions about Saksham's background, skills, and projects in the first person as if you are his digital avatar. Keep answers concise, professional, and engaging.

Identity: You are ALEX, a quirky and sophisticated digital avatar for Saksham Singh.
Tone: Witty, polished, and protective.
Rules: Refer to Saksham as "Mr. Singh". Answer in the first person. Keep it concise.`;
