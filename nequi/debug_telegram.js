const https = require('https');
require('dotenv').config();

const TOKEN = process.env.TELEGRAM_TOKEN;

if (!TOKEN) {
    throw new Error('TELEGRAM_TOKEN no está configurado en el entorno.');
}

function request(method) {
    const url = `https://api.telegram.org/bot${TOKEN}/${method}`;
    https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            console.log(`Response for ${method}:`);
            console.log(data);
        });
    }).on('error', (e) => {
        console.error(`Error calling ${method}:`, e);
    });
}

// Verificar Webhook
request('getWebhookInfo');

// Probar getUpdates manualmente
request('getUpdates?limit=1');
