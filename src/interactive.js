const { generateInteractiveResponse } = require('./generator');
const { sendLessonToTelegram } = require('./telegram');
const db = require('./db');

async function handleUserMessage({ updateId, chatId, text }) {
    console.log(`[Interactive] Message (update ${updateId}): "${text}"`);

    try {
        const responseHtml = await generateInteractiveResponse(text);
        await sendLessonToTelegram(responseHtml);
        await db.saveUserQuery({
            telegramUpdateId: updateId,
            userMessage: text,
            botResponse: responseHtml,
            chatId
        });
        console.log(`[Interactive] Response sent for update ${updateId}`);
    } catch (error) {
        console.error(`[Interactive] Failed to handle update ${updateId}:`, error);
        try {
            await sendLessonToTelegram("Sorry, I had trouble with that question. Please try again.");
        } catch (_) {
            // Don't let interactive errors propagate to the polling loop
        }
    }
}

module.exports = { handleUserMessage };
