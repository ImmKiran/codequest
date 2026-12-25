exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    try {
        const { language, code, output } = JSON.parse(event.body || '{}');
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Missing GEMINI_API_KEY in Netlify Environment Variables.' })
            };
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

        // Active models tried in order if one hits 503 (high demand) or 429 (rate limit)
        const MODELS = [
            'gemini-4-hydrogen',
            'gemini-3.8-flash',
            'gemini-3.5-flash-lite',
            'gemini-3.1-flash-lite'
        ];

        let hint = null;
        let lastError = 'AI service is temporarily busy. Please try again in a moment.';

        for (const model of MODELS) {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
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

                lastError = data?.error?.message || lastError;

                // Only fall back to the next model on 503 (high demand) or 429 (rate limit)
                if (response.status !== 503 && response.status !== 429) {
                    break;
                }
            } catch (fetchErr) {
                lastError = fetchErr.message;
            }
        }

        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                hint: hint || lastError
            })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'AI error: ' + err.message })
        };
    }
};