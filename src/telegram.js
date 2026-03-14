const fetch = require('node-fetch');
const config = require('./config');

async function sendLessonToTelegram(htmlContent) {
    // Sanitize common problematic tags
    const sanitized = htmlContent
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<p>/gi, '')
        .replace(/<\/p>/gi, '\n');

    const url = `https://api.telegram.org/bot${config.telegram.botToken}/sendMessage`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: config.telegram.chatId,
            text: sanitized,
            parse_mode: 'HTML'
        })
    });

    const data = await response.json();
    if (!data.ok) {
        throw new Error(`Telegram error: ${data.description}`);
    }

    return data;
}

module.exports = { sendLessonToTelegram };
