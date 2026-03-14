const config = require('./config');
const db = require('./db');
const { generateLesson } = require('./generator');
const { sendLessonToTelegram } = require('./telegram');

// Global error handlers to prevent process crash
process.on('unhandledRejection', (reason, promise) => {
    console.error('🔥 Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('🔥 Uncaught Exception:', error);
});

async function runWorkflow() {
    console.log(`[${new Date().toISOString()}] 🚀 Starting lesson generation...`);

    try {
        // 1. Fetch memory from DB
        const pastThemes = await db.getPastThemes();
        const pastVocab = await db.getAllVocabulary();
        const lessonCount = await db.getLessonCount();

        // 2. Generate new lesson
        console.log('🤖 Asking Gemini for a fresh lesson...');
        const lesson = await generateLesson(pastThemes, pastVocab, lessonCount);
        console.log(`✅ Theme generated: "${lesson.theme}"`);

        // 3. Send to Telegram
        console.log('📤 Sending to Telegram...');
        await sendLessonToTelegram(lesson.content);

        // 4. Save to DB
        console.log('📊 Updating memory bank...');
        await db.saveLesson({
            theme: lesson.theme,
            content: lesson.content,
            skillLevel: lesson.skillLevel,
            vocabulary: lesson.vocabulary
        });

        console.log('✨ Workflow completed successfully.');
    } catch (error) {
        console.error('❌ Workflow failed:', error);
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

        const timePassedMs = now - lastLessonDate;

        // Slack: allow 5 minutes of wiggle room for the scheduler
        const thresholdMs = intervalMs - (5 * 60 * 1000);

        if (timePassedMs >= thresholdMs) {
            console.log(`[${now.toISOString()}] ⏰ Time since last lesson (${(timePassedMs / 1000 / 60).toFixed(1)} mins) exceeds interval. Triggering lesson...`);
            await runWorkflow();
        } else {
            const remainingMins = ((thresholdMs - timePassedMs) / 1000 / 60).toFixed(1);
            console.log(`[${now.toISOString()}] 💤 Still ${remainingMins} mins until next lesson.`);
        }
    } catch (error) {
        console.error('❌ Scheduler check failed:', error);
    }
}

// Start the observer loop
console.log(`Hungarian Lesson Bot started. Interval: ${config.intervalHours} hours.`);

// Check every 10 minutes for drift or missed slots
const CHECK_INTERVAL_MS = 10 * 60 * 1000;

checkAndRun(); // Run immediately on startup
setInterval(checkAndRun, CHECK_INTERVAL_MS);
