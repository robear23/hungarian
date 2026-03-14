const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("./config");
const fs = require('fs');
const path = require('path');

const genAI = new GoogleGenerativeAI(config.gemini.apiKey);

async function generateLesson(pastThemes, pastVocab, lessonCount) {
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        generationConfig: { responseMimeType: "application/json" }
    });

    const skillLevel = Math.floor(lessonCount / 10) + 1;

    const systemPrompt = fs.readFileSync(path.join(__dirname, '../system prompt.md'), 'utf8');

    const prompt = `
${systemPrompt}

### CONTEXT FROM MEMORY (Do NOT repeat):
Past Themes: ${pastThemes.join(', ') || 'None yet'}
Past Vocabulary: ${pastVocab.map(v => v.hungarian).join(', ') || 'None yet'}
Current Lesson Count: ${lessonCount}
Calculated Skill Level: ${skillLevel}

### OUTPUT FORMAT:
Return a JSON object with:
{
  "theme": "The theme name",
  "vocabulary": [{"hungarian": "szó", "english": "word"}, ...],
  "content": "The full HTML formatted lesson content based on the Content Structure in the system prompt."
}

Ensure the "content" uses <b> and <i> as requested. 
IMPORTANT: Use double newline characters (\\n\\n) between sections (Theme, Vocabulary, Sentences, etc.) to ensure a spacious and readable layout on Telegram. 
Do NOT use <br/> or other HTML tags besides <b> and <i>.
Make sure the theme is fresh and the vocabulary does not overlap with past words.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Robust extraction: Find the first '{' and the last '}'
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
        console.error("No JSON object found in AI response:", text);
        throw new Error("AI returned invalid structure");
    }

    const rawJson = jsonMatch[0];

    try {
        // Try parsing the JSON immediately
        const data = JSON.parse(rawJson);
        return {
            ...data,
            skillLevel
        };
    } catch (e) {
        console.warn("Standard JSON parse failed, attempting surgical repair of control characters...");
        try {
            // Repair: Replace literal newlines/tabs inside strings with their escaped versions
            // This is a common issue with LLMs returning raw newlines inside JSON strings.
            const repairedJson = rawJson.replace(/(?<=^|[^V])"([\s\S]*?)"/g, (match, p1) => {
                return '"' + p1.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t") + '"';
            });
            const data = JSON.parse(repairedJson);
            return { ...data, skillLevel };
        } catch (e2) {
            // Last ditch: strip all problematic control characters
            try {
                const strippedJson = rawJson.replace(/[\u0000-\u001F\u007F-\u009F]/g, (c) => {
                    if (c === '\n' || c === '\r' || c === '\t') return c; // Keep these for structural JSON
                    return "";
                });
                const data = JSON.parse(strippedJson);
                return { ...data, skillLevel };
            } catch (e3) {
                console.error("All JSON parsing attempts failed.");
                console.error("Raw response head:", text.substring(0, 500));
                throw e;
            }
        }
    }
}

module.exports = { generateLesson };
