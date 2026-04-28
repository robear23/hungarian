const STAGES = [
    {
        stage: 1,
        name: "Foundations",
        lessonRange: [1, 10],
        concepts: [
            { lessonInStage: 1,  topic: "Hungarian alphabet and vowel harmony — the back/front vowel split and why every suffix has two forms" },
            { lessonInStage: 2,  topic: "The verb 'lenni' (to be): van/vannak in third person, am/are/is equivalents, and when Hungarian OMITS the copula entirely" },
            { lessonInStage: 3,  topic: "Personal pronouns: én/te/ő/mi/ti/ők and why word order makes them grammatically optional" },
            { lessonInStage: 4,  topic: "Basic word order: topic-comment structure, why SOV is default but not rigid, question intonation vs English inversion" },
            { lessonInStage: 5,  topic: "Nincs/nincsenek: Hungarian negation of existence and 'to be' — why Hungarian uses a separate word instead of 'nem van'" },
            { lessonInStage: 6,  topic: "Numbers 1–20, telling the time, and why Hungarian says 'half 10' (tíz előtt fél) for 9:30" },
            { lessonInStage: 7,  topic: "Basic adjectives: they precede nouns and do NOT agree for gender — because Hungarian has no grammatical gender at all" },
            { lessonInStage: 8,  topic: "Greetings and register: szia vs jó napot, the T-V distinction (te vs ön/maga) and when to use each" },
            { lessonInStage: 9,  topic: "Plural noun formation: the -k suffix, when it needs a linking vowel (ház→házak vs alma→almák), and the vowel harmony rule" },
            { lessonInStage: 10, topic: "Stage 1 consolidation: combining van/nincs with plural subjects, adjective + plural noun phrases in real sentences" }
        ]
    },
    {
        stage: 2,
        name: "Core Nouns",
        lessonRange: [11, 20],
        concepts: [
            { lessonInStage: 1,  topic: "The accusative case: the -t suffix marks the DIRECT OBJECT — why Hungarian uses a suffix where English uses word order" },
            { lessonInStage: 2,  topic: "Accusative linking vowels with back-vowel nouns: why 'házat' not 'házt' — the phonological rule" },
            { lessonInStage: 3,  topic: "Indefinite article 'egy' and when Hungarian drops it entirely (generic statements: 'I am a doctor' = orvos vagyok)" },
            { lessonInStage: 4,  topic: "Definite article 'a' vs 'az': the rule based on the following sound — vowel start gets 'az', consonant start gets 'a'" },
            { lessonInStage: 5,  topic: "Reading the vowel harmony of a noun to predict its suffix forms — back vowels (a, á, o, ó, u, ú) vs front vowels (e, é, i, í, ö, ő, ü, ű)" },
            { lessonInStage: 6,  topic: "Common irregular noun stems: ház→házat, kéz→kezet — the vowel-shortening pattern and how to recognize it" },
            { lessonInStage: 7,  topic: "Accusative of pronouns: engem/téged/őt/minket/titeket/őket — why these look nothing like the nominative forms" },
            { lessonInStage: 8,  topic: "Basic transitive verbs with accusative: lát, kér, vesz, ad — building subject + verb + object sentences" },
            { lessonInStage: 9,  topic: "Demonstrative pronouns: ez/az as subjects, and their accusative forms ezt/azt — why the article 'a/az' stays even with demonstratives" },
            { lessonInStage: 10, topic: "Stage 2 consolidation: full noun phrase from article to accusative — building and reading complete simple sentences" }
        ]
    },
    {
        stage: 3,
        name: "Core Verbs",
        lessonRange: [21, 30],
        concepts: [
            { lessonInStage: 1,  topic: "Present tense indefinite conjugation: the -ok/-ek/-ök endings and how vowel harmony determines which form a verb takes" },
            { lessonInStage: 2,  topic: "The full indefinite paradigm with a back-vowel verb: látok/látsz/lát/látunk/láttok/látnak — learning the six slot endings" },
            { lessonInStage: 3,  topic: "The full indefinite paradigm with a front-vowel verb: kérek/kérsz/kér/kérünk/kértek/kérnek — confirming the pattern" },
            { lessonInStage: 4,  topic: "Verb negation: 'nem' before the verb — the position rule, and the difference between 'nem' (not) and 'ne' (don't — imperative)" },
            { lessonInStage: 5,  topic: "Basic question words: ki (who), mi (what), hol (where), mikor (when), miért (why), hogyan (how) — and how they move to sentence-front" },
            { lessonInStage: 6,  topic: "Yes/no questions: rising intonation only, no inversion — the contrast with English 'Do you...?' structure" },
            { lessonInStage: 7,  topic: "Igen/nem answers and 'de igen' — the emphatic yes that contradicts a negative question or assumption" },
            { lessonInStage: 8,  topic: "High-frequency irregular verbs: van, megy, jön, eszik, iszik, lesz — their present tense forms" },
            { lessonInStage: 9,  topic: "Modal-style constructions: kell (must/need), lehet (can/may), akar (want to) + infinitive — why these don't conjugate the second verb" },
            { lessonInStage: 10, topic: "Stage 3 consolidation: building full sentences with subject + verb + negation + questions in realistic context" }
        ]
    },
    {
        stage: 4,
        name: "The Definite/Indefinite Distinction",
        lessonRange: [31, 40],
        concepts: [
            { lessonInStage: 1,  topic: "WHY Hungarian has two conjugations: definiteness of the OBJECT determines verb form — this is Hungarian's most important grammar concept for English speakers" },
            { lessonInStage: 2,  topic: "Definite conjugation endings for back-vowel verbs: -om/-od/-ja/-juk/-játok/-ják — the full paradigm" },
            { lessonInStage: 3,  topic: "Definite conjugation for front-vowel verbs and the -ja vs -i alternation: olvas→olvassa but kér→kéri — the sibilant rule" },
            { lessonInStage: 4,  topic: "When to use definite conjugation: known/specific object (a könyvet olvasom), demonstratives (ezt látom), proper names" },
            { lessonInStage: 5,  topic: "When to use indefinite conjugation: unknown/unspecified object (könyvet olvasok), after 'egy', after negation with generic meaning" },
            { lessonInStage: 6,  topic: "The -lak/-lek suffix: 'I see you' = látlak — the unique form for I→you that merges subject and object into one ending" },
            { lessonInStage: 7,  topic: "Possessive suffixes make objects definite: 'a könyvemet olvasom' — the possessor suffix triggers definite conjugation" },
            { lessonInStage: 8,  topic: "Common errors: 'I read a book' (olvasok egy könyvet — indefinite) vs 'I read the book' (olvasom a könyvet — definite)" },
            { lessonInStage: 9,  topic: "Recognizing definiteness in conversation: when the referent is established by context, switch to definite conjugation" },
            { lessonInStage: 10, topic: "Stage 4 consolidation: disambiguating definiteness in realistic dialogues — building fluency with the two-conjugation system" }
        ]
    },
    {
        stage: 5,
        name: "Cases",
        lessonRange: [41, 55],
        concepts: [
            { lessonInStage: 1,  topic: "Dative case -nak/-nek: marking the indirect object (giving TO someone, doing FOR someone) — the WHY behind needing a separate case" },
            { lessonInStage: 2,  topic: "Dative of pronouns: nekem/neked/neki/nekünk/nektek/nekik — and 'nekem van' as the way to say 'I have'" },
            { lessonInStage: 3,  topic: "The three spatial relationships: inside vs on a surface vs near — this three-way distinction is the key to all Hungarian location cases" },
            { lessonInStage: 4,  topic: "-ban/-ben (inessive): being INSIDE something — vowel harmony selection and common examples (városban, házban, Magyarországon exception)" },
            { lessonInStage: 5,  topic: "-ba/-be (illative): moving INTO something — the directional counterpart of -ban/-ben, paired with verbs of motion" },
            { lessonInStage: 6,  topic: "-ból/-ből (elative): coming OUT OF — completing the in/into/out-of spatial triad with verbs of departure" },
            { lessonInStage: 7,  topic: "-on/-en/-ön (superessive): being ON a surface — the extra front-rounded vowel form -ön and when surfaces use this vs the inside form" },
            { lessonInStage: 8,  topic: "-ra/-re (sublative): moving ONTO a surface — paired with verbs of motion, and its extended meaning 'for' (egy hétre = for a week)" },
            { lessonInStage: 9,  topic: "-ról/-ről (delative): coming OFF a surface and 'about' — speaking ABOUT something uses the same suffix as moving off a surface" },
            { lessonInStage: 10, topic: "Adessive/allative/ablative: -nál/-nél (at/near), -hoz/-hez/-höz (toward), -tól/-től (from/away from) — the proximity triad" },
            { lessonInStage: 11, topic: "Postpositions vs case suffixes: mögött/előtt/között/alatt/felett — these spatial concepts attach to pronouns differently (mögöttem not *mögöttem-ban)" },
            { lessonInStage: 12, topic: "Case selection with verbs: verbs that demand specific cases — gondol valamire, vár valakire, büszke valamire — learning the collocations" },
            { lessonInStage: 13, topic: "The instrumental -val/-vel: with/by means of — and the assimilation rule: the v assimilates to the preceding consonant (vonat+val→vonattal)" },
            { lessonInStage: 14, topic: "The causal-final -ért: for the purpose of / because of — and how it contrasts with the dative" },
            { lessonInStage: 15, topic: "Stage 5 consolidation: spatial storytelling using the full case system — describing journeys and locations in connected sentences" }
        ]
    },
    {
        stage: 6,
        name: "Possession and Verb Prefixes",
        lessonRange: [56, 70],
        concepts: [
            { lessonInStage: 1,  topic: "Possessive suffixes overview: ownership expressed as a SUFFIX on the noun — 'my house' = házam, not *én ház" },
            { lessonInStage: 2,  topic: "Full possessive paradigm for back-vowel nouns: házam/házad/háza/házunk/házatok/házuk — the six forms" },
            { lessonInStage: 3,  topic: "Full possessive paradigm for front-vowel nouns: kezem/kezed/keze/kezünk/kezetek/kezük — confirming vowel harmony applies here too" },
            { lessonInStage: 4,  topic: "Possessive + case stacking: 'in my house' = házamban — how possessive and case suffixes layer in order onto the stem" },
            { lessonInStage: 5,  topic: "Definite article with possessives: 'a házam' — why the article stays even though possession already specifies the noun" },
            { lessonInStage: 6,  topic: "Expressing 'have' with possessives: nekem van egy házam — the full pattern and why Hungarian has no verb 'to have'" },
            { lessonInStage: 7,  topic: "Verb prefixes (igekötők) concept: meg-/el-/ki-/be- change or intensify verb meaning — the idea of verbal aspect borrowed from Slavic" },
            { lessonInStage: 8,  topic: "meg- as perfectivizer: eszik→megeszik, csinál→megcsinál — turns an ongoing action into a completed one" },
            { lessonInStage: 9,  topic: "el- directional and aspectual: megy→elmegy (departs), olvas→elolvas (reads to completion) — two uses of el-" },
            { lessonInStage: 10, topic: "ki- and be- directional: jön→kijön (comes out), megy→bemegy (goes in) — spatial meaning that extends metaphorically" },
            { lessonInStage: 11, topic: "Prefix separation rule: under negation or focus the prefix detaches and follows the verb — 'nem olvasta el' not 'nem elolvasta'" },
            { lessonInStage: 12, topic: "Prefixed verbs with definite conjugation: megcsinálja vs megcsinál — confirming the two-conjugation system still applies" },
            { lessonInStage: 13, topic: "Common verb+prefix pairs to memorize as units: felkel (gets up), lefekszik (lies down), megért (understands), elkezd (begins)" },
            { lessonInStage: 14, topic: "Prefix ordering in questions and focus sentences: the verb moves to focus position, prefix follows — Hova mész? Elmegyek vs Nem megyek el" },
            { lessonInStage: 15, topic: "Stage 6 consolidation: sentences with possessives + cases + prefixed verbs in realistic conversational context" }
        ]
    },
    {
        stage: 7,
        name: "Tenses",
        lessonRange: [71, 85],
        concepts: [
            { lessonInStage: 1,  topic: "Past tense formation: the -t/-tt suffix — when single t vs double tt, and why the choice depends on verb stem ending" },
            { lessonInStage: 2,  topic: "Past tense indefinite conjugation full paradigm: láttam/láttál/látott/láttunk/láttatok/láttak — note the 3rd person is the bare stem+t" },
            { lessonInStage: 3,  topic: "Past tense definite conjugation: láttam/láttad/látta/láttuk/láttátok/látták — how it differs from indefinite past" },
            { lessonInStage: 4,  topic: "Irregular past stems: volt (was), ment (went), jött (came), evett (ate), ivott (drank) — the high-frequency exceptions" },
            { lessonInStage: 5,  topic: "Past tense with prefixes: prefix stays attached in neutral past statements — elmentem, megcsináltam — contrast with the separation rule in focus contexts" },
            { lessonInStage: 6,  topic: "Future with 'fog' + infinitive: full fogok/fogsz/fog/fogunk/fogtok/fognak paradigm and when to use it vs present tense for future" },
            { lessonInStage: 7,  topic: "Present tense for future: Holnap megyek — Hungarian's default for near/certain future events vs 'fog' for more distant or intentional plans" },
            { lessonInStage: 8,  topic: "Conditional mood: -na/-ne/-ná/-né suffix — the 'would' of Hungarian and its two vowel harmony forms" },
            { lessonInStage: 9,  topic: "Conditional full paradigm: mennék/mennél/menne/mennénk/mennétek/mennének — and the definite conditional (csinálnám/csinálnád...)" },
            { lessonInStage: 10, topic: "Conditional in polite requests: kérnék (I would like), szeretnék (I would love to) — why conditional is the polite register in Hungarian" },
            { lessonInStage: 11, topic: "Ha (if) clauses with conditional: 'Ha tudnám, megmondanám' — the structure of Hungarian conditionals vs English" },
            { lessonInStage: 12, topic: "Time expressions with past and future: tegnap/holnap, múlt héten/jövő héten, régen (long ago), hamarosan (soon)" },
            { lessonInStage: 13, topic: "Sequence of tense: Hungarian does not shift tense in reported speech the way English does — 'He said he IS coming' stays present" },
            { lessonInStage: 14, topic: "Combining tenses with prefixes and definiteness: a fully formed Hungarian sentence with all three systems working together" },
            { lessonInStage: 15, topic: "Stage 7 consolidation: narrative paragraph using past, future, and conditional — telling a story in Hungarian" }
        ]
    },
    {
        stage: 8,
        name: "Advanced",
        lessonRange: [86, 9999],
        concepts: []
    }
];

function getCurriculumContext(lessonCount) {
    const absoluteLesson = lessonCount + 1;

    for (const stage of STAGES) {
        const [min, max] = stage.lessonRange;
        if (absoluteLesson >= min && absoluteLesson <= max) {
            const lessonInStage = absoluteLesson - min + 1;
            const concept = stage.concepts[lessonInStage - 1] || null;
            return {
                stage: stage.stage,
                name: stage.name,
                lessonInStage,
                concept,
                isAdvanced: stage.stage === 8
            };
        }
    }

    // Fallback for any lesson beyond all defined ranges
    return {
        stage: 8,
        name: "Advanced",
        lessonInStage: lessonCount - 85,
        concept: null,
        isAdvanced: true
    };
}

module.exports = { STAGES, getCurriculumContext };
