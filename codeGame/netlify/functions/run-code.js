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
    c: 'gcc-15',
    cpp: 'g++-15',
    csharp: 'dotnet-csharp-10',
    java: 'openjdk-25',
    python: 'python-3.14',
    javascript: 'nodejs-24',
    typescript: 'typescript-deno',
    go: 'go-1.26',
    rust: 'rust-1.93',
    php: 'php-8.5',
    ruby: 'ruby-4.0',
    sql: 'sqlite-3'
};
        const langKey = (language || '').toLowerCase().trim();
        const selectedCompiler = compilerMap[langKey];

        if (!selectedCompiler) {
            return {
                statusCode: 400,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ output: '', error: `Unknown language sent from frontend: "${language}"` })
            };
        }

        const response = await fetch('https://api.onlinecompiler.io/api/run-code-sync/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': apiKey
            },
            body: JSON.stringify({
                compiler: selectedCompiler,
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
                error: data.error || data.message || (!response.ok ? `API error (${response.status}): ${JSON.stringify(data)}` : '')
            })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Server error: ' + err.message })
        };
    }
};
