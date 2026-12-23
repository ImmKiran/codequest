exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    try {
        const { language, code, stdin } = JSON.parse(event.body || '{}');
        const apiKey = process.env.COMPILER_API_KEY;

        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Missing COMPILER_API_KEY in Netlify Environment Variables.' })
            };
        }

        const compilerMap = {
            c: 'gcc-14',
            java: 'openjdk-21',
            python: 'python-3.14'
        };

        const response = await fetch('https://api.onlinecompiler.io/api/run-code-sync/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': apiKey
            },
            body: JSON.stringify({
                compiler: compilerMap[language] || 'python-3.14',
                code: code || '',
                input: stdin || ''
            })
        });

        const data = await response.json();
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                output: data.output || '',
                error: data.error || ''
            })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Server error: ' + err.message })
        };
    }
};