// The page never sees the Gemini key. It asks the functions in /api, and only those talk to Gemini.
interface ChatTurn { role: 'user' | 'model'; parts: { text: string }[] }

let chatHistory: ChatTurn[] = [];
export const setChatHistory = (history: ChatTurn[]) => { chatHistory = history; };

// Storage Keys
const CACHE_KEYS = {
    dark: 'alex_bg_cache_dark_v2',
    light: 'alex_bg_cache_light_v2'
};

const MAX_CACHE_SIZE = 15;

// Global Lock to prevent concurrent executions
let isGenerationSequenceActive = false;

// Mutable Runtime Folder
const RUNTIME_FOLDER = {
    dark: [
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop', 
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop', 
        'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop'
    ],
    light: [
        'https://images.unsplash.com/photo-1533613220915-609f661a6fe1?q=80&w=2574&auto=format&fit=crop', 
        'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2668&auto=format&fit=crop', 
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2555&auto=format&fit=crop'
    ]
};

export const generateResponseStream = async function* (userMessage: string) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ message: userMessage, history: chatHistory }),
    });
    if (response.status === 429) { yield "⚠️ One moment please, I need to catch my breath. Ask me again in a minute."; return; }
    if (!response.ok || !response.body) { yield "⚠️ System Error."; return; }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";
    for (;;) {
      const { done, value } = await reader.read();
      const text = decoder.decode(value, { stream: !done });
      if (text) { fullResponse += text; yield text; }
      if (done) break;
    }
    if (!fullResponse) { yield "⚠️ System Error."; return; }
    chatHistory.push({ role: "user", parts: [{ text: userMessage }] });
    chatHistory.push({ role: "model", parts: [{ text: fullResponse }] });
  } catch { yield "⚠️ System Error."; }
};

export const getRandomHeroImage = (theme: 'light' | 'dark'): string => {
   const options = RUNTIME_FOLDER[theme];
   return options[Math.floor(Math.random() * options.length)];
};

export const hydrateCache = () => {
    (['dark', 'light'] as const).forEach(theme => {
        try {
            const stored = localStorage.getItem(CACHE_KEYS[theme]);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    // Combine valid cached items with static items
                    const uniqueSet = new Set([...parsed, ...RUNTIME_FOLDER[theme]]);
                    RUNTIME_FOLDER[theme] = Array.from(uniqueSet);
                }
            }
        } catch (e) {
            localStorage.removeItem(CACHE_KEYS[theme]);
        }
    });
};

const generateSingleImage = async (theme: 'light' | 'dark'): Promise<boolean> => {
    try {
        const currentCache = JSON.parse(localStorage.getItem(CACHE_KEYS[theme]) || '[]');
        if (currentCache.length >= MAX_CACHE_SIZE) {
            console.log(`[ALEX SYSTEM] ${theme} cache full (${currentCache.length}). Skipping.`);
            return false;
        }

        const slot = Math.floor(Math.random() * 5);
        const response = await fetch(`/api/wallpaper?theme=${theme}&slot=${slot}`);
        if (!response.ok) throw new Error(`wallpaper ${response.status}`);

        const { image } = await response.json();
        if (image && !currentCache.includes(image)) {
            // Add to runtime and save to cache
            RUNTIME_FOLDER[theme].unshift(image);
            const updatedCache = [image, ...currentCache].slice(0, MAX_CACHE_SIZE);
            localStorage.setItem(CACHE_KEYS[theme], JSON.stringify(updatedCache));
            return true;
        }
    } catch (e) {
        console.warn(`[ALEX SYSTEM] ${theme} generation failed.`);
        throw e; // Re-throw to inform the queue
    }
    return false;
}

export const replenishAssetPool = async () => {
    if (isGenerationSequenceActive) {
        console.log("[ALEX SYSTEM] Queue busy. Skipping request.");
        return;
    }

    isGenerationSequenceActive = true;

    try {
        // --- PHASE 1: DARK MODE (PRIORITY) ---
        const storedDark = JSON.parse(localStorage.getItem(CACHE_KEYS.dark) || '[]');
        let darkGenerated = false;

        if (storedDark.length < MAX_CACHE_SIZE) {
            console.log("[ALEX SYSTEM] Queue Item 1: Dark Mode Asset...");
            try {
                darkGenerated = await generateSingleImage('dark');
                if (darkGenerated) console.log("[ALEX SYSTEM] Dark Asset Complete.");
            } catch (e) {
                console.error("[ALEX SYSTEM] Dark Asset Error. Aborting Queue to save quota.");
                return; // FAIL FAST: Don't try light mode if we are already hitting errors
            }
        }

        // --- PHASE 2: COOL DOWN ---
        // If we generated an image, we MUST wait to avoid 429
        if (darkGenerated) {
            console.log("[ALEX SYSTEM] Cooling down for 5 seconds...");
            await new Promise(resolve => setTimeout(resolve, 5000));
        }

        // --- PHASE 3: LIGHT MODE ---
        const storedLight = JSON.parse(localStorage.getItem(CACHE_KEYS.light) || '[]');
        if (storedLight.length < MAX_CACHE_SIZE) {
            console.log("[ALEX SYSTEM] Queue Item 2: Light Mode Asset...");
            try {
                await generateSingleImage('light');
                console.log("[ALEX SYSTEM] Light Asset Complete.");
            } catch (e) {
                console.warn("[ALEX SYSTEM] Light Asset Skipped.");
            }
        }

    } catch (err) {
        console.error("[ALEX SYSTEM] Queue Error:", err);
    } finally {
        isGenerationSequenceActive = false;
        console.log("[ALEX SYSTEM] Queue Released.");
    }
};
