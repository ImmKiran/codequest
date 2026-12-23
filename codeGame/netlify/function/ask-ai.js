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

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();
        const hint = data?.candidates?.[0]?.content?.parts?.[0]?.text
            || data?.error?.message
            || 'Could not generate a hint right now.';

        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ hint })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'AI error: ' + err.message })
        };
    }
};