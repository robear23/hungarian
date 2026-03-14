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

async function saveLesson({ theme, content, skillLevel, vocabulary }) {
    // 1. Save lesson
    const { data: lesson, error: lessonError } = await supabase
        .from('hungarian_lessons')
        .insert([{ theme, content, skill_level: skillLevel }])
        .select()
        .single();

    if (lessonError) throw lessonError;

    // 2. Save vocabulary items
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

module.exports = {
    getPastThemes,
    getAllVocabulary,
    getLessonCount,
    getLastLessonTime,
    saveLesson
};
