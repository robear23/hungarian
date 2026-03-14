require('dotenv').config();

module.exports = {
    supabase: {
        url: process.env.SUPABASE_URL,
        key: process.env.SUPABASE_KEY,
    },
    gemini: {
        apiKey: process.env.GEMINI_API_KEY,
    },
    telegram: {
        botToken: process.env.TELEGRAM_BOT_TOKEN,
        chatId: process.env.TELEGRAM_CHAT_ID,
    },
    intervalHours: parseInt(process.env.LESSON_INTERVAL_HOURS || '3', 10),
};
