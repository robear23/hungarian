const { createClient } = require('@supabase/supabase-js');
const config = require('./config');

const supabase = createClient(config.supabase.url, config.supabase.key);

async function getPastThemes(limit = 20) {
    const { data, error } = await supabase
        .from('hungarian_lessons')
        .select('theme')
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) throw error;
    return data.map(d => d.theme);
}

async function getAllVocabulary() {
    const { data, error } = await supabase
        .from('hungarian_vocabulary')
        .select('hungarian, english');

    if (error) throw error;
    return data || [];
}

async function getLessonCount() {
    const { count, error } = await supabase
        .from('hungarian_lessons')
        .select('*', { count: 'exact', head: true });

    if (error) throw error;
    return count || 0;
}

async function getLastLessonTime() {
    const { data, error } = await supabase
        .from('hungarian_lessons')
        .select('created_at')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null; // No rows
        throw error;
    }
    return new Date(data.created_at);
}

async function saveLesson({ theme, content, skillLevel, vocabulary, stageNumber, lessonInStage, grammarConcept }) {
    const { data: lesson, error: lessonError } = await supabase
        .from('hungarian_lessons')
        .insert([{
            theme,
            content,
            skill_level: skillLevel,
            stage_number: stageNumber || skillLevel,
            lesson_in_stage: lessonInStage || 1,
            grammar_concept: grammarConcept || null
        }])
        .select()
        .single();

    if (lessonError) throw lessonError;

    if (vocabulary && vocabulary.length > 0) {
        const vocabToInsert = vocabulary.map(v => ({
            hungarian: v.hungarian,
            english: v.english,
            theme: theme,
            lesson_id: lesson.id
        }));

        const { error: vocabError } = await supabase
            .from('hungarian_vocabulary')
            .insert(vocabToInsert);

        if (vocabError) {
            console.warn('Failed to save some vocabulary items (likely duplicates):', vocabError.message);
        }
    }

    return lesson;
}

async function getLastUpdateId() {
    const { data, error } = await supabase
        .from('bot_state')
        .select('value')
        .eq('key', 'last_update_id')
        .single();

    if (error) return 0;
    return parseInt(data.value, 10) || 0;
}

async function setLastUpdateId(updateId) {
    const { error } = await supabase
        .from('bot_state')
        .upsert({ key: 'last_update_id', value: String(updateId) });

    if (error) console.warn('Failed to persist update_id:', error.message);
}

async function saveUserQuery({ telegramUpdateId, userMessage, botResponse, chatId }) {
    const { error } = await supabase
        .from('user_queries')
        .insert([{
            telegram_update_id: telegramUpdateId,
            user_message: userMessage,
            bot_response: botResponse,
            chat_id: String(chatId)
        }]);

    if (error) {
        // 23505 = unique constraint violation — duplicate update_id, safe to ignore
        if (error.code !== '23505') {
            console.warn('Failed to save user query:', error.message);
        }
    }
}

module.exports = {
    getPastThemes,
    getAllVocabulary,
    getLessonCount,
    getLastLessonTime,
    saveLesson,
    getLastUpdateId,
    setLastUpdateId,
    saveUserQuery
};
