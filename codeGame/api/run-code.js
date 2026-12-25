module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const parsedBody =
            typeof req.body === 'string'
                ? JSON.parse(req.body || '{}')
                : (req.body || {});

        const { language, code, stdin } = parsedBody;
        const apiKey = process.env.COMPILER_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: 'Missing COMPILER_API_KEY in Vercel Environment Variables.'
            });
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

        return res.status(200).json({
            output: data.output || '',
            error: data.error || ''
        });
    } catch (err) {
        return res.status(500).json({ error: 'Server error: ' + err.message });
    }
};
