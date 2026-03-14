const db = require('./db');
const { generateLesson } = require('./generator');
const { sendLessonToTelegram } = require('./telegram');

async function testLesson() {
    console.log("🚀 Starting manual test lesson generation...");

    try {
        // 1. Fetch memory from DB
        const pastThemes = await db.getPastThemes();
        const pastVocab = await db.getAllVocabulary();
        const lessonCount = await db.getLessonCount();

        // 2. Generate new lesson
        console.log("🤖 Asking Gemini to craft a lesson (Memory enabled)...");
        const lesson = await generateLesson(pastThemes, pastVocab, lessonCount);
        console.log(`✅ Lesson generated! Theme: "${lesson.theme}"`);
        console.log(`📚 Vocabulary words: ${lesson.vocabulary.length}`);

        // 3. Send to Telegram
        console.log("📤 Sending to Telegram...");
        await sendLessonToTelegram(lesson.content);
        console.log("✅ Message sent successfully!");

        // 4. Save to DB
        console.log("📊 Saving progress to database...");
        await db.saveLesson({
            theme: lesson.theme,
            content: lesson.content,
            skillLevel: lesson.skillLevel,
            vocabulary: lesson.vocabulary
        });
        console.log("✅ Memory updated. Finished!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Test failed:", error.message);
        process.exit(1);
    }
}

testLesson();
