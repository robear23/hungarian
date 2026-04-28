const fetch = require('node-fetch');
const config = require('./config');

function sanitizeHtml(htmlContent) {
    return htmlContent
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<p>/gi, '')
        .replace(/<\/p>/gi, '\n');
}

async function sendLessonToTelegram(htmlContent) {
    const url = `https://api.telegram.org/bot${config.telegram.botToken}/sendMessage`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: config.telegram.chatId,
            text: sanitizeHtml(htmlContent),
            parse_mode: 'HTML'
        })
    });

    const data = await response.json();
    if (!data.ok) throw new Error(`Telegram error: ${data.description}`);
    return data;
}

async function sendMessage(chatId, htmlContent) {
    const url = `https://api.telegram.org/bot${config.telegram.botToken}/sendMessage`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: sanitizeHtml(htmlContent),
            parse_mode: 'HTML'
        })
    });

    const data = await response.json();
    if (!data.ok) throw new Error(`Telegram sendMessage error: ${data.description}`);
    return data;
}

async function getUpdates(offset, timeoutSeconds = 25) {
    const url = `https://api.telegram.org/bot${config.telegram.botToken}/getUpdates`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            offset,
            timeout: timeoutSeconds,
            allowed_updates: ['message']
        }),
        timeout: (timeoutSeconds + 5) * 1000
    });

    const data = await response.json();
    if (!data.ok) throw new Error(`Telegram getUpdates error: ${data.description}`);
    return data.result || [];
}

module.exports = { sendLessonToTelegram, sendMessage, getUpdates };
