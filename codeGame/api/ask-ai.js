module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const parsedBody =
            typeof req.body === 'string'
                ? JSON.parse(req.body || '{}')
                : (req.body || {});

        const { language, code, output } = parsedBody;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: 'Missing GEMINI_API_KEY in Vercel Environment Variables.'
            });
        }

        const prompt = `You are a friendly CS tutor helping a student in CodeQuest.
Language: ${language}
Student's Code:
\`\`\`${language}
${code}
\`\`\`
Compiler Output / Error:
${output || '(No output yet)'}

Briefly explain what went wrong (or what the code does if there is no error) and give one clear hint to improve or fix it. Keep it short, beginner-friendly, and avoid rewriting the entire solution unless necessary.`;

        const MODELS = [
            'gemini-3.5-flash-lite',
            'gemini-2.5-flash-lite'
        ];

        let hint = null;
        let lastError = 'AI service is temporarily busy. Please try again in a moment.';

        for (const model of MODELS) {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    signal: controller.signal,
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (text) {
                        hint = text;
                        break;
                    }
                }

                lastError = data?.error?.message || `HTTP ${response.status}`;

                if (response.status !== 503 && response.status !== 429 && response.status !== 404) {
                    break;
                }
            } catch (fetchErr) {
                lastError = fetchErr.name === 'AbortError'
                    ? `Timeout calling ${model}`
                    : fetchErr.message;
            } finally {
                clearTimeout(timeoutId);
            }
        }

        if (!hint) {
            return res.status(502).json({ error: lastError });
        }

        return res.status(200).json({ hint });
    } catch (err) {
        return res.status(500).json({ error: 'AI error: ' + err.message });
    }
};
