const config = require('./config');
const db = require('./db');
const { generateLesson } = require('./generator');
const { sendLessonToTelegram, getUpdates } = require('./telegram');
const { handleUserMessage } = require('./interactive');
const { getCurriculumContext } = require('./curriculum');

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
});

// ─── LESSON SCHEDULER ────────────────────────────────────────────────────────

async function runWorkflow() {
    console.log(`[${new Date().toISOString()}] Starting lesson generation...`);

    try {
        const pastThemes = await db.getPastThemes();
        const pastVocab = await db.getAllVocabulary();
        const lessonCount = await db.getLessonCount();
        const curriculumContext = getCurriculumContext(lessonCount);

        console.log(`Stage ${curriculumContext.stage} (${curriculumContext.name}), lesson ${curriculumContext.lessonInStage} in stage`);
        if (curriculumContext.concept) {
            console.log(`Concept: ${curriculumContext.concept.topic}`);
        }

        const lesson = await generateLesson(pastThemes, pastVocab, lessonCount, curriculumContext);
        console.log(`Lesson generated: "${lesson.theme}"`);

        await sendLessonToTelegram(lesson.content);

        await db.saveLesson({
            theme: lesson.theme,
            content: lesson.content,
            skillLevel: curriculumContext.stage,
            vocabulary: lesson.vocabulary,
            stageNumber: curriculumContext.stage,
            lessonInStage: curriculumContext.lessonInStage,
            grammarConcept: lesson.grammar_concept
        });

        console.log('Workflow completed successfully.');
    } catch (error) {
        console.error('Workflow failed:', error);
    }
}

async function checkAndRun() {
    try {
        const intervalMs = config.intervalHours * 60 * 60 * 1000;
        const lastLessonDate = await db.getLastLessonTime();
        const now = new Date();

        if (!lastLessonDate) {
            console.log("No previous lessons found. Running first lesson...");
            await runWorkflow();
            return;
        }

        console.log(`[${now.toISOString()}] Last lesson: ${lastLessonDate.toISOString()}`);
        const timePassedMs = now - lastLessonDate;
        const thresholdMs = intervalMs - (5 * 60 * 1000); // 5-minute wiggle room

        if (timePassedMs >= thresholdMs) {
            console.log(`Time since last lesson: ${(timePassedMs / 1000 / 60).toFixed(1)} mins. Triggering lesson...`);
            await runWorkflow();
        } else {
            const remainingMins = ((thresholdMs - timePassedMs) / 1000 / 60).toFixed(1);
            console.log(`${remainingMins} mins until next lesson.`);
        }
    } catch (error) {
        console.error('Scheduler check failed:', error);
    }
}

// ─── TELEGRAM LONG POLLING ───────────────────────────────────────────────────

async function startPollingLoop() {
    console.log('Starting Telegram long polling...');

    // Resume from persisted offset so restarts don't replay old messages
    let offset = (await db.getLastUpdateId()) + 1;
    console.log(`Polling from update_id offset: ${offset}`);

    while (true) {
        try {
            const updates = await getUpdates(offset, 25);

            for (const update of updates) {
                // Advance offset immediately — prevents replay if we crash mid-loop
                offset = update.update_id + 1;
                await db.setLastUpdateId(update.update_id);

                // Only handle text messages
                if (!update.message || !update.message.text) continue;

                const { message } = update;
                const chatId = message.chat.id;
                const text = message.text.trim();

                // Security: only respond to the configured chat
                if (String(chatId) !== String(config.telegram.chatId)) {
                    console.log(`Ignoring message from unauthorized chat ${chatId}`);
                    continue;
                }

                // Fire-and-forget: don't block the polling loop on slow Gemini responses
                handleUserMessage({ updateId: update.update_id, chatId, text })
                    .catch(err => console.error('handleUserMessage error:', err));
            }
        } catch (error) {
            console.error('Polling error (retrying in 10s):', error.message);
            await new Promise(resolve => setTimeout(resolve, 10000));
        }
    }
}

// ─── STARTUP ─────────────────────────────────────────────────────────────────

console.log(`Hungarian Lesson Bot started. Lesson interval: ${config.intervalHours} hours.`);

const CHECK_INTERVAL_MS = 10 * 60 * 1000;
checkAndRun();
setInterval(checkAndRun, CHECK_INTERVAL_MS);

startPollingLoop().catch(error => {
    console.error('FATAL: Polling loop exited:', error);
    process.exit(1);
});
