const https = require('https');
const url = require('url');

module.exports = (req, res) => {
    const TELEGRAM_API_BASE = 'api.telegram.org';
    const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;

    if (!TELEGRAM_TOKEN) {
        console.error('ERROR: TELEGRAM_TOKEN environment variable is not set.');
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Server misconfiguration: Token missing' }));
        return;
    }

    // Parse query manually since we disabled bodyParser
    const parsedUrl = url.parse(req.url, true);
    const method = parsedUrl.query.method;

    if (!method) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method missing' }));
        return;
    }

    // Construct the query string back
    const queryParams = { ...parsedUrl.query };
    delete queryParams.method;
    const queryString = Object.keys(queryParams).length > 0 ? '?' + new URLSearchParams(queryParams).toString() : '';

    const telegramPath = `/bot${TELEGRAM_TOKEN}/${method}${queryString}`;
    
    const options = {
        hostname: TELEGRAM_API_BASE,
        port: 443,
        path: telegramPath,
        method: req.method,
        headers: {
            ...req.headers,
            host: TELEGRAM_API_BASE // Override host header
        }
    };

    const proxyReq = https.request(options, (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res);
    });

    proxyReq.on('error', (e) => {
        console.error(`Proxy Error: ${e.message}`);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Proxy Error', details: e.message }));
    });

    // Pipe request body (for POST)
    req.pipe(proxyReq);
};

// Disable Vercel's automatic body parsing to allow streaming the body
module.exports.config = {
    api: {
        bodyParser: false,
    },
};
