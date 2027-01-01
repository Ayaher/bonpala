/* Authored Baseyu curriculum (7 areas, 53 concepts, 530 exercises).
   Edit only the areas and concepts arrays; byId and totals are computed at load time. */
window.BASEYU_CURRICULUM = {
  "version": 1,
  "areas": [
    {
      "id": "foundations",
      "title": "Foundations & Sounds",
      "blurb": "Baseyu's 25-letter alphabet, strict (C)V(C) syllables, bare nouns, pronouns, determiners, numbers, and compounds."
    },
    {
      "id": "syntax",
      "title": "Sentence Structure & Modifiers",
      "blurb": "Strict SVO order, post-nominal adjectives, participles, adverb placement, core prepositions, and comparisons."
    },
    {
      "id": "verbs",
      "title": "Verbs, Tense, Aspect & Mood",
      "blurb": "Pre-verbal tense, aspect, and mood particles, imperatives, passive voice, causatives, and strict negation order."
    },
    {
      "id": "clauses",
      "title": "Questions, Conjunctions & Clauses",
      "blurb": "Yes/no and wh-questions, coordinating and subordinating conjunctions, relative clauses with {{yan}}, adposition fronting, and content clauses."
    },
    {
      "id": "affixes",
      "title": "Word Formation & the 39 Affixes",
      "blurb": "How Baseyu builds thousands of clear words from invariant roots and 39 productive affixes."
    },
    {
      "id": "vocabulary",
      "title": "Everyday Baseyu & Conversation",
      "blurb": "Essential phrases and high-frequency Baseyu vocabulary for greetings, daily routines, travel, dining, shopping, feelings, and problem-solving."
    },
    {
      "id": "reading",
      "title": "Reading Real Baseyu",
      "blurb": "Read 14 authentic Baseyu prose texts—from Schleicher's Fable and Aesop's fables to reflective mountain prose—with full-story comprehension, vocabulary, translation, and cloze practice."
    }
  ],
  "concepts": [
    {
      "id": "by-alphabet",
      "area": "foundations",
      "title": "Alphabet, sounds & (C)V(C) syllables",
      "blurb": "Twenty-five letters (no Q), consistent consonant and vowel values, strict (C)V(C) syllables, and capitalization rules.",
      "refs": [
        "Grammar Ch. 1 (Spelling and Pronunciation)",
        "Grammar Ch. 13 (Capitalization)"
      ],
      "notes": [
        "Baseyu uses 25 Latin letters (A–Z without Q), each with a single sound: {{c}} is /tʃ/ (chair), {{j}} is /dʒ/ (jazz), {{x}} is /ʃ/ (shop), {{r}} is a tapped /ɾ/, and {{y}} is strictly the consonant /j/ (yard).",
        "The five vowels ({{a, e, i, o, u}}) are pure. Only {{ai}} (/aɪ/) and {{au}} (/aʊ/) form diphthongs; every other vowel pair is pronounced in hiatus across two syllables (e.g., {{gu-a}}, {{ku-a-si}}).",
        "Every syllable obeys the strict (C)V(C) template with no consonant clusters inside a syllable and no digraphs: adjacent consonants split between syllables ({{dos-ta}}, {{bun-san}}).",
        "A Baseyu syllable may never end in {{v, y, w, x, j, h}}, or {{c}}.",
        "Capitalize the first word of a sentence and proper names ({{Xikago}}, {{Maderid}}, {{Baseyu}}). Write acronyms in uppercase enclosed by two periods, such as {{.KJ.}} for {{kompu-ci jeni}} (personal computer)."
      ],
      "examples": [
        [
          "caku, jana, xab",
          "knife, know, word — c is /tʃ/, j is /dʒ/, and x is /ʃ/."
        ],
        [
          "anik, gua, baton, kuasi",
          "many, fruit, stick, almost — strict (C)V(C) syllables with vowel hiatus."
        ],
        [
          "dosta, bunsan, ausi, kaixi",
          "friend, scatter, out, start — split consonants and diphthongs ai/au."
        ],
        [
          "Dis es din. Mi ju en Xikago. .KJ. es kompu-ci jeni.",
          "This is the day. I live in Chicago. PC is personal computer."
        ]
      ],
      "exercises": [
        {
          "id": "by-alphabet-1",
          "type": "mcq",
          "prompt": "Which letter in Baseyu is always pronounced /ʃ/, like 'sh' in 'shop'?",
          "options": [
            "{{c}}",
            "{{j}}",
            "{{x}}",
            "{{s}}",
            "{{y}}"
          ],
          "correct": 2,
          "explanation": "{{x}} is always /ʃ/ (shop). {{c}} is /tʃ/ (chair), {{j}} is /dʒ/ (jazz), {{s}} is /s/ (sit), and {{y}} is /j/ (yard).",
          "passage": null
        },
        {
          "id": "by-alphabet-2",
          "type": "mcq",
          "prompt": "Which vowel pair is pronounced as a single diphthong rather than in hiatus across two syllables?",
          "options": [
            "{{au}}",
            "{{ua}}",
            "{{ia}}",
            "{{oi}}",
            "{{ui}}"
          ],
          "correct": 0,
          "explanation": "Only {{ai}} (/aɪ/) and {{au}} (/aʊ/) are diphthongs in Baseyu; every other vowel pair such as {{ua}}, {{ia}}, {{oi}}, and {{ui}} splits into two syllables.",
          "passage": null
        },
        {
          "id": "by-alphabet-3",
          "type": "mcq",
          "prompt": "Which hypothetical word violates Baseyu's (C)V(C) syllable structure and forbidden-coda rules?",
          "options": [
            "{{bunsan}}",
            "{{dosta}}",
            "{{kuasi}}",
            "{{kaixi}}",
            "strox"
          ],
          "correct": 4,
          "explanation": "Baseyu forbids onset consonant clusters (like str-) and forbids syllables ending in {{v, y, w, x, j, h}}, or {{c}}; {{bunsan}}, {{dosta}}, {{kuasi}}, and {{kaixi}} all obey (C)V(C).",
          "passage": null
        },
        {
          "id": "by-alphabet-4",
          "type": "mcq",
          "prompt": "What does {{.KJ.}} stand for in this note, and why does it have periods on both sides?",
          "options": [
            "It names a neighborhood in Madrid, and Baseyu encloses all street addresses in periods.",
            "It is an acronym for {{kompu-ci jeni}} (personal computer), and Baseyu wraps uppercase acronyms between two periods.",
            "It marks a foreign loanword, and Baseyu surrounds every borrowed noun with two periods.",
            "It is a verb tense particle, and Baseyu separates all particles from nouns with periods.",
            "It abbreviates a person's given name, and Baseyu requires two periods around initials."
          ],
          "correct": 1,
          "explanation": "In Baseyu orthography, acronyms are capitalized and enclosed by two periods, as in {{.KJ.}} for {{kompu-ci jeni}} (personal computer).",
          "passage": "Mi ju en Maderid. Mi uso .KJ. a rabota i mi sika Baseyu."
        },
        {
          "id": "by-alphabet-5",
          "type": "mcq",
          "prompt": "Which statement accurately describes the pronunciation of {{kaixi}} and {{kuasi}} in the passage?",
          "options": [
            "Both words contain diphthongs, so {{kaixi}} has one syllable and {{kuasi}} has two syllables.",
            "The letter {{x}} in {{kaixi}} is pronounced /ks/, and {{ua}} in {{kuasi}} merges into a single glide.",
            "Both words use vowel hiatus, so {{kaixi}} has three syllables and {{kuasi}} has two syllables.",
            "{{kaixi}} uses the diphthong {{ai}} with {{x}} as /ʃ/ (kai-xi), while {{kuasi}} separates {{u-a}} in hiatus (ku-a-si).",
            "The initial {{k}} is silent before {{u}}, and {{x}} in {{kaixi}} is pronounced /z/."
          ],
          "correct": 3,
          "explanation": "{{ai}} is one of Baseyu's two diphthongs ({{kai-xi}}, with {{x}} = /ʃ/), whereas {{ua}} is pronounced in hiatus across separate syllables ({{ku-a-si}}).",
          "passage": "Miyo dosta kaixi sika Baseyu fi suba. Ta baca kitab kuasi mai din."
        },
        {
          "id": "by-alphabet-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi ju en Xikago.}}",
          "answer": "I live in Chicago.",
          "accept": [
            "I reside in Chicago."
          ],
          "explanation": "Proper place names like {{Xikago}} are capitalized, and {{ju}} means 'live, reside'."
        },
        {
          "id": "by-alphabet-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"I have a personal computer.\"",
          "answer": "Mi ave kompu-ci jeni.",
          "accept": [
            "Mi ave un kompu-ci jeni.",
            "Mi ave .KJ."
          ],
          "explanation": "{{kompu-ci jeni}} (personal computer, abbreviated {{.KJ.}}) follows {{ave}} (have); the indefinite article is optional."
        },
        {
          "id": "by-alphabet-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Miyo dosta kaixi rabota en Roma.}}",
          "answer": "My friend starts to work in Rome.",
          "accept": [
            "My friend begins to work in Rome.",
            "My friend starts working in Rome.",
            "My friend begins working in Rome."
          ],
          "explanation": "{{kaixi}} (start/begin) uses the diphthong {{ai}} and {{x}} = /ʃ/; {{Roma}} is capitalized as a proper noun."
        },
        {
          "id": "by-alphabet-9",
          "type": "fill",
          "prompt": "Dis es ___ en Tokio.",
          "gloss": "This is a day in Tokyo.",
          "blanks": [
            {
              "answer": "din",
              "accept": []
            }
          ],
          "explanation": "{{din}} means 'day' and fits the strict CVC syllable pattern."
        },
        {
          "id": "by-alphabet-10",
          "type": "fill",
          "prompt": "___ es kompu-ci ___.",
          "gloss": "PC is a personal computer.",
          "blanks": [
            {
              "answer": ".KJ.",
              "accept": []
            },
            {
              "answer": "jeni",
              "accept": []
            }
          ],
          "explanation": "Acronyms take uppercase letters between two periods ({{.KJ.}}), standing for {{kompu-ci jeni}}."
        }
      ]
    },
    {
      "id": "by-nouns",
      "area": "foundations",
      "title": "Nouns, plural ni & gender",
      "blurb": "Bare nouns with no articles, plural marking with {{ni}}, and semantic gender via {{lelaki}}, {{femi}}, and kinship roots.",
      "refs": [
        "Grammar Ch. 2 (Morphology: Nouns)",
        "Grammar Ch. 3 (Syntax: Articles)"
      ],
      "notes": [
        "Baseyu has no mandatory definite or indefinite articles: a bare noun like {{kat}} can mean 'cat', 'a cat', or 'the cat' from context. Use {{un}} (one) or {{dis}}/{{dat}} (this/that) only when emphasis is desired.",
        "Form the plural by placing the particle {{ni}} immediately before the noun: {{kat}} (cat) → {{ni kat}} (cats), {{kitab}} (book) → {{ni kitab}} (books).",
        "Baseyu has no grammatical gender; neutral nouns such as {{esposu}} (spouse) and {{neti}} (grandchild) cover both males and females.",
        "To specify biological sex, place {{lelaki}} (male) or {{femi}} (female) after the noun: {{uma lelaki}} (stallion), {{uma femi}} (mare). A few kinship nouns have separate roots: {{mader}}/{{pater}}, {{doter}}/{{zon}}, {{tante}}/{{onkel}}."
      ],
      "examples": [
        [
          "kat, ni kat",
          "a cat / the cat; cats / the cats"
        ],
        [
          "Mi ave un ide.",
          "I have an idea (using un for optional indefinite emphasis)."
        ],
        [
          "uma lelaki, uma femi",
          "a male horse (stallion), a female horse (mare)"
        ],
        [
          "Miyo mader i miyo pater ju en kijiji ko miyo tante i onkel.",
          "My mother and my father live in the village with my aunt and uncle."
        ]
      ],
      "exercises": [
        {
          "id": "by-nouns-1",
          "type": "mcq",
          "prompt": "How do you form the plural of {{kitab}} (book) in Baseyu?",
          "options": [
            "{{kitab ni}}",
            "{{ni kitab}}",
            "{{kitab-ni}}",
            "{{un kitab}}",
            "{{di kitab}}"
          ],
          "correct": 1,
          "explanation": "The plural particle {{ni}} stands as a separate word before the noun: {{ni kitab}} (books).",
          "passage": null
        },
        {
          "id": "by-nouns-2",
          "type": "mcq",
          "prompt": "Which phrase correctly expresses 'a female horse' (mare) using Baseyu's gender modifier?",
          "options": [
            "{{femi uma}}",
            "{{uma-femi}}",
            "{{ni uma femi}}",
            "{{uma femi}}",
            "{{uma lelaki}}"
          ],
          "correct": 3,
          "explanation": "The gender modifiers {{lelaki}} (male) and {{femi}} (female) follow the noun as adjectives: {{uma femi}} (mare).",
          "passage": null
        },
        {
          "id": "by-nouns-3",
          "type": "mcq",
          "prompt": "What animals do the speaker's aunt and uncle keep, and what colors are they?",
          "options": [
            "They have two horses: a black stallion and a white mare.",
            "They have two horses: a white stallion and a black mare.",
            "They have two cats: a black male cat and a white female cat.",
            "They have one horse and one dog on their farm.",
            "They have two mares, both of which are white."
          ],
          "correct": 0,
          "explanation": "{{tante}} is aunt, {{onkel}} is uncle, {{uma lelaki}} is male horse (stallion, {{itam}} = black), and {{uma femi}} is female horse (mare, {{puti}} = white).",
          "passage": "Miyo tante i onkel ave dua uma. Uma lelaki es itam i uma femi es puti."
        },
        {
          "id": "by-nouns-4",
          "type": "mcq",
          "prompt": "Who enjoys watching cats in the garden every morning?",
          "options": [
            "The speaker's mother and father watch one cat every morning.",
            "The speaker's aunt and uncle feed cats in the park.",
            "The speaker's spouse watches dogs in the garden every evening.",
            "The speaker's grandchildren play with birds in the morning.",
            "The speaker's daughter and son like cats and see them in the garden every morning."
          ],
          "correct": 4,
          "explanation": "{{doter}} (daughter) and {{zon}} (son) like {{ni kat}} (cats) and see them in the garden ({{en jardin}}) every morning ({{mai suba}}).",
          "passage": "Miyo doter i miyo zon suki ni kat. Hum viza ni kat en jardin mai suba."
        },
        {
          "id": "by-nouns-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"My mother reads books.\"",
          "answer": "Miyo mader baca ni kitab.",
          "accept": [
            "Mader de mi baca ni kitab."
          ],
          "explanation": "{{mader}} is mother, {{baca}} is read, and {{ni kitab}} marks the plural 'books'."
        },
        {
          "id": "by-nouns-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Miyo pater ave un embua lelaki.}}",
          "answer": "My father has a male dog.",
          "accept": [
            "My father has one male dog."
          ],
          "explanation": "{{pater}} is father, {{un}} emphasizes 'a/one', and {{embua lelaki}} specifies a male dog."
        },
        {
          "id": "by-nouns-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"The spouse loves the grandchild.\"",
          "answer": "Esposu ai neti.",
          "accept": [
            "Dis esposu ai neti.",
            "Dat esposu ai neti."
          ],
          "explanation": "Both {{esposu}} (spouse) and {{neti}} (grandchild) are gender-neutral bare nouns requiring no articles."
        },
        {
          "id": "by-nouns-8",
          "type": "fill",
          "prompt": "Ta viza ___ tori en puno.",
          "gloss": "She sees birds in the tree.",
          "blanks": [
            {
              "answer": "ni",
              "accept": []
            }
          ],
          "explanation": "Place the plural particle {{ni}} before {{tori}} to form 'birds'."
        },
        {
          "id": "by-nouns-9",
          "type": "fill",
          "prompt": "Dis uma ___ pau rapidamo.",
          "gloss": "This female horse runs quickly.",
          "blanks": [
            {
              "answer": "femi",
              "accept": []
            }
          ],
          "explanation": "Postpose {{femi}} after {{uma}} to specify a female horse (mare)."
        },
        {
          "id": "by-nouns-10",
          "type": "fill",
          "prompt": "Miyo ___ i miyo ___ ju en doma dai.",
          "gloss": "My daughter and my son live in a big house.",
          "blanks": [
            {
              "answer": "doter",
              "accept": []
            },
            {
              "answer": "zon",
              "accept": []
            }
          ],
          "explanation": "{{doter}} (daughter) and {{zon}} (son) are distinct gendered kinship roots in Baseyu."
        }
      ]
    },
    {
      "id": "by-pronouns",
      "area": "foundations",
      "title": "Pronouns, possession & reflexives",
      "blurb": "The seven personal pronouns, two ways to show possession ({{miyo}} vs {{de mi}}), and hyphenated {{-se}} reflexives.",
      "refs": [
        "Grammar Ch. 4 (Pronouns)",
        "Grammar Ch. 3 (Syntax: Possessives)"
      ],
      "notes": [
        "Baseyu's seven personal pronouns never change between subject and object position: {{mi}} (I/me), {{tu}} (you sg.), {{ta}} (he/she/him/her), {{nos}} (we/us), {{vos}} (you pl.), {{hum}} (they/them), and {{ito}} (it).",
        "Possessive pronouns stand before the noun: {{miyo}} (my), {{tuyo}} (your sg.), {{tayo}} (his/her), {{noso}} (our), {{voso}} (your pl.), {{humo}} (their), and {{itoyo}} (its).",
        "You can equally show possession after the noun with the preposition {{de}}: {{miyo pater}} and {{pater de mi}} both mean 'my father'.",
        "Reflexive pronouns attach {{-se}} with a hyphen: {{mi-se}}, {{tu-se}}, {{ta-se}}, {{nos-se}}, {{vos-se}}, {{hum-se}}, {{ito-se}}, and {{jen-se}} (oneself)."
      ],
      "examples": [
        [
          "Ta viza mi, i mi viza ta.",
          "He/She sees me, and I see him/her."
        ],
        [
          "Dis es miyo pater. Dis es pater de mi.",
          "This is my father. (Both pre-nominal and de-phrase possessives.)"
        ],
        [
          "Humo doma es karib nadi, i itoyo dor es bilu.",
          "Their house is near the river, and its door is blue."
        ],
        [
          "Mi viza mi-se en aina, i ta aide ta-se.",
          "I see myself in the mirror, and she helps herself."
        ]
      ],
      "exercises": [
        {
          "id": "by-pronouns-1",
          "type": "mcq",
          "prompt": "Which possessive pronoun means 'their' in Baseyu?",
          "options": [
            "{{noso}}",
            "{{voso}}",
            "{{humo}}",
            "{{tayo}}",
            "{{itoyo}}"
          ],
          "correct": 2,
          "explanation": "{{hum}} (they/them) corresponds to the possessive {{humo}} (their). {{noso}} is our, {{voso}} is your (pl.), {{tayo}} is his/her, and {{itoyo}} is its.",
          "passage": null
        },
        {
          "id": "by-pronouns-2",
          "type": "mcq",
          "prompt": "Which hyphenated reflexive pronoun means 'ourselves'?",
          "options": [
            "{{nos-se}}",
            "{{vos-se}}",
            "{{hum-se}}",
            "{{noso-se}}",
            "{{mi-se}}"
          ],
          "correct": 0,
          "explanation": "Attach {{-se}} directly to the personal pronoun: {{nos}} → {{nos-se}} (ourselves).",
          "passage": null
        },
        {
          "id": "by-pronouns-3",
          "type": "mcq",
          "prompt": "According to the passage, who visits whose house every week?",
          "options": [
            "You all visit our house every week, we cook tasty food for you, and you bring apple juice for us.",
            "They visit our house every week, they cook tasty food for us, and we bring fresh fruit for them.",
            "We visit their house every week, we cook warm soup for them, and they bring apple juice for us.",
            "We visit your (plural) house every week, you cook tasty food for us, and we bring apple juice for you.",
            "I visit your (singular) house every week, you cook dinner for me, and I bring apple juice for you."
          ],
          "correct": 3,
          "explanation": "{{nos}} (we) visits {{voso doma}} (your pl. house); {{vos}} (you pl.) cooks for {{nos}} (us), and {{nos}} brings {{apel-jus}} for {{vos}}.",
          "passage": "Nos tembele voso doma mai wik. Vos kuzin kana savori pora nos, i nos porta apel-jus pora vos."
        },
        {
          "id": "by-pronouns-4",
          "type": "mcq",
          "prompt": "Who is the warm soup cooked for, and what does {{itoyo}} refer to?",
          "options": [
            "He cooks the soup for his friend, and {{itoyo}} refers to his friend's kitchen.",
            "He cooks the soup for himself, and {{itoyo}} refers to the soup's aroma.",
            "They cook the soup for themselves, and {{itoyo}} refers to the table.",
            "She cooks the soup for us, and {{itoyo}} refers to her house.",
            "He buys the soup for himself, and {{itoyo}} refers to the store."
          ],
          "correct": 1,
          "explanation": "{{pora ta-se}} means 'for himself/herself', and {{itoyo aroma}} ('its aroma') refers back to {{sup goram}} (the warm soup).",
          "passage": "Ta kuzin sup goram pora ta-se. Itoyo aroma es bon, dan ta na kula ito alan."
        },
        {
          "id": "by-pronouns-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"They know our friend.\"",
          "answer": "Hum jana noso dosta.",
          "accept": [
            "Hum jana dosta de nos."
          ],
          "explanation": "{{hum}} is 'they', {{jana}} is 'know', and 'our friend' can be {{noso dosta}} or {{dosta de nos}}."
        },
        {
          "id": "by-pronouns-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Dis es kitab de tu.}}",
          "answer": "This is your book.",
          "accept": [
            "This is a book of yours."
          ],
          "explanation": "Post-nominal {{de tu}} expresses possession identically to pre-nominal {{tuyo}}."
        },
        {
          "id": "by-pronouns-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"She sees herself in the mirror.\"",
          "answer": "Ta viza ta-se en aina.",
          "accept": [],
          "explanation": "Use {{ta}} for 'she' and the reflexive {{ta-se}} for 'herself' after {{viza}} (see)."
        },
        {
          "id": "by-pronouns-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Hum aide hum-se, i vos viza ito.}}",
          "answer": "They help themselves, and you see it.",
          "accept": [
            "They help themselves, and you all see it."
          ],
          "explanation": "{{hum-se}} is 'themselves', {{vos}} is plural 'you', and {{ito}} is 'it'."
        },
        {
          "id": "by-pronouns-9",
          "type": "fill",
          "prompt": "Dis kat suki ___ kana.",
          "gloss": "This cat likes its food.",
          "blanks": [
            {
              "answer": "itoyo",
              "accept": []
            }
          ],
          "explanation": "{{itoyo}} is the possessive form of {{ito}} (it), meaning 'its'."
        },
        {
          "id": "by-pronouns-10",
          "type": "fill",
          "prompt": "Mi alim ___ Baseyu, i tu baca kitab ___ mi.",
          "gloss": "I teach myself Baseyu, and you read my book.",
          "blanks": [
            {
              "answer": "mi-se",
              "accept": []
            },
            {
              "answer": "de",
              "accept": []
            }
          ],
          "explanation": "{{mi-se}} is 'myself', and {{kitab de mi}} is the post-nominal equivalent of {{miyo kitab}}."
        }
      ]
    },
    {
      "id": "by-determiners",
      "area": "foundations",
      "title": "Demonstratives, determiners & predeterminers",
      "blurb": "Demonstratives ({{dis}}, {{dat}}), core quantifiers ({{anik}}, {{poku}}, {{badi}}, {{ayi}}, {{mai}}, {{kada}}, {{adero}}), and predeterminers ({{ala}}, {{uba}}).",
      "refs": [
        "Grammar Ch. 3 (Syntax: Determiners, Predeterminers, Demonstratives)"
      ],
      "notes": [
        "Demonstratives precede the noun: {{dis}} (this/these, near) and {{dat}} (that/those, far). Insert {{ni}} before the noun for explicit plurals: {{dis ni kitab}} (these books), {{dat ni anak}} (those children).",
        "Core determiners and quantifiers also precede the noun: {{anik}} (many/much), {{poku}} (few/a little), {{badi}} (some), {{ayi}} (any), {{mai}} (every), {{kada}} (each), and {{adero}} (other/another).",
        "Baseyu's two predeterminers — {{ala}} (all) and {{uba}} (both) — MUST come before any other determiner, demonstrative, or possessive: {{uba dis ome}} (both of these men), {{ala miyo dosta}} (all my friends).",
        "Placing a possessive or demonstrative ahead of {{ala}} or {{uba}} violates Baseyu noun-phrase word order."
      ],
      "examples": [
        [
          "Mi suki dis kitab, dan mi na suki dat kitab.",
          "I like this book, but I do not like that book."
        ],
        [
          "Dis ni wan-wu es miyo favori, i dat ni tori es ruidoyi.",
          "These toys are my favorite, and those birds are noisy."
        ],
        [
          "Mi jana poku nas, dan nos na ave anik tem.",
          "I know a few people, and we do not have much time."
        ],
        [
          "Uba dis ome es jino, i ala miyo dosta ju en dis xi.",
          "Both of these men are intelligent, and all my friends live in this city."
        ]
      ],
      "exercises": [
        {
          "id": "by-determiners-1",
          "type": "mcq",
          "prompt": "Which phrase correctly orders the predeterminer {{ala}} (all) with the possessive {{miyo}} (my)?",
          "options": [
            "{{miyo ala dosta}}",
            "{{dosta ala miyo}}",
            "{{miyo dosta ala}}",
            "{{ala dosta miyo}}",
            "{{ala miyo dosta}}"
          ],
          "correct": 4,
          "explanation": "Predeterminers ({{ala}}, {{uba}}) always come first, before possessives and demonstratives: {{ala miyo dosta}}.",
          "passage": null
        },
        {
          "id": "by-determiners-2",
          "type": "mcq",
          "prompt": "Which Baseyu determiner means 'other' or 'different'?",
          "options": [
            "{{badi}}",
            "{{adero}}",
            "{{kada}}",
            "{{ayi}}",
            "{{poku}}"
          ],
          "correct": 1,
          "explanation": "{{adero}} means 'other, different'; {{badi}} is some, {{kada}} is each, {{ayi}} is any, and {{poku}} is few/a little.",
          "passage": null
        },
        {
          "id": "by-determiners-3",
          "type": "mcq",
          "prompt": "How do you express the plural demonstrative phrase 'those houses' in Baseyu?",
          "options": [
            "{{dis ni doma}}",
            "{{ni dat doma}}",
            "{{dat ni doma}}",
            "{{dat doma ni}}",
            "{{ala dat doma}}"
          ],
          "correct": 2,
          "explanation": "Place the demonstrative ({{dat}}) before the plural particle {{ni}} and the noun: {{dat ni doma}} (those houses).",
          "passage": null
        },
        {
          "id": "by-determiners-4",
          "type": "mcq",
          "prompt": "What problem does the speaker face with the two books described here?",
          "options": [
            "Both books are good and have many pages, yet the speaker has little time this week.",
            "Neither book is good, and the speaker has too much free time this week.",
            "Only one book has many pages, and the speaker lost it last week.",
            "Every book in the store is expensive, so the speaker cannot buy either one.",
            "The speaker already finished both books because each has only a few pages."
          ],
          "correct": 0,
          "explanation": "{{uba dis kitab}} is 'both of these books', {{kada kitab ave anik paji}} means 'each book has many pages', and {{poku tem}} means 'little time'.",
          "passage": "Uba dis kitab es bon. Kada kitab ave anik paji, dan mi ave poku tem dis wik."
        },
        {
          "id": "by-determiners-5",
          "type": "mcq",
          "prompt": "How did the guests contribute to the party in this passage?",
          "options": [
            "Only a few friends came, and nobody brought food or music.",
            "Every friend brought both food and music to the party.",
            "Both of the speaker's friends bought food at the store.",
            "All of their friends came; some people brought food and other people brought music.",
            "Other people came without any invitation and played loud music."
          ],
          "correct": 3,
          "explanation": "{{ala noso dosta}} = all our friends; {{badi nas}} = some people; {{adero nas}} = other people.",
          "passage": "Ala noso dosta da komen a festa. Badi nas da porta kana, i adero nas da porta muzik."
        },
        {
          "id": "by-determiners-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"Both of these books are new.\"",
          "answer": "Uba dis kitab es nu.",
          "accept": [
            "Uba dis ni kitab es nu."
          ],
          "explanation": "Put the predeterminer {{uba}} (both) ahead of the demonstrative {{dis}} (these), and postpose the adjective {{nu}} after {{es}}."
        },
        {
          "id": "by-determiners-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi na ave ayi moneta en bak-sak.}}",
          "answer": "I do not have any money in the backpack.",
          "accept": [
            "I have no money in the backpack."
          ],
          "explanation": "{{na ave}} negates 'have', and {{ayi moneta}} means 'any money'."
        },
        {
          "id": "by-determiners-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"Every child likes some fruit.\"",
          "answer": "Mai anak suki badi gua.",
          "accept": [
            "Kada anak suki badi gua."
          ],
          "explanation": "{{mai}} (every) or {{kada}} (each) precedes {{anak}}, and {{badi}} (some) precedes {{gua}} (fruit)."
        },
        {
          "id": "by-determiners-9",
          "type": "fill",
          "prompt": "___ miyo dosta ju en Xikago.",
          "gloss": "All my friends live in Chicago.",
          "blanks": [
            {
              "answer": "Ala",
              "accept": []
            }
          ],
          "explanation": "The predeterminer {{ala}} (all) must precede the possessive {{miyo}}."
        },
        {
          "id": "by-determiners-10",
          "type": "fill",
          "prompt": "Ta baca ___ kitab, dan ta na ave ___ tem.",
          "gloss": "He reads every book, but he does not have much time.",
          "blanks": [
            {
              "answer": "mai",
              "accept": [
                "kada"
              ]
            },
            {
              "answer": "anik",
              "accept": []
            }
          ],
          "explanation": "{{mai}} (every) precedes {{kitab}}, and {{anik}} (much/many) precedes {{tem}} (time)."
        }
      ]
    },
    {
      "id": "by-numbers",
      "area": "foundations",
      "title": "Numbers, compounds & ordinals",
      "blurb": "Cardinals from {{zero}} to {{bilon}}, hyphenated compounds, dropping {{ni}} after numerals, and post-nominal {{di}} ordinals.",
      "refs": [
        "Grammar Ch. 11 (Numbers)",
        "Grammar Ch. 3 (Syntax: Cardinal Numbers)"
      ],
      "notes": [
        "Baseyu's base cardinals are {{zero}} (0), {{un}} (1), {{dua}} (2), {{san}} (3), {{epat}} (4), {{lima}} (5), {{sis}} (6), {{saba}} (7), {{ata}} (8), {{tisa}} (9), {{das}} (10), {{sat}} (100), {{elfu}} (1,000), {{milon}} (1,000,000), and {{bilon}} (1,000,000,000).",
        "Form compound numbers by linking every component with hyphens: {{das-un}} (11), {{dua-das}} (20), {{dua-sat-epat-das-dua}} (242), {{lima-elfu-saba-sat-san}} (5,703).",
        "Cardinal numbers precede the noun as quantifiers. When the number is greater than one, omit the plural particle {{ni}}: write {{dua doma}} (two houses) and {{saba embua}} (seven dogs), never 'dua ni doma'.",
        "Form ordinal numbers after the noun using the particle {{di}} followed by the cardinal: {{kitab di un}} (first book), {{paji di lima}} (fifth page)."
      ],
      "examples": [
        [
          "zero, un, dua, san, epat, lima, sis, saba, ata, tisa, das",
          "0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10"
        ],
        [
          "das-dua, san-das, dua-sat-epat-das-dua",
          "12, 30, 242 — every compound numeral joins parts with hyphens."
        ],
        [
          "Ta malik saba embua i dua doma.",
          "She owns seven dogs and two houses (no ni after numerals)."
        ],
        [
          "Mi baca kitab di un, dan tu baca paji di lima.",
          "I read the first book, and you read the fifth page."
        ]
      ],
      "exercises": [
        {
          "id": "by-numbers-1",
          "type": "mcq",
          "prompt": "How is the compound number 242 written in Baseyu?",
          "options": [
            "{{dua-das-epat-sat-dua}}",
            "{{dua sat epat das dua}}",
            "{{dua-sat-epat-das-dua}}",
            "{{epat-sat-dua-das-dua}}",
            "{{dua-sat-das-epat-dua}}"
          ],
          "correct": 2,
          "explanation": "Compound numerals are hyphenated from largest place value to smallest: {{dua-sat}} (200) + {{epat-das}} (40) + {{dua}} (2) = {{dua-sat-epat-das-dua}}.",
          "passage": null
        },
        {
          "id": "by-numbers-2",
          "type": "mcq",
          "prompt": "Which phrase correctly translates 'five houses' without breaking Baseyu's numeral-plural rule?",
          "options": [
            "{{lima doma}}",
            "{{lima ni doma}}",
            "{{ni lima doma}}",
            "{{doma di lima}}",
            "{{lima-doma}}"
          ],
          "correct": 0,
          "explanation": "After any cardinal number greater than one, omit {{ni}}: {{lima doma}} (five houses). {{doma di lima}} means 'the fifth house'.",
          "passage": null
        },
        {
          "id": "by-numbers-3",
          "type": "mcq",
          "prompt": "Which book and which room is the class using in this passage?",
          "options": [
            "They are reading the fourth book in the thirtieth room.",
            "They are reading two books in six different rooms.",
            "They are reading the first book in the fourth room.",
            "They are reading the sixth book in the second room.",
            "They are reading the second book in the sixth room."
          ],
          "correct": 4,
          "explanation": "{{kitab di dua}} is 'the second book' and {{sala di sis}} is 'the sixth room' (room 6).",
          "passage": "En dis eskula hanak san-das talib i epat alimajia. Nos zai baca kitab di dua en sala di sis."
        },
        {
          "id": "by-numbers-4",
          "type": "mcq",
          "prompt": "How many apples did she buy, and what was the total price of all the fruit?",
          "options": [
            "She bought nine apples, and all the fruit cost twenty dollars.",
            "She bought eight apples, and all the fruit cost twelve dollars.",
            "She bought seven apples, and all the fruit cost eleven dollars.",
            "She bought eight apples, and all the fruit cost twenty-two dollars.",
            "She bought six apples, and all the fruit cost ten dollars."
          ],
          "correct": 1,
          "explanation": "{{ata apel}} is eight apples, {{tisa banana}} is nine bananas, and {{das-dua dolaru}} is twelve dollars.",
          "passage": "Ta da bili ata apel i tisa banana a bazar. Kima de ala gua da es das-dua dolaru."
        },
        {
          "id": "by-numbers-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"She owns seven dogs.\"",
          "answer": "Ta malik saba embua.",
          "accept": [
            "Ta ave saba embua."
          ],
          "explanation": "{{malik}} means 'own', {{saba}} is 'seven', and {{ni}} is omitted after the numeral."
        },
        {
          "id": "by-numbers-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Dis es din di san en Tokio.}}",
          "answer": "This is the third day in Tokyo.",
          "accept": [],
          "explanation": "{{din di san}} places {{di}} + cardinal after the noun to form the ordinal 'third day'."
        },
        {
          "id": "by-numbers-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"I have twelve books and one pen.\"",
          "answer": "Mi ave das-dua kitab i un kalam.",
          "accept": [],
          "explanation": "Twelve is hyphenated {{das-dua}}, and {{kitab}} takes no {{ni}} after the numeral."
        },
        {
          "id": "by-numbers-8",
          "type": "fill",
          "prompt": "Nos baca paji ___ tisa.",
          "gloss": "We read the ninth page.",
          "blanks": [
            {
              "answer": "di",
              "accept": []
            }
          ],
          "explanation": "Place the ordinal particle {{di}} between the noun ({{paji}}) and the number ({{tisa}})."
        },
        {
          "id": "by-numbers-9",
          "type": "fill",
          "prompt": "En dis xi hanak ___ doma.",
          "gloss": "In this city there are a thousand houses.",
          "blanks": [
            {
              "answer": "elfu",
              "accept": []
            }
          ],
          "explanation": "{{elfu}} means 'thousand', and no {{ni}} is added before {{doma}}."
        },
        {
          "id": "by-numbers-10",
          "type": "fill",
          "prompt": "Ta bili ___ tiket pora tiren di ___.",
          "gloss": "He buys four tickets for the first train.",
          "blanks": [
            {
              "answer": "epat",
              "accept": []
            },
            {
              "answer": "un",
              "accept": []
            }
          ],
          "explanation": "{{epat}} is 'four' (cardinal before {{tiket}}), and {{di un}} is 'first' (ordinal after {{tiren}})."
        }
      ]
    },
    {
      "id": "by-compounds",
      "area": "foundations",
      "title": "Zero-conversion & Modifier-Head compounds",
      "blurb": "Using roots flexibly as nouns or verbs without affixes, hyphenated Modifier–Head compounds, and {{es}} vs {{hanak}}.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Verbing and Nominalization)",
        "Grammar Ch. 3 (Syntax: Compound Words)"
      ],
      "notes": [
        "Most Baseyu roots allow zero-conversion between noun and verb without adding any affix: {{ai}} is both 'to love' and 'love', and {{rabota}} is both 'to work' and 'work/job'.",
        "Baseyu compounds follow a strict Modifier–Head order joined by a hyphen: the first element describes the second (the semantic head). Thus {{kuzin-kitab}} is a cookbook (a book for cooking), {{bak-sak}} is a backpack, and {{bus-jan}} is a bus station.",
        "Always identify the final element as the core category: {{apel-puno}} is a kind of tree (apple tree), while {{apel-jus}} is a kind of juice (apple juice).",
        "Distinguish the linking copula {{es}} ('is/am/are') from existential {{hanak}} ('there is / there are'): {{Dis es bus-jan}} (This is a bus station) vs {{Hanak bus-jan karib aki}} (There is a bus station near here)."
      ],
      "examples": [
        [
          "Mi ai miyo famile, i nos ave ai amik pora muzik.",
          "I love my family, and we have a deep love for music."
        ],
        [
          "Ta rabota a dukan, dan tayo rabota es konani.",
          "She works at the store, and her work is difficult."
        ],
        [
          "Miyo kuzin-kitab es en bak-sak, i nos iku a bus-jan.",
          "My cookbook is in the backpack, and we go to the bus station."
        ],
        [
          "Hanak anik kitab en kitab-gan.",
          "There are many books in the library."
        ]
      ],
      "exercises": [
        {
          "id": "by-compounds-1",
          "type": "mcq",
          "prompt": "Following Baseyu's Modifier–Head compound rule, what does {{kuzin-kitab}} mean?",
          "options": [
            "kitchen table",
            "recipe writer",
            "book kitchen",
            "cookbook",
            "library room"
          ],
          "correct": 3,
          "explanation": "The second element ({{kitab}}, book) is the head and {{kuzin}} (cook) modifies it, yielding 'cookbook'.",
          "passage": null
        },
        {
          "id": "by-compounds-2",
          "type": "mcq",
          "prompt": "Which verb specifically introduces existence ('there is / there are') rather than equating a subject with a predicate?",
          "options": [
            "{{es}}",
            "{{hanak}}",
            "{{ave}}",
            "{{malik}}",
            "{{fa}}"
          ],
          "correct": 1,
          "explanation": "{{hanak}} means 'there is / there are', whereas {{es}} is the copula ('is/am/are') and {{ave}}/{{malik}} express possession.",
          "passage": null
        },
        {
          "id": "by-compounds-3",
          "type": "mcq",
          "prompt": "How does the word {{rabota}} function in the two sentences of this passage?",
          "options": [
            "It functions as an adjective ('working') in the first sentence and as a preposition in the second sentence.",
            "It functions as a noun in both sentences, shifting in meaning from 'kitchen' to 'morning shift' by context.",
            "It functions as a verb ('works') in the first sentence and as a noun ('work/job') in the second via zero-conversion.",
            "It functions as a noun ('job') in the first sentence and as an imperative verb ('work!') in the second sentence.",
            "It functions as a compound modifier attached to {{kuzin-sala}} first and as a possessive pronoun in the second."
          ],
          "correct": 2,
          "explanation": "In {{Miyo birada rabota}}, {{rabota}} is the verb 'works'; in {{tayo rabota kaixi}}, preceded by {{tayo}}, it is the noun 'his work'.",
          "passage": "Miyo birada rabota en kuzin-sala. Tayo rabota kaixi fi suba, i ta uso kuzin-kitab mai din."
        },
        {
          "id": "by-compounds-4",
          "type": "mcq",
          "prompt": "What is near the speaker's home, and what items are inside the backpack?",
          "options": [
            "There is a train station near their house, and the backpack holds a map, a ticket, and apple juice.",
            "There is a bus station inside their house, and the backpack holds an apple tree.",
            "There is a library near the train station, and the backpack is empty.",
            "There is a store near their house, and the backpack holds a cookbook and a pen.",
            "There is a train station far from their house, and the backpack holds two maps."
          ],
          "correct": 0,
          "explanation": "{{Hanak un tiren-jan}} = there is a train station; {{en bak-sak de mi}} = in my backpack ({{mapa}}, {{tiket}}, {{apel-jus}}).",
          "passage": "Hanak un tiren-jan karib noso doma. En bak-sak de mi hanak mapa, tiket, i apel-jus."
        },
        {
          "id": "by-compounds-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"There is a bus station near the school.\"",
          "answer": "Hanak bus-jan karib eskula.",
          "accept": [
            "Hanak un bus-jan karib eskula."
          ],
          "explanation": "Use existential {{hanak}} (there is) with the Modifier–Head compound {{bus-jan}} (bus station)."
        },
        {
          "id": "by-compounds-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Nos uba ave ai pora muzik.}}",
          "answer": "We both have love for music.",
          "accept": [
            "Both of us have love for music."
          ],
          "explanation": "Here {{ai}} is zero-converted to the noun 'love' after {{ave}} (have)."
        },
        {
          "id": "by-compounds-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Miyo apel-jus es en kuzin-sala.}}",
          "answer": "My apple juice is in the kitchen.",
          "accept": [],
          "explanation": "Both {{apel-jus}} (apple juice) and {{kuzin-sala}} (kitchen) follow Modifier–Head order, linked by the copula {{es}}."
        },
        {
          "id": "by-compounds-8",
          "type": "fill",
          "prompt": "___ dua apel-puno en noso jardin.",
          "gloss": "There are two apple trees in our garden.",
          "blanks": [
            {
              "answer": "Hanak",
              "accept": []
            }
          ],
          "explanation": "Use {{Hanak}} (there is / there are) to assert existence in a location."
        },
        {
          "id": "by-compounds-9",
          "type": "fill",
          "prompt": "Dis ___ es nu, i ito ave anik paji.",
          "gloss": "This cookbook is new, and it has many pages.",
          "blanks": [
            {
              "answer": "kuzin-kitab",
              "accept": []
            }
          ],
          "explanation": "Modifier {{kuzin}} (cook) + head {{kitab}} (book) forms {{kuzin-kitab}} (cookbook)."
        },
        {
          "id": "by-compounds-10",
          "type": "fill",
          "prompt": "Miyo sister ___ a eskula, dan tayo ___ es furahayi.",
          "gloss": "My sister works at the school, and her work is fun.",
          "blanks": [
            {
              "answer": "rabota",
              "accept": []
            },
            {
              "answer": "rabota",
              "accept": []
            }
          ],
          "explanation": "Zero-conversion lets {{rabota}} serve first as a verb ('works') and then as a noun ('work')."
        }
      ]
    },
    {
      "id": "chal-foundations",
      "area": "foundations",
      "title": "Challenge: Foundations & Sounds",
      "blurb": "Capstone practice integrating Baseyu's alphabet, bare nouns, pronouns, determiners, numbers, zero-conversion, and compounds.",
      "refs": [
        "Grammar Ch. 1–4, 6, 11, 13"
      ],
      "notes": [
        "Combine every Foundations rule in full sentences: bare nouns, {{ni}} for plural (dropped after numerals > 1), postposed {{lelaki}}/{{femi}}, and distinct kinship roots.",
        "Keep noun phrases ordered tightly: predeterminer ({{ala}}/{{uba}}) → determiner/possessive ({{dis}}, {{dat}}, {{miyo}}) → optional {{ni}} → noun → post-nominal modifiers ({{di un}}, {{lelaki}}/{{femi}}).",
        "Keep {{es}} (copula) distinct from {{hanak}} (there is/are), {{tayo}} interchangeable with {{de ta}}, and Modifier–Head order intact in compounds like {{tiren-jan}} and {{kuzin-kitab}}."
      ],
      "examples": [
        [
          "Ala miyo san dosta ju karib tiren-jan en Maderid.",
          "All three of my friends live near the train station in Madrid."
        ],
        [
          "Hanak lima uma femi en felda, i uma di un es puti.",
          "There are five mares in the field, and the first horse is white."
        ],
        [
          "Uba dis talib alim hum-se Baseyu ko .KJ. en kitab-gan.",
          "Both of these students teach themselves Baseyu with a PC in the library."
        ]
      ],
      "exercises": [
        {
          "id": "chal-foundations-1",
          "type": "mcq",
          "prompt": "What animals do the speaker's aunt and uncle keep in Chicago, and what do all of them enjoy eating?",
          "options": [
            "They keep two female cats and one male dog, and all of them eat bread.",
            "They keep two male cats and one female dog, and all of their animals like to eat fish.",
            "They keep one male cat and two female dogs, and only the cats eat fish.",
            "They keep three horses in Chicago, and all of them like apples.",
            "They keep two male dogs and one female cat, and none of them eat fish."
          ],
          "correct": 1,
          "explanation": "{{dua kat lelaki}} = two male cats, {{un embua femi}} = one female dog, and {{ala humo hewan suki kula pixe}} = all their animals like to eat fish.",
          "passage": "Miyo tante i onkel ju en Xikago. Hum ave dua kat lelaki i un embua femi. Ala humo hewan suki kula pixe."
        },
        {
          "id": "chal-foundations-2",
          "type": "mcq",
          "prompt": "How many pages does the cookbook have, and what is shown on the fifth page?",
          "options": [
            "It has fourteen pages, and the fifth page shows how to cook rice.",
            "It has forty pages, and the first page shows how to cook soup.",
            "It has four hundred pages, and the fifth page shows how to make apple juice.",
            "It has four pages, and the fifth page is missing.",
            "It has forty pages, and the fifth page shows how to cook soup."
          ],
          "correct": 4,
          "explanation": "{{epat-das paji}} is 40 pages; {{paji di un}} (first page) covers rice ({{ris}}), and {{paji di lima}} (fifth page) covers soup ({{sup}}).",
          "passage": "Hanak epat-das paji en dis kuzin-kitab. Paji di un dekau komu kuzin ris, i paji di lima dekau komu kuzin sup."
        },
        {
          "id": "chal-foundations-3",
          "type": "mcq",
          "prompt": "What is inside each student's backpack on the way to the bus station?",
          "options": [
            "Each backpack contains one personal computer and two Baseyu books.",
            "Each backpack contains two personal computers and one map of the bus station.",
            "One backpack holds a personal computer while the other holds two books.",
            "Each backpack contains three cookbooks and a train ticket.",
            "Neither backpack contains a computer because the students left them at school."
          ],
          "correct": 0,
          "explanation": "{{uba dis talib}} = both of these students; {{en kada bak-sak}} = in each backpack; {{un .KJ.}} = one PC; {{dua kitab de Baseyu}} = two Baseyu books.",
          "passage": "Uba dis talib porta bak-sak dai a bus-jan. En kada bak-sak hanak un .KJ. i dua kitab de Baseyu."
        },
        {
          "id": "chal-foundations-4",
          "type": "mcq",
          "prompt": "What does the passage reveal about the speaker's daughter and her interest in music?",
          "options": [
            "She teaches her brother to sing at school every morning.",
            "She dislikes singing, so she studies music at the library instead.",
            "She loves music deeply and trains herself every evening at their house.",
            "She works at a music store every afternoon with her mother.",
            "She performs with three friends every evening at the park."
          ],
          "correct": 2,
          "explanation": "{{ai}} appears first as a verb ('loves') and then as a noun ('her love for singing is big'); {{ta len ta-se mai suare}} means 'she trains herself every evening'.",
          "passage": "Miyo doter ai muzik, i tayo ai pora kanta es dai. Ta len ta-se mai suare en noso doma."
        },
        {
          "id": "chal-foundations-5",
          "type": "mcq",
          "prompt": "What is scarce and what is plentiful in the grandchild's village?",
          "options": [
            "There are many stores in the village, yet there are only a few apple trees and people rarely visit the market.",
            "There are no stores or markets at all, so people travel far away every week just to buy fresh fruit and bread.",
            "There are many apple trees and many large stores near the market, where people sell fruit only once a week.",
            "There are few stores, yet there are many apple trees and people buy fruit at the market every day.",
            "There are a few villagers who grow apples at home, while most people buy vegetables at the stores on Sundays."
          ],
          "correct": 3,
          "explanation": "{{poku dukan}} = few stores; {{anik apel-puno}} = many apple trees; {{mai din nas bili gua a bazar}} = every day people buy fruit at the market.",
          "passage": "En kijiji de noso neti hanak poku dukan, dan hanak anik apel-puno. Mai din nas bili gua a bazar."
        },
        {
          "id": "chal-foundations-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"All my friends live near the train station.\"",
          "answer": "Ala miyo dosta ju karib tiren-jan.",
          "accept": [
            "Ala dosta de mi ju karib tiren-jan."
          ],
          "explanation": "Predeterminer {{ala}} precedes possessive {{miyo}}, and {{tiren-jan}} is the Modifier–Head compound for 'train station'."
        },
        {
          "id": "chal-foundations-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"There are six apples in my backpack.\"",
          "answer": "Hanak sis apel en miyo bak-sak.",
          "accept": [
            "Hanak sis apel en bak-sak de mi."
          ],
          "explanation": "Use {{hanak}} for 'there are', omit {{ni}} after {{sis}} (six), and use the compound {{bak-sak}}."
        },
        {
          "id": "chal-foundations-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Uba dis kitab es hadia de miyo tante.}}",
          "answer": "Both of these books are gifts from my aunt.",
          "accept": [
            "Both these books are gifts from my aunt.",
            "Both of these books are a gift from my aunt."
          ],
          "explanation": "{{uba dis kitab}} = both of these books; {{hadia de miyo tante}} = gift(s) from my aunt."
        },
        {
          "id": "chal-foundations-9",
          "type": "fill",
          "prompt": "Miyo zon baca kitab ___ dua, i ta aide ___ en eskula.",
          "gloss": "My son reads the second book, and he helps himself at school.",
          "blanks": [
            {
              "answer": "di",
              "accept": []
            },
            {
              "answer": "ta-se",
              "accept": []
            }
          ],
          "explanation": "Post-nominal {{di dua}} forms 'second', and {{ta-se}} is the reflexive 'himself'."
        },
        {
          "id": "chal-foundations-10",
          "type": "fill",
          "prompt": "___ dis ni tori es sundari, i ___ lima puno en parke.",
          "gloss": "All these birds are beautiful, and there are five trees in the park.",
          "blanks": [
            {
              "answer": "Ala",
              "accept": []
            },
            {
              "answer": "hanak",
              "accept": []
            }
          ],
          "explanation": "Predeterminer {{Ala}} precedes {{dis ni tori}}, and existential {{hanak}} introduces {{lima puno}} (without {{ni}})."
        }
      ]
    },
    {
      "id": "by-svo",
      "area": "syntax",
      "title": "Strict SVO order & copula es",
      "blurb": "Rigid Subject–Verb–Object word order, transitive vs intransitive motion verbs, and linking {{es}} vs existential {{hanak}}.",
      "refs": [
        "Grammar Ch. 3 (Syntax: Word Order)",
        "Grammar Ch. 6 (Verbs: Transitive and Intransitive)"
      ],
      "notes": [
        "Baseyu enforces strict Subject–Verb–Object (SVO) order. Because nouns do not inflect for case, word position alone shows who acts on whom: {{Kat kaja pixe}} (The cat catches the fish) ≠ {{Pixe kaja kat}}.",
        "Transitive verbs take their direct object right after the verb with no preposition: {{Mi baca kitab}}, {{Anak kula apel}}.",
        "Intransitive verbs stand alone ({{Mi da anda}} — I walked) or connect to destinations and companions via prepositions: {{Mi da anda a dukan}} (I walked to the store), {{Anak wan ko tayo dosta}} (The child plays with his friend).",
        "Use the copula {{es}} to equate a subject with a noun or quality ({{Miyo sister es yixa}}), and {{hanak}} to state that something exists ({{Hanak un kat an kursi}})."
      ],
      "examples": [
        [
          "Anak wan ko tayo dosta en parke.",
          "The child plays with his friend in the park."
        ],
        [
          "Mi da anda. Mi da anda a dukan.",
          "I walked. I walked to the store."
        ],
        [
          "Miyo sister es yixa en dis xi.",
          "My sister is a doctor in this city."
        ],
        [
          "Hanak un kat an kursi.",
          "There is a cat on the chair."
        ]
      ],
      "exercises": [
        {
          "id": "by-svo-1",
          "type": "mcq",
          "prompt": "Which sentence follows Baseyu's strict SVO word order to mean 'The dog sees the bird'?",
          "options": [
            "{{Embua tori viza.}}",
            "{{Embua viza tori.}}",
            "{{Viza embua tori.}}",
            "{{Tori viza embua.}}",
            "{{Tori embua viza.}}"
          ],
          "correct": 1,
          "explanation": "Subject ({{Embua}}) + Verb ({{viza}}) + Object ({{tori}}) yields {{Embua viza tori.}} Reversing subject and object reverses the meaning.",
          "passage": null
        },
        {
          "id": "by-svo-2",
          "type": "mcq",
          "prompt": "How does the intransitive verb {{anda}} (walk) properly introduce the destination {{dukan}} (store)?",
          "options": [
            "{{Mi da anda dukan.}}",
            "{{Mi dukan da anda.}}",
            "{{Mi da anda de dukan.}}",
            "{{Mi da anda a dukan.}}",
            "{{Mi da es dukan.}}"
          ],
          "correct": 3,
          "explanation": "Intransitive motion verbs like {{anda}} introduce a destination with the preposition {{a}} ('to'): {{Mi da anda a dukan.}}",
          "passage": null
        },
        {
          "id": "by-svo-3",
          "type": "mcq",
          "prompt": "Who sees whom in this short scene, and where does the bird go?",
          "options": [
            "The bird sees the cat (not vice versa), and the bird flies to a tall tree while the cat stays on the grass.",
            "The cat sees the bird first (not vice versa), and the cat climbs up the tall tree while the bird hides.",
            "Both animals see each other clearly, and the bird lands on the grass right beside the waiting cat.",
            "The cat sees and chases the bird across the grass, catching it under the branches of a tall tree.",
            "Neither animal sees the other at all, and both remain quietly on the grass near the tall tree."
          ],
          "correct": 0,
          "explanation": "SVO shows {{Tori}} (subject) sees {{kat}} (object), while {{kat na viza tori}} means the cat does not see the bird; {{vole a puno gau}} = flies to a tall tree.",
          "passage": "Tori viza kat, dan kat na viza tori. Tori vole a puno gau, i kat baki an sau."
        },
        {
          "id": "by-svo-4",
          "type": "mcq",
          "prompt": "What is the speaker's friend doing in the library right now?",
          "options": [
            "The speaker's friend is teaching many students at a desk.",
            "The speaker's friend is looking for an empty table outside the library.",
            "The speaker's friend is reading a story aloud to other students.",
            "The speaker's friend is working as a librarian near the door.",
            "The speaker's friend is a student who is writing a story at a table."
          ],
          "correct": 4,
          "explanation": "{{Hanak anik talib}} states there are many students; {{Miyo dosta es talib}} uses the copula {{es}}; {{ta eskeri kisa an meza}} is SVO 'writes a story at a table'.",
          "passage": "Hanak anik talib en kitab-gan alan. Miyo dosta es talib, i ta eskeri kisa an meza."
        },
        {
          "id": "by-svo-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"The child plays with his friend.\"",
          "answer": "Anak wan ko tayo dosta.",
          "accept": [
            "Anak wan ko dosta de ta."
          ],
          "explanation": "Strict SVO with intransitive {{wan}} (play) followed by the prepositional phrase {{ko tayo dosta}} (with his friend)."
        },
        {
          "id": "by-svo-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi da anda a parke ko miyo embua.}}",
          "answer": "I walked to the park with my dog.",
          "accept": [],
          "explanation": "{{da anda}} is past 'walked', {{a parke}} marks destination 'to the park', and {{ko miyo embua}} means 'with my dog'."
        },
        {
          "id": "by-svo-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"My aunt is a teacher.\"",
          "answer": "Miyo tante es alimajia.",
          "accept": [
            "Tante de mi es alimajia."
          ],
          "explanation": "Use the copula {{es}} to link the subject {{Miyo tante}} to the predicate noun {{alimajia}} (teacher)."
        },
        {
          "id": "by-svo-8",
          "type": "fill",
          "prompt": "Ta da iku ___ eskula fi suba.",
          "gloss": "He went to school in the morning.",
          "blanks": [
            {
              "answer": "a",
              "accept": []
            }
          ],
          "explanation": "Intransitive {{iku}} (go) takes the destination preposition {{a}} ('to')."
        },
        {
          "id": "by-svo-9",
          "type": "fill",
          "prompt": "___ dua tasa de kafe an meza.",
          "gloss": "There are two cups of coffee on the table.",
          "blanks": [
            {
              "answer": "Hanak",
              "accept": []
            }
          ],
          "explanation": "Existential {{Hanak}} introduces things present in a place ('there are')."
        },
        {
          "id": "by-svo-10",
          "type": "fill",
          "prompt": "Miyo mader ___ kuzinajia, i ta ___ sup mai suare.",
          "gloss": "My mother is a chef, and she cooks soup every evening.",
          "blanks": [
            {
              "answer": "es",
              "accept": []
            },
            {
              "answer": "kuzin",
              "accept": []
            }
          ],
          "explanation": "{{es}} links {{Miyo mader}} to {{kuzinajia}} (chef), and transitive {{kuzin}} takes the direct object {{sup}}."
        }
      ]
    },
    {
      "id": "by-adjectives",
      "area": "syntax",
      "title": "Post-nominal adjectives & reduplication",
      "blurb": "Mandatory Noun–Adjective order ({{doma nu}}), predicative adjectives with {{es}}, {{-(y)i}} adjectives, and emphatic reduplication.",
      "refs": [
        "Grammar Ch. 7 (Adjectives)"
      ],
      "notes": [
        "Attributive adjectives always follow the noun they modify (N–Adj order): {{doma nu}} (new house), {{jus goram}} (warm juice), {{puno gau}} (tall tree).",
        "Predicative adjectives follow the copula {{es}}: {{Dis jus es mui savori}} (This juice is very tasty).",
        "A productive way to form simple adjectives from nouns or verbs is the suffix {{-(y)i}} ({{-i}} after a consonant, {{-yi}} after a vowel): {{savori}} (tasty), {{buleyi}} (forgetful), {{ruidoyi}} (noisy), {{fameyi}} (hungry), {{aideyi}} (helpful).",
        "Reduplicating an adjective or noun with a hyphen creates an emphatic, dramatic adjective: {{kuxi}} (happy) → {{kuxi-kuxi}} (delighted), {{joi}} (joy) → {{joi-joi}} (overjoyed), {{dai}} (big) → {{dai-dai}} (massive)."
      ],
      "examples": [
        [
          "Nos ju en doma nu karib nadi lon.",
          "We live in a new house near a long river."
        ],
        [
          "Dis jus es mui savori, dan dat tori es ruidoyi.",
          "This juice is very tasty, and that bird is noisy."
        ],
        [
          "Ta es mui buleyi, i mi es fameyi alan.",
          "He is very forgetful, and I am hungry now."
        ],
        [
          "Anak es kuxi-kuxi ko tayo hadia, i nos es joi-joi.",
          "The child is delighted with his gift, and we are overjoyed."
        ]
      ],
      "exercises": [
        {
          "id": "by-adjectives-1",
          "type": "mcq",
          "prompt": "Which phrase follows Baseyu's mandatory N–Adj order to mean 'a new house'?",
          "options": [
            "{{nu doma}}",
            "{{es doma nu}}",
            "{{doma nu}}",
            "{{doma-nu}}",
            "{{nu es doma}}"
          ],
          "correct": 2,
          "explanation": "Attributive adjectives follow their noun as a separate word: {{doma nu}} (new house).",
          "passage": null
        },
        {
          "id": "by-adjectives-2",
          "type": "mcq",
          "prompt": "What does the hyphenated reduplication {{kuxi-kuxi}} express?",
          "options": [
            "delighted / extremely happy",
            "unhappy / sad",
            "slightly happy",
            "happily (manner adverb)",
            "happiness (abstract noun)"
          ],
          "correct": 0,
          "explanation": "Reduplicating {{kuxi}} (happy) into {{kuxi-kuxi}} intensifies it into an emphatic adjective ('delighted').",
          "passage": null
        },
        {
          "id": "by-adjectives-3",
          "type": "mcq",
          "prompt": "What happened to the friend's blue backpack in this passage?",
          "options": [
            "Because the friend needed money, he sold his blue backpack to a helpful stranger at the bus station.",
            "Because the friend's old bag broke, a helpful man gave him a brand-new blue backpack at the station.",
            "Because the friend was rushing for the bus, he forgot to pack his pen inside his blue backpack.",
            "Because the friend is very forgetful, he left his blue backpack at the bus station, and a helpful man found it.",
            "Because the helpful man was distracted, he lost his own blue backpack while waiting for the bus."
          ],
          "correct": 3,
          "explanation": "{{buleyi}} is 'forgetful', {{bak-sak bilu}} is 'blue backpack' (N–Adj), and {{ome aideyi}} is 'helpful man' ({{aide}} + {{-yi}}).",
          "passage": "Miyo dosta es mui buleyi. Ta da bule tayo bak-sak bilu a bus-jan, dan un ome aideyi da tanci ito."
        },
        {
          "id": "by-adjectives-4",
          "type": "mcq",
          "prompt": "How did the people feel before and after the chef's meal?",
          "options": [
            "They were tired before eating and remained hungry afterward.",
            "They were all hungry beforehand and became overjoyed after eating the warm soup and sweet bread.",
            "They were delighted before the meal but found the soup too cold.",
            "Only the chef was hungry, while the guests were already full.",
            "They were forgetful before dinner and sad after finishing the sweet bread."
          ],
          "correct": 1,
          "explanation": "{{fameyi}} means 'hungry', {{sup goram i pan duse}} = warm soup and sweet bread, and {{joi-joi}} means 'overjoyed'.",
          "passage": "Kuzinajia da kuzin sup goram i pan duse. Ala nas da es fameyi, i pos kula hum da es joi-joi."
        },
        {
          "id": "by-adjectives-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"This juice is very tasty.\"",
          "answer": "Dis jus es mui savori.",
          "accept": [],
          "explanation": "Use the copula {{es}} followed by the adverb {{mui}} (very) and the {{-(y)i}} adjective {{savori}} (tasty)."
        },
        {
          "id": "by-adjectives-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Dat tori ruidoyi sid an puno gau.}}",
          "answer": "That noisy bird sits on the tall tree.",
          "accept": [
            "That loud bird sits on the tall tree.",
            "That noisy bird sits on the high tree."
          ],
          "explanation": "Both {{tori ruidoyi}} (noisy bird) and {{puno gau}} (tall tree) put the adjective after the noun."
        },
        {
          "id": "by-adjectives-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"We live in a new house.\"",
          "answer": "Nos ju en doma nu.",
          "accept": [
            "Nos ju en un doma nu."
          ],
          "explanation": "Postpose {{nu}} (new) immediately after {{doma}} (house): {{doma nu}}."
        },
        {
          "id": "by-adjectives-8",
          "type": "fill",
          "prompt": "Ta es ___ ko tayo hadia nu.",
          "gloss": "She is delighted with her new gift.",
          "blanks": [
            {
              "answer": "kuxi-kuxi",
              "accept": [
                "joi-joi"
              ]
            }
          ],
          "explanation": "Reduplicating {{kuxi}} yields the emphatic adjective {{kuxi-kuxi}} (delighted)."
        },
        {
          "id": "by-adjectives-9",
          "type": "fill",
          "prompt": "Mi es ___, i mi yau kula ris goram.",
          "gloss": "I am hungry, and I want to eat warm rice.",
          "blanks": [
            {
              "answer": "fameyi",
              "accept": []
            }
          ],
          "explanation": "{{fameyi}} (hungry) is formed with the adjective suffix {{-yi}}."
        },
        {
          "id": "by-adjectives-10",
          "type": "fill",
          "prompt": "Nos viza un montan ___ i un lak ___.",
          "gloss": "We see a massive mountain and a blue lake.",
          "blanks": [
            {
              "answer": "dai-dai",
              "accept": []
            },
            {
              "answer": "bilu",
              "accept": []
            }
          ],
          "explanation": "{{dai-dai}} (massive) and {{bilu}} (blue) both follow the nouns they modify."
        }
      ]
    },
    {
      "id": "by-participles",
      "area": "syntax",
      "title": "Participle adjectives: -(a)ne & -(e)do",
      "blurb": "Active continuous participle adjectives in {{-(a)ne}} versus completed/passive past-participle adjectives in {{-(e)do}}.",
      "refs": [
        "Grammar Ch. 7 (Adjectives: Continuous & Past-Participle)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "Attach {{-(a)ne}} to a verb to form an active, continuous participle adjective ('-ing'): use {{-ane}} after a consonant ({{falikane}}, flickering; {{goramane}}, warming) and {{-ne}} after a vowel ({{volene}}, flying; {{dansene}}, dancing; {{surine}}, smiling; {{tawane}}, laughing).",
        "Attach {{-(e)do}} to a verb to form a past/passive participle adjective ('-ed'): use {{-edo}} after a consonant ({{farizedo}}, frozen; {{kuzinedo}}, cooked; {{guwanedo}}, closed) and {{-do}} after a vowel ({{lavedo}}, washed; {{podo}}, broken; {{perdedo}}, lost; {{junbido}}, prepared; {{balutedo}}, wrapped).",
        "Participle adjectives behave just like ordinary adjectives: they follow the noun ({{lumi falikane}}, flickering light; {{kana kuzinedo}}, cooked food) or stand predicatively after {{es}} ({{Miyo pitza bado es farizedo}}).",
        "On the same verb root, {{-(a)ne}} describes the doer while {{-(e)do}} describes the recipient or resulting state: {{aine}} (loving) vs {{aido}} (loved)."
      ],
      "examples": [
        [
          "Ala lumi falikane es sundari en asman.",
          "All the flickering lights are beautiful in the sky."
        ],
        [
          "Mi es fameyi, dan miyo pitza bado es farizedo.",
          "I am hungry, but my pizza is still frozen."
        ],
        [
          "Nos viza ni anak tawane i ni tori volene en parke.",
          "We see laughing children and flying birds in the park."
        ],
        [
          "Dor guwanedo es lau, dan ni tasa lavedo es an meza.",
          "The closed door is old, and the washed cups are on the table."
        ]
      ],
      "exercises": [
        {
          "id": "by-participles-1",
          "type": "mcq",
          "prompt": "Which derived participle adjective expresses a completed/passive state ('frozen') rather than an ongoing action?",
          "options": [
            "{{falikane}}",
            "{{volene}}",
            "{{tawane}}",
            "{{dansene}}",
            "{{farizedo}}"
          ],
          "correct": 4,
          "explanation": "{{-(e)do}} creates past/passive participle adjectives like {{farizedo}} (frozen), whereas {{-(a)ne}} creates continuous active adjectives like {{falikane}} and {{volene}}.",
          "passage": null
        },
        {
          "id": "by-participles-2",
          "type": "mcq",
          "prompt": "How do the participle pair {{aine}} and {{aido}} differ in meaning?",
          "options": [
            "{{aine}} marks past tense ('loved') and {{aido}} marks future ('will love')",
            "{{aine}} means 'loving' (active) and {{aido}} means 'loved' (passive)",
            "{{aine}} is a manner adverb ('lovingly') and {{aido}} is a noun ('lover')",
            "{{aine}} is the plural form ('loves') and {{aido}} is the singular form",
            "{{aine}} and {{aido}} are stylistic variants meaning 'beloved' identically"
          ],
          "correct": 1,
          "explanation": "From {{ai}} (love), {{-(a)ne}} yields active {{aine}} ('loving') and {{-(e)do}} yields passive {{aido}} ('loved').",
          "passage": null
        },
        {
          "id": "by-participles-3",
          "type": "mcq",
          "prompt": "What is ready on the big table at this party?",
          "options": [
            "Frozen pizza and unwashed cups are sitting on the big table.",
            "Amusing books and wrapped gifts are stacked on the big table.",
            "The cooked food is prepared and ready on the big table.",
            "The dancing guests are standing around an empty table.",
            "Only cold drinks are prepared on the small table."
          ],
          "correct": 2,
          "explanation": "{{Kana kuzinedo}} = cooked food, and {{es junbido an meza dai}} = is prepared/ready on the big table.",
          "passage": "En festa hanak ni jen dansene i muzik amusene. Kana kuzinedo es junbido an meza dai."
        },
        {
          "id": "by-participles-4",
          "type": "mcq",
          "prompt": "Why could the speaker not get a replacement pen right away?",
          "options": [
            "The speaker's pen is broken, and when they arrived at the store the door was closed.",
            "The speaker lost their backpack on the way to an open store.",
            "The store had only broken pens left on the shelf.",
            "The speaker closed the store door and left their new pen inside.",
            "The speaker forgot money and had to borrow a broken pen."
          ],
          "correct": 0,
          "explanation": "{{dor da es guwanedo}} = the door was closed; {{miyo kalam podo}} = my broken pen.",
          "passage": "Mi da ariva a dukan, dan dor da es guwanedo. Miyo kalam podo es en bak-sak, i mi haja kalam nu."
        },
        {
          "id": "by-participles-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"My pizza is still frozen.\"",
          "answer": "Miyo pitza bado es farizedo.",
          "accept": [
            "Pitza de mi bado es farizedo."
          ],
          "explanation": "{{bado}} (still) precedes the verb {{es}}, and the past-participle adjective {{farizedo}} (frozen) follows {{es}}."
        },
        {
          "id": "by-participles-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Tiren arivane es rapida, dan kisa aborene es lon.}}",
          "answer": "The arriving train is fast, and the boring story is long.",
          "accept": [
            "The arriving train is quick, and the boring story is long."
          ],
          "explanation": "Both {{arivane}} (arriving) and {{aborene}} (boring) are {{-(a)ne}} continuous participle adjectives following their nouns."
        },
        {
          "id": "by-participles-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi es perdedo en dis xi dai.}}",
          "answer": "I am lost in this big city.",
          "accept": [
            "I am lost in this large city."
          ],
          "explanation": "{{perdedo}} (lost) is the {{-(e)do}} past-participle adjective from {{perde}} (lose)."
        },
        {
          "id": "by-participles-8",
          "type": "fill",
          "prompt": "Ala lumi ___ es sundari en asman.",
          "gloss": "All the flickering lights are beautiful in the sky.",
          "blanks": [
            {
              "answer": "falikane",
              "accept": []
            }
          ],
          "explanation": "Continuous participle {{falikane}} (flickering) uses {{-ane}} after a consonant and follows {{lumi}}."
        },
        {
          "id": "by-participles-9",
          "type": "fill",
          "prompt": "Ni kamisa ___ es zafi i goram.",
          "gloss": "The washed shirts are clean and warm.",
          "blanks": [
            {
              "answer": "lavedo",
              "accept": []
            }
          ],
          "explanation": "Past participle {{lavedo}} (washed) comes from {{lave}} + {{-do}} and follows {{kamisa}}."
        },
        {
          "id": "by-participles-10",
          "type": "fill",
          "prompt": "Nos viza un anak ___ ko tayo hadia ___.",
          "gloss": "We see a smiling child with his wrapped gift.",
          "blanks": [
            {
              "answer": "surine",
              "accept": []
            },
            {
              "answer": "balutedo",
              "accept": []
            }
          ],
          "explanation": "{{surine}} (smiling) is an active {{-(a)ne}} participle, while {{balutedo}} (wrapped) is a passive {{-(e)do}} participle."
        }
      ]
    },
    {
      "id": "by-adverbs",
      "area": "syntax",
      "title": "Adverbs, -(e)mo & placement rules",
      "blurb": "Primary adverbs, derived {{-(e)mo}} adverbs, and Baseyu's three placement rules for adjectives, time/frequency, and manner/location.",
      "refs": [
        "Grammar Ch. 5 (Adverbs)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "High-frequency primary adverbs include {{daima}} (always), {{neva}} (never), {{yoku}} (often), {{xigero}} (soon), {{alan}} (now), {{aki}} (here), {{tam}} (there), {{mui}} (very), {{pia}} (also), {{tena}} (again), {{kuasi}} (almost), and {{bado}} (still).",
        "Derive adverbs from adjectives, nouns, or verbs with {{-(e)mo}}: {{-mo}} after a vowel ({{silensumo}}, quietly; {{rapidamo}}, quickly; {{lentamo}}, slowly; {{kanbemo}}, cheerfully) and {{-emo}} after a consonant ({{caramemo}}, extremely; {{sadikemo}}, honestly; {{amanemo}}, safely).",
        "Rule 1 (before adj/adv): Adverbs modifying an adjective or another adverb stand immediately before it: {{mui kuxi}} (very happy), {{caramemo forti}} (extremely strong), {{mui kanbemo}} (very cheerfully).",
        "Rules 2 & 3 (around verbs): Time and frequency adverbs go before the verb (and its tense markers, after modals): {{Nos daima va tanci maxak}}, {{Ta xigero va ariva}}. Adverbs of manner, location, degree, and focus go after the verb: {{Ta da anda silensumo}}, {{Mi es solomo aki}}."
      ],
      "examples": [
        [
          "Nos da es mui kuxi, i tuyo pater es caramemo forti.",
          "We were very happy, and your father is extremely strong."
        ],
        [
          "Ta xigero va ariva a luga, i nos daima rabota juntamo.",
          "He will soon arrive at the location, and we always work together."
        ],
        [
          "Ta da anda silensumo en sala.",
          "She walked quietly in the room."
        ],
        [
          "Hum da kanta mui kanbemo a festa.",
          "They sang very cheerfully at the party."
        ]
      ],
      "exercises": [
        {
          "id": "by-adverbs-1",
          "type": "mcq",
          "prompt": "Where must a Baseyu adverb be placed when it modifies an adjective such as {{forti}} (strong)?",
          "options": [
            "after both the noun and the adjective",
            "at the very end of the sentence",
            "immediately after the adjective",
            "immediately before the adjective",
            "before the subject of the sentence"
          ],
          "correct": 3,
          "explanation": "Adverbs modifying an adjective or another adverb always go directly before it: {{caramemo forti}} (extremely strong), {{mui kuxi}} (very happy).",
          "passage": null
        },
        {
          "id": "by-adverbs-2",
          "type": "mcq",
          "prompt": "Which sentence places the frequency adverb {{daima}} (always) and the manner adverb {{rapidamo}} (quickly) in their correct Baseyu slots?",
          "options": [
            "{{Ta daima pau rapidamo.}}",
            "{{Ta rapidamo pau daima.}}",
            "{{Daima rapidamo ta pau.}}",
            "{{Ta pau daima rapidamo.}}",
            "{{Ta rapidamo daima pau.}}"
          ],
          "correct": 0,
          "explanation": "Time/frequency adverbs ({{daima}}) go before the verb, whereas manner adverbs ({{rapidamo}}) go after the verb: {{Ta daima pau rapidamo.}}",
          "passage": null
        },
        {
          "id": "by-adverbs-3",
          "type": "mcq",
          "prompt": "How do you derive the adverb 'quietly' from the adjective {{silensu}} (quiet)?",
          "options": [
            "{{silensuyi}}",
            "{{silensune}}",
            "{{silensumo}}",
            "{{silensudo}}",
            "{{silensu-silensu}}"
          ],
          "correct": 2,
          "explanation": "Derived adverbs add {{-(e)mo}}; after the vowel-final root {{silensu}}, add {{-mo}} → {{silensumo}} (quietly).",
          "passage": null
        },
        {
          "id": "by-adverbs-4",
          "type": "mcq",
          "prompt": "How often does the speaker's brother cook, and how did he prepare the soup?",
          "options": [
            "He rarely cooks, and he prepared the soup very slowly alone.",
            "He always cooks in the park, and they ate cold soup there.",
            "He never cooks at home, so they went to a store quickly.",
            "He often cooks in the kitchen, and he cooked the soup quietly before leaving.",
            "He often cooks in the kitchen, he cooked the soup very quickly, and they ate together here."
          ],
          "correct": 4,
          "explanation": "{{yoku}} (often) precedes {{kuzin}}; {{mui rapidamo}} (very quickly) follows {{kuzin}}; {{juntamo aki}} (together here) follows {{kula}}.",
          "passage": "Miyo birada yoku kuzin en kuzin-sala. Ta da kuzin sup mui rapidamo, i nos da kula juntamo aki."
        },
        {
          "id": "by-adverbs-5",
          "type": "mcq",
          "prompt": "Which summary accurately reflects the student's habits described in the passage?",
          "options": [
            "She sometimes arrives late, has already finished her book, and rarely talks to her teacher.",
            "She never arrives late to school, will soon finish her book, and always speaks honestly with her teacher.",
            "She always arrives late to school, never reads books, and speaks quietly to her friends.",
            "She arrived late today, will finish her book next year, and speaks cheerfully at home.",
            "She never goes to school on time, yet she soon finishes every book honestly."
          ],
          "correct": 1,
          "explanation": "{{neva ariva dir}} = never arrives late; {{xigero va fin}} = will soon finish; {{daima cata sadikemo}} = always speaks honestly.",
          "passage": "Ta neva ariva dir a eskula. Ta xigero va fin tayo kitab, i ta daima cata sadikemo ko tayo alimajia."
        },
        {
          "id": "by-adverbs-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"Your father is extremely strong.\"",
          "answer": "Tuyo pater es caramemo forti.",
          "accept": [
            "Pater de tu es caramemo forti."
          ],
          "explanation": "Place the degree adverb {{caramemo}} (extremely) immediately before the adjective {{forti}} (strong)."
        },
        {
          "id": "by-adverbs-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Hum da kanta mui kanbemo a festa.}}",
          "answer": "They sang very cheerfully at the party.",
          "accept": [],
          "explanation": "{{mui}} modifies the manner adverb {{kanbemo}} (cheerfully), and the whole adverb phrase follows the verb {{kanta}}."
        },
        {
          "id": "by-adverbs-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"She walked quietly in the forest.\"",
          "answer": "Ta da anda silensumo en guba.",
          "accept": [],
          "explanation": "Manner adverb {{silensumo}} (quietly) stands directly after the verb {{anda}}."
        },
        {
          "id": "by-adverbs-9",
          "type": "fill",
          "prompt": "Ta ___ va ariva a bus-jan.",
          "gloss": "He will soon arrive at the bus station.",
          "blanks": [
            {
              "answer": "xigero",
              "accept": []
            }
          ],
          "explanation": "Time adverb {{xigero}} (soon) goes before {{va ariva}}."
        },
        {
          "id": "by-adverbs-10",
          "type": "fill",
          "prompt": "Nos ___ rabota ___ en dis sala.",
          "gloss": "We always work together in this room.",
          "blanks": [
            {
              "answer": "daima",
              "accept": []
            },
            {
              "answer": "juntamo",
              "accept": []
            }
          ],
          "explanation": "Frequency {{daima}} (always) stands before the verb {{rabota}}, while manner {{juntamo}} (together) stands after it."
        }
      ]
    },
    {
      "id": "by-prepositions",
      "area": "syntax",
      "title": "Core prepositions of place, time & relation",
      "blurb": "Separating {{a}} (place/to) from {{fi}} (time), spatial prepositions ({{en, an, atas, nije, entaro, abura}}), and relational prepositions ({{de, ko, beza, pora, anti, dara, via, kama, kabela, hata}}).",
      "refs": [
        "Grammar Ch. 8 (Prepositions)"
      ],
      "notes": [
        "Baseyu separates location/direction {{a}} (at a place, to) from temporal {{fi}} (at/in/on a time): {{a bazar}} (at the market), {{a dukan}} (to the store), {{fi suba}} (in the morning), {{fi Lundi}} (on Monday).",
        "Core spatial prepositions specify exact geometry: {{en}} (in/into), {{an}} (on/onto), {{atas}} (above), {{nije}} (below/under), {{entaro}} (between/among), and {{abura}} (through/across).",
        "Core relational prepositions express source, company, purpose, opposition, agency, means, and role: {{de}} (of/from), {{ko}} (with), {{beza}} (without), {{pora}} (for), {{anti}} (against), {{dara}} (by, agent), {{via}} (by means of / via), and {{kama}} (as).",
        "Use {{kabela}} (before) and {{hata}} (until) for time boundaries: {{kabela nit}} (before night), {{hata suare}} (until evening).",
        "Prepositions always stand before their noun-phrase object (and in formal relative/interrogative clauses may front before {{yan}} or {{kahan}})."
      ],
      "examples": [
        [
          "Mi da iku a bazar fi suba ko miyo mader.",
          "I went to the market in the morning with my mother."
        ],
        [
          "Kat sid nije meza, i tori vole atas puno.",
          "The cat sits under the table, and the bird flies above the tree."
        ],
        [
          "Nos anda abura pul entaro dua montan.",
          "We walk across the bridge between two mountains."
        ],
        [
          "Ta inom kafe beza milako, dan ta bili hadia pora tayo sister.",
          "He drinks coffee without milk, and he buys a gift for his sister."
        ],
        [
          "Kitab be da eskeri dara miyo onkel, i nos rabota kabela suare hata nit.",
          "The book was written by my uncle, and we work before evening until night."
        ]
      ],
      "exercises": [
        {
          "id": "by-prepositions-1",
          "type": "mcq",
          "prompt": "Which preposition is used for time expressions such as 'in the morning' or 'on Monday'?",
          "options": [
            "{{a}}",
            "{{fi}}",
            "{{an}}",
            "{{via}}",
            "{{ko}}"
          ],
          "correct": 1,
          "explanation": "{{fi}} marks time ('at/in/on' a time: {{fi suba}}, {{fi Lundi}}), whereas {{a}} marks spatial location or destination ('at/to' a place).",
          "passage": null
        },
        {
          "id": "by-prepositions-2",
          "type": "mcq",
          "prompt": "Which pair of Baseyu prepositions means 'above' and 'below/under'?",
          "options": [
            "{{ko}} and {{beza}}",
            "{{kabela}} and {{hata}}",
            "{{en}} and {{an}}",
            "{{dara}} and {{via}}",
            "{{atas}} and {{nije}}"
          ],
          "correct": 4,
          "explanation": "{{atas}} means 'above' and {{nije}} means 'below, under'.",
          "passage": null
        },
        {
          "id": "by-prepositions-3",
          "type": "mcq",
          "prompt": "Where is the house situated, and when do they return home on Fridays?",
          "options": [
            "The house is above the market near the hill, and on Friday they cross the river and stay out until morning.",
            "The house is across the bridge past the river, and on Friday they walk to the park and return after nightfall.",
            "The house is between the park and the river, and on Friday they walk across the bridge to the market and arrive home before night.",
            "The house is inside the park beside a pond, and on Monday they take a bus over the bridge to the market.",
            "The house is under a mountain behind the market, and on Friday they leave the park and arrive home at midnight."
          ],
          "correct": 2,
          "explanation": "{{entaro parke i nadi}} = between the park and the river; {{fi Juma}} = on Friday; {{abura pul}} = across the bridge; {{kabela nit}} = before night.",
          "passage": "Noso doma es entaro parke i nadi. Fi Juma nos anda abura pul a bazar, i nos ariva doma kabela nit."
        },
        {
          "id": "by-prepositions-4",
          "type": "mcq",
          "prompt": "What is the friend's profession, and how do they commute to work?",
          "options": [
            "The friend works as a doctor in Chicago and commutes by train every day without a car until evening.",
            "The friend works as a teacher in Chicago and drives a car across the city every morning.",
            "The friend works at a train station without pay until night.",
            "The friend travels to Chicago by bus with a doctor every Friday.",
            "The friend works from home as a doctor and never uses the train."
          ],
          "correct": 0,
          "explanation": "{{kama yixa}} = as a doctor; {{via tiren}} = by train; {{beza kar}} = without a car; {{hata suare}} = until evening.",
          "passage": "Miyo dosta rabota kama yixa en Xikago. Ta iku a rabota via tiren mai din, beza kar, hata suare."
        },
        {
          "id": "by-prepositions-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"The cat sleeps under the table.\"",
          "answer": "Kat lala nije meza.",
          "accept": [],
          "explanation": "{{nije}} means 'under/below' and precedes {{meza}} (table)."
        },
        {
          "id": "by-prepositions-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi inom ca beza milako fi suba.}}",
          "answer": "I drink tea without milk in the morning.",
          "accept": [],
          "explanation": "{{beza}} means 'without', and {{fi suba}} uses temporal {{fi}} for 'in the morning'."
        },
        {
          "id": "by-prepositions-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"She bought a gift for her mother.\"",
          "answer": "Ta da bili hadia pora tayo mader.",
          "accept": [
            "Ta da bili un hadia pora tayo mader.",
            "Ta da bili hadia pora mader de ta."
          ],
          "explanation": "Use {{pora}} ('for') to mark the recipient/beneficiary {{tayo mader}}."
        },
        {
          "id": "by-prepositions-8",
          "type": "fill",
          "prompt": "Tori vole ___ lak bilu.",
          "gloss": "The bird flies above the blue lake.",
          "blanks": [
            {
              "answer": "atas",
              "accept": []
            }
          ],
          "explanation": "{{atas}} means 'above'."
        },
        {
          "id": "by-prepositions-9",
          "type": "fill",
          "prompt": "Hum da ladai ___ vento baridi.",
          "gloss": "They fought against the cold wind.",
          "blanks": [
            {
              "answer": "anti",
              "accept": []
            }
          ],
          "explanation": "{{anti}} means 'against'."
        },
        {
          "id": "by-prepositions-10",
          "type": "fill",
          "prompt": "Nos pauza ___ tiren-jan ___ suare.",
          "gloss": "We wait at the train station until evening.",
          "blanks": [
            {
              "answer": "a",
              "accept": []
            },
            {
              "answer": "hata",
              "accept": []
            }
          ],
          "explanation": "Spatial {{a}} marks 'at the train station', and temporal {{hata}} marks 'until evening'."
        }
      ]
    },
    {
      "id": "by-comparatives",
      "area": "syntax",
      "title": "Comparatives & superlatives",
      "blurb": "Equality with {{kama}}, inequality with {{mas/mine/betar/pir ... ce}}, correlative {{Mas ..., mine ...}}, and superlatives ({{maxi, minimo, bes, asua}}).",
      "refs": [
        "Grammar Ch. 3 (Syntax: Comparison)"
      ],
      "notes": [
        "Express equality with {{kama}} ('as'): {{Miyo sister es gau kama miyo mader}} (My sister is as tall as my mother).",
        "Form unequal comparisons with {{mas}} (more), {{mine}} (less), {{betar}} (better/greater), or {{pir}} (worse) paired with the conjunction {{ce}} ('than'): {{mas rapida ce}} (faster than), {{mine mahal ce}} (less expensive than), {{betar ce}} (better than), {{pir ce}} (worse than).",
        "Form correlative comparisons ('the more ..., the more/less ...') by fronting {{Mas}} or {{Mine}} in each clause: {{Mas tu fikar, mine tu faham}} (The more you think, the less you understand).",
        "Express superlatives with {{maxi}} (the most), {{minimo}} (the least), {{bes}} (the best), and {{asua}} (the worst): {{kursi maxi mura}} (the cheapest chair), {{kitab bes}} (the best book)."
      ],
      "examples": [
        [
          "Tiren es mas rapida ce bus, dan bus es mine mahal ce tiren.",
          "The train is faster than the bus, and the bus is less expensive than the train."
        ],
        [
          "Ta da bili kursi maxi mura a bazar.",
          "He bought the cheapest chair at the market."
        ],
        [
          "Mas tu fikar, mine tu faham.",
          "The more you think, the less you understand."
        ],
        [
          "Dis kisa es betar ce dat kisa, i ito es kitab bes en kitab-gan.",
          "This story is better than that story, and it is the best book in the library."
        ]
      ],
      "exercises": [
        {
          "id": "by-comparatives-1",
          "type": "mcq",
          "prompt": "Which conjunction means 'than' after comparative words like {{mas}}, {{mine}}, {{betar}}, and {{pir}}?",
          "options": [
            "{{kama}}",
            "{{de}}",
            "{{di}}",
            "{{ce}}",
            "{{yan}}"
          ],
          "correct": 3,
          "explanation": "{{ce}} introduces the standard of comparison ('than'), whereas {{kama}} expresses equality ('as').",
          "passage": null
        },
        {
          "id": "by-comparatives-2",
          "type": "mcq",
          "prompt": "Which set correctly lists Baseyu's four superlatives for 'most, least, best, worst'?",
          "options": [
            "{{mas, mine, betar, pir}}",
            "{{maxi, minimo, bes, asua}}",
            "{{maxi, poku, bon, bad}}",
            "{{dai, xau, betar, asua}}",
            "{{ala, uba, bes, pir}}"
          ],
          "correct": 1,
          "explanation": "The superlatives are {{maxi}} (most), {{minimo}} (least), {{bes}} (best), and {{asua}} (worst).",
          "passage": null
        },
        {
          "id": "by-comparatives-3",
          "type": "mcq",
          "prompt": "Which chair at the market has the lowest price according to this passage?",
          "options": [
            "The white chair is the cheapest chair at the market.",
            "The red chair is cheaper than both the blue and white chairs.",
            "The blue chair is the most expensive of the three chairs.",
            "All three chairs cost exactly the same amount at the market.",
            "The white chair is more expensive than the red chair."
          ],
          "correct": 0,
          "explanation": "{{kursi rujo es mas mahal ce kursi bilu}} (red is more expensive than blue), and {{kursi puti es kursi maxi mura}} (white is the cheapest).",
          "passage": "En bazar hanak san kursi. Kursi rujo es mas mahal ce kursi bilu, dan kursi puti es kursi maxi mura."
        },
        {
          "id": "by-comparatives-4",
          "type": "mcq",
          "prompt": "What relationship does the speaker observe between practicing Baseyu and understanding stories?",
          "options": [
            "The more they practice Baseyu, the less they understand the stories, leaving them discouraged today.",
            "Their work today is worse than yesterday because the new Baseyu stories are still too hard to follow.",
            "They understand Baseyu stories only as well as they did yesterday, so their progress has stayed flat.",
            "The less they practice Baseyu, the faster they understand new stories, and yesterday's work was best.",
            "The more they practice Baseyu, the more they understand the stories, and today's work is better than yesterday's."
          ],
          "correct": 4,
          "explanation": "{{Mas mi len Baseyu, mas mi faham ni kisa}} is a correlative 'The more ..., the more ...' sentence, and {{betar ce kabela-din}} means 'better than yesterday'.",
          "passage": "Mas mi len Baseyu, mas mi faham ni kisa. Alan-din miyo rabota es betar ce kabela-din, i mi es kuxi."
        },
        {
          "id": "by-comparatives-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"He bought the cheapest chair at the market.\"",
          "answer": "Ta da bili kursi maxi mura a bazar.",
          "accept": [],
          "explanation": "{{maxi mura}} ('most cheap' = cheapest) follows the noun {{kursi}} as a post-nominal adjective phrase."
        },
        {
          "id": "by-comparatives-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mas tu fikar, mine tu faham.}}",
          "answer": "The more you think, the less you understand.",
          "accept": [],
          "explanation": "Correlative {{Mas ..., mine ...}} corresponds to English 'The more ..., the less ...'."
        },
        {
          "id": "by-comparatives-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"Coffee is warmer than juice.\"",
          "answer": "Kafe es mas goram ce jus.",
          "accept": [],
          "explanation": "Place {{mas}} before the adjective {{goram}} (warm) and {{ce}} ('than') before {{jus}}."
        },
        {
          "id": "by-comparatives-8",
          "type": "fill",
          "prompt": "Dis ruta es ___ ce dat ruta.",
          "gloss": "This road is worse than that road.",
          "blanks": [
            {
              "answer": "pir",
              "accept": []
            }
          ],
          "explanation": "{{pir}} means 'worse' and pairs with {{ce}} ('than')."
        },
        {
          "id": "by-comparatives-9",
          "type": "fill",
          "prompt": "Miyo sister es gau ___ miyo mader.",
          "gloss": "My sister is as tall as my mother.",
          "blanks": [
            {
              "answer": "kama",
              "accept": []
            }
          ],
          "explanation": "Use {{kama}} ('as') for equal comparisons."
        },
        {
          "id": "by-comparatives-10",
          "type": "fill",
          "prompt": "Dis kisa es ___ en kitab-gan, dan dat kisa es ___.",
          "gloss": "This story is the best in the library, and that story is the worst.",
          "blanks": [
            {
              "answer": "bes",
              "accept": []
            },
            {
              "answer": "asua",
              "accept": []
            }
          ],
          "explanation": "{{bes}} is the superlative 'best', and {{asua}} is the superlative 'worst'."
        }
      ]
    },
    {
      "id": "chal-syntax",
      "area": "syntax",
      "title": "Challenge: Sentence Structure & Modifiers",
      "blurb": "Capstone practice integrating strict SVO, post-nominal adjectives, participles, adverb placement, prepositions, and comparisons.",
      "refs": [
        "Grammar Ch. 3, 5–8"
      ],
      "notes": [
        "Build rich clauses cleanly: SVO backbone + post-nominal adjectives and participles ({{doma nu}}, {{lumi falikane}}, {{dor guwanedo}}) + time/frequency adverbs before the verb + manner/place adverbs after the verb.",
        "Match prepositions to their exact roles: {{a}} for location/destination, {{fi}} for time, {{en}}/{{an}}/{{atas}}/{{nije}}/{{entaro}}/{{abura}} for space, and {{ko}}/{{beza}}/{{pora}}/{{via}}/{{dara}}/{{kama}} for relations.",
        "Pair comparatives ({{mas}}, {{mine}}, {{betar}}, {{pir}}) with {{ce}}, equality with {{kama}}, and superlatives with {{maxi}}, {{minimo}}, {{bes}}, and {{asua}}."
      ],
      "examples": [
        [
          "Miyo dosta daima anda rapidamo abura pul a eskula fi suba.",
          "My friend always walks quickly across the bridge to school in the morning."
        ],
        [
          "Kana kuzinedo a dis dukan es mas savori ce pitza farizedo.",
          "The cooked food at this store is tastier than frozen pizza."
        ],
        [
          "Mas nos rabota juntamo, mas muda noso rabota es.",
          "The more we work together, the easier our work is."
        ]
      ],
      "exercises": [
        {
          "id": "chal-syntax-1",
          "type": "mcq",
          "prompt": "Where was the hungry cat while the cold wind blew through the forest?",
          "options": [
            "The hungry cat climbed above the tall trees to chase the flying bird.",
            "The hungry cat ran loudly across the forest away from the wind.",
            "The hungry cat sat quietly under a tree while the flying bird remained above the tall trees.",
            "The hungry cat slept inside a house while the bird sat under a tree.",
            "The hungry cat sat beside the bird on top of a tall tree."
          ],
          "correct": 2,
          "explanation": "{{kat fameyi da sid silensumo nije puno}} = the hungry cat sat quietly under a tree, while {{tori volene da baki atas ni puno gau}} = the flying bird stayed above the tall trees.",
          "passage": "Fi suba vento baridi da fuku abura guba. Tori volene da baki atas ni puno gau, dan kat fameyi da sid silensumo nije puno."
        },
        {
          "id": "chal-syntax-2",
          "type": "mcq",
          "prompt": "How does the teacher speak in the classroom, and what happens when the students listen more?",
          "options": [
            "The teacher always speaks slowly and well in the room, and the more the students listen, the faster they learn Baseyu.",
            "The teacher speaks quickly and loudly, so the more the students listen, the less they understand.",
            "The teacher rarely speaks in class, and the students learn faster by reading alone.",
            "The teacher always speaks slowly outside, and the students learn less every day.",
            "The teacher speaks slowly only in the morning, and the students never listen."
          ],
          "correct": 0,
          "explanation": "{{daima cata lentamo i bonemo}} = always speaks slowly and well; {{Mas nos kiku, mas rapidamo nos sika Baseyu}} = the more we listen, the faster we learn Baseyu.",
          "passage": "Noso alimajia daima cata lentamo i bonemo en sala. Mas nos kiku, mas rapidamo nos sika Baseyu."
        },
        {
          "id": "chal-syntax-3",
          "type": "mcq",
          "prompt": "Why was shopping at the market better than going to the store near the bus station?",
          "options": [
            "The market beside the river stayed open until midnight, whereas the store near the bus station closed early in the evening.",
            "The market was much closer to the bus station than the store and offered fresh fruit and frozen pizza at the same price.",
            "The store near the bus station had completely run out of bread and apple juice, forcing shoppers to walk to the park.",
            "The market between the river and the park sold cold apple juice and raw dough that cost more than the store's groceries.",
            "The market between the river and the park sold warm apple juice and cooked bread at a lower price than the store near the bus station."
          ],
          "correct": 4,
          "explanation": "{{entaro nadi i parke}} = between the river and the park; {{apel-jus goram i pan kuzinedo}} = warm apple juice and cooked bread; {{mine mahal ce}} = less expensive than.",
          "passage": "En bazar entaro nadi i parke, mi da bili apel-jus goram i pan kuzinedo. Kima da es mine mahal ce dukan karib bus-jan."
        },
        {
          "id": "chal-syntax-4",
          "type": "mcq",
          "prompt": "How did warm sunlight enter the room in this scene?",
          "options": [
            "The speaker broke open the closed door with a tool because it was much weaker than the sturdy old window.",
            "The closed door was stronger than the old window, so the speaker's brother opened the window safely and warm sunlight came into the room.",
            "The speaker's brother quickly shut the old window to keep the cold wind out, leaving only dim light coming through the glass.",
            "The closed door swung open by itself in the strong morning wind while the old window remained tightly shut and dark.",
            "The speaker's brother carefully repaired the broken door first and then propped open a brand-new window on the sunny side."
          ],
          "correct": 1,
          "explanation": "{{Dor guwanedo da es mas forti ce janela lau}} = the closed door was stronger than the old window; {{da bukaza janela amanemo}} = opened the window safely.",
          "passage": "Dor guwanedo da es mas forti ce janela lau. Miyo birada da bukaza janela amanemo, i lumi goram de sole da komen en sala."
        },
        {
          "id": "chal-syntax-5",
          "type": "mcq",
          "prompt": "How did the group's mood change from before the party until night?",
          "options": [
            "They were delighted and energetic before the party, then grew exhausted and bored once the slow music started playing at night.",
            "They stayed tired and quiet throughout the entire evening because the music was dull and few friends arrived before nightfall.",
            "They left the party early before night because the laughing friends were far too noisy and ruined the evening for everyone.",
            "They were tired before the party, yet with amusing music and laughing friends they became delighted until night and called it the best evening of the year.",
            "They felt angry and tense before the party, calmed down only slightly afterward, and agreed it was the worst night of the year."
          ],
          "correct": 3,
          "explanation": "{{Kabela festa}} = before the party ({{taka}} = tired); {{ko muzik amusene i ni dosta tawane}} = with amusing music and laughing friends; {{kuxi-kuxi hata nit}} = delighted until night; {{suare bes de tahun}} = best evening of the year.",
          "passage": "Kabela festa, nos da es taka, dan ko muzik amusene i ni dosta tawane nos da es kuxi-kuxi hata nit. Dat suare da es suare bes de tahun."
        },
        {
          "id": "chal-syntax-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"My friend always walks quickly across the bridge.\"",
          "answer": "Miyo dosta daima anda rapidamo abura pul.",
          "accept": [
            "Dosta de mi daima anda rapidamo abura pul."
          ],
          "explanation": "Frequency {{daima}} precedes {{anda}}, manner {{rapidamo}} follows {{anda}}, and {{abura pul}} means 'across the bridge'."
        },
        {
          "id": "chal-syntax-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: \"Cooked rice is tastier than frozen pizza.\"",
          "answer": "Ris kuzinedo es mas savori ce pitza farizedo.",
          "accept": [],
          "explanation": "Post-nominal past participles {{ris kuzinedo}} and {{pitza farizedo}} combine with the comparative {{mas savori ce}}."
        },
        {
          "id": "chal-syntax-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Fi Lundi mi da iku a kitab-gan via bus beza payun.}}",
          "answer": "On Monday I went to the library by bus without an umbrella.",
          "accept": [
            "On Monday I went to the library via bus without an umbrella."
          ],
          "explanation": "Temporal {{fi Lundi}}, destination {{a kitab-gan}}, means {{via bus}}, and {{beza payun}} ('without an umbrella')."
        },
        {
          "id": "chal-syntax-9",
          "type": "fill",
          "prompt": "Ta ___ cata ___ ko ni anak tawane.",
          "gloss": "She always speaks cheerfully with the laughing children.",
          "blanks": [
            {
              "answer": "daima",
              "accept": []
            },
            {
              "answer": "kanbemo",
              "accept": []
            }
          ],
          "explanation": "Frequency {{daima}} goes before {{cata}}, and derived manner adverb {{kanbemo}} goes after it."
        },
        {
          "id": "chal-syntax-10",
          "type": "fill",
          "prompt": "Dis kursi nu es ___ mahal ___ dat kursi lau.",
          "gloss": "This new chair is less expensive than that old chair.",
          "blanks": [
            {
              "answer": "mine",
              "accept": []
            },
            {
              "answer": "ce",
              "accept": []
            }
          ],
          "explanation": "Use {{mine ... ce}} for 'less ... than' around the adjective {{mahal}} (expensive)."
        }
      ]
    },
    {
      "id": "by-tense",
      "area": "verbs",
      "title": "Simple tenses: present, da, va, dulu",
      "blurb": "Baseyu verbs never conjugate; place {{da}}, {{va}}, or {{dulu}} directly before the verb, or leave the verb bare for present.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Tense)"
      ],
      "notes": [
        "Baseyu verbs keep one invariant form for all persons and numbers. An unmarked verb is read as present tense by default: {{Mi kula}} (I eat), {{Ta baca kitab}} (She reads a book).",
        "Place {{da}} before the verb for past tense ({{Mi da kula}} — I ate) and {{va}} for future tense ({{Mi va kula}} — I will eat).",
        "Use {{dulu}} before the verb for the distant past, meaning a long time ago ({{Nos dulu ju en kijiji}} — We lived in the village a long time ago).",
        "Never stack two conflicting tense markers together: forms like {{da va}}, {{da dulu}}, {{va dulu}}, or {{da da}} are ungrammatical."
      ],
      "examples": [
        [
          "Mi baca kitab kada suare.",
          "I read a book every evening."
        ],
        [
          "Miyo birada da bili tiren-tiket kabela-din.",
          "My brother bought a train ticket yesterday."
        ],
        [
          "Nos va tembele noso jarina nista-din.",
          "We will visit our neighbor tomorrow."
        ],
        [
          "Miyo pater dulu rabota en dat ofis.",
          "My father worked in that office a long time ago."
        ]
      ],
      "exercises": [
        {
          "id": "by-tense-1",
          "type": "mcq",
          "passage": "Miyo sister rabota en hospital alan-din. Kabela-din ta da arsalu un mesaje a noso mader, i nista-din ta va balik a noso doma.",
          "prompt": "According to the passage, when will the speaker's sister return home?",
          "options": [
            "She returned home yesterday after sending a message.",
            "She works at home today instead of going to the hospital.",
            "She will return home tomorrow.",
            "She lived at the hospital a long time ago.",
            "She sends a message to the hospital every day."
          ],
          "correct": 2,
          "explanation": "{{Nista-din ta va balik a noso doma}} uses future {{va}} with {{nista-din}} (tomorrow), while {{da arsalu}} places the message in the past and bare {{rabota}} marks the present."
        },
        {
          "id": "by-tense-2",
          "type": "mcq",
          "passage": "Noso famile dulu ju en un kijiji xau karib nadi. Alan nos ju en xi dai, dan nista tahun nos va bauna un doma nu.",
          "prompt": "How does the family's housing history unfold in this passage?",
          "options": [
            "They lived in a small village long ago, live in a big city now, and will build a new house next year.",
            "They will live in a small village next year after leaving the big city.",
            "They built a new house near the river yesterday and still live there.",
            "They live near the river now, but long ago they built a big city.",
            "They will visit a small village tomorrow before returning to their old house."
          ],
          "correct": 0,
          "explanation": "{{Dulu ju}} expresses the distant past (lived long ago), bare {{ju}} with {{alan}} marks the present, and {{va bauna}} marks the future plan."
        },
        {
          "id": "by-tense-3",
          "type": "mcq",
          "passage": "Kabela-din alimajia da done un kitab bon a kada talib. Alan-din ni talib baca dat kitab en kitab-gan, i nista wik hum va eskeri un reporta.",
          "prompt": "What are the students doing today in the library?",
          "options": [
            "They are giving a good book to their teacher.",
            "They wrote a report about the library yesterday.",
            "They will receive a new book next week.",
            "They are reading that book in the library today.",
            "They worked in the library a long time ago."
          ],
          "correct": 3,
          "explanation": "Unmarked {{baca}} with {{alan-din}} expresses the present action (read / are reading), whereas {{da done}} is past and {{va eskeri}} is future."
        },
        {
          "id": "by-tense-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which particle marks an action that happened a long time ago (distant past)?",
          "options": [
            "da",
            "dulu",
            "va",
            "zai",
            "ja"
          ],
          "correct": 1,
          "explanation": "{{Dulu}} marks distant past ('a long time ago'); {{da}} is general past, {{va}} is future, {{zai}} is continuous, and {{ja}} is perfect/already."
        },
        {
          "id": "by-tense-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu verb phrase is ungrammatical because it stacks conflicting tense particles?",
          "options": [
            "{{Mi da kula pan kabela-din.}}",
            "{{Ta va iku a bazar fi suare.}}",
            "{{Nos dulu ju en kijiji xau.}}",
            "{{Hum da va ariva nista-din.}}",
            "{{Vos baca kitab bon mai din.}}"
          ],
          "correct": 3,
          "explanation": "Past {{da}} and future {{va}} cannot be combined into {{da va}}; each clause chooses one time-frame particle (or none for present)."
        },
        {
          "id": "by-tense-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I ate bread and drank tea yesterday.",
          "answer": "Mi da kula pan i da inom ca kabela-din.",
          "accept": [
            "Kabela-din mi da kula pan i da inom ca.",
            "Mi da kula pan i inom ca kabela-din."
          ],
          "explanation": "Past tense takes {{da}} before the verb: {{da kula}} (ate) and {{da inom}} (drank), with {{pan}} (bread), {{ca}} (tea), and {{kabela-din}} (yesterday)."
        },
        {
          "id": "by-tense-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: They will arrive at the station tomorrow.",
          "answer": "Hum va ariva a jan nista-din.",
          "accept": [
            "Nista-din hum va ariva a jan.",
            "Hum va ariva a tiren-jan nista-din."
          ],
          "explanation": "Future tense uses {{va}} directly before {{ariva}} (arrive), with {{a jan}} (at the station) and {{nista-din}} (tomorrow)."
        },
        {
          "id": "by-tense-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Miyo dosta dulu es alimajia en dis eskula.}}",
          "answer": "My friend was a teacher in this school a long time ago.",
          "accept": [
            "Long ago my friend was a teacher at this school.",
            "My friend used to be a teacher in this school a long time ago."
          ],
          "explanation": "{{Dulu es}} places the copula {{es}} in the distant past ('was ... a long time ago')."
        },
        {
          "id": "by-tense-9",
          "type": "fill",
          "prompt": "Kabela-din mi ___ tanci tuyo cabi an meza.",
          "blanks": [
            {
              "answer": "da",
              "accept": []
            }
          ],
          "gloss": "Yesterday I found your key on the table.",
          "explanation": "{{Kabela-din}} (yesterday) calls for the general past particle {{da}} before {{tanci}} (find)."
        },
        {
          "id": "by-tense-10",
          "type": "fill",
          "prompt": "Miyo pater ___ rabota en dat bazar, dan nista mes ta ___ kaixi un wazifa nu.",
          "blanks": [
            {
              "answer": "dulu",
              "accept": [
                "da"
              ]
            },
            {
              "answer": "va",
              "accept": []
            }
          ],
          "gloss": "My father worked in that market a long time ago, and next month he will start a new job.",
          "explanation": "{{Dulu}} marks distant past ('a long time ago') and {{va}} marks future before {{kaixi}} (start)."
        }
      ]
    },
    {
      "id": "by-aspect",
      "area": "verbs",
      "title": "Aspect markers: zai, ja, vu, sap",
      "blurb": "Express ongoing, completed, not-yet, just-finished, and about-to-happen actions with {{zai}}, {{ja}}, {{we}}, {{vu}}, and {{sap}}.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Aspect)",
        "Grammar Ch. 5 (Adverbs: we)"
      ],
      "notes": [
        "Continuous aspect uses {{zai}} directly before the verb: {{Mi zai baca}} (I am reading). It can follow a tense marker in fixed order: {{da zai}} (was doing), {{va zai}} (will be doing), and {{dulu zai}} (was doing long ago) — never {{zai da}}.",
        "Perfect aspect uses {{ja}} ('already / have done'): {{Mi ja kula}} (I have eaten / already ate). Its negative counterpart is {{we}} ('not yet'): {{Mi we kula}} (I have not eaten yet).",
        "Imminent past uses {{vu}} ('just did'): {{Ta vu ariva}} (She just arrived). Imminent future uses {{sap}} ('is just about to'): {{Tiren sap likai}} (The train is about to leave).",
        "Never combine contradictory imminent/tense pairs such as {{vu va}}, {{sap da}}, or {{vu sap}}."
      ],
      "examples": [
        [
          "Miyo mader zai kuzin sup en kuzin-sala.",
          "My mother is cooking soup in the kitchen."
        ],
        [
          "Nos ja fin dis darisa, dan hum we kaixi.",
          "We have already finished this lesson, but they have not started yet."
        ],
        [
          "Tiren vu ariva a tiren-jan.",
          "The train just arrived at the train station."
        ],
        [
          "Mi da zai anda en parke kiwan barixi da kaixi.",
          "I was walking in the park when the rain started."
        ],
        [
          "Bus sap likai, asi e jale!",
          "The bus is just about to leave, so hurry up!"
        ]
      ],
      "exercises": [
        {
          "id": "by-aspect-1",
          "type": "mcq",
          "passage": "Miyo birada ja kula tayo pan i vu inom tayo kafe. Alan ta zai eskeri un mesaje, dan ta we arsalu ito.",
          "prompt": "Which action in the passage has NOT happened yet?",
          "options": [
            "He has not eaten his bread yet.",
            "He has not drunk his coffee yet.",
            "He has not started writing his message yet.",
            "He has not sent the message yet.",
            "He is about to buy a cup of coffee."
          ],
          "correct": 3,
          "explanation": "{{Ta we arsalu ito}} uses {{we}} ('not yet') to show the message has not been sent yet, while {{ja kula}}, {{vu inom}}, and {{zai eskeri}} are already done, just done, or ongoing."
        },
        {
          "id": "by-aspect-2",
          "type": "mcq",
          "passage": "Kabela-din en suare mi da zai baca kitab en miyo doma. Sudenemo fono da xokan, i miyo dosta da dize cewa ta sap ariva a miyo dor.",
          "prompt": "What was happening right when the phone rang?",
          "options": [
            "The speaker was reading a book at home, and the friend was just about to arrive at the door.",
            "The speaker had just finished reading a book at home and had already left through the front door.",
            "The friend had arrived at the door a long time ago and was waiting outside while the speaker slept.",
            "The speaker will be reading a book at home tomorrow evening while the friend calls from the road.",
            "The speaker was not yet home when the phone rang, so the friend left a book beside the front door."
          ],
          "correct": 0,
          "explanation": "{{Da zai baca}} expresses past continuous ('was reading') and {{sap ariva}} expresses imminent future ('was just about to arrive')."
        },
        {
          "id": "by-aspect-3",
          "type": "mcq",
          "passage": "Nista-din fi zor nos va zai rabota en jardin. Noso jarina vu bili ni fulora nu, i ta ja porta hum a noso doma.",
          "prompt": "What did the neighbor just do?",
          "options": [
            "The neighbor will be working in the garden tomorrow afternoon.",
            "The neighbor just bought new flowers and has already brought them to the house.",
            "The neighbor has not bought any flowers yet.",
            "The neighbor is about to leave the garden.",
            "The neighbor was planting flowers a long time ago."
          ],
          "correct": 1,
          "explanation": "{{Vu bili}} means 'just bought' (imminent past) and {{ja porta}} means 'has already brought' (perfect)."
        },
        {
          "id": "by-aspect-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which particle combination correctly expresses past continuous ('was working') in Baseyu?",
          "options": [
            "{{zai da rabota}}",
            "{{vu zai rabota}}",
            "{{da zai rabota}}",
            "{{sap da rabota}}",
            "{{ja da rabota}}"
          ],
          "correct": 2,
          "explanation": "Tense always precedes continuous {{zai}}: {{da zai rabota}} ('was working'). Placing {{zai}} before {{da}} violates verb-particle order."
        },
        {
          "id": "by-aspect-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which aspect particle means 'not yet' before a verb?",
          "options": [
            "vu",
            "sap",
            "ja",
            "zai",
            "we"
          ],
          "correct": 4,
          "explanation": "{{We}} means 'not yet' ({{Mi we kula}} — I haven't eaten yet), pairing with {{ja}} ('already / have done')."
        },
        {
          "id": "by-aspect-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I just arrived at the hotel.",
          "answer": "Mi vu ariva a hotel.",
          "accept": [
            "Mi vu ariva en hotel."
          ],
          "explanation": "Imminent past 'just' is marked with {{vu}} before the verb {{ariva}} (arrive)."
        },
        {
          "id": "by-aspect-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: She is just about to leave the office.",
          "answer": "Ta sap likai ofis.",
          "accept": [
            "Ta sap likai de ofis."
          ],
          "explanation": "Imminent future 'just about to' is marked with {{sap}} immediately before {{likai}} (leave)."
        },
        {
          "id": "by-aspect-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Nos ja baca dis kisa, dan miyo sister we baca ito.}}",
          "answer": "We have already read this story, but my sister has not read it yet.",
          "accept": [
            "We already read this story, but my sister hasn't read it yet.",
            "We have read this story, but my sister has not read it yet."
          ],
          "explanation": "{{Ja baca}} marks a completed action ('have already read') and {{we baca}} marks an action not yet done ('has not read yet')."
        },
        {
          "id": "by-aspect-9",
          "type": "fill",
          "prompt": "Kabela-din fi suare hum ___ ___ kanta en festa.",
          "blanks": [
            {
              "answer": "da",
              "accept": []
            },
            {
              "answer": "zai",
              "accept": []
            }
          ],
          "gloss": "Yesterday evening they were singing at the party.",
          "explanation": "Past continuous stacks past {{da}} before continuous {{zai}}: {{da zai kanta}}."
        },
        {
          "id": "by-aspect-10",
          "type": "fill",
          "prompt": "Tiren ___ likai, dan miyo dosta ___ ariva.",
          "blanks": [
            {
              "answer": "sap",
              "accept": []
            },
            {
              "answer": "we",
              "accept": []
            }
          ],
          "gloss": "The train is about to leave, but my friend has not arrived yet.",
          "explanation": "{{Sap}} marks imminent future ('is about to leave') and {{we}} marks 'not yet' ('has not arrived yet')."
        }
      ]
    },
    {
      "id": "by-mood",
      "area": "verbs",
      "title": "Mood & modals: wude, xude, kude, kan, muza",
      "blurb": "Express hypotheticals, obligation, ability, desire, and necessity with mood markers {{wude}}, {{xude}}, {{kude}} and modal verbs {{kan}}, {{muza}}, {{yau}}, {{haja}}.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Mood)",
        "Grammar Ch. 10 (Questions)"
      ],
      "notes": [
        "Baseyu marks three core moods before the verb: conditional {{wude}} ('would'), jussive/advisability {{xude}} ('should'), and potential {{kude}} ('could').",
        "Lexical modal verbs also stand directly before a bare verb with no infinitive marker 'to': {{kan}} ('can'), {{muza}} ('must'), {{yau}} ('want'), and {{haja}} ('need').",
        "Compare {{Mi wude suki kafe}} ('I would like coffee') with {{Mi yau inom kafe}} ('I want to drink coffee') and {{Nos muza fin dis rabota}} ('We must finish this work').",
        "Mood markers follow tense particles when combined (e.g., {{da xude}}, {{da wude}}), and precede continuous {{zai}} (e.g., {{wude zai rabota}})."
      ],
      "examples": [
        [
          "Mi wude suki un tasa de ca.",
          "I would like a cup of tea."
        ],
        [
          "Tu xude rahat alan, karan tu es taka.",
          "You should rest now, because you are tired."
        ],
        [
          "Nos kan cata Baseyu ko noso ni dosta.",
          "We can speak Baseyu with our friends."
        ],
        [
          "Talib muza estudi kabela eksam.",
          "The student must study before the exam."
        ],
        [
          "Mi haja bili un payun nu, karan ito zai barixi.",
          "I need to buy a new umbrella, because it is raining."
        ]
      ],
      "exercises": [
        {
          "id": "by-mood-1",
          "type": "mcq",
          "passage": "Miyo dosta yau iku a sinema alan-din, dan ta muza fin tayo reporta kabela suare. Ta dize cewa ta wude iku nista-din, agar ta kan tanci tem.",
          "prompt": "Why is the friend NOT going to the cinema today?",
          "options": [
            "Because the friend does not want to watch any movies.",
            "Because the friend must finish a report before evening.",
            "Because the friend already finished the report yesterday.",
            "Because the cinema is closed until next week.",
            "Because the friend should buy a new phone first."
          ],
          "correct": 1,
          "explanation": "{{Ta yau iku}} shows desire ('wants to go'), while {{ta muza fin tayo reporta}} states the obligation ('must finish her report') that postpones the plan to {{wude iku nista-din}} ('would go tomorrow')."
        },
        {
          "id": "by-mood-2",
          "type": "mcq",
          "passage": "Yixa da dize a miyo birada: \"Tu xude inom anik voda i tu haja lala mas. Tu na xude rabota duran nit, o tu kude naru mas bimari.\"",
          "prompt": "What warning does the doctor give about working at night?",
          "options": [
            "Working at night will make him finish faster.",
            "He must drink coffee at night to stay awake.",
            "He should not work at night, or he could become sicker.",
            "He would like to work at the hospital at night.",
            "He can already return to work tonight without resting."
          ],
          "correct": 2,
          "explanation": "{{Tu na xude rabota}} gives advice ('should not work'), and {{tu kude naru mas bimari}} states the possible consequence ('could become sicker')."
        },
        {
          "id": "by-mood-3",
          "type": "mcq",
          "passage": "Nos kan tanci kursi mura en dis bazar. Miyo mader wude bili dua kursi, dan nos haja un kar dai pora porta hum a doma.",
          "prompt": "What do the speaker and mother need in order to bring the chairs home?",
          "options": [
            "They need a big car to transport the chairs home.",
            "They must sell two old chairs at the market first.",
            "They want to walk home with only one chair.",
            "They could not find any cheap chairs in the market.",
            "They should wait until the market opens tomorrow."
          ],
          "correct": 0,
          "explanation": "{{Nos haja un kar dai pora porta hum a doma}} uses {{haja}} ('need') to state what is required, while {{kan tanci}} expresses ability and {{wude bili}} expresses a conditional desire."
        },
        {
          "id": "by-mood-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which particle is the Baseyu jussive mood marker meaning 'should'?",
          "options": [
            "wude",
            "kude",
            "kan",
            "xude",
            "muza"
          ],
          "correct": 3,
          "explanation": "{{Xude}} is the jussive marker ('should'); {{wude}} is conditional ('would'), {{kude}} is 'could', {{kan}} is 'can', and {{muza}} is 'must'."
        },
        {
          "id": "by-mood-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which modal verb means 'need' in Baseyu?",
          "options": [
            "yau",
            "haja",
            "kan",
            "wude",
            "muza"
          ],
          "correct": 1,
          "explanation": "{{Haja}} means 'need' ({{Mi haja tuyo aide}}), whereas {{yau}} means 'want', {{kan}} means 'can', {{wude}} means 'would', and {{muza}} means 'must'."
        },
        {
          "id": "by-mood-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: You should listen to your teacher.",
          "answer": "Tu xude kiku a tuyo alimajia.",
          "accept": [
            "Tu xude kiku tuyo alimajia.",
            "Vos xude kiku a voso alimajia."
          ],
          "explanation": "{{Xude}} ('should') precedes the bare verb {{kiku}} (listen), followed by {{a tuyo alimajia}} (to your teacher)."
        },
        {
          "id": "by-mood-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: We must return to the city today.",
          "answer": "Nos muza balik a xi alan-din.",
          "accept": [
            "Nos muza balik a xi dis din.",
            "Alan-din nos muza balik a xi."
          ],
          "explanation": "{{Muza}} ('must') sits directly before {{balik}} (return), with {{a xi}} (to the city) and {{alan-din}} (today)."
        },
        {
          "id": "by-mood-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi wude suki sika mas Baseyu, dan mi haja mas tem.}}",
          "answer": "I would like to learn more Baseyu, but I need more time.",
          "accept": [
            "I would enjoy learning more Baseyu, but I need more time."
          ],
          "explanation": "{{Wude suki}} translates 'would like', and {{haja}} translates 'need' before {{mas tem}} (more time)."
        },
        {
          "id": "by-mood-9",
          "type": "fill",
          "prompt": "Ta ___ cata san yu, i ta ___ sika un yu nu dis tahun.",
          "blanks": [
            {
              "answer": "kan",
              "accept": []
            },
            {
              "answer": "yau",
              "accept": []
            }
          ],
          "gloss": "She can speak three languages, and she wants to learn a new language this year.",
          "explanation": "{{Kan}} expresses ability ('can speak') and {{yau}} expresses desire ('wants to learn')."
        },
        {
          "id": "by-mood-10",
          "type": "fill",
          "prompt": "Nos ___ ariva zaumo, agar bus na es dir.",
          "blanks": [
            {
              "answer": "kude",
              "accept": [
                "wude"
              ]
            }
          ],
          "gloss": "We could arrive early, if the bus is not late.",
          "explanation": "{{Kude}} marks potential mood ('could') directly before {{ariva}} (arrive)."
        }
      ]
    },
    {
      "id": "by-imperative",
      "area": "verbs",
      "title": "Imperatives & prohibitions: e & ne",
      "blurb": "Give bare or emphatic commands with {{e}}, include the speaker with {{E nos ...!}}, and forbid actions with sentence-initial {{ne}}.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Imperative)",
        "Baseyu Common Phrases"
      ],
      "notes": [
        "Baseyu allows bare imperatives without a particle for casual directions or requests: {{Iku direto!}} (Go straight!), {{Toma tuyo tem.}} (Take your time.).",
        "Place {{e}} at the start of an imperative for emphasis, urgency, or formality: {{E kiku a mi!}} (Listen to me!), {{E cukua dat bak-sak.}} (Grab that backpack.). With {{nos}}, {{E nos iku!}} means 'Let's go!'.",
        "For a negative imperative (prohibition), place {{ne}} at the very beginning of the imperative clause: {{Ne kula dat!}} (Don't eat that!), {{Ne bule tuyo tiket!}} (Don't forget your ticket!).",
        "Never use {{ne}} mid-clause for ordinary negation — declarative statements always take {{na}} ({{Mi na kula dat}} — I don't eat that). Likewise, use {{ne}} rather than {{e na}} for standard prohibitions."
      ],
      "examples": [
        [
          "E kiku a mi!",
          "Listen to me!"
        ],
        [
          "E nos iku a bazar alan!",
          "Let's go to the market now!"
        ],
        [
          "Ne kula dat kana baridi!",
          "Don't eat that cold food!"
        ],
        [
          "Iku direto, pos e terna zo!",
          "Go straight, then turn left!"
        ],
        [
          "Mi na bule tuyo nama, dan ne bule miyo nama!",
          "I do not forget your name, and don't forget my name!"
        ]
      ],
      "exercises": [
        {
          "id": "by-imperative-1",
          "type": "mcq",
          "passage": "Kabela nos likai doma, miyo mader da dize: \"E toma tuyo payun i tuyo cabi! Ne bule guwan janela, karan barixi sap kaixi.\"",
          "prompt": "What does the mother forbid before leaving the house?",
          "options": [
            "She tells them not to take an umbrella outside.",
            "She tells them not to forget to close the window.",
            "She tells them not to leave the house during the rain.",
            "She tells them not to open the front door for anyone.",
            "She tells them not to lose their train tickets."
          ],
          "correct": 1,
          "explanation": "{{Ne bule guwan janela}} starts with prohibition particle {{ne}} ('Don't forget to close the window'), contrasting with positive emphatic {{E toma}} ('Take!')."
        },
        {
          "id": "by-imperative-2",
          "type": "mcq",
          "passage": "Alimajia da buka kitab i da vas a ni talib: \"E nos kaixi darisa! E buka voso ni kitab a paji lima, i ne cata duran eksam.\"",
          "prompt": "Which three instructions does the teacher give to the students?",
          "options": [
            "Close your books, wait for five minutes, and talk quietly.",
            "Leave the room, bring five books, and write the exam later.",
            "Let's start the lesson, open your books to page five, and don't talk during the exam.",
            "Do not open your books yet, listen to the music, and finish the exam early.",
            "Let's finish the lesson, give your books to the teacher, and ask five questions."
          ],
          "correct": 2,
          "explanation": "{{E nos kaixi}} is inclusive 'Let's start', {{E buka}} is emphatic 'Open', and {{ne cata}} is negative imperative 'don't talk'."
        },
        {
          "id": "by-imperative-3",
          "type": "mcq",
          "passage": "En ruta a tiren-jan, jarina da aide nos: \"Iku direto hata banko, pos e terna ret. Ne pauza tam, karan tiren sap likai!\"",
          "prompt": "What direction should the travelers take after reaching the bank?",
          "options": [
            "Turn left at the bank and wait for the next bus.",
            "Stop at the bank to ask for a map.",
            "Walk back home because the train has already left.",
            "Turn right after going straight to the bank, and don't wait there.",
            "Go straight past the station without turning."
          ],
          "correct": 3,
          "explanation": "{{Iku direto hata banko}} is a bare imperative, {{e terna ret}} adds emphasis ('turn right'), and {{Ne pauza tam}} prohibits stopping there."
        },
        {
          "id": "by-imperative-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which sentence correctly expresses a negative declarative statement rather than a command?",
          "options": [
            "{{Mi ne inom kafe en suare.}}",
            "{{Ne mi inom kafe en suare.}}",
            "{{Mi na inom kafe en suare.}}",
            "{{Mi e na inom kafe en suare.}}",
            "{{Mi no inom kafe en suare.}}"
          ],
          "correct": 2,
          "explanation": "Declarative negation always uses {{na}} before the verb ({{Mi na inom}}). {{Ne}} is strictly a clause-initial negative imperative particle, and {{no}} is an interjection."
        },
        {
          "id": "by-imperative-5",
          "type": "mcq",
          "passage": null,
          "prompt": "How do you say 'Let's go!' using the emphatic imperative particle {{e}}?",
          "options": [
            "{{E nos iku!}}",
            "{{Nos ne iku!}}",
            "{{Iku e nos!}}",
            "{{Nos e na iku!}}",
            "{{Ne nos iku!}}"
          ],
          "correct": 0,
          "explanation": "Inclusive imperative places {{e}} before {{nos}} and the verb: {{E nos iku!}} ('Let's go!')."
        },
        {
          "id": "by-imperative-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Don't worry, we will find your bag!",
          "answer": "Ne cinta, nos va tanci tuyo sak!",
          "accept": [
            "Ne cinta, nos va tanci voso sak!"
          ],
          "explanation": "Standard negative imperative opens with {{Ne}} before {{cinta}} (worry), followed by future {{va tanci}} (will find)."
        },
        {
          "id": "by-imperative-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Stop here and listen to me!",
          "answer": "E texi aki i e kiku a mi!",
          "accept": [
            "Texi aki i kiku a mi!",
            "E texi aki i kiku a mi!"
          ],
          "explanation": "{{E texi aki}} ('Stop here') and {{e kiku a mi}} ('listen to me') use the imperative particle {{e}} for urgent commands."
        },
        {
          "id": "by-imperative-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Ne tupa dat mapa; nos bado haja ito!}}",
          "answer": "Don't throw away that map; we still need it!",
          "accept": [
            "Do not discard that map; we still need it!",
            "Don't dispose of that map; we still need it!"
          ],
          "explanation": "{{Ne tupa}} prohibits throwing away {{dat mapa}}, and {{bado haja}} means 'still need'."
        },
        {
          "id": "by-imperative-9",
          "type": "fill",
          "prompt": "___ bule tuyo paso-porta en hotel!",
          "blanks": [
            {
              "answer": "Ne",
              "accept": []
            }
          ],
          "gloss": "Don't forget your passport in the hotel!",
          "explanation": "Negative imperatives always begin with {{Ne}} at the start of the clause."
        },
        {
          "id": "by-imperative-10",
          "type": "fill",
          "prompt": "___ nos iku a parke, dan ___ perde tem!",
          "blanks": [
            {
              "answer": "E",
              "accept": []
            },
            {
              "answer": "ne",
              "accept": []
            }
          ],
          "gloss": "Let's go to the park, and don't waste time!",
          "explanation": "{{E nos iku}} forms the inclusive imperative ('Let's go'), and {{ne perde}} after the conjunction {{dan}} opens the negative command ('don't waste')."
        }
      ]
    },
    {
      "id": "by-passive",
      "area": "verbs",
      "title": "Passive voice (be) & causatives -(i)za, -(i)zan",
      "blurb": "Promote the patient to subject with passive {{be}} + agent {{dara}}, and build causative verbs {{-(i)za}} and result nouns {{-(i)zan}}.",
      "refs": [
        "Grammar Ch. 6 (Passive Voice; Verbing & Nominalization)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "Place passive {{be}} before tense, mood, and continuous markers: {{be da baca}} ('was read'), {{be va xuli}} ('will be fixed'), {{be zai kuzin}} ('is being cooked').",
        "Introduce the agent of a passive clause with the dictionary preposition {{dara}} ('by'): {{Dis kitab be da eskeri dara un alimajia}} (This book was written by a teacher).",
        "The suffix {{-(i)za}} turns adjectives and nouns into causative verbs ('make X / -ize / -ify'): {{afila}} (sharp) → {{afilaza}} (sharpen), {{zafi}} (clean) → {{zafiza}} (clean), {{kuxi}} (happy) → {{kuxiza}} (gladden/cheer up), {{goram}} (warm) → {{goramiza}} (heat/warm up).",
        "The suffix {{-(i)zan}} forms the process or result noun ('-ization / -ification'): {{norma}} → {{normazan}} (normalization), {{batu}} (stone) → {{batuzan}} (petrification), {{dai}} (big) → {{daizan}} (enlargement), {{buka}} (open) → {{bukazan}} (opening)."
      ],
      "examples": [
        [
          "Kitab be zai baca dara talib.",
          "The book is being read by the student."
        ],
        [
          "Miyo kar be da xuli dara jarina kabela-din.",
          "My car was repaired by the neighbor yesterday."
        ],
        [
          "Kuzinajia bon daima haja afilaza tayo caku.",
          "A good chef always needs to sharpen his knife."
        ],
        [
          "Dis cata es kuhusu normazan de ni kana afiya.",
          "This conversation is about the normalization of healthy foods."
        ],
        [
          "Janela be va zafiza dara nos nista-din.",
          "The window will be cleaned by us tomorrow."
        ]
      ],
      "exercises": [
        {
          "id": "by-passive-1",
          "type": "mcq",
          "passage": "Kabela-din en restoran, sup goram be da kuzin dara kuzinajia nu, i ala ni meza be da zafiza kabela ni geste da ariva.",
          "prompt": "What happened before the guests arrived at the restaurant?",
          "options": [
            "The guests cleaned the tables and cooked their own soup.",
            "Warm soup was cooked by the new chef, and all the tables were cleaned.",
            "The new chef will clean the tables tomorrow afternoon.",
            "The old tables were broken by the guests during dinner.",
            "Cold soup is being cooked by the guests right now."
          ],
          "correct": 1,
          "explanation": "{{Be da kuzin dara kuzinajia nu}} is past passive with agent {{dara}}, and {{be da zafiza}} combines past passive with the causative verb {{zafiza}} ('clean')."
        },
        {
          "id": "by-passive-2",
          "type": "mcq",
          "passage": "Dis reporta juyau be zai eskeri dara noso tim. Pos ito be va sahiza dara cef, ito be va arsalu a ala ni ofis.",
          "prompt": "What is happening to the report right now, and who will correct it next?",
          "options": [
            "The boss already sent the report to every office yesterday.",
            "Every office is currently writing a report for the team.",
            "The team corrected the report after the boss wrote it.",
            "The boss refused to read the report because it is too short.",
            "The report is being written by the team now and will be corrected by the boss."
          ],
          "correct": 4,
          "explanation": "{{Be zai eskeri dara noso tim}} is present continuous passive ('is being written by our team'), and {{be va sahiza dara cef}} is future passive with causative {{sahiza}} ('will be corrected by the boss')."
        },
        {
          "id": "by-passive-3",
          "type": "mcq",
          "passage": "En kitab-gan nu, ni kize be da kilaroza dara alimajia. Bukazan de dis kitab-gan da kuxiza ala ni talib en kijiji.",
          "prompt": "What cheered up all the students in the village?",
          "options": [
            "The opening of the new library cheered up all the students.",
            "The students sharpened their knives in the new library.",
            "The village enlarged the old market next to the library.",
            "The teacher closed the library because of the noisy students.",
            "The students petrified a stone during their lesson."
          ],
          "correct": 0,
          "explanation": "{{Bukazan}} uses {{-(i)zan}} ('opening', result/process noun from {{buka}}), and {{da kuxiza}} uses {{-(i)za}} ('cheered up / gladdened' from {{kuxi}})."
        },
        {
          "id": "by-passive-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu suffix turns an adjective or noun into a causative verb (like English '-ize' or '-ify')?",
          "options": [
            "{{-(i)zan}}",
            "{{-(e)mo}}",
            "{{-(a)jia}}",
            "{{-(i)za}}",
            "{{-(e)do}}"
          ],
          "correct": 3,
          "explanation": "{{-(i)za}} forms causative verbs ({{afilaza}}, {{zafiza}}, {{kuxiza}}), while {{-(i)zan}} forms the corresponding process/result noun ({{normazan}}, {{batuzan}})."
        },
        {
          "id": "by-passive-5",
          "type": "mcq",
          "passage": null,
          "prompt": "In {{Dis mesaje be da arsalu ___ miyo sister}}, which preposition introduces the passive agent ('by')?",
          "options": [
            "ko",
            "pora",
            "de",
            "en",
            "dara"
          ],
          "correct": 4,
          "explanation": "{{Dara}} is the dictionary preposition meaning 'by' that marks the agent in a passive clause."
        },
        {
          "id": "by-passive-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: This letter is being read by my mother.",
          "answer": "Dis mel be zai baca dara miyo mader.",
          "accept": [
            "Dis mesaje be zai baca dara miyo mader."
          ],
          "explanation": "Passive {{be}} precedes continuous {{zai}} before {{baca}}, and {{dara miyo mader}} marks the agent ('by my mother')."
        },
        {
          "id": "by-passive-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The chef warmed up the soup and cleaned the table.",
          "answer": "Kuzinajia da goramiza sup i da zafiza meza.",
          "accept": [
            "Kuzinajia da goramiza sup i zafiza meza."
          ],
          "explanation": "{{Goramiza}} ('warm up', from {{goram}}) and {{zafiza}} ('clean', from {{zafi}}) are causative {{-(i)za}} verbs in past tense with {{da}}."
        },
        {
          "id": "by-passive-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Ni hewan be da liberiza dara ni jen jentil.}}",
          "answer": "The animals were freed by the kind people.",
          "accept": [
            "The animals were liberated by the gentle people.",
            "The animals were released by the kind people."
          ],
          "explanation": "{{Be da liberiza}} combines past passive with causative {{liberiza}} ('free / liberate / release'), and {{dara ni jen jentil}} marks the agent."
        },
        {
          "id": "by-passive-9",
          "type": "fill",
          "prompt": "Noso doma ___ va bauna ___ un tim bon.",
          "blanks": [
            {
              "answer": "be",
              "accept": []
            },
            {
              "answer": "dara",
              "accept": []
            }
          ],
          "gloss": "Our house will be built by a good team.",
          "explanation": "Passive {{be}} precedes future {{va}} ({{be va bauna}}), and {{dara}} introduces the agent ('by a good team')."
        },
        {
          "id": "by-passive-10",
          "type": "fill",
          "prompt": "Dis fosil es natija de ___, i dis cata es kuhusu ___ de ni kana afiya.",
          "blanks": [
            {
              "answer": "batuzan",
              "accept": []
            },
            {
              "answer": "normazan",
              "accept": []
            }
          ],
          "gloss": "This fossil is a result of petrification, and this conversation is about the normalization of healthy foods.",
          "explanation": "{{Batuzan}} ('petrification', from {{batu}}) and {{normazan}} ('normalization', from {{norma}}) both use the {{-(i)zan}} process/result noun suffix."
        }
      ]
    },
    {
      "id": "by-negation-order",
      "area": "verbs",
      "title": "Negation (na) & pre-verbal particle order",
      "blurb": "Master the strict Baseyu verb-phrase slot chain: {{na}} – Time Adverb – {{be}} – Tense – Mood – {{zai}} – Verb.",
      "refs": [
        "Grammar Ch. 6 (Verbs: Negation)",
        "Grammar Ch. 5 (Adverbs that modify verbs)"
      ],
      "notes": [
        "Baseyu negates verbs by placing {{na}} BEFORE every verb particle: {{na da}} ('did not'), {{na va}} ('will not'), {{na zai}} ('is not ...ing'), {{na be}} ('is not ...ed'), {{na kan}} ('cannot'), {{na wude}} ('would not'). Never write {{da na}} or {{va na}}.",
        "Never use the interjection {{no}} directly before a verb or verb particle ({{No}} stands alone or before a comma: {{No, mi na jana}}). Never use negative imperative {{ne}} mid-clause.",
        "The full pre-verbal modifier order is fixed: (Subject) – Negation ({{na}}) – Adverb of Time ({{daima}}, {{yoku}}, {{xigero}}) – Passive ({{be}}) – Tense ({{da}}, {{va}}, {{dulu}}) – Mood ({{wude}}, {{xude}}, {{kude}}) – Continuous ({{zai}}) – Verb.",
        "Examples of valid multi-slot chains: {{Mi na da zai lala}} (I was not sleeping), {{Kitab na be da baca}} (The book was not read), {{Nos na daima va ariva dir}} (We will not always arrive late)."
      ],
      "examples": [
        [
          "Mi na da kula niama kabela-din.",
          "I did not eat meat yesterday."
        ],
        [
          "Nos na va likai kabela tu ariva.",
          "We will not leave before you arrive."
        ],
        [
          "Ta na da zai lala kiwan mi da xokan.",
          "She was not sleeping when I called."
        ],
        [
          "Dis kursi na be da xuli dara jarina.",
          "This chair was not repaired by the neighbor."
        ],
        [
          "No, nos na daima va rabota en wik-fin.",
          "No, we will not always work on the weekend."
        ]
      ],
      "exercises": [
        {
          "id": "by-negation-order-1",
          "type": "mcq",
          "passage": "Kabela-din en suare miyo birada na da zai estudi; ta da zai kiku muzik en tayo sala. Noso pater da dize cewa ni darisa na be va bule.",
          "prompt": "What was the speaker's brother doing yesterday evening?",
          "options": [
            "He was studying in his room while his father listened to music.",
            "He will not listen to music until he forgets his lessons.",
            "He was sleeping in his room because he finished studying early.",
            "He did not hear his father because he was out at the market.",
            "He was not studying; he was listening to music in his room."
          ],
          "correct": 4,
          "explanation": "{{Na da zai estudi}} follows the exact chain Negation ({{na}}) – Tense ({{da}}) – Continuous ({{zai}}) – Verb ('was not studying'), contrasting with {{da zai kiku muzik}}."
        },
        {
          "id": "by-negation-order-2",
          "type": "mcq",
          "passage": "Miyo dosta da suali agar dis mel ja be da arsalu. Mi da jab: \"No, ito na be da arsalu kabela-din, dan ito be va arsalu xigero.\"",
          "prompt": "What is the actual status of the letter/mail?",
          "options": [
            "It was already sent yesterday and arrived this morning.",
            "It will never be sent because the address is wrong.",
            "It was not sent yesterday, but it will be sent soon.",
            "The friend sent it yesterday without asking.",
            "It is being read right now instead of being sent."
          ],
          "correct": 2,
          "explanation": "{{No,}} is the standalone interjection before a comma, followed by {{na be da arsalu}} (Negation – Passive – Past – Verb = 'was not sent')."
        },
        {
          "id": "by-negation-order-3",
          "type": "mcq",
          "passage": "Nos na daima va ariva dir a ofis. Kabela-din bus na da komen fi tem, asi nos na da kan kaixi rabota zaumo.",
          "prompt": "Why could they not start work early yesterday?",
          "options": [
            "Because they always arrive late to the office on purpose.",
            "Because the office was closed yesterday morning.",
            "Because they forgot their keys on the bus.",
            "Because the bus did not come on time yesterday.",
            "Because they decided not to work yesterday."
          ],
          "correct": 3,
          "explanation": "{{Na da komen}} ('did not come') and {{na da kan kaixi}} ('could not start') both place {{na}} before {{da}}, and {{na daima va ariva}} puts {{na}} before the time adverb {{daima}} and future {{va}}."
        },
        {
          "id": "by-negation-order-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which sentence obeys Baseyu's pre-verbal negation and particle order?",
          "options": [
            "{{Ta da na zai kula pan.}}",
            "{{Ta zai na da kula pan.}}",
            "{{Ta na da zai kula pan.}}",
            "{{Ta no da zai kula pan.}}",
            "{{Ta ne da zai kula pan.}}"
          ],
          "correct": 2,
          "explanation": "Only {{na da zai kula}} obeys Negation ({{na}}) – Tense ({{da}}) – Continuous ({{zai}}) – Verb. Putting {{na}} after {{da}}, or using {{no}} or {{ne}} mid-clause, is ungrammatical."
        },
        {
          "id": "by-negation-order-5",
          "type": "mcq",
          "passage": null,
          "prompt": "In Baseyu's full verb-phrase chain, which slot comes immediately before Tense ({{da}}/{{va}})?",
          "options": [
            "Continuous ({{zai}})",
            "Mood ({{wude}}/{{xude}})",
            "Passive ({{be}})",
            "The main verb",
            "The object noun"
          ],
          "correct": 2,
          "explanation": "The canonical order is Negation ({{na}}) – Time Adverb – Passive ({{be}}) – Tense ({{da}}/{{va}}/{{dulu}}) – Mood ({{wude}}/{{xude}}/{{kude}}) – Continuous ({{zai}}) – Verb."
        },
        {
          "id": "by-negation-order-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I did not understand that rule.",
          "answer": "Mi na da faham dat kize.",
          "accept": [],
          "explanation": "Place {{na}} before past {{da}} and the verb {{faham}} ('understand'): {{Mi na da faham dat kize.}}"
        },
        {
          "id": "by-negation-order-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The cake will not be eaten by the dog.",
          "answer": "Keki na be va kula dara embua.",
          "accept": [],
          "explanation": "The chain is Negation {{na}} – Passive {{be}} – Future {{va}} – Verb {{kula}}, followed by agent {{dara embua}}."
        },
        {
          "id": "by-negation-order-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{No, hum na va zai rabota en ofis nista-din.}}",
          "answer": "No, they will not be working in the office tomorrow.",
          "accept": [
            "No, they won't be working at the office tomorrow."
          ],
          "explanation": "{{No}} is the sentence-initial interjection, and {{na va zai rabota}} stacks Negation – Future – Continuous – Verb."
        },
        {
          "id": "by-negation-order-9",
          "type": "fill",
          "prompt": "Miyo sister ___ ___ zai lala kiwan nos da ariva.",
          "blanks": [
            {
              "answer": "na",
              "accept": []
            },
            {
              "answer": "da",
              "accept": []
            }
          ],
          "gloss": "My sister was not sleeping when we arrived.",
          "explanation": "Negation {{na}} must precede past {{da}}, which precedes continuous {{zai}}: {{na da zai lala}}."
        },
        {
          "id": "by-negation-order-10",
          "type": "fill",
          "prompt": "Dis kitab ___ ___ da baca dara ayi talib.",
          "blanks": [
            {
              "answer": "na",
              "accept": []
            },
            {
              "answer": "be",
              "accept": []
            }
          ],
          "gloss": "This book was not read by any student.",
          "explanation": "Negation {{na}} comes first, followed by passive {{be}}, then past {{da}} before the verb {{baca}}."
        }
      ]
    },
    {
      "id": "chal-verbs",
      "area": "verbs",
      "title": "Challenge",
      "blurb": "Integrate tenses, aspects, modals, imperatives, passive voice, causatives, and strict pre-verbal negation order across realistic Baseyu passages.",
      "refs": [
        "Grammar Ch. 5 (Adverbs)",
        "Grammar Ch. 6 (Verbs)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "Keep every verb slot in order: {{na}} – Time Adverb – {{be}} – Tense ({{da}}/{{va}}/{{dulu}}) – Mood ({{wude}}/{{xude}}/{{kude}}) – Continuous ({{zai}}) – Verb.",
        "Distinguish the four aspect markers cleanly: {{zai}} (ongoing), {{ja}} (already/perfect) vs {{we}} (not yet), {{vu}} (just did), and {{sap}} (just about to).",
        "Separate prohibitions from ordinary negation: clause-initial {{ne}} forbids an action ({{Ne bule!}}), {{e}} emphasizes positive commands ({{E nos iku!}}), and {{na}} negates declarative clauses.",
        "Use {{be}} + {{dara}} for passive voice, {{-(i)za}} for causative verbs ({{goramiza}}, {{zafiza}}, {{kilaroza}}), and {{-(i)zan}} for process/result nouns ({{bukazan}}, {{normazan}})."
      ],
      "examples": [
        [
          "Kuzinajia vu goramiza sup, dan pan we be da porta a meza.",
          "The chef just warmed up the soup, but the bread has not yet been brought to the table."
        ],
        [
          "E nos iku alan, o nos na va kan ariva kabela bukazan de kitab-gan!",
          "Let's go now, or we will not be able to arrive before the opening of the library!"
        ],
        [
          "Miyo pater dulu zai rabota en dat xi, dan alan ta na daima haja safar tam.",
          "My father was working in that city a long time ago, and now he does not always need to travel there."
        ]
      ],
      "exercises": [
        {
          "id": "chal-verbs-1",
          "type": "mcq",
          "passage": "Dulu noso famile daima zai ju en kijiji xau, dan alan nos ju en xi. Kabela-din miyo mader vu zafiza kuzin-sala, i nista-din sup be va kuzin dara miyo pater.",
          "prompt": "Which statement accurately matches the timeline and roles in this passage?",
          "options": [
            "The family still lives in the small village today, the father cleaned the kitchen, and the mother will cook soup tomorrow.",
            "Long ago the family was living in a small village; the mother just cleaned the kitchen, and tomorrow soup will be cooked by the father.",
            "The father cleaned the kitchen yesterday after moving to the city, and the mother will return to the small village tomorrow.",
            "The family has not moved to the city yet, nobody has cleaned the kitchen, and the parents will order soup from a restaurant.",
            "The father was cooking soup in the village a long time ago while the mother built a new house and cleaned the kitchen."
          ],
          "correct": 1,
          "explanation": "{{Dulu ... zai ju}} is distant past continuous, {{vu zafiza}} is imminent past causative ('just cleaned'), and {{be va kuzin dara miyo pater}} is future passive with agent {{dara}}."
        },
        {
          "id": "chal-verbs-2",
          "type": "mcq",
          "passage": "Alimajia da dize a ni talib: \"E kiku! Eksam sap kaixi, dan dua talib we ariva. Ne buka voso ni kitab, i ne cata duran eksam!\"",
          "prompt": "What is the exact situation in the classroom right now?",
          "options": [
            "The exam has already ended, two students are opening their books, and the teacher tells everyone to talk quietly.",
            "Two students arrived early for the exam, opened their books immediately, and asked the teacher to delay the start.",
            "The teacher told the students to open their books, discuss the questions together, and wait for two late classmates.",
            "The exam was cancelled yesterday because two students forgot their books and talked loudly during the instructions.",
            "The exam is just about to start, two students have not arrived yet, and students must not open their books or talk."
          ],
          "correct": 4,
          "explanation": "{{Sap kaixi}} is 'is just about to start', {{we ariva}} is 'have not arrived yet', and {{Ne buka}} / {{ne cata}} are negative imperatives."
        },
        {
          "id": "chal-verbs-3",
          "type": "mcq",
          "passage": "Kabela-din miyo kar na be da xuli dara jerewala, karan ta na da ave ni cu sahi. Alan ta zai rabota an ito, i ta wude fin kabela suare.",
          "prompt": "Why was the car NOT repaired yesterday?",
          "options": [
            "Because the manager did not have the right tools yesterday.",
            "Because the speaker forgot to bring the car to the shop.",
            "Because the car was already repaired by a neighbor two days ago.",
            "Because the manager does not want to work on cars this week.",
            "Because the car will be sold before evening instead of repaired."
          ],
          "correct": 0,
          "explanation": "{{Na be da xuli}} ('was not repaired') pairs with {{na da ave ni cu sahi}} ('did not have the right tools'), while {{zai rabota}} and {{wude fin}} describe today's progress."
        },
        {
          "id": "chal-verbs-4",
          "type": "mcq",
          "passage": "Nos xude kilaroza dis ajenda kabela festa. Miyo sister ja bili keki i jus, dan ni kursi na be da porta a jardin, asi e nos aide ta alan!",
          "prompt": "What still needs to be done before the party?",
          "options": [
            "The sister still needs to buy cake and juice at the market.",
            "The party plan has already been cancelled by the sister.",
            "Everyone should sit in the kitchen instead of going to the garden.",
            "The chairs have not been carried to the garden yet, so they should help her now.",
            "The guests have already arrived and carried all the chairs outside."
          ],
          "correct": 3,
          "explanation": "{{Ja bili}} shows the cake and juice are already bought, {{na be da porta}} shows the chairs were not carried yet, and {{e nos aide}} urges 'let's help!'."
        },
        {
          "id": "chal-verbs-5",
          "type": "mcq",
          "passage": "Bukazan de parke nu da kuxiza ala ni jarina. Kabela-din ni anak da zai wan tam, i nista wik ni puno nu be va mea dara ni talib.",
          "prompt": "What will happen at the new park next week?",
          "options": [
            "The park will be closed next week so the neighbors can clean it.",
            "The children were not allowed to play in the park yesterday.",
            "New trees will be planted by the students next week.",
            "The students opened the park yesterday and played there all day.",
            "The neighbors will enlarge the school next to the park."
          ],
          "correct": 2,
          "explanation": "{{Bukazan}} ('opening') and {{da kuxiza}} ('cheered up') set the context; {{be va mea dara ni talib}} is future passive ('will be planted by the students')."
        },
        {
          "id": "chal-verbs-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Do not open the window, because the cold wind is already blowing and the room was just warmed up.",
          "answer": "Ne buka janela, karan vento baridi ja zai fuku i sala be vu goramiza.",
          "accept": [
            "Ne bukaza janela, karan vento baridi ja zai fuku i sala be vu goramiza.",
            "Ne buka janela, karan vento baridi ja fuku i sala be vu goramiza."
          ],
          "explanation": "{{Ne buka}} opens the prohibition, {{ja zai fuku}} marks already ongoing blowing, and {{be vu goramiza}} combines passive {{be}} with imminent past {{vu}} and causative {{goramiza}}."
        },
        {
          "id": "chal-verbs-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: My brother was not sleeping; he had to sharpen the knife before dinner.",
          "answer": "Miyo birada na da zai lala; ta da muza afilaza caku kabela dinera.",
          "accept": [
            "Miyo birada na da zai lala; ta da haja afilaza caku kabela dinera."
          ],
          "explanation": "{{Na da zai lala}} follows Negation – Past – Continuous – Verb, and {{da muza afilaza}} pairs past modal obligation with causative {{afilaza}} ('sharpen')."
        },
        {
          "id": "chal-verbs-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{No, dat reporta na be da sahiza dara cef, asi nos muza xuli ito alan-din.}}",
          "answer": "No, that report was not corrected by the boss, so we must fix it today.",
          "accept": [
            "No, that report wasn't corrected by the boss, so we must repair it today.",
            "No, that report was not corrected by the chief, so we have to fix it today."
          ],
          "explanation": "{{Na be da sahiza dara cef}} stacks Negation – Passive – Past – Causative Verb + agent, followed by {{muza xuli}} ('must fix')."
        },
        {
          "id": "chal-verbs-9",
          "type": "fill",
          "prompt": "Tiren ___ likai, dan noso tiket ___ ___ da bili!",
          "blanks": [
            {
              "answer": "sap",
              "accept": []
            },
            {
              "answer": "na",
              "accept": [
                "we"
              ]
            },
            {
              "answer": "be",
              "accept": []
            }
          ],
          "gloss": "The train is about to leave, and our ticket was not bought!",
          "explanation": "{{Sap}} marks imminent future ('about to leave'), and {{na be da bili}} puts negation {{na}} before passive {{be}} and past {{da}}."
        },
        {
          "id": "chal-verbs-10",
          "type": "fill",
          "prompt": "___ kilaroza tuyo ajenda, i ___ bule arsalu mesaje a alimajia!",
          "blanks": [
            {
              "answer": "E",
              "accept": []
            },
            {
              "answer": "ne",
              "accept": []
            }
          ],
          "gloss": "Clarify your plan, and don't forget to send a message to the teacher!",
          "explanation": "{{E}} opens the emphatic positive imperative with causative {{kilaroza}} ('clarify'), and {{ne}} opens the negative imperative after {{i}}."
        }
      ]
    },
    {
      "id": "by-questions-yn",
      "area": "clauses",
      "title": "Yes-no & confirmation questions: ma & ba",
      "blurb": "Turn any statement into a yes/no question with sentence-final {{ma}} + {{?}}, answer with {{Ya}} or {{No}}, and soften requests or seek confirmation with {{ba}}.",
      "refs": [
        "Grammar Ch. 10 (Questions: Yes/No Questions)",
        "Baseyu Common Phrases"
      ],
      "notes": [
        "Baseyu forms yes/no questions without changing SVO word order: simply append the particle {{ma}} at the end of the sentence and finish with a question mark ({{?}}): {{Tu faham Baseyu ma?}} (Do you understand Baseyu?).",
        "Answer affirmatively with {{Ya}} ('yes') and negatively with {{No}} ('no'), followed by a comma and a full clause when elaborating: {{Ya, mi faham Baseyu.}} / {{No, mi na faham Baseyu.}} (never put {{no}} directly before a verb).",
        "Use sentence-final {{ba}} instead of {{ma}} to soften a request or seek confirmation ('..., right?' / 'Could you...?'): {{Tu kan tupa zubala ba?}} (Can you take out the trash?), {{Ito es sahi ba?}} (That's right, isn't it?).",
        "Never place {{ma}} at the start or middle of a sentence, and always keep the trailing {{?}}."
      ],
      "examples": [
        [
          "Tu faham Baseyu ma?",
          "Do you understand Baseyu?"
        ],
        [
          "Ya, mi faham Baseyu.",
          "Yes, I understand Baseyu."
        ],
        [
          "No, mi na faham Baseyu.",
          "No, I do not understand Baseyu."
        ],
        [
          "Tu kan tupa zubala ba?",
          "Can you take out the trash?"
        ],
        [
          "Dis kuzin pikanta ma?",
          "Is this dish spicy?"
        ]
      ],
      "exercises": [
        {
          "id": "by-questions-yn-1",
          "type": "mcq",
          "passage": "Geste da suali a miyo mader: \"Dis sup es pikanta ma?\" Miyo mader da jab: \"No, ito na es pikanta. Tu yau badi pan ko ito ba?\"",
          "prompt": "What does the mother tell the guest about the soup and ask next?",
          "options": [
            "She says the soup is very spicy and asks if the guest wants water.",
            "She says the soup is not spicy and softly asks whether the guest wants some bread with it.",
            "She says there is no soup left and offers bread instead.",
            "She asks the guest to cook the soup and buy fresh bread.",
            "She says the soup is cold and asks whether the guest likes spicy food."
          ],
          "correct": 1,
          "explanation": "{{Dis sup es pikanta ma?}} is a yes/no question answered by {{No, ito na es pikanta}}, and {{Tu yau badi pan ko ito ba?}} uses {{ba}} to soften the polite offer."
        },
        {
          "id": "by-questions-yn-2",
          "type": "mcq",
          "passage": "Miyo dosta da xokan mi i da suali: \"Tu es junbi ma? Tiren va likai xigero.\" Mi da jab: \"Ya, mi es junbi, dan tu kan porta miyo sak xau ba?\"",
          "prompt": "How does the speaker respond to the friend's question?",
          "options": [
            "The speaker says no and asks the friend to wait for the next train.",
            "The speaker says the train has already left the station.",
            "The speaker asks the friend whether the train ticket is expensive.",
            "The speaker says yes, I already carried both bags to the train.",
            "The speaker says yes, I am ready, and politely asks if the friend can carry the small bag."
          ],
          "correct": 4,
          "explanation": "{{Tu es junbi ma?}} gets the affirmative reply {{Ya, mi es junbi}}, followed by a softened request ending in {{ba}}."
        },
        {
          "id": "by-questions-yn-3",
          "type": "mcq",
          "passage": "En dukan, miyo birada da suali a jerewala: \"Vos toma xinyo-karda ma?\" Jerewala da jab: \"No, nos solomo toma moneta. Tu ave moneta ba?\"",
          "prompt": "Can the speaker's brother pay with a credit card at this shop?",
          "options": [
            "Yes, the shop accepts both credit cards and cash.",
            "Yes, but only for purchases above twenty dollars.",
            "No, the shop only accepts cash, so the manager asks if he has cash.",
            "No, the shop is closed and is not selling anything today.",
            "Yes, the manager already accepted his credit card."
          ],
          "correct": 2,
          "explanation": "{{Vos toma xinyo-karda ma?}} is answered with {{No, nos solomo toma moneta}}, and {{ba}} softens the follow-up confirmation question."
        },
        {
          "id": "by-questions-yn-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which sentence correctly asks 'Is it far?' as a Baseyu yes/no question?",
          "options": [
            "{{Ma ito es dur?}}",
            "{{Es ito dur ma?}}",
            "{{Ito ma es dur?}}",
            "{{Ito es dur ma?}}",
            "{{Ito es dur ma.}}"
          ],
          "correct": 3,
          "explanation": "Keep SVO statement order ({{Ito es dur}}), place {{ma}} at the end, and finish with {{?}}: {{Ito es dur ma?}}."
        },
        {
          "id": "by-questions-yn-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which sentence-final particle softens a question or seeks confirmation from the listener?",
          "options": [
            "ba",
            "da",
            "na",
            "ne",
            "be"
          ],
          "correct": 0,
          "explanation": "{{Ba}} is the sentence-final particle that softens requests or seeks confirmation ({{Tu kan aide mi ba?}})."
        },
        {
          "id": "by-questions-yn-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Do I need a ticket?",
          "answer": "Mi haja tiket ma?",
          "accept": [
            "Mi haja un tiket ma?"
          ],
          "explanation": "Keep SVO order {{Mi haja tiket}} and add sentence-final {{ma}} with a question mark."
        },
        {
          "id": "by-questions-yn-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Can you fix this?",
          "answer": "Tu kan xuli dis ma?",
          "accept": [
            "Tu kan xuli dis ba?",
            "Vos kan xuli dis ma?",
            "Vos kan xuli dis ba?"
          ],
          "explanation": "{{Tu kan xuli dis}} stays in statement order and adds {{ma}} (or polite {{ba}}) before {{?}}."
        },
        {
          "id": "by-questions-yn-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{No, mi na da baca dat kitab, dan mi va baca ito nista-din.}}",
          "answer": "No, I did not read that book, but I will read it tomorrow.",
          "accept": [
            "No, I didn't read that book, and I will read it tomorrow."
          ],
          "explanation": "{{No}} answers the question negatively before the comma, while {{na da baca}} negates the past verb."
        },
        {
          "id": "by-questions-yn-9",
          "type": "fill",
          "prompt": "Tu suki dis muzik ___?",
          "blanks": [
            {
              "answer": "ma",
              "accept": [
                "ba"
              ]
            }
          ],
          "gloss": "Do you like this music?",
          "explanation": "Standard yes/no questions close with sentence-final {{ma}} before {{?}}."
        },
        {
          "id": "by-questions-yn-10",
          "type": "fill",
          "prompt": "___, mi ___ ave tem alan-din, dan mi kan aide tu nista-din.",
          "blanks": [
            {
              "answer": "No",
              "accept": []
            },
            {
              "answer": "na",
              "accept": []
            }
          ],
          "gloss": "No, I do not have time today, but I can help you tomorrow.",
          "explanation": "Use interjection {{No}} before the comma to answer 'no', and negation particle {{na}} before the verb {{ave}}."
        }
      ]
    },
    {
      "id": "by-questions-wh",
      "area": "clauses",
      "title": "Wh-questions & interrogatives",
      "blurb": "Ask open questions with {{kem}}, {{ki}}, {{kahan}}, {{kiwan}}, {{kiyon}}, {{komu}}, {{ki konta}}, {{komu konta}}, and {{ki tem}} — no inversion and no {{ma}}.",
      "refs": [
        "Grammar Ch. 10 (Questions: Other Questions)",
        "Grammar Ch. 5 (Interrogative and Relative Adverbs)",
        "Baseyu Common Phrases"
      ],
      "notes": [
        "The six core interrogatives are {{kem}} ('who'), {{ki}} ('what'), {{kahan}} ('where'), {{kiwan}} ('when'), {{kiyon}} ('why'), and {{komu}} ('how').",
        "Common compound question expressions are {{ki konta}} ('how much / how many', as in {{Ki konta dis?}} — How much does this cost?), {{komu konta}} ('how many / how much'), and {{ki tem}} ('what time', as in {{Ki tem es ito?}}).",
        "Place the interrogative word at the start of the question, keep normal Subject–Verb order without auxiliary 'do' or subject-verb inversion, and finish with {{?}}: {{Kiwan tu va ariva?}} (When will you arrive?), {{Kahan tu ju?}} (Where do you live?).",
        "Do NOT add the yes/no particle {{ma}} to a wh-question: write {{Kiyon tu es dir?}}, never {{Kiyon tu es dir ma?}}."
      ],
      "examples": [
        [
          "Kem da eskeri dis mesaje?",
          "Who wrote this message?"
        ],
        [
          "Ki tu da dize a alimajia?",
          "What did you tell the teacher?"
        ],
        [
          "Kahan es tiren-jan?",
          "Where is the train station?"
        ],
        [
          "Kiwan bus va likai?",
          "When will the bus leave?"
        ],
        [
          "Ki konta un tiket a kape-xi?",
          "How much is a ticket to the capital city?"
        ]
      ],
      "exercises": [
        {
          "id": "by-questions-wh-1",
          "type": "mcq",
          "passage": "En tiren-jan, un geste da suali: \"Ki tem tiren a kape-xi va likai, i ki konta un tiket?\" Jerewala da jab: \"Tiren va likai fi ura lima, i un tiket es das dolaru.\"",
          "prompt": "Which two pieces of information did the guest ask for?",
          "options": [
            "Where the capital city is and who drives the train.",
            "What time the train to the capital will leave and how much a ticket costs.",
            "Why the train is late and when the station closes.",
            "How many passengers are on the train and where to buy food.",
            "What the manager's name is and how to reach the hotel."
          ],
          "correct": 1,
          "explanation": "{{Ki tem}} asks 'what time' and {{ki konta}} asks 'how much', answered by {{ura lima}} (five o'clock) and {{das dolaru}} (ten dollars)."
        },
        {
          "id": "by-questions-wh-2",
          "type": "mcq",
          "passage": "Alimajia da suali a talib nu: \"Kahan es tu de, i kiyon tu yau sika Baseyu?\" Talib da jab: \"Mi es de kijiji karib mer, i mi yau cata ko ni jen de ala dunia.\"",
          "prompt": "Why does the new student want to learn Baseyu?",
          "options": [
            "Because the student's father is a Baseyu teacher in the capital.",
            "Because the student needs Baseyu to buy a house near the sea.",
            "Because the student lived in a big city a long time ago.",
            "Because the student is taking an exam tomorrow morning.",
            "Because the student wants to speak with people from all over the world."
          ],
          "correct": 4,
          "explanation": "{{Kahan es tu de?}} asks 'Where are you from?' and {{kiyon tu yau sika Baseyu?}} asks 'Why do you want to learn Baseyu?', answered by {{cata ko ni jen de ala dunia}}."
        },
        {
          "id": "by-questions-wh-3",
          "type": "mcq",
          "passage": "Miyo sister da suali: \"Kem da kuzin dis keki deliso, i komu tu da fa ito?\" Miyo pater da jab: \"Mi da kuzin ito ko apel i milako.\"",
          "prompt": "What did the speaker's sister ask about the cake?",
          "options": [
            "When the father bought the cake and how much it cost.",
            "Where the apples were grown and who brought the milk.",
            "Who baked this delicious cake and how the father made it.",
            "Why the father did not eat any cake after dinner.",
            "Whether the cake is spicy or sweet."
          ],
          "correct": 2,
          "explanation": "{{Kem}} asks 'who' and {{komu}} asks 'how', keeping plain SVO order with no {{ma}}."
        },
        {
          "id": "by-questions-wh-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu interrogative word means 'when'?",
          "options": [
            "kahan",
            "kiyon",
            "komu",
            "kiwan",
            "kem"
          ],
          "correct": 3,
          "explanation": "{{Kiwan}} means 'when'; {{kahan}} is 'where', {{kiyon}} is 'why', {{komu}} is 'how', and {{kem}} is 'who'."
        },
        {
          "id": "by-questions-wh-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which wh-question is grammatically well-formed in Baseyu?",
          "options": [
            "{{Kiwan tu va ariva?}}",
            "{{Kiwan va tu ariva ma?}}",
            "{{Kiwan tu va ariva ma?}}",
            "{{Va kiwan tu ariva?}}",
            "{{Ma kiwan tu va ariva?}}"
          ],
          "correct": 0,
          "explanation": "Wh-questions put the interrogative first ({{Kiwan}}), preserve SVO order ({{tu va ariva}}), end in {{?}}, and never take the yes/no particle {{ma}}."
        },
        {
          "id": "by-questions-wh-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Where do you live?",
          "answer": "Kahan tu ju?",
          "accept": [
            "Kahan vos ju?"
          ],
          "explanation": "Start with {{Kahan}} ('where'), followed directly by subject {{tu}} and verb {{ju}} ('live/reside') with no auxiliary 'do'."
        },
        {
          "id": "by-questions-wh-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Why did they leave early?",
          "answer": "Kiyon hum da likai zaumo?",
          "accept": [],
          "explanation": "{{Kiyon}} ('why') opens the question, followed by subject {{hum}}, past {{da}}, verb {{likai}} ('leave'), and adverb {{zaumo}} ('early')."
        },
        {
          "id": "by-questions-wh-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Komu konta kitab tu da bili en bazar?}}",
          "answer": "How many books did you buy at the market?",
          "accept": [
            "How many books did you buy in the market?"
          ],
          "explanation": "{{Komu konta}} asks 'how many / how much' before the noun {{kitab}}, followed by past {{da bili}}."
        },
        {
          "id": "by-questions-wh-9",
          "type": "fill",
          "prompt": "___ es tuyo nama, i ___ es tu de?",
          "blanks": [
            {
              "answer": "Ki",
              "accept": []
            },
            {
              "answer": "kahan",
              "accept": []
            }
          ],
          "gloss": "What is your name, and where are you from?",
          "explanation": "{{Ki}} asks 'what' ({{Ki es tuyo nama?}}) and {{kahan}} asks 'where' ({{kahan es tu de?}})."
        },
        {
          "id": "by-questions-wh-10",
          "type": "fill",
          "prompt": "___ ___ es ito? Nos muza ariva a ofis fi ura ata.",
          "blanks": [
            {
              "answer": "Ki",
              "accept": []
            },
            {
              "answer": "tem",
              "accept": []
            }
          ],
          "gloss": "What time is it? We must arrive at the office at eight o'clock.",
          "explanation": "{{Ki tem es ito?}} is the standard Baseyu expression for 'What time is it?'."
        }
      ]
    },
    {
      "id": "by-conjunctions",
      "area": "clauses",
      "title": "Coordinating & subordinating clauses",
      "blurb": "Join clauses with coordinators ({{i}}, {{o}}, {{dan}}, {{asi}}, {{bado}}, {{pora}}, {{miama}}) and subordinators ({{agar}}, {{karan}}, {{kabela}}, {{pos}}, {{kiwan}}, {{duran}}, {{hata}}).",
      "refs": [
        "Grammar Ch. 9 (Conjunctions)",
        "Grammar Ch. 5 (Adverbs)"
      ],
      "notes": [
        "Core coordinating conjunctions link equal words or clauses: {{i}} ('and'), {{o}} ('or'), {{dan}} ('but, yet'), {{asi}} ('so, thus'), {{bado}} ('yet, still'), {{pora}} ('for'), and {{miama}} ('however').",
        "Subordinating conjunctions introduce dependent clauses: conditional {{agar}} ('if'), causal {{karan}} ('because'), temporal {{kabela}} ('before'), {{pos}} ('after'), {{kiwan}} ('when'), {{duran}} ('while/during'), {{hata}} ('until'), concessive {{miama}} ('although/however'), and purpose {{asi}} ('so that').",
        "A subordinate clause may come either before or after the main clause. When it comes first, separate it from the main clause with a comma for clarity: {{Agar tu suki mi, mi va suki tu.}}",
        "Compare {{Mi zai rahat, karan mi es taka.}} (main first) with {{Kabela nos da ju juntamo, nos da cata.}} (subordinate first with a comma)."
      ],
      "examples": [
        [
          "Agar ito barixi nista-din, nos va baki en doma.",
          "If it rains tomorrow, we will stay at home."
        ],
        [
          "Mi zai rahat, karan mi es taka.",
          "I am resting, because I am tired."
        ],
        [
          "Kabela nos da ju juntamo, nos da cata anik tem.",
          "Before we lived together, we talked a lot of time."
        ],
        [
          "Miama mi es joven, mi na suki dis sinema.",
          "Although I am young, I do not like this movie."
        ],
        [
          "Mi da sika Baseyu asi mi kan cata ko anik jen.",
          "I learned Baseyu so that I can speak with many people."
        ]
      ],
      "exercises": [
        {
          "id": "by-conjunctions-1",
          "type": "mcq",
          "passage": "Miama tenki da es baridi kabela-din, nos da anda a parke. Nos da baki tam hata barixi da kaixi, pos nos da balik a doma i da inom ca goram.",
          "prompt": "What caused them to leave the park and return home?",
          "options": [
            "They left the park as soon as the rain started.",
            "They never went to the park because the weather was too cold.",
            "They stayed at home until the tea cooled down.",
            "They returned to the park after drinking warm tea at home.",
            "They walked to the park because they wanted to escape the rain."
          ],
          "correct": 0,
          "explanation": "{{Miama tenki da es baridi}} concedes 'Although the weather was cold', {{hata barixi da kaixi}} means 'until the rain started', and {{pos}} advances the sequence ('then/after')."
        },
        {
          "id": "by-conjunctions-2",
          "type": "mcq",
          "passage": "Agar tu fin tuyo rabota kabela ura sis, nos kan iku a restoran o nos kan kuzin sup en doma. E dize a mi tuyo pili asi mi kan bili ni kana fi bazar.",
          "prompt": "Why does the speaker ask to hear the listener's choice?",
          "options": [
            "Because the restaurant closes before six o'clock.",
            "So that the speaker can buy the food at the market if needed.",
            "Because the speaker does not want to finish work today.",
            "Because the market does not sell any ingredients for soup.",
            "Because the speaker already ate dinner at the restaurant."
          ],
          "correct": 1,
          "explanation": "{{Asi mi kan bili ni kana fi bazar}} uses purpose {{asi}} ('so that I can buy the food at the market'), paired with conditional {{agar}} and alternative {{o}}."
        },
        {
          "id": "by-conjunctions-3",
          "type": "mcq",
          "passage": "Duran miyo mader da zai kuzin dinera, miyo birada da zafiza meza. Pos nos da kula, nos na da viza fim, karan nos da muza junbi pora eksam.",
          "prompt": "Why did they skip watching a movie after dinner?",
          "options": [
            "Because the brother forgot to clean the table while dinner was cooking.",
            "Because the mother asked them to cook another meal.",
            "Because they had to prepare for an exam.",
            "Because the cinema was too far from their house.",
            "Because they were already asleep before dinner ended."
          ],
          "correct": 2,
          "explanation": "{{Duran}} ('while') links the two simultaneous actions, {{pos}} ('after') marks sequence, and {{karan}} ('because') gives the reason: {{nos da muza junbi pora eksam}}."
        },
        {
          "id": "by-conjunctions-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu subordinating conjunction introduces a conditional clause ('if')?",
          "options": [
            "karan",
            "hata",
            "agar",
            "duran",
            "kabela"
          ],
          "correct": 2,
          "explanation": "{{Agar}} means 'if'; {{karan}} is 'because', {{hata}} is 'until', {{duran}} is 'during/while', and {{kabela}} is 'before'."
        },
        {
          "id": "by-conjunctions-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which conjunction expresses contrast ('although' or 'however') in Baseyu?",
          "options": [
            "asi",
            "pos",
            "pora",
            "miama",
            "i"
          ],
          "correct": 3,
          "explanation": "{{Miama}} expresses contrast ('although / however'), as in {{Miama mi es taka, mi va fin dis kitab.}}"
        },
        {
          "id": "by-conjunctions-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: If you help me, I will finish before evening.",
          "answer": "Agar tu aide mi, mi va fin kabela suare.",
          "accept": [
            "Agar vos aide mi, mi va fin kabela suare."
          ],
          "explanation": "Prepose the conditional clause with {{Agar}} and a comma, followed by the main future clause {{mi va fin kabela suare}}."
        },
        {
          "id": "by-conjunctions-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: We stayed in the library until the rain stopped.",
          "answer": "Nos da baki en kitab-gan hata barixi da texi.",
          "accept": [],
          "explanation": "{{Hata}} ('until') joins the main clause {{Nos da baki en kitab-gan}} with the endpoint clause {{barixi da texi}}."
        },
        {
          "id": "by-conjunctions-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi na da es tam pos tu da likai.}}",
          "answer": "I was not there after you left.",
          "accept": [
            "I wasn't there after you departed."
          ],
          "explanation": "{{Na da es tam}} ('was not there') is followed by the temporal clause {{pos tu da likai}} ('after you left')."
        },
        {
          "id": "by-conjunctions-9",
          "type": "fill",
          "prompt": "___ mi es taka, mi va rabota ___ mi fin dis reporta.",
          "blanks": [
            {
              "answer": "Miama",
              "accept": []
            },
            {
              "answer": "hata",
              "accept": []
            }
          ],
          "gloss": "Although I am tired, I will work until I finish this report.",
          "explanation": "{{Miama}} opens the preposed concessive clause ('Although'), and {{hata}} introduces the endpoint ('until')."
        },
        {
          "id": "by-conjunctions-10",
          "type": "fill",
          "prompt": "Nos da iku a dukan zaumo ___ nos kan bili pan nu, ___ dukan bado da es guwan.",
          "blanks": [
            {
              "answer": "asi",
              "accept": []
            },
            {
              "answer": "dan",
              "accept": []
            }
          ],
          "gloss": "We went to the store early so that we could buy fresh bread, but the store was still closed.",
          "explanation": "{{Asi}} marks purpose ('so that'), and {{dan}} coordinates the contrasting result ('but')."
        }
      ]
    },
    {
      "id": "by-relatives",
      "area": "clauses",
      "title": "Relative clauses with yan & adposition fronting",
      "blurb": "Modify nouns with {{yan}} for subject, object, and prepositional relatives — both stranded ({{doma yan mi ju en}}) and fronted ({{kijiji en yan mi ju}}).",
      "refs": [
        "Grammar Ch. 3 (Syntax: Relative Clauses)",
        "Grammar Ch. 8 (Adposition Fronting in Subordinate Clauses)"
      ],
      "notes": [
        "A relative clause follows the noun it modifies and is introduced by {{yan}} ('who / which / that').",
        "In subject relatives, the verb phrase immediately follows {{yan}}: {{Mi suki jen yan da done mi fulora.}} (I like the person who gave me the flower.).",
        "In direct-object relatives, the clause's subject follows {{yan}}: {{Mi da baca kitab yan tu da done a mi.}} (I read the book that you gave to me.).",
        "When the noun is the object of a preposition, Baseyu allows two patterns: stranded {{en}} at the end ({{Dis es doma yan mi ju en.}}) OR adposition fronting right before {{yan}} ({{Dis es kijiji en yan mi ju.}}, {{Dosta ko yan mi da cata es alimajia.}}). Fronting works cleanly with every preposition ({{en yan}}, {{ko yan}}, {{de yan}}, {{an yan}}, {{pora yan}})."
      ],
      "examples": [
        [
          "Mi suki jen yan da done mi fulora.",
          "I like the person who gave me the flower."
        ],
        [
          "Mi da baca kitab yan tu da done a mi.",
          "I read the book that you gave to me."
        ],
        [
          "Dis es doma yan mi ju en.",
          "This is the house that I live in."
        ],
        [
          "Dis es kijiji en yan mi ju.",
          "This is the village in which I live."
        ],
        [
          "Dosta ko yan mi da safar es yixa.",
          "The friend with whom I traveled is a doctor."
        ]
      ],
      "exercises": [
        {
          "id": "by-relatives-1",
          "type": "mcq",
          "passage": "Kabela-din mi da temu alimajia yan dulu alim miyo sister. Ta da dekau mi kitab-gan en yan ta rabota alan, i ta da done mi un kitab yan ta da eskeri.",
          "prompt": "Who wrote the book that the speaker received?",
          "options": [
            "The speaker's sister wrote the book long ago.",
            "The teacher who once taught the speaker's sister wrote the book.",
            "The speaker wrote the book for the new library.",
            "A student who works in the library wrote the book.",
            "The neighbor who lives near the library wrote the book."
          ],
          "correct": 1,
          "explanation": "{{Alimajia yan dulu alim miyo sister}} is a subject relative, {{kitab-gan en yan ta rabota}} fronts {{en}} before {{yan}}, and {{kitab yan ta da eskeri}} is an object relative ('book that she wrote')."
        },
        {
          "id": "by-relatives-2",
          "type": "mcq",
          "passage": "Dis es restoran en yan noso famile da kula dinera kabela-din. Kuzinajia ko yan miyo pater da cata da tosia sup yan da es maxi deliso.",
          "prompt": "Who did the speaker's father talk with at the restaurant?",
          "options": [
            "The father talked with the chef, who recommended a very delicious soup.",
            "The father talked with another guest who disliked the soup.",
            "The father talked with the waiter about buying a new table.",
            "The father talked with the mother about leaving the restaurant early.",
            "The father talked with the chef about opening a new village market."
          ],
          "correct": 0,
          "explanation": "{{Kuzinajia ko yan miyo pater da cata}} fronts {{ko}} before {{yan}} ('the chef with whom my father spoke'), and {{sup yan da es maxi deliso}} is a subject relative."
        },
        {
          "id": "by-relatives-3",
          "type": "mcq",
          "passage": "Miyo birada da perde bak-sak yan ta da bili en bazar. Dosta de yan mi da jie un mapa da aide nos jau dat bak-sak en tiren-jan.",
          "prompt": "Which friend helped them search for the lost backpack?",
          "options": [
            "The friend who sold the backpack at the market.",
            "The friend who left the backpack on the train.",
            "The friend who works as a doctor in the station.",
            "The friend who bought a new backpack yesterday.",
            "The friend from whom the speaker borrowed a map."
          ],
          "correct": 4,
          "explanation": "{{Dosta de yan mi da jie un mapa}} fronts the preposition {{de}} immediately before {{yan}} ('the friend from whom I borrowed a map')."
        },
        {
          "id": "by-relatives-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu sentence correctly uses adposition fronting in a relative clause ('the village in which I live')?",
          "options": [
            "{{Dis es kijiji yan en mi ju.}}",
            "{{Dis es kijiji en yan mi ju.}}",
            "{{Dis es en kijiji yan mi ju.}}",
            "{{Dis es kijiji yan mi en ju.}}",
            "{{Dis es kijiji mi ju en yan.}}"
          ],
          "correct": 1,
          "explanation": "Adposition fronting places the preposition immediately before {{yan}}: {{kijiji en yan mi ju}} ('village in which I live')."
        },
        {
          "id": "by-relatives-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which particle introduces a noun-modifying relative clause ('who / which / that') in Baseyu?",
          "options": [
            "yan",
            "ma",
            "ba",
            "dara",
            "asi"
          ],
          "correct": 0,
          "explanation": "{{Yan}} introduces relative clauses modifying a head noun ({{jen yan ...}}, {{kitab yan ...}})."
        },
        {
          "id": "by-relatives-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: This is the house that I live in.",
          "answer": "Dis es doma yan mi ju en.",
          "accept": [
            "Dis es doma en yan mi ju."
          ],
          "explanation": "Baseyu allows either stranded {{en}} ({{doma yan mi ju en}}) or fronted {{en yan}} ({{doma en yan mi ju}})."
        },
        {
          "id": "by-relatives-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The person who helped me yesterday is my neighbor.",
          "answer": "Jen yan da aide mi kabela-din es miyo jarina.",
          "accept": [],
          "explanation": "In a subject relative clause, the verb phrase {{da aide mi}} follows {{yan}} directly right after the head noun {{Jen}}."
        },
        {
          "id": "by-relatives-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Meza an yan mi da oku cabi es en kuzin-sala.}}",
          "answer": "The table on which I put the key is in the kitchen.",
          "accept": [
            "The table that I put the key on is in the kitchen.",
            "The table where I placed the key is in the kitchen."
          ],
          "explanation": "{{An yan}} fronts the preposition {{an}} ('on') immediately before {{yan}} ('on which')."
        },
        {
          "id": "by-relatives-9",
          "type": "fill",
          "prompt": "Mi da tanci tiket ___ tu da perde kabela-din.",
          "blanks": [
            {
              "answer": "yan",
              "accept": []
            }
          ],
          "gloss": "I found the ticket that you lost yesterday.",
          "explanation": "Object relative clauses modifying a noun ({{tiket}}) are introduced by {{yan}}."
        },
        {
          "id": "by-relatives-10",
          "type": "fill",
          "prompt": "Dis es dosta ___ ___ mi da estudi Baseyu en eskula.",
          "blanks": [
            {
              "answer": "ko",
              "accept": []
            },
            {
              "answer": "yan",
              "accept": []
            }
          ],
          "gloss": "This is the friend with whom I studied Baseyu at school.",
          "explanation": "Front the preposition {{ko}} ('with') right before {{yan}} to form {{ko yan}} ('with whom')."
        }
      ]
    },
    {
      "id": "by-rel-adv-content",
      "area": "clauses",
      "title": "Relative adverbs & content clauses (cewa, dat)",
      "blurb": "Link places and times with relative adverbs {{kahan}} and {{kiwan}}, and introduce reported speech, thoughts, and facts with {{cewa}} and {{dat}}.",
      "refs": [
        "Grammar Ch. 5 (Interrogative and Relative Adverbs)",
        "Grammar Ch. 3 (Syntax)",
        "Baseyu Word List (cewa, dat)"
      ],
      "notes": [
        "Interrogative adverbs {{kahan}} ('where') and {{kiwan}} ('when') also work as relative adverbs connecting a place or time clause to the main clause: {{Mi ju en kijiji, kahan mi rabota.}} (I live in the village, where I work.), {{Toma noso mel, kiwan tu likai.}} (Take our mail, when you leave.).",
        "Keep relative adverbs distinct from {{yan}} relative clauses: use {{yan}} when modifying a noun as subject, object, or prepositional object ({{doma en yan mi ju}}), and {{kahan}}/{{kiwan}} for adverbial place/time clauses.",
        "Content clauses ('that ...') after verbs of speech, thought, knowledge, hope, or perception ({{dize}}, {{vas}}, {{fikar}}, {{jana}}, {{karedi}}, {{axa}}, {{realiza}}, {{kiku}}) are introduced by {{cewa}} or {{dat}}.",
        "Compare {{Alimajia da dize cewa eksam va es muda.}} (The teacher said that the exam will be easy.) and {{Ta da fikar dat ta wude haja paye mas.}} (She thought that she would need to pay more.)."
      ],
      "examples": [
        [
          "Mi ju en kijiji, kahan mi rabota.",
          "I live in the village, where I work."
        ],
        [
          "Toma noso mel, kiwan tu likai.",
          "Take our mail, when you leave."
        ],
        [
          "Ta da fikar dat ta wude haja paye mas ce ata dolaru pora dis kursi.",
          "She thought that she would need to pay more than eight dollars for this chair."
        ],
        [
          "Alimajia da dize cewa eksam va es muda.",
          "The teacher said that the exam will be easy."
        ],
        [
          "Nos axa cewa tenki va es bon nista-din.",
          "We hope that the weather will be good tomorrow."
        ]
      ],
      "exercises": [
        {
          "id": "by-rel-adv-content-1",
          "type": "mcq",
          "passage": "Miyo mader da dize cewa noso famile va tembele kijiji, kahan miyo pater dulu ju. Ta karedi dat ni jarina lau va es mui kuxi viza nos.",
          "prompt": "What does the mother believe about the old neighbors in the village?",
          "options": [
            "She believes the old neighbors have already moved to the capital city.",
            "She believes the old neighbors will be very happy to see them.",
            "She believes the father forgot where the old village is.",
            "She believes they should not visit the village until next year.",
            "She believes the neighbors are coming to visit their city home instead."
          ],
          "correct": 1,
          "explanation": "{{Da dize cewa ...}} introduces reported speech, {{kahan miyo pater dulu ju}} is a relative adverb clause of place, and {{karedi dat ...}} introduces her belief ('believes that the old neighbors will be very happy to see us')."
        },
        {
          "id": "by-rel-adv-content-2",
          "type": "mcq",
          "passage": "Miyo dosta da kiku cewa kitab-gan nu va buka nista wik. Ta da wada dat ta va arsalu mesaje a mi, kiwan ta ariva tam.",
          "prompt": "What did the friend promise to do?",
          "options": [
            "The friend promised to donate ten books to the old library.",
            "The friend promised to work at the library every weekend.",
            "The friend promised to pick up the speaker's mail before leaving home.",
            "The friend promised to send a message when arriving at the new library.",
            "The friend promised to build a quiet reading room next week."
          ],
          "correct": 3,
          "explanation": "{{Da kiku cewa}} introduces heard news, {{da wada dat}} introduces the promised content clause, and {{kiwan ta ariva tam}} is a relative adverb clause of time."
        },
        {
          "id": "by-rel-adv-content-3",
          "type": "mcq",
          "passage": "Mi da realiza cewa mi da bule miyo payun en restoran, kahan nos da kula dinera. Mi axa dat jerewala ja tanci ito.",
          "prompt": "Where did the speaker realize the umbrella was left?",
          "options": [
            "At the train station where they bought their tickets.",
            "In the office where the speaker works every morning.",
            "At the restaurant where they ate dinner.",
            "At the friend's house where they watched a movie.",
            "On the bus that drove past the park."
          ],
          "correct": 2,
          "explanation": "{{Da realiza cewa}} introduces the realization content clause, {{kahan nos da kula dinera}} specifies the restaurant as the place where they dined, and {{axa dat}} expresses the speaker's hope."
        },
        {
          "id": "by-rel-adv-content-4",
          "type": "mcq",
          "passage": null,
          "prompt": "Which Baseyu conjunction/particle specifically introduces a content clause ('that ...') after verbs like {{dize}}, {{jana}}, or {{karedi}}?",
          "options": [
            "cewa",
            "ma",
            "ba",
            "dara",
            "be"
          ],
          "correct": 0,
          "explanation": "{{Cewa}} (alongside {{dat}}) introduces content clauses after verbs of speech, thought, knowledge, or perception."
        },
        {
          "id": "by-rel-adv-content-5",
          "type": "mcq",
          "passage": null,
          "prompt": "Which sentence properly uses a relative adverb of place rather than a {{yan}} noun-head relative?",
          "options": [
            "{{Mi ju en xi, kahan mi rabota.}}",
            "{{Mi ju en xi, kem mi rabota.}}",
            "{{Mi ju en xi, kiyon mi rabota.}}",
            "{{Mi ju en xi, komu mi rabota.}}",
            "{{Mi ju en xi, ma mi rabota.}}"
          ],
          "correct": 0,
          "explanation": "{{Kahan}} ('where') functions as the relative adverb of place connecting {{mi rabota}} back to {{xi}}."
        },
        {
          "id": "by-rel-adv-content-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I know that she speaks Baseyu well.",
          "answer": "Mi jana cewa ta cata Baseyu bon.",
          "accept": [
            "Mi jana dat ta cata Baseyu bon.",
            "Mi jana cewa ta cata Baseyu bonemo.",
            "Mi jana dat ta cata Baseyu bonemo."
          ],
          "explanation": "Use {{cewa}} (or {{dat}}) after {{jana}} ('know') to introduce the content clause {{ta cata Baseyu bon}}."
        },
        {
          "id": "by-rel-adv-content-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: We visited the park where the children were playing.",
          "answer": "Nos da tembele parke, kahan ni anak da zai wan.",
          "accept": [
            "Nos da tembele parke en yan ni anak da zai wan."
          ],
          "explanation": "Relative adverb {{kahan}} ('where') introduces the place clause {{ni anak da zai wan}} ('the children were playing')."
        },
        {
          "id": "by-rel-adv-content-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Yixa da dize dat miyo sister va naru afiya xigero.}}",
          "answer": "The doctor said that my sister will become healthy soon.",
          "accept": [
            "The doctor told us that my sister will get healthy soon.",
            "The doctor said my sister will get well soon."
          ],
          "explanation": "{{Da dize dat}} introduces the reported content clause, with future {{va naru afiya xigero}} ('will become healthy soon')."
        },
        {
          "id": "by-rel-adv-content-9",
          "type": "fill",
          "prompt": "E xokan mi, ___ tu ariva a aviona-ganko.",
          "blanks": [
            {
              "answer": "kiwan",
              "accept": []
            }
          ],
          "gloss": "Call me, when you arrive at the airport.",
          "explanation": "{{Kiwan}} ('when') acts as a relative adverb of time linking the arrival clause to the main imperative."
        },
        {
          "id": "by-rel-adv-content-10",
          "type": "fill",
          "prompt": "Miyo pater fikar ___ dis bazar, ___ nos yoku bili gua, es maxi bon en xi.",
          "blanks": [
            {
              "answer": "cewa",
              "accept": [
                "dat"
              ]
            },
            {
              "answer": "kahan",
              "accept": []
            }
          ],
          "gloss": "My father thinks that this market, where we often buy fruit, is the best in the city.",
          "explanation": "{{Cewa}} (or {{dat}}) introduces the content clause after {{fikar}}, and {{kahan}} introduces the relative adverb clause of place ('where we often buy fruit')."
        }
      ]
    },
    {
      "id": "chal-clauses",
      "area": "clauses",
      "title": "Challenge",
      "blurb": "Combine yes/no and wh-questions, complex conjunctions, fronted and stranded {{yan}} relatives, relative adverbs, and {{cewa}}/{{dat}} content clauses.",
      "refs": [
        "Grammar Ch. 3 (Relative Clauses)",
        "Grammar Ch. 5 (Relative Adverbs)",
        "Grammar Ch. 8 (Adposition Fronting)",
        "Grammar Ch. 9 (Conjunctions)",
        "Grammar Ch. 10 (Questions)"
      ],
      "notes": [
        "Keep question types strictly separate: yes/no questions end in {{ma}} + {{?}} (or softened {{ba}} + {{?}}), while wh-questions open with {{kem}}/{{ki}}/{{kahan}}/{{kiwan}}/{{kiyon}}/{{komu}} and never add {{ma}}.",
        "Preposed subordinate clauses ({{Agar ...}}, {{Miama ...}}, {{Kabela ...}}, {{Duran ...}}) take a comma before the main clause; coordinate clauses link cleanly with {{i}}, {{o}}, {{dan}}, {{asi}}, {{bado}}.",
        "Choose the right clause linker: {{yan}} modifies a head noun (with stranded {{en}} or fronted {{en yan}}, {{ko yan}}, {{de yan}}), {{kahan}}/{{kiwan}} serve as relative adverbs of place and time, and {{cewa}}/{{dat}} introduce speech/thought content clauses."
      ],
      "examples": [
        [
          "Alimajia ko yan mi da cata da dize cewa eksam va es muda, agar nos estudi.",
          "The teacher with whom I spoke said that the exam will be easy, if we study."
        ],
        [
          "Kiyon tu na da arsalu mel kabela tu da likai kijiji, kahan tu dulu ju?",
          "Why did you not send the mail before you left the village, where you lived long ago?"
        ],
        [
          "Tu jana kem da eskeri kitab yan es an meza ma?",
          "Do you know who wrote the book that is on the table?"
        ]
      ],
      "exercises": [
        {
          "id": "chal-clauses-1",
          "type": "mcq",
          "passage": "Miyo jarina da suali: \"Tu jana kahan tiren-jan nu es ma?\" Mi da jab: \"Ya, ito es karib parke en yan nos da wan kabela-din, dan miama ito es karib, bus es mas rapida.\"",
          "prompt": "What advice or detail does the speaker give about reaching the new train station?",
          "options": [
            "The speaker does not know where the new train station is.",
            "It is near the park where they played yesterday, and although it is nearby, the bus is faster.",
            "It is far from the park, so they should walk instead of taking the bus.",
            "The train station is closed until tomorrow because of the rain.",
            "The neighbor already knows the station is next to the hospital."
          ],
          "correct": 1,
          "explanation": "The passage combines an embedded wh-clause inside a yes/no question ({{Tu jana kahan ... ma?}}), a fronted prepositional relative ({{parke en yan}}), and a concessive clause ({{miama ito es karib}})."
        },
        {
          "id": "chal-clauses-2",
          "type": "mcq",
          "passage": "Kabela nos da likai hotel, jerewala da dize cewa tiren va es dir, karan vento forti da po un puno an ruta. Ta da suali: \"Vos yau pauza aki o iku via bus ma?\"",
          "prompt": "Why will the train be late according to the hotel manager?",
          "options": [
            "Because the driver forgot the departure time at the station.",
            "Because strong wind knocked a tree onto the track/road.",
            "Because the hotel guests left their luggage on the platform.",
            "Because all trains stop running before evening in this city.",
            "Because the bus blocked the entrance to the hotel."
          ],
          "correct": 1,
          "explanation": "{{Kabela}} opens the preposed time clause, {{da dize cewa}} introduces the manager's report, {{karan}} gives the cause ({{vento forti da po un puno an ruta}}), and {{o ... ma?}} poses the choice question."
        },
        {
          "id": "chal-clauses-3",
          "type": "mcq",
          "passage": "Dosta ko yan miyo sister da safar a kape-xi da arsalu un mesaje. Ta da eskeri dat hotel en yan hum da baki da es mura, dan sala da es mui zafi i silensu.",
          "prompt": "How did the friend describe the hotel in the capital city?",
          "options": [
            "The hotel was expensive and noisy, so they left early.",
            "The hotel was far from the capital city and had no clean rooms.",
            "The sister could not find the hotel that the friend recommended.",
            "The friend forgot to send a message until they returned home.",
            "The hotel in which they stayed was cheap, yet the room was very clean and quiet."
          ],
          "correct": 4,
          "explanation": "Two fronted relatives appear back to back ({{Dosta ko yan}}, {{hotel en yan}}), linked via content clause {{da eskeri dat}} and contrast {{dan}}."
        },
        {
          "id": "chal-clauses-4",
          "type": "mcq",
          "passage": "Alimajia da suali a ni talib: \"Kem da baca kitab yan mi da tosia kabela wik-fin? Agar vos we fin ito, vos kan baki en kitab-gan hata ura lima.\"",
          "prompt": "What can students do if they have not yet finished the recommended book?",
          "options": [
            "They must return the book to the teacher immediately.",
            "They should ask their parents to buy a different book.",
            "They have to take the exam before reading the book.",
            "They can stay in the library until five o'clock.",
            "They may leave school early because the weekend is over."
          ],
          "correct": 3,
          "explanation": "{{Kem}} opens a wh-question containing an object relative ({{kitab yan mi da tosia}}), followed by conditional {{Agar}} + {{we}} ('not yet') + temporal {{hata}} ('until')."
        },
        {
          "id": "chal-clauses-5",
          "type": "mcq",
          "passage": "Miyo pater da rememo kijiji, kahan ta dulu ju, i ta da dize cewa nos va tembele tam nista somar. Ta da suali miyo mader: \"Tu wude suki viza nadi lau tena ba?\"",
          "prompt": "What did the father ask the mother using the confirmation particle {{ba}}?",
          "options": [
            "He asked when they would move back to the village permanently.",
            "He asked why the old river dried up last summer.",
            "He softly asked whether she would like to see the old river again.",
            "He asked who still lives in the house near the river.",
            "He asked whether she already bought train tickets for next summer."
          ],
          "correct": 2,
          "explanation": "{{Kahan ta dulu ju}} is a relative adverb of place, {{da dize cewa}} introduces his plan, and {{Tu wude suki viza nadi lau tena ba?}} uses {{ba}} for a gentle confirmation question."
        },
        {
          "id": "chal-clauses-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Did you hear that the friend with whom we studied will visit our city tomorrow?",
          "answer": "Tu da kiku cewa dosta ko yan nos da estudi va tembele noso xi nista-din ma?",
          "accept": [
            "Tu da kiku dat dosta ko yan nos da estudi va tembele noso xi nista-din ma?",
            "Vos da kiku cewa dosta ko yan nos da estudi va tembele noso xi nista-din ma?"
          ],
          "explanation": "Combine yes/no {{ma?}} at the end, content clause {{cewa}}/{{dat}} after {{kiku}}, and fronted prepositional relative {{dosta ko yan nos da estudi}}."
        },
        {
          "id": "chal-clauses-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Although I was tired, I waited at the station until the train arrived.",
          "answer": "Miama mi da es taka, mi da pauza a jan hata tiren da ariva.",
          "accept": [
            "Miama mi da es taka, mi da pauza a tiren-jan hata tiren da ariva.",
            "Miama mi da es taka, mi da pauza en tiren-jan hata tiren da ariva."
          ],
          "explanation": "{{Miama}} opens the preposed concessive clause with a comma, and {{hata}} ('until') introduces the endpoint clause {{tiren da ariva}}."
        },
        {
          "id": "chal-clauses-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Kiyon tu fikar dat kisa yan miyo birada da eskeri na es sahi?}}",
          "answer": "Why do you think that the story that my brother wrote is not true?",
          "accept": [
            "Why do you think that the story my brother wrote is not true?",
            "Why do you think the story that my brother wrote is not right?"
          ],
          "explanation": "{{Kiyon}} asks 'why' (no {{ma}}), {{fikar dat}} opens the content clause, and {{kisa yan miyo birada da eskeri}} is an object relative clause."
        },
        {
          "id": "chal-clauses-9",
          "type": "fill",
          "prompt": "___ tu ariva a kijiji ___ ___ miyo mader ju, e arsalu mesaje a mi.",
          "blanks": [
            {
              "answer": "Kiwan",
              "accept": [
                "Agar"
              ]
            },
            {
              "answer": "en",
              "accept": []
            },
            {
              "answer": "yan",
              "accept": []
            }
          ],
          "gloss": "When you arrive at the village in which my mother lives, send a message to me.",
          "explanation": "{{Kiwan}} opens the preposed temporal clause, and {{en yan}} fronts the preposition {{en}} before relative {{yan}}."
        },
        {
          "id": "chal-clauses-10",
          "type": "fill",
          "prompt": "Alimajia da dize ___ nos xude estudi bon, ___ eksam va es konani, dan tu ja junbi ___?",
          "blanks": [
            {
              "answer": "cewa",
              "accept": [
                "dat"
              ]
            },
            {
              "answer": "karan",
              "accept": []
            },
            {
              "answer": "ma",
              "accept": [
                "ba"
              ]
            }
          ],
          "gloss": "The teacher said that we should study well, because the exam will be difficult, and are you already prepared?",
          "explanation": "{{Cewa}}/{{dat}} introduces the reported speech clause, {{karan}} gives the reason ('because'), and {{ma}} closes the yes/no question."
        }
      ]
    },
    {
      "id": "by-euphony",
      "area": "affixes",
      "title": "Affix connectors & (C)V(C) preservation",
      "blurb": "Keep every Baseyu root intact while adding or dropping parenthesized connector letters around it.",
      "refs": [
        "Grammar Ch. 12 (Affixes)",
        "Grammar Ch. 1 (Syllable Structure)"
      ],
      "notes": [
        "Baseyu roots never clip or mutate when an affix attaches; instead, the affix adapts using an optional connecting letter shown in parentheses.",
        "Insert a parenthesized connecting vowel to separate two consonants and preserve Baseyu's (C)V(C) syllable structure: {{jardin}} + {{-(o)wala}} → {{jardinowala}}, {{pag(u)-}} + {{baca}} → {{pagubaca}}.",
        "Insert a parenthesized connecting consonant to separate two vowels: {{u(w)-}} + {{ajil}} → {{uwajil}}, {{batu}} + {{-(y)et}} → {{batuyet}}, {{re(h)-}} + {{uniza}} → {{rehuniza}}.",
        "Drop the parenthesized connector whenever no clash occurs: {{arte}} + {{-(a)jia}} → {{artejia}}, {{pag(u)-}} + {{alim}} → {{pagalim}}, {{kitab}} + {{-(y)et}} → {{kitabet}}."
      ],
      "examples": [
        [
          "Jardinowala zai rabota en jardin.",
          "The gardener is working in the garden."
        ],
        [
          "Artejia da canzau imaje sundari.",
          "The artist created a beautiful image."
        ],
        [
          "Uwajil es uzaruri pora kenajia.",
          "Agility is a necessity for a swordsman."
        ],
        [
          "Pagalim es rabota juyau en eskula.",
          "Teaching is important work in school."
        ]
      ],
      "exercises": [
        {
          "id": "by-euphony-1",
          "type": "mcq",
          "prompt": "Which derived word correctly joins {{jardin}} (garden) with {{-(o)wala}} (caretaker/profession)?",
          "options": [
            "{{jardinwala}}",
            "{{jardinowala}}",
            "{{jardiwala}}",
            "{{jardinawala}}",
            "{{jardinewala}}"
          ],
          "correct": 1,
          "explanation": "{{jardin}} ends in a consonant ({{n}}) and {{-wala}} starts with a consonant ({{w}}), so the parenthesized connecting vowel {{o}} is inserted: {{jardinowala}}. The root {{jardin}} never drops its final {{n}}.",
          "passage": null
        },
        {
          "id": "by-euphony-2",
          "type": "mcq",
          "prompt": "Which derived word correctly joins {{u(w)-}} (abstract noun) with {{ajil}} (agile) to mean 'agility'?",
          "options": [
            "{{uajil}}",
            "{{ujil}}",
            "{{uhajil}}",
            "{{uwajil}}",
            "{{uyajil}}"
          ],
          "correct": 3,
          "explanation": "{{u(w)-}} ends in a vowel and {{ajil}} starts with a vowel, so the parenthesized connecting consonant {{w}} separates the two vowels: {{uwajil}}.",
          "passage": null
        },
        {
          "id": "by-euphony-3",
          "type": "fill",
          "prompt": "___ da canzau imaje, i ___ zai kuida ni mea.",
          "gloss": "The artist created an image, and the gardener is caring for the plants.",
          "blanks": [
            {
              "answer": "Artejia",
              "accept": []
            },
            {
              "answer": "jardinowala",
              "accept": []
            }
          ],
          "explanation": "{{arte}} ends in a vowel, so {{-(a)jia}} drops its connector to form {{artejia}}; {{jardin}} ends in a consonant, so {{-(o)wala}} keeps {{o}} to form {{jardinowala}}."
        },
        {
          "id": "by-euphony-4",
          "type": "mcq",
          "prompt": "According to the passage about school teamwork, which statement accurately describes the connector letters used?",
          "options": [
            "{{Pagalim}} drops {{u}} before a vowel, while {{uwadab}} and {{uwajil}} insert {{w}} before vowels.",
            "{{Pagalim}} inserts {{u}} before a vowel, while {{artejia}} inserts {{a}} after a vowel.",
            "{{Alimajia}} drops {{a}} after a consonant, while {{uwadab}} drops {{w}} before a vowel.",
            "{{Artejia}} clips the final vowel of {{arte}} to prevent a consonant cluster.",
            "{{Uwajil}} drops the first vowel of {{ajil}} so the prefix can attach directly."
          ],
          "correct": 0,
          "explanation": "In {{pag(u)-}} + {{alim}}, the root starts with a vowel so {{u}} is omitted ({{pagalim}}). In {{u(w)-}} + {{adab}}/{{ajil}}, two vowels would clash so {{w}} is inserted ({{uwadab}}, {{uwajil}}). {{alim}} + {{-(a)jia}} keeps {{a}} ({{alimajia}}), while {{arte}} + {{-(a)jia}} drops {{a}} ({{artejia}}).",
          "passage": "Pagalim en eskula haja uwadab i uwajil. Artejia i alimajia daima rabota juntamo."
        },
        {
          "id": "by-euphony-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Agility is a necessity for a swordsman.",
          "answer": "Uwajil es uzaruri pora kenajia.",
          "accept": [],
          "explanation": "{{u(w)-}} keeps {{w}} before vowel-initial {{ajil}} ({{uwajil}}) but drops {{w}} before consonant-initial {{zaruri}} ({{uzaruri}}); {{ken}} + {{-(a)jia}} inserts {{a}} ({{kenajia}})."
        },
        {
          "id": "by-euphony-6",
          "type": "fill",
          "prompt": "Nos va ___ dis garupa a festa.",
          "gloss": "We will reunite this group at the party.",
          "blanks": [
            {
              "answer": "rehuniza",
              "accept": []
            }
          ],
          "explanation": "{{re(h)-}} inserts its connecting consonant {{h}} before vowel-initial {{uniza}} (unite) to produce {{rehuniza}}."
        },
        {
          "id": "by-euphony-7",
          "type": "mcq",
          "prompt": "In this village scene, why does {{batuyet}} contain {{y}} while {{kitabet}} does not?",
          "options": [
            "{{Batu}} is an irregular root that adds {{y}} before every suffix.",
            "{{Kitab}} is a borrowed word that never takes connecting consonants.",
            "{{Batu}} ends in a vowel so {{-(y)et}} inserts {{y}}, whereas {{kitab}} ends in a consonant so {{y}} is dropped.",
            "{{Batuyet}} uses the adjective suffix {{-(y)i}}, whereas {{kitabet}} uses {{-(y)et}}.",
            "{{Kitabet}} drops the final vowel of {{kitab}} to avoid a long syllable."
          ],
          "correct": 2,
          "explanation": "The diminutive suffix is {{-(y)et}}: after vowel-final {{batu}} it inserts {{y}} ({{batuyet}}, pebble), whereas after consonant-final {{kitab}} no vowel clash occurs so it attaches directly as {{-et}} ({{kitabet}}, booklet).",
          "passage": "En kijiji, batuyet es karib nadi, dan kitabet es an meza. Jardinowala da baca kitabet kabela nit."
        },
        {
          "id": "by-euphony-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Pagubaca i pageskeri es mui juyau pora pagestudi.}}",
          "answer": "Reading and writing are very important for studying.",
          "accept": [
            "The act of reading and the act of writing are very important for studying.",
            "Reading and writing are very important for study."
          ],
          "explanation": "{{pag(u)-}} keeps {{u}} before consonant-initial {{baca}} ({{pagubaca}}) and drops {{u}} before vowel-initial {{eskeri}} ({{pageskeri}}) and {{estudi}} ({{pagestudi}})."
        },
        {
          "id": "by-euphony-9",
          "type": "fill",
          "prompt": "Miyo dosta da ___ tayo doma pos tufan.",
          "gloss": "My friend rebuilt his house after the storm.",
          "blanks": [
            {
              "answer": "rebauna",
              "accept": []
            }
          ],
          "explanation": "{{bauna}} begins with a consonant, so {{re(h)-}} drops its connecting {{h}} to form {{rebauna}} (rebuild)."
        },
        {
          "id": "by-euphony-10",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The gardener read a booklet in the garden.",
          "answer": "Jardinowala da baca kitabet en jardin.",
          "accept": [
            "Jardinowala da baca un kitabet en jardin."
          ],
          "explanation": "{{jardin}} + {{-(o)wala}} inserts {{o}} ({{jardinowala}}), and {{kitab}} + {{-(y)et}} drops {{y}} ({{kitabet}})."
        }
      ]
    },
    {
      "id": "by-agents",
      "area": "affixes",
      "title": "People & role affixes",
      "blurb": "Distinguish Baseyu's six agent affixes — {{-(e)re}}, {{-(o)wala}}, {{-(a)jia}}, {{-(a)jen}}, {{-(y)is}}, and {{ma(h)-}} — plus {{-jen}} compounds.",
      "refs": [
        "Grammar Ch. 2 (Agent Nouns)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "Baseyu uses six distinct agent affixes instead of a single '-er' suffix, keeping habitual actions, service jobs, and specialized fields clearly separated.",
        "{{-(e)re}} marks a habitual doer ({{eskire}} skier, {{nadere}} swimmer, {{aidere}} helper); {{-(o)wala}} marks someone who tends to or runs something professionally ({{barowala}} bartender, {{bakewala}} baker, {{abelawala}} beekeeper); {{-(a)jia}} marks a specialist in arts, trades, or sciences ({{dentajia}} dentist, {{artejia}} artist, {{kuzinajia}} chef, {{alimajia}} teacher).",
        "{{-(a)jen}} marks nationality, ethnicity, or region ({{Nihonajen}} Japanese person, {{Amerikajen}} American), while {{-(y)is}} marks a follower of a religion, philosophy, or practice ({{Budayis}} Buddhist, {{femiyis}} feminist, {{aketivis}} activist).",
        "The prefix {{ma(h)-}} marks a patient or recipient — someone who undergoes an action ({{matalak}} divorcee, {{malen}} trainee, {{mapaye}} payee, {{macuxi}} attendee, {{mahizan}} permittee).",
        "Hyphenated {{-jen}} compounds express an integral community or character attribute, as in {{kijiji-jen}} (villager) or {{abore-jen}} (boring person)."
      ],
      "examples": [
        [
          "Dentajia da aide nadere joven a hospital.",
          "The dentist helped the young swimmer at the hospital."
        ],
        [
          "Barowala i bakewala zai rabota en xi.",
          "The bartender and the baker are working in the city."
        ],
        [
          "Nihonajen es Budayis i alimajia bon.",
          "The Japanese person is a Buddhist and a good teacher."
        ],
        [
          "Malen da kiku a nasiha de alimajia.",
          "The trainee listened to the teacher's advice."
        ],
        [
          "Kijiji-jen da temu artejia a bazar.",
          "The villager met the artist at the market."
        ]
      ],
      "exercises": [
        {
          "id": "by-agents-1",
          "type": "mcq",
          "prompt": "Which agent affix marks a person who tends to, takes care of, or runs something as a profession (as in {{barowala}} or {{jardinowala}})?",
          "options": [
            "{{-(e)re}}",
            "{{-(a)jia}}",
            "{{-(o)wala}}",
            "{{-(a)jen}}",
            "{{ma(h)-}}"
          ],
          "correct": 2,
          "explanation": "{{-(o)wala}} marks service and caretaker professions ({{barowala}}, {{bakewala}}, {{jardinowala}}). {{-(e)re}} is a habitual doer, {{-(a)jia}} is an arts/sciences specialist, {{-(a)jen}} marks origin, and {{ma(h)-}} marks a recipient.",
          "passage": null
        },
        {
          "id": "by-agents-2",
          "type": "mcq",
          "prompt": "Which word means 'trainee' (someone being trained) using the recipient prefix {{ma(h)-}}?",
          "options": [
            "{{malen}}",
            "{{lenere}}",
            "{{lenajia}}",
            "{{lenowala}}",
            "{{lenajen}}"
          ],
          "correct": 0,
          "explanation": "{{ma(h)-}} + {{len}} (train) gives {{malen}} (trainee), someone who receives training rather than performs it.",
          "passage": null
        },
        {
          "id": "by-agents-3",
          "type": "fill",
          "prompt": "___ da kula en restoran de ___ bon.",
          "gloss": "The swimmer ate in the good chef's restaurant.",
          "blanks": [
            {
              "answer": "Nadere",
              "accept": []
            },
            {
              "answer": "kuzinajia",
              "accept": []
            }
          ],
          "explanation": "{{nade}} + {{-(e)re}} forms habitual doer {{nadere}} (swimmer), while {{kuzin}} + {{-(a)jia}} forms specialist {{kuzinajia}} (chef)."
        },
        {
          "id": "by-agents-4",
          "type": "mcq",
          "prompt": "Based on the café introduction, what is true about the three people mentioned?",
          "options": [
            "The Japanese person is a baker, the villager is a dentist, and the bartender is a Buddhist.",
            "The Japanese person is a swimmer, the villager is a trainee, and the bartender is an artist.",
            "The Japanese person is an American chef, the villager is a payee, and the bartender is a skier.",
            "The Japanese person is a divorcee, the villager is a teacher, and the bartender is a beekeeper.",
            "The Japanese person is a Buddhist teacher, the villager is a beekeeper, and the bartender is an activist."
          ],
          "correct": 4,
          "explanation": "{{Nihonajen}} (Japanese person) is {{Budayis}} (Buddhist) and {{alimajia}} (teacher); {{kijiji-jen}} (villager) is {{abelawala}} (beekeeper); and {{barowala}} (bartender) is {{aketivis}} (activist).",
          "passage": "En kaferia, Nihonajen es Budayis i alimajia. Tayo dosta es kijiji-jen i abelawala, i barowala es aketivis."
        },
        {
          "id": "by-agents-5",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Dentajia da aide eskire joven a hospital.}}",
          "answer": "The dentist helped the young skier at the hospital.",
          "accept": [
            "A dentist helped the young skier at the hospital.",
            "The dentist helped a young skier at the hospital."
          ],
          "explanation": "{{dentajia}} (specialist: dentist), {{eskire}} (habitual agent: skier), and adjective {{joven}} follows the noun."
        },
        {
          "id": "by-agents-6",
          "type": "fill",
          "prompt": "___ da jab ala suali de alimajia adabemo.",
          "gloss": "The permittee answered all of the teacher's questions politely.",
          "blanks": [
            {
              "answer": "Mahizan",
              "accept": []
            }
          ],
          "explanation": "{{ma(h)-}} inserts connecting {{h}} before vowel-initial {{izan}} (permit) to form {{mahizan}} (permittee)."
        },
        {
          "id": "by-agents-7",
          "type": "mcq",
          "prompt": "In this workshop report, which role belongs to the person who receives payment?",
          "options": [
            "The attendee ({{macuxi}}) receives the payment from the trainee.",
            "The habitual helper ({{aidere}}) receives the payment from the baker.",
            "The specialist programmer ({{pureskerijia}}) is the payee ({{mapaye}}) who receives payment.",
            "The baker ({{bakewala}}) is the payee who sends money to the attendee.",
            "The villager ({{kijiji-jen}}) is the sender ({{arsalure}}) who pays the baker."
          ],
          "correct": 2,
          "explanation": "{{pureskerijia}} (programmer) is explicitly identified as {{mapaye}} (payee, {{ma(h)-}} + {{paye}}), while {{macuxi}} is an attendee and {{bakewala}} is the baker.",
          "passage": "Macuxi da viza bakewala i pureskerijia. Pureskerijia es mapaye yan da pokea moneta alan-din."
        },
        {
          "id": "by-agents-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The villager met the baker and the artist at the market.",
          "answer": "Kijiji-jen da temu bakewala i artejia a bazar.",
          "accept": [],
          "explanation": "{{kijiji-jen}} uses a hyphenated {{-jen}} compound, {{bakewala}} uses {{-(o)wala}} (profession), and {{artejia}} uses {{-(a)jia}} (specialist)."
        },
        {
          "id": "by-agents-9",
          "type": "fill",
          "prompt": "Dis ___ es ___ yan sika Baseyu en eskula.",
          "gloss": "This American is a feminist who learns Baseyu at school.",
          "blanks": [
            {
              "answer": "Amerikajen",
              "accept": []
            },
            {
              "answer": "femiyis",
              "accept": []
            }
          ],
          "explanation": "{{Amerika}} + {{-(a)jen}} drops {{a}} to form {{Amerikajen}} (American), and {{femi}} + {{-(y)is}} inserts {{y}} after vowel-final {{femi}} to form {{femiyis}} (feminist)."
        },
        {
          "id": "by-agents-10",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Matalak da naru dosta bon ko aidere de kijiji.}}",
          "answer": "The divorcee became a good friend with the helper of the village.",
          "accept": [
            "The divorcee became good friends with the village helper.",
            "The divorcee became a good friend with the village helper."
          ],
          "explanation": "{{matalak}} ({{ma(h)-}} + {{talak}}) is a divorcee, and {{aidere}} ({{aide}} + {{-(e)re}}) is a habitual helper."
        }
      ]
    },
    {
      "id": "by-abstract-places",
      "area": "affixes",
      "title": "Gerunds, abstract nouns, places & fields",
      "blurb": "Build gerunds ({{pag(u)-}}), abstract states ({{u(w)-}}), shops ({{-(e)ria}}), regions ({{-(y)ia}}), languages ({{-(e)yu}}), sciences ({{-(i)loji}}), and philosophies ({{-(i)sem}}).",
      "refs": [
        "Grammar Ch. 2 (Noun Gerund & Abstract Nouns)",
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "{{pag(u)-}} forms noun gerunds ('the act of doing X') from verbs: {{pagupau}} (running), {{pagukaja}} (hunting), {{pagubaca}} (reading), {{pagestudi}} (studying).",
        "{{u(w)-}} forms abstract nouns naming a state, quality, or idea: {{uwafiya}} (health), {{uwaman}} (safety), {{ujentil}} (kindness), {{uwabore}} (boredom), {{umahal}} (expensiveness).",
        "{{-(e)ria}} marks a commercial shop selling a product ({{kitaberia}} bookstore, {{bakeria}} bakery, {{dawaria}} pharmacy, {{kaferia}} café, {{duseria}} sweetshop), whereas {{-(y)ia}} marks a region, territory, or country ({{rejayia}} kingdom, {{Estiyia}} Estonia, {{Latviyia}} Latvia).",
        "Fields and systems use three dedicated suffixes: {{-(e)yu}} for languages ({{Baseyu}}, {{Engaleyu}}, {{Nihoneyu}}, {{Arabeyu}}), {{-(i)loji}} for scientific studies ({{ardiloji}} geology, {{ekoloji}} ecology, {{fisikaloji}} physics), and {{-(i)sem}} for beliefs or ideologies ({{Budasem}} Buddhism, {{femisem}} feminism, {{realisem}} realism)."
      ],
      "examples": [
        [
          "Pagukaja es humo xok favori.",
          "Hunting is their favorite hobby."
        ],
        [
          "Uwafiya i uwaman es mui juyau pora ala famile.",
          "Health and safety are very important for every family."
        ],
        [
          "Mi da bili kitab a kitaberia i dawa a dawaria.",
          "I bought a book at the bookstore and medicine at the pharmacy."
        ],
        [
          "Ta sika ekoloji i cata Nihoneyu.",
          "She studies ecology and speaks Japanese."
        ]
      ],
      "exercises": [
        {
          "id": "by-abstract-places-1",
          "type": "mcq",
          "prompt": "Which prefix turns a verb into a noun gerund meaning 'the act of ...' (as in {{pagupau}}, running)?",
          "options": [
            "{{u(w)-}}",
            "{{ma(h)-}}",
            "{{re(h)-}}",
            "{{pag(u)-}}",
            "{{en(i)-}}"
          ],
          "correct": 3,
          "explanation": "{{pag(u)-}} creates noun gerunds ('the act of'), whereas {{u(w)-}} creates abstract quality/state nouns like {{uwafiya}} (health).",
          "passage": null
        },
        {
          "id": "by-abstract-places-2",
          "type": "mcq",
          "prompt": "Which word uses {{-(e)ria}} (place that sells something) to mean 'bookstore'?",
          "options": [
            "{{kitaberia}}",
            "{{kitabiyia}}",
            "{{kitabiloji}}",
            "{{kitabeyu}}",
            "{{kitabisem}}"
          ],
          "correct": 0,
          "explanation": "{{kitab}} + {{-(e)ria}} inserts connecting {{e}} to form {{kitaberia}} (bookstore). {{-(y)ia}} is for regions/territories, {{-(i)loji}} for studies, {{-(e)yu}} for languages, and {{-(i)sem}} for beliefs.",
          "passage": null
        },
        {
          "id": "by-abstract-places-3",
          "type": "fill",
          "prompt": "Tayo ___ va gaixen agar ta len mai din.",
          "gloss": "His running will improve if he trains every day.",
          "blanks": [
            {
              "answer": "pagupau",
              "accept": []
            }
          ],
          "explanation": "{{pag(u)-}} + {{pau}} (run) inserts connecting {{u}} to form the gerund {{pagupau}} (running)."
        },
        {
          "id": "by-abstract-places-4",
          "type": "mcq",
          "prompt": "In the traveler's note, which two places did the speaker visit to buy items, and which is a territory?",
          "options": [
            "The speaker bought items at {{rejayia}} and {{Estiyia}}, while {{bakeria}} is a territory.",
            "The speaker bought items at {{bakeria}} and {{dawaria}}, while {{rejayia}} is a kingdom (territory).",
            "The speaker bought items at {{kaferia}} and {{Latviyia}}, while {{dawaria}} is a science.",
            "The speaker bought items at {{duseria}} and {{rejayia}}, while {{bakeria}} is a language.",
            "The speaker bought items at {{kitaberia}} and {{rejayia}}, while {{dawaria}} is a belief."
          ],
          "correct": 1,
          "explanation": "{{bakeria}} (bakery) and {{dawaria}} (pharmacy) use {{-(e)ria}} for shops, whereas {{rejayia}} (kingdom) uses {{-(y)ia}} for a region or realm.",
          "passage": "En rejayia kadim, mi da bili dawa a dawaria i kula a bakeria. Ala nas da dekau ujentil."
        },
        {
          "id": "by-abstract-places-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Health and safety are very important.",
          "answer": "Uwafiya i uwaman es mui juyau.",
          "accept": [],
          "explanation": "Both {{afiya}} and {{aman}} start with vowels, so {{u(w)-}} inserts connecting {{w}} in {{uwafiya}} (health) and {{uwaman}} (safety)."
        },
        {
          "id": "by-abstract-places-6",
          "type": "fill",
          "prompt": "Mi sika ___ i ___, i mi cata ___ ko miyo dosta.",
          "gloss": "I study ecology and geology, and I speak English with my friend.",
          "blanks": [
            {
              "answer": "ekoloji",
              "accept": []
            },
            {
              "answer": "ardiloji",
              "accept": []
            },
            {
              "answer": "Engaleyu",
              "accept": []
            }
          ],
          "explanation": "{{-(i)loji}} forms fields of study ({{ekoloji}}, {{ardiloji}}) and {{-(e)yu}} forms language names ({{Engaleyu}})."
        },
        {
          "id": "by-abstract-places-7",
          "type": "mcq",
          "prompt": "What is the speaker's main observation in this university passage?",
          "options": [
            "Studying {{fisikaloji}} prevents boredom, while {{Budasem}} forbids speaking {{Arabeyu}}.",
            "The speaker opened a bookstore in {{Latviyia}} to teach {{Arabeyu}}.",
            "The speaker dislikes {{realisem}} and prefers hunting over reading.",
            "The speaker studies {{fisikaloji}} and {{Budasem}}, and notes that studying removes boredom.",
            "The speaker found that {{umahal}} makes books unavailable in the café."
          ],
          "correct": 3,
          "explanation": "The passage states the speaker studies {{fisikaloji}} (physics) and {{Budasem}} (Buddhism), speaks {{Arabeyu}}, and finds that {{pagestudi}} (studying) removes {{uwabore}} (boredom).",
          "passage": "Mi sika fisikaloji i Budasem, i mi cata Arabeyu. En miyo opinau, pagestudi es bon karan ito texi uwabore."
        },
        {
          "id": "by-abstract-places-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi da bili kafe a kaferia i kitab a kitaberia.}}",
          "answer": "I bought coffee at the café and a book at the bookstore.",
          "accept": [
            "I bought coffee at the cafe and a book at the bookstore.",
            "I bought coffee at a café and a book at a bookstore."
          ],
          "explanation": "{{kaferia}} (café) and {{kitaberia}} (bookstore) both use shop suffix {{-(e)ria}}."
        },
        {
          "id": "by-abstract-places-9",
          "type": "fill",
          "prompt": "Ta da eskeri kitab kuhusu ___ i ___ en Latviyia.",
          "gloss": "She wrote a book about feminism and realism in Latvia.",
          "blanks": [
            {
              "answer": "femisem",
              "accept": []
            },
            {
              "answer": "realisem",
              "accept": []
            }
          ],
          "explanation": "{{-(i)sem}} derives belief/movement nouns: {{femisem}} (feminism) and {{realisem}} (realism)."
        },
        {
          "id": "by-abstract-places-10",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Hunting is their favorite hobby.",
          "answer": "Pagukaja es humo xok favori.",
          "accept": [],
          "explanation": "{{pag(u)-}} + {{kaja}} forms gerund {{pagukaja}} (hunting); adjective {{favori}} follows {{xok}} (hobby)."
        }
      ]
    },
    {
      "id": "by-degree-size",
      "area": "affixes",
      "title": "Ability, degree, size & modifier suffixes",
      "blurb": "Master {{-(a)bil}}, {{-(i)du}}, {{-(i)xa}}, and {{-(y)et}}, and contrast them with {{-(y)i}}, {{-(a)ne}}, {{-(e)do}}, {{-(e)mo}}, {{-(i)za}}, and {{-(i)zan}}.",
      "refs": [
        "Grammar Ch. 12 (Affixes)",
        "Grammar Ch. 6 (Verbing & Nominalization)",
        "Grammar Ch. 7 (Adjectives)"
      ],
      "notes": [
        "{{-(a)bil}} expresses ability or '-able' ({{bacabil}} legible, {{avebil}} available, {{badilabil}} changeable), while {{-(i)du}} expresses a measurable degree, amount, or extent ({{gaudu}} height, {{amikidu}} depth, {{duridu}} distance, {{goramidu}} temperature, {{fortidu}} strength).",
        "Size suffixes contrast directly: {{-(i)xa}} is augmentative (huge/grand: {{domaxa}} huge house, {{kitabixa}} huge book, {{batuxa}} boulder), while {{-(y)et}} is diminutive (small/little: {{domayet}} cottage, {{kitabet}} booklet, {{batuyet}} pebble, {{buset}} minibus).",
        "Modifier suffixes keep roles clear: {{-(y)i}} forms general adjectives ({{savori}}, {{buleyi}}), {{-(a)ne}} forms continuous '-ing' adjectives ({{kanxinane}}, {{aborene}}, {{arivane}}), {{-(e)do}} forms past-participle '-ed' adjectives ({{farizedo}}, {{finedo}}, {{perdedo}}), and {{-(e)mo}} derives adverbs ({{silensumo}}, {{adabemo}}).",
        "Causative pairs link actions to results: {{-(i)za}} turns an adjective or noun into a causative verb ({{afilaza}} sharpen, {{bukaza}} open, {{muraza}} cheapen, {{armoniza}} harmonize), and {{-(i)zan}} names the resulting process or state ({{batuzan}} petrification, {{normazan}} normalization, {{armonizan}} harmonization)."
      ],
      "examples": [
        [
          "Dis kitabixa na es bacabil, dan kitabet es kilaro.",
          "This huge book is not legible, but the booklet is clear."
        ],
        [
          "Nos da konta gaudu de montan i duridu a xi.",
          "We measured the height of the mountain and the distance to the city."
        ],
        [
          "Kuzinajia bon daima haja afilaza tayo caku.",
          "A good chef always needs to sharpen his knife."
        ],
        [
          "Ta da anda silensumo a domayet karib nadiyet.",
          "She walked quietly to the cottage near the creek."
        ]
      ],
      "exercises": [
        {
          "id": "by-degree-size-1",
          "type": "mcq",
          "prompt": "Which suffix creates a noun of measurable degree, extent, or quantity (as in {{gaudu}} height and {{goramidu}} temperature)?",
          "options": [
            "{{-(a)bil}}",
            "{{-(i)xa}}",
            "{{-(y)et}}",
            "{{-(i)zan}}",
            "{{-(i)du}}"
          ],
          "correct": 4,
          "explanation": "{{-(i)du}} expresses measurable degree or extent ({{gau}} + {{-(i)du}} → {{gaudu}}, {{goram}} + {{-(i)du}} → {{goramidu}}).",
          "passage": null
        },
        {
          "id": "by-degree-size-2",
          "type": "mcq",
          "prompt": "Which pair correctly contrasts the augmentative ('huge house') and diminutive ('cottage') of {{doma}}?",
          "options": [
            "{{domaxa}} and {{domayet}}",
            "{{domadu}} and {{domabil}}",
            "{{domaza}} and {{domazan}}",
            "{{domane}} and {{domado}}",
            "{{domayi}} and {{domamo}}"
          ],
          "correct": 0,
          "explanation": "{{-(i)xa}} forms the augmentative {{domaxa}} (huge house) and {{-(y)et}} forms the diminutive {{domayet}} (cottage).",
          "passage": null
        },
        {
          "id": "by-degree-size-3",
          "type": "fill",
          "prompt": "Dis kisa es ___, dan miyo dosta es ___ karan ta na suki ito.",
          "gloss": "This story is interesting, but my friend is bored because he does not like it.",
          "blanks": [
            {
              "answer": "kanxinane",
              "accept": []
            },
            {
              "answer": "abredo",
              "accept": [
                "aboredo"
              ]
            }
          ],
          "explanation": "{{-(a)ne}} creates the active continuous adjective {{kanxinane}} (interesting), while {{-(e)do}} creates the past-participle state {{abredo}}/{{aboredo}} (bored)."
        },
        {
          "id": "by-degree-size-4",
          "type": "mcq",
          "prompt": "In this mountain hike report, what did the group notice along the path?",
          "options": [
            "They carried a huge boulder down the path, and their minibus easily reached the snowy top of the mountain.",
            "They measured the shallow depth of the wide river and discovered that their trail booklet was completely illegible.",
            "They saw a huge boulder and small pebbles, and they measured the mountain's height and the distance to the cottage.",
            "They sharpened a pocket knife outside the small cottage and froze apple juice inside the parked minibus.",
            "They walked loudly past a huge mansion, ignored the little creek, and forgot to check the map distance."
          ],
          "correct": 2,
          "explanation": "The passage contrasts {{batuxa}} (boulder, {{-(i)xa}}) with {{batuyet}} (pebble, {{-(y)et}}), and uses {{gaudu}} (height) and {{duridu}} (distance, {{-(i)du}}) to {{domayet}} (cottage).",
          "passage": "An dau, nos da viza batuxa i anik batuyet karib nadiyet. Nos da konta gaudu de montan i duridu a domayet."
        },
        {
          "id": "by-degree-size-5",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Dis jus es mui savori, dan ta es mui buleyi.}}",
          "answer": "This juice is very tasty, but he is very forgetful.",
          "accept": [
            "This juice is very tasty, but she is very forgetful."
          ],
          "explanation": "{{-(y)i}} forms simple adjectives: {{savori}} (tasty) and {{buleyi}} (forgetful, inserting {{y}} after vowel-final {{bule}})."
        },
        {
          "id": "by-degree-size-6",
          "type": "fill",
          "prompt": "Dukan da ___ kima de buset, i dis tiket bado es ___.",
          "gloss": "The shop lowered the price of the minibus, and this ticket is still available.",
          "blanks": [
            {
              "answer": "muraza",
              "accept": []
            },
            {
              "answer": "avebil",
              "accept": []
            }
          ],
          "explanation": "{{mura}} (cheap) + {{-(i)za}} forms causative verb {{muraza}} (cheapen/lower price), and {{ave}} + {{-(a)bil}} forms {{avebil}} (available)."
        },
        {
          "id": "by-degree-size-7",
          "type": "mcq",
          "prompt": "How do {{-(i)za}} and {{-(i)zan}} differ in this science museum note?",
          "options": [
            "{{Batuzan}} is a causative verb meaning 'to petrify', while {{afilaza}} and {{armoniza}} are abstract nouns naming states.",
            "{{Armoniza}} is a manner adverb meaning 'harmoniously', while {{armonizan}} and {{normazan}} are comparative adjectives.",
            "{{Afilaza}} and {{armoniza}} are causative verbs ('make sharp/harmonious'), while {{batuzan}} and {{normazan}} name the resulting processes.",
            "{{Normazan}} marks a measurable physical degree, while {{batuzan}} and {{armoniza}} mark augmentative and diminutive nouns.",
            "{{Batuzan}} is a passive participle meaning 'petrified', while {{normazan}} is an active participle meaning 'normalizing'."
          ],
          "correct": 2,
          "explanation": "{{-(i)za}} turns adjectives or nouns into causative verbs ({{afilaza}} sharpen, {{armoniza}} harmonize), whereas {{-(i)zan}} turns them into process/result nouns ({{batuzan}} petrification, {{normazan}} normalization).",
          "passage": "Dis fosil es natija de batuzan. En sala adero, alimajia da biyak normazan i komu nos kan armoniza sistema."
        },
        {
          "id": "by-degree-size-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: She walked quietly to the cottage.",
          "answer": "Ta da anda silensumo a domayet.",
          "accept": [],
          "explanation": "{{silensu}} + {{-(e)mo}} forms manner adverb {{silensumo}} (quietly), placed after the verb {{anda}}; {{doma}} + {{-(y)et}} forms {{domayet}} (cottage)."
        },
        {
          "id": "by-degree-size-9",
          "type": "fill",
          "prompt": "Dis texitu lau na es ___, asi nos haja ___ lumi en sala.",
          "gloss": "This old text is not legible, so we need to open (turn on) the light in the room.",
          "blanks": [
            {
              "answer": "bacabil",
              "accept": []
            },
            {
              "answer": "bukaza",
              "accept": []
            }
          ],
          "explanation": "{{baca}} + {{-(a)bil}} drops {{a}} to form {{bacabil}} (legible), and {{bukaza}} uses causative {{-(i)za}} (open / turn on)."
        },
        {
          "id": "by-degree-size-10",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi es fameyi, dan miyo kuzin bado es farizedo.}}",
          "answer": "I am hungry, but my meal is still frozen.",
          "accept": [
            "I am hungry, but my food is still frozen.",
            "I am hungry, yet my meal is still frozen."
          ],
          "explanation": "{{fameyi}} uses {{-(y)i}} (hungry) and {{farizedo}} uses {{-(e)do}} (frozen)."
        }
      ]
    },
    {
      "id": "by-prefixes",
      "area": "affixes",
      "title": "Spatial, negative & evaluative prefixes",
      "blurb": "Master Baseyu's 16 relational, negative, reversal, and evaluative prefixes without confusing {{na(n)-}}, {{we(h)-}}, {{bez(a)-}}, {{dis(a)-}}, and {{mis(a)-}}.",
      "refs": [
        "Grammar Ch. 12 (Affixes)"
      ],
      "notes": [
        "Spatial and relational prefixes map position and scope: {{a(h)-}} (at/to: {{ajunta}}), {{en(i)-}} (in: {{eniforma}}, {{enibirasu}}), {{aus(i)-}} (out/ex-: {{ausilanda}}, {{ausifarize}}), {{entar(o)-}} (between: {{entarojala}}, {{entaranda}}), {{ko(w)-}} (with/co-: {{korabota}}, {{kowoku}}), {{pan(a)-}} (across/wide: {{panabimar}}, {{panaduniayi}}), {{uber(a)-}} (over: {{uberagoram}}, {{uberakiku}}), and {{pur(i)-}} (before: {{puripaye}}, {{purifikar}}).",
        "Three negative prefixes carry distinct meanings: {{na(n)-}} is simple negation ('un-/in-': {{najuyau}}, {{nakizeyi}}, {{nanevitabil}}), {{we(h)-}} means 'not yet / un-done' ({{wefinedo}}, {{webukado}}, {{wehusodo}}), and {{bez(a)-}} means 'without / -less' ({{bezacinta}}, {{bezadoma}}).",
        "Opposition, reversal, and error stay cleanly separated: {{anti(y)-}} means 'against' ({{antibadan}}, {{antinama}}, {{antiyatak}}), {{dis(a)-}} means 'undo / reverse / descend' ({{disabauna}}, {{disakode}}, {{disakojunta}}), and {{mis(a)-}} means 'wrongly / badly' ({{misafaham}}, {{misabaca}}, {{misabago}}).",
        "Additional and repeated actions use {{adi(y)-}} ('more / additional': {{adisuali}}, {{adiyi}}) and {{re(h)-}} ('again / re-': {{rebauna}}, {{rebuka}}, {{revas}}, {{rehuniza}})."
      ],
      "examples": [
        [
          "Nos da korabota via entarojala pora ajenda panaduniayi.",
          "We collaborated via the internet for a worldwide plan."
        ],
        [
          "Dis mesaje bado es webukado i wefinedo.",
          "This message is still unopened and unfinished."
        ],
        [
          "Ta da misabaca kize, asi ta da misafaham miyo adisuali.",
          "He misread the rule, so he misunderstood my request."
        ],
        [
          "Pos tufan, nas da disabauna bauna lau i rebauna eskula nu.",
          "After the storm, people demolished the old building and rebuilt a new school."
        ],
        [
          "Maxin da uberagoram, dan mi es bezacinta karan nos kan xuli ito.",
          "The machine overheated, but I am carefree because we can fix it."
        ]
      ],
      "exercises": [
        {
          "id": "by-prefixes-1",
          "type": "mcq",
          "prompt": "Which prefix means 'not yet / un-done', as in {{wefinedo}} (unfinished) and {{webukado}} (unopened)?",
          "options": [
            "{{na(n)-}}",
            "{{bez(a)-}}",
            "{{we(h)-}}",
            "{{dis(a)-}}",
            "{{mis(a)-}}"
          ],
          "correct": 2,
          "explanation": "{{we(h)-}} means 'not yet / un-' ({{wefinedo}}, {{webukado}}, {{wehusodo}}). {{na(n)-}} is plain negation, {{bez(a)-}} is 'without', {{dis(a)-}} is reversal, and {{mis(a)-}} is 'wrongly'.",
          "passage": null
        },
        {
          "id": "by-prefixes-2",
          "type": "mcq",
          "prompt": "Which word uses {{dis(a)-}} (reversal) to mean 'demolish' (the opposite of {{bauna}}, build)?",
          "options": [
            "{{misabauna}}",
            "{{bezabauna}}",
            "{{antibauna}}",
            "{{disabauna}}",
            "{{webauna}}"
          ],
          "correct": 3,
          "explanation": "{{dis(a)-}} reverses an action: {{disabauna}} means 'demolish', contrasting with {{rebauna}} (rebuild) and {{mis(a)-}} (do wrongly).",
          "passage": null
        },
        {
          "id": "by-prefixes-3",
          "type": "mcq",
          "prompt": "Which spatial/relational prefix forms {{entarojala}} (internet) and {{entaranda}} (intersection)?",
          "options": [
            "{{entar(o)-}}",
            "{{pan(a)-}}",
            "{{aus(i)-}}",
            "{{uber(a)-}}",
            "{{pur(i)-}}"
          ],
          "correct": 0,
          "explanation": "{{entar(o)-}} means 'between / inter-': {{entar(o)-}} + {{jala}} (net) → {{entarojala}} (internet), and {{entar(o)-}} + {{anda}} (walk) → {{entaranda}} (crosswalk/intersection).",
          "passage": null
        },
        {
          "id": "by-prefixes-4",
          "type": "mcq",
          "prompt": "What happened in the office according to this report?",
          "options": [
            "The programmer prepaid the internet bill, reopened the office early, and cooled down the machine before the boss arrived.",
            "The boss demolished the old office on the outskirts because the worker had shared illegal information with a competitor.",
            "The team collaborated across the world to decode an antonym before the deadline while the boss worried about the server.",
            "The worker hugged the boss in relief after finishing an unopened report and fixing the office computer without any help.",
            "The worker misread the request, misunderstood the rule, and overheated the machine, though the boss remained carefree."
          ],
          "correct": 4,
          "explanation": "{{misabaca}} (misread), {{misafaham}} (misunderstood), and {{uberagoram}} (overheated) describe the errors, while {{cef}} (boss) stayed {{bezacinta}} (carefree, without worry).",
          "passage": "En ofis, rabotare da misabaca adisuali i da misafaham kize. Maxin da uberagoram, dan cef da baki bezacinta."
        },
        {
          "id": "by-prefixes-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: This letter is still unopened and unused.",
          "answer": "Dis letar bado es webukado i wehusodo.",
          "accept": [],
          "explanation": "{{we(h)-}} drops {{h}} before consonant-initial {{bukado}} ({{webukado}}) and inserts {{h}} before vowel-initial {{usodo}} ({{wehusodo}})."
        },
        {
          "id": "by-prefixes-6",
          "type": "fill",
          "prompt": "Nos da ___ via ___ pora kowoku muzik nu.",
          "gloss": "We collaborated via the internet to compose new music.",
          "blanks": [
            {
              "answer": "korabota",
              "accept": []
            },
            {
              "answer": "entarojala",
              "accept": []
            }
          ],
          "explanation": "{{ko(w)-}} + {{rabota}} forms {{korabota}} (collaborate), and {{entar(o)-}} + {{jala}} forms {{entarojala}} (internet); note {{ko(w)-}} + {{oku}} also inserts {{w}} in {{kowoku}} (compose)."
        },
        {
          "id": "by-prefixes-7",
          "type": "mcq",
          "prompt": "Which summary matches this news brief from the city outskirts?",
          "options": [
            "During a worldwide pandemic, people prepaid for medicine and built antibodies against the illness.",
            "On the outskirts, an illegal machine overheated and caused a misunderstanding.",
            "People on the outskirts rebuilt the clinic after demolishing the old one, and prepaid for extra supplies during the pandemic.",
            "A composer overheard an antonym during an intersection closure.",
            "The city banned reopening shops because the food had not yet defrosted."
          ],
          "correct": 2,
          "explanation": "{{ausilanda}} (outskirts), {{disabauna}} (demolish), {{rebauna}} (rebuild), {{puripaye}} (prepay), {{adiyi}} (additional), and {{panabimar}} (pandemic) all appear in the brief.",
          "passage": "En ausilanda, nas da disabauna bauna lau i da rebauna hospital nu. Duran panabimar, hum da puripaye pora dawa adiyi."
        },
        {
          "id": "by-prefixes-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi da uberakiku dat eniforma, dan ito es najuyau.}}",
          "answer": "I overheard that information, but it is unimportant.",
          "accept": [
            "I overheard that information, yet it is unimportant."
          ],
          "explanation": "{{uber(a)-}} + {{kiku}} = {{uberakiku}} (overhear); {{en(i)-}} + {{forma}} = {{eniforma}} (information); {{na(n)-}} + {{juyau}} = {{najuyau}} (unimportant)."
        },
        {
          "id": "by-prefixes-9",
          "type": "fill",
          "prompt": "Dis kize ___ es ___ , asi nos muza ___ ito.",
          "gloss": "This illegal rule is unavoidable, so we must decode it.",
          "blanks": [
            {
              "answer": "nakizeyi",
              "accept": []
            },
            {
              "answer": "nanevitabil",
              "accept": []
            },
            {
              "answer": "disakode",
              "accept": []
            }
          ],
          "explanation": "{{na(n)-}} drops {{n}} before consonant {{k}} ({{nakizeyi}}) and keeps {{n}} before vowel {{e}} ({{nanevitabil}}); {{dis(a)-}} + {{kode}} forms {{disakode}} (decode)."
        },
        {
          "id": "by-prefixes-10",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: My friend misunderstood the message, so I repeated it.",
          "answer": "Miyo dosta da misafaham mesaje, asi mi da revas ito.",
          "accept": [
            "Miyo dosta da misafaham mesaje, asi mi da refa ito."
          ],
          "explanation": "{{mis(a)-}} + {{faham}} = {{misafaham}} (misunderstand); {{re(h)-}} + {{vas}} = {{revas}} (repeat/say again)."
        }
      ]
    },
    {
      "id": "chal-affixes",
      "area": "affixes",
      "title": "Challenge: The 39 Affixes in Action",
      "blurb": "Capstone reading, translation, and derivation drills uniting all 39 productive Baseyu affixes and their connector rules.",
      "refs": [
        "Grammar Ch. 12 (Affixes)",
        "Grammar Ch. 2 (Morphology: Nouns)",
        "Grammar Ch. 6–7"
      ],
      "notes": [
        "Combine agent, place, abstract, modifier, and prefix rules in realistic multi-sentence Baseyu passages.",
        "Watch the six-way agent system ({{-(e)re}}, {{-(o)wala}}, {{-(a)jia}}, {{-(a)jen}}, {{-(y)is}}, {{ma(h)-}}) alongside shop {{-(e)ria}} vs territory {{-(y)ia}} and gerund {{pag(u)-}} vs abstract {{u(w)-}}.",
        "Distinguish subtle prefix contrasts: {{na(n)-}} (not), {{we(h)-}} (not yet), {{bez(a)-}} (without), {{dis(a)-}} (reverse/undo), {{mis(a)-}} (wrongly), {{anti(y)-}} (against), {{uber(a)-}} (over), and {{re(h)-}} (again).",
        "Every root keeps its exact spelling; only the parenthesized connecting vowel or consonant appears or drops."
      ],
      "examples": [
        [
          "Alimajia da entarodikau malen a pureskerijia en kitaberia.",
          "The teacher introduced the trainee to the programmer in the bookstore."
        ],
        [
          "Miama rabota bado es wefinedo, jardinowala es bezacinta.",
          "Although the work is still unfinished, the gardener is carefree."
        ],
        [
          "Kowokujia da rehuniza ni artejia pora festa panaduniayi.",
          "The composer reunited the artists for a worldwide festival."
        ]
      ],
      "exercises": [
        {
          "id": "chal-affixes-1",
          "type": "mcq",
          "prompt": "In this bookstore encounter, who introduced whom, and what problem occurred with the manual?",
          "options": [
            "The programmer introduced the gardener to the baker, and the booklet was lost.",
            "The trainee introduced the teacher to the dentist, and the magazine was still unopened.",
            "The composer introduced the villager to the activist, and the map was outdated.",
            "The teacher introduced the trainee to the programmer, and the huge book was illegible because of a misprint.",
            "The bookstore owner introduced the American to the chef, and the menu was too expensive."
          ],
          "correct": 3,
          "explanation": "{{Alimajia}} (teacher) {{da entarodikau}} (introduced) {{malen}} (trainee) to {{pureskerijia}} (programmer); {{kitabixa}} (huge book) was {{na es bacabil}} (illegible) because of {{misacap}} (misprint).",
          "passage": "En kitaberia, alimajia da entarodikau malen a pureskerijia. Hum da jau kitabixa kuhusu ekoloji, dan ito na da es bacabil karan misacap."
        },
        {
          "id": "chal-affixes-2",
          "type": "mcq",
          "prompt": "What does the coastal report say about the storm and the village's response?",
          "options": [
            "After the storm, the villagers abandoned the outskirts because the local bakery was declared illegal and overheated.",
            "After the storm, the villagers demolished the new clinic by mistake and refused to collaborate over the internet.",
            "Although the storm left boulders and damaged an old building, the villagers collaborated to demolish the ruin and rebuild a safe cottage.",
            "During the storm, the gardener and bartender argued about the temperature of the rising river and left the kingdom.",
            "Before the storm, a Japanese swimmer measured the height of the sea wall and froze the village's emergency food supplies."
          ],
          "correct": 2,
          "explanation": "{{batuxa}} (boulders), {{kijiji-jen}} (villagers), {{korabota}} (collaborated), {{disabauna}} (demolish), {{rebauna}} (rebuild), {{domayet}} (cottage), and {{uwaman}} (safety) tell the exact sequence.",
          "passage": "Pos tufan, batuxa da tombe karib ausilanda. Ni kijiji-jen da korabota pora disabauna bauna podo i rebauna domayet ko uwaman."
        },
        {
          "id": "chal-affixes-3",
          "type": "mcq",
          "prompt": "What contrast does the narrator draw between the two siblings' careers and hobbies?",
          "options": [
            "Both siblings work as dentists and dislike studying languages.",
            "One sibling is a bartender who studies physics, while the other is a payee who collects pebbles.",
            "One sibling is a Buddhist activist who runs a pharmacy, while the other is a divorcee who teaches feminism.",
            "Both siblings live in Estonia and compose music together every evening.",
            "One sibling is a chef who loves running and speaks Japanese, while the other studies geology and works as a beekeeper."
          ],
          "correct": 4,
          "explanation": "Sibling one is {{kuzinajia}} (chef), loves {{pagupau}} (running), and speaks {{Nihoneyu}} (Japanese); sibling two studies {{ardiloji}} (geology) and is {{abelawala}} (beekeeper).",
          "passage": "Miyo saudara di un es kuzinajia yan suki pagupau i cata Nihoneyu. Miyo saudara di dua sika ardiloji i rabota kama abelawala en kijiji."
        },
        {
          "id": "chal-affixes-4",
          "type": "mcq",
          "prompt": "Why did the team's product launch stall according to this status update?",
          "options": [
            "The customer prepaid too much money and the pharmacy closed early.",
            "The composer forgot the melody and the musicians refused to reunite.",
            "The boss misunderstood the schedule, the software remained unfinished, and the server overheated.",
            "The bakery ran out of flour and the sweetshop lowered its prices too far.",
            "The interviewee arrived late and could not cross the intersection."
          ],
          "correct": 2,
          "explanation": "{{cef da misafaham}} (boss misunderstood), {{pureskeri bado es wefinedo}} (program is still unfinished), and {{maxin da uberagoram}} (machine overheated).",
          "passage": "Nabagomo, cef da misafaham ajenda. Noso pureskeri bado es wefinedo, i maxin da uberagoram, asi nos muza rehuniza garupa nista-din."
        },
        {
          "id": "chal-affixes-5",
          "type": "mcq",
          "prompt": "In this cultural essay, which pair of beliefs and people is accurately described?",
          "options": [
            "A Buddhist ({{Budayis}}) practices {{Budasem}} and values kindness ({{ujentil}}), while a feminist ({{femiyis}}) supports {{femisem}} and fairness.",
            "A realist ({{realiyis}}) rejects {{realisem}} completely, refuses to read any booklet, and avoids discussing public harmony.",
            "An activist ({{aketivis}}) opposes good health ({{uwafiya}}), prefers constant boredom ({{uwabore}}), and ignores community work.",
            "A programmer ({{pureskerijia}}) studies biology ({{baguloji}}) every evening in order to train as a swordsman ({{kenajia}}).",
            "A dentist ({{dentajia}}) lives inside a kingdom ({{rejayia}}) and sells warm coffee at a neighborhood pharmacy ({{dawaria}})."
          ],
          "correct": 0,
          "explanation": "The passage pairs {{Budayis}} with {{Budasem}} and {{ujentil}} (kindness), and {{femiyis}} with {{femisem}} and {{armonizan}} (harmonization).",
          "passage": "Budayis sika Budasem i juyi ujentil. Femiyis aide femisem i rabota pora armonizan en dunia."
        },
        {
          "id": "chal-affixes-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Although the work is still unfinished, the gardener is carefree.",
          "answer": "Miama rabota bado es wefinedo, jardinowala es bezacinta.",
          "accept": [],
          "explanation": "{{we(h)-}} + {{finedo}} = {{wefinedo}} (unfinished); {{jardin}} + {{-(o)wala}} = {{jardinowala}}; {{bez(a)-}} + {{cinta}} = {{bezacinta}} (carefree)."
        },
        {
          "id": "chal-affixes-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: The composer reunited the artists in the café.",
          "answer": "Kowokujia da rehuniza ni artejia en kaferia.",
          "accept": [],
          "explanation": "{{ko(w)-}} + {{oku}} + {{-(a)jia}} = {{kowokujia}} (composer); {{re(h)-}} + {{uniza}} = {{rehuniza}} (reunite); {{kafe}} + {{-(e)ria}} = {{kaferia}}."
        },
        {
          "id": "chal-affixes-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Kuzinajia da afilaza tayo caku i da muraza kima de kuzin savori.}}",
          "answer": "The chef sharpened his knife and lowered the price of the tasty meal.",
          "accept": [
            "The chef sharpened her knife and lowered the price of the tasty meal.",
            "The chef sharpened his knife and cheapened the price of the tasty food.",
            "The chef sharpened her knife and lowered the price of the tasty food."
          ],
          "explanation": "{{kuzinajia}} ({{-(a)jia}}), {{afilaza}} ({{-(i)za}}), {{muraza}} ({{-(i)za}}), and {{savori}} ({{-(y)i}})."
        },
        {
          "id": "chal-affixes-9",
          "type": "fill",
          "prompt": "Pos ___, ___ da bili dawa a ___ pora tayo ___.",
          "gloss": "After running, the skier bought medicine at the pharmacy for his health.",
          "blanks": [
            {
              "answer": "pagupau",
              "accept": []
            },
            {
              "answer": "eskire",
              "accept": []
            },
            {
              "answer": "dawaria",
              "accept": []
            },
            {
              "answer": "uwafiya",
              "accept": []
            }
          ],
          "explanation": "Four affixes in one sentence: gerund {{pagupau}}, habitual agent {{eskire}}, shop {{dawaria}}, and abstract noun {{uwafiya}}."
        },
        {
          "id": "chal-affixes-10",
          "type": "fill",
          "prompt": "Miyo dosta da ___ miyo mesaje, asi mi da ___ ito adabemo.",
          "gloss": "My friend misunderstood my message, so I repeated it politely.",
          "blanks": [
            {
              "answer": "misafaham",
              "accept": []
            },
            {
              "answer": "revas",
              "accept": [
                "refa"
              ]
            }
          ],
          "explanation": "{{mis(a)-}} + {{faham}} = {{misafaham}} (misunderstand) and {{re(h)-}} + {{vas}} = {{revas}} (say again / repeat)."
        }
      ]
    },
    {
      "id": "by-vocab-greetings",
      "area": "vocabulary",
      "title": "Greetings, introductions & communication",
      "blurb": "Open conversations, introduce yourself, ask for clarification, and use polite Baseyu formulas.",
      "refs": [
        "Baseyu Common Phrases (Greetings, Communication, Getting to Know Someone)",
        "Grammar Ch. 6 & 10"
      ],
      "notes": [
        "Core greetings and courtesy expressions are crisp and memorable: {{Halo!}} / {{Hai!}}, {{Suba bon.}}, {{Nit bon.}}, {{Cau!}} (casual) / {{Cau bon!}} (polite), {{Xexe.}} / {{Xexe maxi!}}, {{Juseyo}} / {{Abeg}} (informal please), {{Maf.}} (sorry), and {{Na hanak konan.}} (no problem / you're welcome).",
        "Meet people with {{Ki es tuyo nama?}}, {{Mi nama es...}}, {{Komu hala?}} (How are you?), {{Es bon temu tu!}}, {{Kahan es tu de?}}, {{Kahan tu ju?}}, and {{Dis es miyo dosta.}}.",
        "Keep conversations flowing when learning: {{Tu kan cata Baseyu ma?}}, {{Mi cata poku Baseyu.}}, {{Mi na faham.}}, {{Tu kan vas mas lenta ma?}}, {{Tu kan revas dat, juseyo?}}, {{Komu tu dize ... en Baseyu?}}, and {{Lasen mi biyak.}}.",
        "Obey strict Baseyu grammar for negative commands: start with {{Ne}} ({{Ne cinta!}} 'Don't worry!'), never {{e na}}."
      ],
      "examples": [
        [
          "Suba bon! Ki es tuyo nama?",
          "Good morning! What is your name?"
        ],
        [
          "Mi cata poku Baseyu, dan mi zai sika mai din.",
          "I speak a little Baseyu, and I am learning every day."
        ],
        [
          "Maf, mi na faham. Tu kan vas mas lenta ma?",
          "Sorry, I don't understand. Can you speak slower?"
        ],
        [
          "Ne cinta! Dis es miyo dosta, i nos kan cata purivatemo.",
          "Don't worry! This is my friend, and we can talk in private."
        ]
      ],
      "exercises": [
        {
          "id": "by-vocab-greetings-1",
          "type": "mcq",
          "prompt": "Which phrase politely asks someone to speak more slowly in Baseyu?",
          "options": [
            "{{Tu kan vas mas lenta ma?}}",
            "{{Tu kan likai mas xigero ma?}}",
            "{{Ki es tuyo wazifa?}}",
            "{{Kahan es tu de?}}",
            "{{Komu hala?}}"
          ],
          "correct": 0,
          "explanation": "{{vas}} (speak/talk) + {{mas lenta}} (more slowly) with sentence-final {{ma}} asks 'Can you speak slower?'.",
          "passage": null
        },
        {
          "id": "by-vocab-greetings-2",
          "type": "mcq",
          "prompt": "Which negative command correctly says 'Don't worry!' in strict Baseyu grammar?",
          "options": [
            "{{E na cinta!}}",
            "{{Na e cinta!}}",
            "{{Ne cinta!}}",
            "{{No cinta!}}",
            "{{Cinta ne!}}"
          ],
          "correct": 2,
          "explanation": "Grammar Ch. 6 prescribes sentence-initial {{ne}} for negative imperatives ({{Ne cinta!}}), never {{e na}} or interjection {{no}}.",
          "passage": null
        },
        {
          "id": "by-vocab-greetings-3",
          "type": "fill",
          "prompt": "Suba bon! ___ es tuyo nama, i ___ es tu de?",
          "gloss": "Good morning! What is your name, and where are you from?",
          "blanks": [
            {
              "answer": "Ki",
              "accept": []
            },
            {
              "answer": "kahan",
              "accept": []
            }
          ],
          "explanation": "{{Ki}} asks 'what' ({{Ki es tuyo nama?}}) and {{kahan}} asks 'where' ({{kahan es tu de?}})."
        },
        {
          "id": "by-vocab-greetings-4",
          "type": "mcq",
          "prompt": "What does Hana tell Kenji during their first meeting?",
          "options": [
            "She says she speaks fluent Baseyu, comes from Spain, understood every word clearly, and wants to leave immediately.",
            "She comes from Japan, speaks a little Baseyu, did not understand a word, and asks him to repeat it more slowly.",
            "She disagrees with Kenji about his job, asks to speak in private about a secret, and tells him not to worry.",
            "She introduces her whole family from Japan, asks how old Kenji is, and invites him to dinner tomorrow night.",
            "She apologizes for forgetting Kenji's name, thanks him for the quick lesson, and says goodbye right away."
          ],
          "correct": 1,
          "explanation": "Hana says {{Mi es de Nihon}} (I am from Japan), {{Mi cata poku Baseyu}} (I speak a little Baseyu), {{Mi na da faham dat xab}} (I didn't understand that word), and asks {{Tu kan revas ito mas lenta ma?}}.",
          "passage": "Halo! Mi nama es Hana, i mi es de Nihon. Mi cata poku Baseyu. Maf, mi na da faham dat xab. Tu kan revas ito mas lenta ma?"
        },
        {
          "id": "by-vocab-greetings-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: It is nice to meet you! This is my friend.",
          "answer": "Es bon temu tu! Dis es miyo dosta.",
          "accept": [
            "Ito es bon temu tu! Dis es miyo dosta."
          ],
          "explanation": "{{Es bon temu tu!}} ('It's nice to meet you!') pairs naturally with {{Dis es miyo dosta.}} ('This is my friend.')."
        },
        {
          "id": "by-vocab-greetings-6",
          "type": "fill",
          "prompt": "Xexe maxi pora tuyo aide! — ___ hanak konan.",
          "gloss": "Thank you very much for your help! — No problem.",
          "blanks": [
            {
              "answer": "Na",
              "accept": []
            }
          ],
          "explanation": "{{Na hanak konan.}} literally means 'There is no problem' and is the standard response for 'You're welcome / No problem'."
        },
        {
          "id": "by-vocab-greetings-7",
          "type": "mcq",
          "prompt": "In this conversation between two colleagues, what do they agree to do?",
          "options": [
            "They strongly disagree about a work topic, argue in front of everyone, and decide not to speak again today.",
            "The first speaker introduces their family, asks about the colleague's hobbies, and shares photos from a trip.",
            "The colleague wishes the first speaker 'Good night' and asks to schedule a quick phone call tomorrow morning.",
            "The first speaker asks how to pronounce a new word in Baseyu, repeats it slowly, and thanks the colleague.",
            "The first speaker asks a private question about a secret, and the colleague reassures them and lets them explain."
          ],
          "correct": 4,
          "explanation": "{{Nos kan cata purivatemo ma?}} asks to talk in private, {{Ito es seri}} calls it a secret, {{Ne cinta}} reassures them, and {{Lasen mi biyak}} means 'Let me explain'.",
          "passage": "Mi kan suali tu ma? Nos kan cata purivatemo ma? Ito es seri. — Ne cinta, mi doyi. E biyak, juseyo."
        },
        {
          "id": "by-vocab-greetings-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi na jana, dan mi fikar sahi.}}",
          "answer": "I don't know, but I think so.",
          "accept": [
            "I do not know, but I think so."
          ],
          "explanation": "{{Mi na jana}} ('I don't know') and {{mi fikar sahi}} ('I think so' — literally 'I think true/correct')."
        },
        {
          "id": "by-vocab-greetings-9",
          "type": "fill",
          "prompt": "Mi na ___. Lasen mi ___ miyo ide.",
          "gloss": "I don't agree. Let me explain my idea.",
          "blanks": [
            {
              "answer": "doyi",
              "accept": []
            },
            {
              "answer": "biyak",
              "accept": []
            }
          ],
          "explanation": "{{doyi}} means 'agree' ({{Mi na doyi}} = 'I disagree') and {{Lasen mi biyak}} means 'Let me explain'."
        },
        {
          "id": "by-vocab-greetings-10",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Where do you live, and do you have any hobbies?",
          "answer": "Kahan tu ju, i tu ave ayi xok ma?",
          "accept": [
            "Kahan tu ju, i tu ave ayi xok?"
          ],
          "explanation": "{{Kahan tu ju}} ('Where do you live') + {{tu ave ayi xok ma?}} ('do you have any hobbies?')."
        }
      ]
    },
    {
      "id": "by-vocab-daily",
      "area": "vocabulary",
      "title": "Daily actions, time & routines",
      "blurb": "Talk about yesterday, today, and tomorrow, tell time, and use Baseyu's highest-frequency action verbs and requests.",
      "refs": [
        "Baseyu Common Phrases (Time & Dates, Common Actions & Requests)",
        "500 Most Common Words"
      ],
      "notes": [
        "Day compounds anchor everyday schedules: {{kabela-din}} (yesterday), {{alan-din}} / {{dis din}} (today), and {{nista-din}} (tomorrow), alongside {{alan}} (now), {{xigero}} (soon), {{bada}} (later), {{suba}} (morning), {{suare}} (evening), and {{nit}} (night).",
        "Ask the time with {{Ki tem es ito?}} or {{Kiwan?}}, and state durations with {{ura}} (hour) and {{minut}} (minute). Remember that numbers greater than one omit plural {{ni}} ({{dua ura}}, {{das minut}}).",
        "High-frequency verbs from the 500-word core power daily life: {{kaixi}} (start), {{fin}} (finish), {{jau}} (look for), {{tanci}} (find), {{perde}} (lose), {{pauza}} (wait), {{kiku}} (listen), {{segi}} (follow), {{done}} (give), {{dekau}} (show), {{aide}} (help), and {{rabota}} (work).",
        "Frame polite requests with {{juseyo}} (or informal {{abeg}}), direct commands with {{E ...!}}, and softened questions with sentence-final {{ba}}."
      ],
      "examples": [
        [
          "Kabela-din mi da perde miyo kitab, dan alan-din mi da tanci ito.",
          "Yesterday I lost my book, and today I found it."
        ],
        [
          "Ki tem es ito? Noso rabota va kaixi a ata ura.",
          "What time is it? Our work will start at eight o'clock."
        ],
        [
          "E pauza! Mi we es junbido, dan mi va komen xigero.",
          "Wait! I am not ready yet, but I will come soon."
        ],
        [
          "Nista-din nos va rabota juntamo i fin ala ajenda.",
          "Tomorrow we will work together and finish every plan."
        ]
      ],
      "exercises": [
        {
          "id": "by-vocab-daily-1",
          "type": "mcq",
          "prompt": "Which three compounds mean 'yesterday', 'today', and 'tomorrow' in exact order?",
          "options": [
            "{{alan-din}}, {{kabela-din}}, {{nista-din}}",
            "{{kabela-din}}, {{alan-din}}, {{nista-din}}",
            "{{nista-din}}, {{alan-din}}, {{kabela-din}}",
            "{{kabela-din}}, {{nista-din}}, {{alan-din}}",
            "{{suba}}, {{suare}}, {{nit}}"
          ],
          "correct": 1,
          "explanation": "{{kabela-din}} = yesterday (before-day), {{alan-din}} = today (now-day), and {{nista-din}} = tomorrow (next-day).",
          "passage": null
        },
        {
          "id": "by-vocab-daily-2",
          "type": "mcq",
          "prompt": "Which pair of verbs means 'look for' and 'find'?",
          "options": [
            "{{kaixi}} and {{fin}}",
            "{{done}} and {{pokea}}",
            "{{pauza}} and {{jale}}",
            "{{jau}} and {{tanci}}",
            "{{perde}} and {{sava}}"
          ],
          "correct": 3,
          "explanation": "{{jau}} means 'search / look for' and {{tanci}} means 'find'.",
          "passage": null
        },
        {
          "id": "by-vocab-daily-3",
          "type": "fill",
          "prompt": "___ mi da ___ miyo tem-ci, dan ___ mi da ___ ito en sala.",
          "gloss": "Yesterday I lost my watch, and today I found it in the room.",
          "blanks": [
            {
              "answer": "Kabela-din",
              "accept": []
            },
            {
              "answer": "perde",
              "accept": []
            },
            {
              "answer": "alan-din",
              "accept": [
                "dis din"
              ]
            },
            {
              "answer": "tanci",
              "accept": []
            }
          ],
          "explanation": "{{Kabela-din}} (yesterday) pairs with {{perde}} (lose), and {{alan-din}} (today) pairs with {{tanci}} (find)."
        },
        {
          "id": "by-vocab-daily-4",
          "type": "mcq",
          "prompt": "What is the speaker's schedule according to this morning message?",
          "options": [
            "The speaker has already finished working for the day, feels exhausted, and plans to sleep until tomorrow evening.",
            "The speaker starts work at eight o'clock, asks the friend to wait ten minutes, and plans to meet later in the evening.",
            "The speaker lost their watch yesterday evening, missed the morning bus, and cannot go to work at all today.",
            "The speaker is already outside, asks the friend to hurry up, and warns that they will leave without waiting.",
            "The speaker worked all night until eight o'clock, needs to rest first, and will not be able to meet until tomorrow."
          ],
          "correct": 1,
          "explanation": "{{Rabota kaixi a ata ura}} (work starts at 8), {{E pauza das minut}} (wait ten minutes), and {{bada en suare}} (later in the evening).",
          "passage": "Suba bon! Alan-din rabota kaixi a ata ura. E pauza das minut, juseyo. Mi es kuasi junbido, i nos kan temu bada en suare."
        },
        {
          "id": "by-vocab-daily-5",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Tu es junbido ma? E nos kaixi alan!}}",
          "answer": "Are you ready? Let's start now!",
          "accept": [
            "Are you ready? Let us start now!"
          ],
          "explanation": "{{junbido}} = ready/prepared, {{ma}} marks a yes/no question, {{E nos kaixi}} = 'Let's start', and {{alan}} = now."
        },
        {
          "id": "by-vocab-daily-6",
          "type": "fill",
          "prompt": "E ___ mi! Mi va ___ tuyo rabota xigero.",
          "gloss": "Follow me! I will help your work soon.",
          "blanks": [
            {
              "answer": "segi",
              "accept": []
            },
            {
              "answer": "aide",
              "accept": []
            }
          ],
          "explanation": "{{E segi mi!}} ('Follow me!') and {{aide}} ('help') with future particle {{va}} and {{xigero}} ('soon')."
        },
        {
          "id": "by-vocab-daily-7",
          "type": "mcq",
          "prompt": "What happened in the study room according to this note?",
          "options": [
            "The speaker was searching for their book for two hours, then a friend helped, found it, and gave it to them.",
            "The speaker finished reading the book yesterday afternoon, took detailed notes, and forgot to show them to a friend.",
            "The speaker refused to listen to a friend's advice and decided to pause studying until tomorrow morning.",
            "The speaker spent two hours washing clothes and tidying the room before sitting down to read in bed.",
            "The speaker borrowed a textbook from a friend, lost it in ten minutes, and left the study room immediately."
          ],
          "correct": 0,
          "explanation": "{{Mi da zai jau}} (I was looking for) {{miyo kitab}} (my book) for {{dua ura}} (two hours), then {{dosta da aide mi, da tanci ito, i da done ito a mi}} (a friend helped me, found it, and gave it to me).",
          "passage": "Alan-din mi da zai jau miyo kitab pora dua ura. Pos, miyo dosta da aide mi, da tanci ito, i da done ito a mi. Alan mi es finedo!"
        },
        {
          "id": "by-vocab-daily-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Tomorrow we will work together and finish early.",
          "answer": "Nista-din nos va rabota juntamo i fin zau.",
          "accept": [
            "Din nista nos va rabota juntamo i fin zau."
          ],
          "explanation": "{{Nista-din}} (tomorrow), {{va}} (future), {{juntamo}} (together, after the verb), and {{zau}} (early)."
        },
        {
          "id": "by-vocab-daily-9",
          "type": "fill",
          "prompt": "___ tem es ito? Tu kan ___ dat kitab a mi ba?",
          "gloss": "What time is it? Could you show that book to me?",
          "blanks": [
            {
              "answer": "Ki",
              "accept": []
            },
            {
              "answer": "dekau",
              "accept": []
            }
          ],
          "explanation": "{{Ki tem es ito?}} asks 'What time is it?', {{dekau}} means 'show', and sentence-final {{ba}} softens the request."
        },
        {
          "id": "by-vocab-daily-10",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Toma tuyo tem, i e kiku a mi kabela nos likai.}}",
          "answer": "Take your time, and listen to me before we leave.",
          "accept": [
            "Take your time and listen to me before we depart."
          ],
          "explanation": "{{Toma tuyo tem}} ('Take your time'), {{e kiku a mi}} ('listen to me'), and {{kabela nos likai}} ('before we leave')."
        }
      ]
    },
    {
      "id": "by-vocab-travel",
      "area": "vocabulary",
      "title": "Getting around, transport & places",
      "blurb": "Ask for directions, follow turn-by-turn routes, take buses, trains, and taxis, and check arrival and departure times.",
      "refs": [
        "Baseyu Common Phrases (Getting Around & Directions, Transportation)",
        "Grammar Ch. 8 (Prepositions)"
      ],
      "notes": [
        "Ask locations and distance with {{Kahan es...?}}, {{Komu mi ariva a...?}} (How do I get to...?), {{Ito es dur ma?}} (Is it far?), {{karib}} (near), and {{Tu kan dekau mi an mapa ma?}}.",
        "Give clear navigation commands with {{Iku direto.}} (Go straight.), {{E terna zo.}} (Turn left.), {{E terna ret.}} (Turn right.), and {{E texi aki!}} (Stop here!).",
        "Transit nouns and Modifier-Head compounds cover every mode of travel: {{bus-jan}} (bus station), {{tiren-jan}} (train station), {{taksi}} (taxi), {{tiket}} (ticket), and {{bauna-luga}} (address).",
        "Check timetables with {{Kiwan ito likai?}} (When does it leave?), {{Kiwan ito ariva?}} (When does it arrive?), {{Mi va naru dir.}} (I am going to be late.), and {{Safar bon!}} (Safe travels!)."
      ],
      "examples": [
        [
          "E iku direto, pos e terna ret a bus-jan.",
          "Go straight, then turn right at the bus station."
        ],
        [
          "Kahan es tiren-jan? Ito es karib o dur?",
          "Where is the train station? Is it near or far?"
        ],
        [
          "Porta mi a dis bauna-luga, juseyo. E texi aki!",
          "Take me to this address, please. Stop here!"
        ],
        [
          "Kiwan tiren likai, i ki konta un tiket a xi?",
          "What time does the train leave, and how much is a ticket to the city?"
        ]
      ],
      "exercises": [
        {
          "id": "by-vocab-travel-1",
          "type": "mcq",
          "prompt": "Which instruction tells a driver to 'Go straight, then turn left'?",
          "options": [
            "{{E terna ret, pos e texi aki.}}",
            "{{Iku direto, pos e terna zo.}}",
            "{{Iku direto, pos e terna ret.}}",
            "{{E likai aki, pos e ariva tam.}}",
            "{{E terna zo, pos e pauza dur.}}"
          ],
          "correct": 1,
          "explanation": "{{direto}} = straight, {{terna}} = turn, {{zo}} = left ({{ret}} = right).",
          "passage": null
        },
        {
          "id": "by-vocab-travel-2",
          "type": "mcq",
          "prompt": "Which compound means 'address' (literally 'building-place')?",
          "options": [
            "{{bus-jan}}",
            "{{tiren-jan}}",
            "{{kuzin-kitab}}",
            "{{bauna-luga}}",
            "{{bak-sak}}"
          ],
          "correct": 3,
          "explanation": "{{bauna}} (building) + {{luga}} (place) forms {{bauna-luga}} (address).",
          "passage": null
        },
        {
          "id": "by-vocab-travel-3",
          "type": "fill",
          "prompt": "Kahan es ___? Mi haja bili un ___ kabela tiren ___.",
          "gloss": "Where is the train station? I need to buy a ticket before the train leaves.",
          "blanks": [
            {
              "answer": "tiren-jan",
              "accept": []
            },
            {
              "answer": "tiket",
              "accept": []
            },
            {
              "answer": "likai",
              "accept": []
            }
          ],
          "explanation": "{{tiren-jan}} (train station), {{tiket}} (ticket), and {{likai}} (leave/depart)."
        },
        {
          "id": "by-vocab-travel-4",
          "type": "mcq",
          "prompt": "According to the directions given to the lost traveler, where is the hotel?",
          "options": [
            "The hotel is far away across the sea, so the traveler must take a boat.",
            "The hotel is near: go straight from the bus station, turn right at the park, and stop before the bridge.",
            "The hotel is near: go straight, turn right at the park, and the hotel is beside the bookstore.",
            "The hotel is next to the train station on the left side of the market.",
            "The hotel is closed today because of a storm."
          ],
          "correct": 2,
          "explanation": "The directions say {{Ito es karib}} (it is near), {{Iku direto}} (go straight), {{e terna ret a parke}} (turn right at the park), and {{hotel es karib kitaberia}} (the hotel is near the bookstore).",
          "passage": "Maf, mi es perdedo. Komu mi ariva a hotel? — Ne cinta, ito es karib! Iku direto, pos e terna ret a parke. Hotel es karib kitaberia."
        },
        {
          "id": "by-vocab-travel-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Take me to this address, please.",
          "answer": "Porta mi a dis bauna-luga, juseyo.",
          "accept": [
            "E porta mi a dis bauna-luga, juseyo.",
            "Porta mi a dis bauna-luga, abeg."
          ],
          "explanation": "{{Porta mi a...}} ('Take me to...'), {{dis bauna-luga}} ('this address'), and {{juseyo}} ('please')."
        },
        {
          "id": "by-vocab-travel-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Kahan mi kan tanci taksi? Mi va naru dir!}}",
          "answer": "Where can I find a taxi? I am going to be late!",
          "accept": [
            "Where can I find a taxi? I will be late!",
            "Where can I find a taxi? I'm running late!"
          ],
          "explanation": "{{tanci}} (find), {{taksi}} (taxi), and {{va naru dir}} ('will become late / am going to be late')."
        },
        {
          "id": "by-vocab-travel-7",
          "type": "mcq",
          "prompt": "What does the station clerk tell the passenger about the bus?",
          "options": [
            "The bus already left ten minutes ago, no more tickets are available today, and the passenger must wait until noon.",
            "The train leaves from the bus station in five minutes, requires two separate tickets, and costs five dollars each.",
            "The passenger should walk straight down the road instead because the city is very near and tickets are sold out.",
            "The bus leaves in five minutes, arrives at the city at nine o'clock, and a ticket costs four dollars.",
            "The bus stops at the hospital first, arrives in the city tomorrow morning, and charges nine dollars per seat."
          ],
          "correct": 3,
          "explanation": "{{Bus va likai en lima minut}} (leaves in 5 minutes), {{va ariva a xi a tisa ura}} (arrives at the city at 9), and {{tiket kusto epat dolaru}} (costs 4 dollars).",
          "passage": "Kiwan bus likai, i ki konta un tiket? — Bus va likai en lima minut, i ito va ariva a xi a tisa ura. Un tiket kusto epat dolaru. Safar bon!"
        },
        {
          "id": "by-vocab-travel-8",
          "type": "fill",
          "prompt": "Bus-jan es ___ ma? Tu kan dekau mi an ___ ma?",
          "gloss": "Is the bus station far? Can you show me on the map?",
          "blanks": [
            {
              "answer": "dur",
              "accept": []
            },
            {
              "answer": "mapa",
              "accept": []
            }
          ],
          "explanation": "{{dur}} means 'far' (opposite of {{karib}}, near) and {{an mapa}} means 'on the map'."
        },
        {
          "id": "by-vocab-travel-9",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: What time does the train arrive, and is the station near?",
          "answer": "Kiwan tiren ariva, i tiren-jan es karib ma?",
          "accept": [
            "Kiwan tiren ariva, i jan es karib ma?"
          ],
          "explanation": "{{Kiwan}} asks 'when / what time', {{ariva}} means 'arrive', and {{karib}} means 'near'."
        },
        {
          "id": "by-vocab-travel-10",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{E texi aki! Ito es sundari aki, i mi zai komen a bus-jan.}}",
          "answer": "Stop here! It is beautiful here, and I am coming to the bus station.",
          "accept": [
            "Stop here! It's beautiful here, and I'm on my way to the bus station."
          ],
          "explanation": "{{E texi aki!}} ('Stop here!'), {{sundari}} ('beautiful'), and {{bus-jan}} ('bus station')."
        }
      ]
    },
    {
      "id": "by-vocab-food-shop",
      "area": "vocabulary",
      "title": "Food, dining & shopping",
      "blurb": "Order meals, describe taste and appetite, compare prices, and pay by card or cash.",
      "refs": [
        "Baseyu Common Phrases (Dining & Food, Shopping & Money)"
      ],
      "notes": [
        "Restaurant essentials cover seating, ordering, and toasting: {{meza pora dua, juseyo}} (a table for two, please), {{Ki tu suje?}} (What do you suggest?), {{Dis kuzin es pikanta ma?}} (Is this dish spicy?), {{maxi deliso}} (most delicious), {{voda}} (water), and {{Kanbe!}} (Cheers!).",
        "Express appetite and diet with {{fameyi}} / {{fame}} (hungry), {{sediyi}} / {{sedi}} (thirsty), {{poleno}} (full), {{Mi na kula niama.}} (I don't eat meat.), and {{Mi es alerjiyi a...}} (I am allergic to...).",
        "Shop naturally with {{Ki konta dis?}} (How much does this cost?), {{mura}} (cheap), {{mahal}} (expensive), {{Mi solomo zai viza.}} (I'm just looking.), {{Mi va bili dis.}} (I'll buy this.), and {{Mi va toma dis.}} (I'll take this.).",
        "Ask about payment with {{Mi kan paye via karda ma?}} (Can I pay by card?), {{paye via moneta}} (pay by cash), and {{xinyo-karda}} (credit card)."
      ],
      "examples": [
        [
          "Meza pora dua, juseyo. Nos es fameyi i sediyi.",
          "A table for two, please. We are hungry and thirsty."
        ],
        [
          "Dis kuzin es pikanta ma? No, ito es maxi deliso!",
          "Is this dish spicy? No, it is the most delicious!"
        ],
        [
          "Ki konta dis kitab? Dat es tai mahal; tu ave ayi kitu mas mura ma?",
          "How much does this book cost? That is too expensive; do you have anything cheaper?"
        ],
        [
          "Mi va toma dis sak. Mi kan paye via xinyo-karda ma?",
          "I will take this bag. Can I pay by credit card?"
        ]
      ],
      "exercises": [
        {
          "id": "by-vocab-food-shop-1",
          "type": "mcq",
          "prompt": "Which three adjectives mean 'hungry', 'thirsty', and 'full' in that order?",
          "options": [
            "{{pikanta}}, {{deliso}}, {{mura}}",
            "{{fameyi}}, {{sediyi}}, {{poleno}}",
            "{{poleno}}, {{fameyi}}, {{sediyi}}",
            "{{sediyi}}, {{mahal}}, {{poleno}}",
            "{{fameyi}}, {{pikanta}}, {{deliso}}"
          ],
          "correct": 1,
          "explanation": "{{fameyi}} (or {{fame}}) = hungry, {{sediyi}} (or {{sedi}}) = thirsty, and {{poleno}} = full.",
          "passage": null
        },
        {
          "id": "by-vocab-food-shop-2",
          "type": "mcq",
          "prompt": "Which question asks 'Can I pay by credit card?' in Baseyu?",
          "options": [
            "{{Mi kan paye via moneta ma?}}",
            "{{Ki konta dis xinyo-karda?}}",
            "{{Mi haja un sak nu ma?}}",
            "{{Mi kan paye via xinyo-karda ma?}}",
            "{{Tu va bili dis karda ma?}}"
          ],
          "correct": 3,
          "explanation": "{{paye via}} means 'pay by', and {{xinyo-karda}} is 'credit card' ({{moneta}} = cash/money).",
          "passage": null
        },
        {
          "id": "by-vocab-food-shop-3",
          "type": "fill",
          "prompt": "___ pora dua, juseyo. Nos kan ave badi ___ ma?",
          "gloss": "A table for two, please. Can we have some water?",
          "blanks": [
            {
              "answer": "Meza",
              "accept": []
            },
            {
              "answer": "voda",
              "accept": []
            }
          ],
          "explanation": "{{Meza pora dua}} ('a table for two') and {{badi voda}} ('some water')."
        },
        {
          "id": "by-vocab-food-shop-4",
          "type": "mcq",
          "prompt": "What are the two diners' dietary preferences and reaction to the meal?",
          "options": [
            "Both diners order meat dishes, complain that the food is far too spicy to eat, and ask the waiter for a refund.",
            "They spend a long time reading the menu, decide the restaurant is much too expensive, and leave without eating.",
            "One diner is allergic to spicy sauces and cold water, so they order only black coffee and plain toasted bread.",
            "They call the chef to the table to explain that the dish is cold and completely different from what they ordered.",
            "One diner does not eat meat, asks whether the dish is spicy, and after eating they toast and feel full because it was delicious."
          ],
          "correct": 4,
          "explanation": "{{Mi na kula niama}} (don't eat meat), {{Dis kuzin es pikanta ma?}} (is it spicy?), {{Kanbe!}} (Cheers!), {{maxi deliso}} (most delicious), and {{poleno}} (full).",
          "passage": "Mi na kula niama. Dis kuzin es pikanta ma? — Poku, dan ito es maxi deliso! — Kanbe! Alan nos es mui poleno."
        },
        {
          "id": "by-vocab-food-shop-5",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: How much does this cost? That is too expensive.",
          "answer": "Ki konta dis? Dat es tai mahal.",
          "accept": [],
          "explanation": "{{Ki konta dis?}} asks the price, {{tai}} means 'too', and {{mahal}} means 'expensive'."
        },
        {
          "id": "by-vocab-food-shop-6",
          "type": "fill",
          "prompt": "Dat fu es tai ___; tu ave ayi kitu mas ___ ma?",
          "gloss": "Those clothes are too expensive; do you have anything cheaper?",
          "blanks": [
            {
              "answer": "mahal",
              "accept": []
            },
            {
              "answer": "mura",
              "accept": []
            }
          ],
          "explanation": "{{mahal}} (expensive) contrasts with {{mas mura}} (cheaper)."
        },
        {
          "id": "by-vocab-food-shop-7",
          "type": "mcq",
          "prompt": "How does the customer end up paying in this shop dialogue?",
          "options": [
            "The customer decides not to buy anything because the jacket does not fit.",
            "The customer pays by credit card after asking for a cheaper bag.",
            "The shop does not accept credit cards, so the customer buys the cheaper bag with cash.",
            "The customer tries on shoes and asks the clerk to keep the credit card.",
            "The customer leaves to find a bank because they have no cash."
          ],
          "correct": 2,
          "explanation": "{{Nos na toma xinyo-karda}} (we don't take credit cards), so the customer says {{Mi va bili dis sak mas mura, i mi va paye via moneta}} (I will buy this cheaper bag, and I will pay with cash).",
          "passage": "Mi va toma dis sak. Tu toma xinyo-karda ma? — Maf, nos na toma xinyo-karda. — Oke, mi va bili dis sak mas mura, i mi va paye via moneta."
        },
        {
          "id": "by-vocab-food-shop-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi solomo zai viza, xexe. Mi va toma dis un.}}",
          "answer": "I am just looking, thank you. I will take this one.",
          "accept": [
            "I'm just looking, thank you. I'll take this one.",
            "I am only looking, thank you. I will take this one."
          ],
          "explanation": "{{solomo}} = only/just, {{zai viza}} = looking, and {{va toma dis un}} = will take this one."
        },
        {
          "id": "by-vocab-food-shop-9",
          "type": "fill",
          "prompt": "Dis kuzin es ___! ___, miyo dosta!",
          "gloss": "This dish is delicious! Cheers, my friend!",
          "blanks": [
            {
              "answer": "deliso",
              "accept": []
            },
            {
              "answer": "Kanbe",
              "accept": []
            }
          ],
          "explanation": "{{deliso}} = delicious, and {{Kanbe!}} = Cheers!"
        },
        {
          "id": "by-vocab-food-shop-10",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I am hungry and thirsty, and I would like to order.",
          "answer": "Mi es fameyi i sediyi, i mi wude suki komanda.",
          "accept": [
            "Mi es fame i sedi, i mi wude suki komanda.",
            "Mi es fameyi i sediyi, i mi wude kif komanda.",
            "Mi es fame i sedi, i mi wude kif komanda."
          ],
          "explanation": "{{fameyi}}/{{fame}} (hungry), {{sediyi}}/{{sedi}} (thirsty), and {{mi wude suki komanda}} ('I would like to order')."
        }
      ]
    },
    {
      "id": "by-vocab-feelings",
      "area": "vocabulary",
      "title": "Feelings, opinions, health & problem-solving",
      "blurb": "Share emotions and opinions, distinguish {{amor}} from {{ai}}, handle health emergencies, and troubleshoot everyday problems.",
      "refs": [
        "Baseyu Common Phrases (Feelings & Opinions, Emergencies & Health, Technology, Solving Problems)"
      ],
      "notes": [
        "Emotion adjectives include {{kuxi}} (happy), {{taka}} (tired), {{xanto}} (calm), {{abredo}} / {{aboredo}} (bored), {{nervayi}} (nervous), and {{fahari}} (proud). Baseyu strictly distinguishes {{amor}} (romantic love) from {{ai}} (general, familial, or universal love).",
        "Share opinions with {{En miyo opinau...}}, {{Dat es ide bon!}}, {{Dat es kanxinane.}}, {{Dat es lekeri!}} (That's great!), {{Dat es asua.}} (That's the worst.), and {{Mi axa ya.}} (I hope so.).",
        "Health and emergency vocabulary keeps urgent situations clear: {{bimari}} (sick), {{jerado}} (injured), {{sakit}} (hurt/ache), {{yixa}} (doctor), {{hospital}} (hospital), {{dawa}} (medicine), and {{E xokan ambulansa!}}.",
        "Troubleshoot devices and everyday snags with {{fono}} (phone), {{kompu-ci}} (computer), {{podo}} (broken), {{xuli}} (fix/repair), {{konan}} (problem), {{bule}} (forget), and {{Ne cinta!}}."
      ],
      "examples": [
        [
          "Mi amor miyo esposu, i mi ai ala miyo famile.",
          "I love my spouse (romantically), and I love my whole family."
        ],
        [
          "Mi es taka i bimari, asi mi haja viza yixa a hospital.",
          "I am tired and sick, so I need to see a doctor at the hospital."
        ],
        [
          "Miyo kompu-ci es podo, i miyo fono es mortedo. Tu kan xuli dis ma?",
          "My computer is broken, and my phone is dead. Can you fix this?"
        ],
        [
          "Mi es fahari de tu! Ne cinta, nos va xuli dis konan xigero.",
          "I am proud of you! Don't worry, we will fix this problem soon."
        ]
      ],
      "exercises": [
        {
          "id": "by-vocab-feelings-1",
          "type": "mcq",
          "prompt": "How do the verbs {{amor}} and {{ai}} differ in Baseyu?",
          "options": [
            "{{Amor}} is past tense and {{ai}} is present tense.",
            "{{Amor}} expresses romantic love, while {{ai}} expresses general, familial, or universal love.",
            "{{Amor}} is informal slang, while {{ai}} is used only in formal writing.",
            "{{Amor}} means 'like a hobby', while {{ai}} means 'miss someone'.",
            "{{Amor}} is used for objects and food, while {{ai}} is used only for people."
          ],
          "correct": 1,
          "explanation": "Baseyu separates romantic love ({{Mi amor tu}}) from universal/familial love ({{Mi ai tu}}).",
          "passage": null
        },
        {
          "id": "by-vocab-feelings-2",
          "type": "mcq",
          "prompt": "Which sentence means 'My computer is broken — can you fix it?'",
          "options": [
            "{{Miyo fono es lam — tu kan bili ito ma?}}",
            "{{Miyo kompu-ci es nu — tu kan jie ito ma?}}",
            "{{Miyo kompu-ci es podo — tu kan xuli ito ma?}}",
            "{{Miyo denci es mortedo — tu kan bule ito ma?}}",
            "{{Miyo kompu-ci es kuxi — tu kan dekau ito ma?}}"
          ],
          "correct": 2,
          "explanation": "{{kompu-ci}} = computer, {{podo}} = broken, and {{xuli}} = fix/repair.",
          "passage": null
        },
        {
          "id": "by-vocab-feelings-3",
          "type": "fill",
          "prompt": "Mi es ___ i ___ ; ito ___ aki, asi mi haja ___ a ___.",
          "gloss": "I am sick and injured; it hurts here, so I need a doctor at the hospital.",
          "blanks": [
            {
              "answer": "bimari",
              "accept": []
            },
            {
              "answer": "jerado",
              "accept": []
            },
            {
              "answer": "sakit",
              "accept": []
            },
            {
              "answer": "yixa",
              "accept": []
            },
            {
              "answer": "hospital",
              "accept": []
            }
          ],
          "explanation": "{{bimari}} (sick), {{jerado}} (injured), {{sakit}} (hurts), {{yixa}} (doctor), and {{hospital}} (hospital)."
        },
        {
          "id": "by-vocab-feelings-4",
          "type": "mcq",
          "prompt": "What happened to the speaker's devices, and how does their friend respond?",
          "options": [
            "Both the phone and computer are working smoothly again, so the speaker feels bored and the friend suggests taking a break.",
            "The speaker dropped their phone outside the hospital, panicked about the screen, and asked the friend to call an ambulance.",
            "The friend gets angry because the speaker changed their mind about buying a laptop and forgot the store's Wi-Fi login.",
            "The speaker's computer is broken and they forgot the Wi-Fi password, and the friend stays calm and offers to help fix the problem.",
            "The speaker calls the friend's repair idea the worst one yet, shuts down the computer, and decides to stop working for the day."
          ],
          "correct": 3,
          "explanation": "{{Miyo kompu-ci es podo}} (computer is broken), {{mi da bule paso-terma de wifi}} (forgot the Wi-Fi password), and the friend stays {{xanto}} (calm) and offers to {{xuli dis konan}} (fix this problem).",
          "passage": "Mi ave konan! Miyo kompu-ci es podo, i mi da bule paso-terma de wifi. — E baki xanto! Ne cinta, mi va aide tu xuli dis konan."
        },
        {
          "id": "by-vocab-feelings-5",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Mi es kuxi i fahari de tu, karan dat es ide lekeri!}}",
          "answer": "I am happy and proud of you, because that is a great idea!",
          "accept": [
            "I'm happy and proud of you, because that's a great idea!"
          ],
          "explanation": "{{kuxi}} = happy, {{fahari de tu}} = proud of you, and {{lekeri}} = great."
        },
        {
          "id": "by-vocab-feelings-6",
          "type": "fill",
          "prompt": "Mi ___ miyo esposu, i mi ___ miyo mader i pater.",
          "gloss": "I love my spouse (romantically), and I love my mother and father.",
          "blanks": [
            {
              "answer": "amor",
              "accept": []
            },
            {
              "answer": "ai",
              "accept": []
            }
          ],
          "explanation": "{{amor}} marks romantic love toward a spouse, while {{ai}} marks familial love toward parents."
        },
        {
          "id": "by-vocab-feelings-7",
          "type": "mcq",
          "prompt": "How did the patient's feelings change between yesterday and today?",
          "options": [
            "Yesterday the patient was tired, sick, and nervous, but after seeing the doctor they feel calm and hopeful today.",
            "Yesterday the patient was happy and calm, and today they are injured and nervous.",
            "Yesterday the patient forgot their medicine, and today they are bored at home.",
            "Yesterday the patient broke their phone, and today they bought a new computer.",
            "Yesterday the patient was proud of the doctor, and today they disagree with the advice."
          ],
          "correct": 0,
          "explanation": "Yesterday: {{taka}}, {{bimari}}, {{nervayi}} (tired, sick, nervous); after {{yixa}} (doctor) and {{dawa}} (medicine), today: {{xanto}} (calm) and {{axa}} (hope).",
          "passage": "Kabela-din mi da es taka, bimari, i nervayi. Yixa a hospital da done mi dawa. Alan-din mi es xanto, i mi axa mi va es kamil bon xigero."
        },
        {
          "id": "by-vocab-feelings-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: I am tired and bored, and my phone is dead.",
          "answer": "Mi es taka i abredo, i miyo fono es mortedo.",
          "accept": [
            "Mi es taka i aboredo, i miyo fono es mortedo."
          ],
          "explanation": "{{taka}} (tired), {{abredo}}/{{aboredo}} (bored), {{fono}} (phone), and {{mortedo}} (dead)."
        },
        {
          "id": "by-vocab-feelings-9",
          "type": "fill",
          "prompt": "Maf, mi da ___ tuyo fono-nomeru! Ito na es ___; mi va arsalu mesaje.",
          "gloss": "Sorry, I forgot your phone number! It is not a problem; I will send a message.",
          "blanks": [
            {
              "answer": "bule",
              "accept": []
            },
            {
              "answer": "konan",
              "accept": []
            }
          ],
          "explanation": "{{bule}} = forget ({{mi da bule}} = I forgot) and {{konan}} = problem."
        },
        {
          "id": "by-vocab-feelings-10",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{En miyo opinau, dat es konan dai, dan nos kan xuli ito.}}",
          "answer": "In my opinion, that is a big problem, but we can fix it.",
          "accept": [
            "In my opinion, that's a big problem, but we can fix it.",
            "In my opinion, that is a big problem, but we can repair it."
          ],
          "explanation": "{{En miyo opinau}} ('In my opinion'), {{konan dai}} ('big problem', N-Adj), and {{xuli}} ('fix/repair')."
        }
      ]
    },
    {
      "id": "chal-vocabulary",
      "area": "vocabulary",
      "title": "Challenge: Everyday Baseyu Dialogues",
      "blurb": "Capstone situational dialogues uniting greetings, time, travel, dining, shopping, health, feelings, and problem-solving.",
      "refs": [
        "Baseyu Common Phrases",
        "500 Most Common Words"
      ],
      "notes": [
        "Read multi-turn situational Baseyu conversations for exact speaker intent, time markers, and polite requests.",
        "Track essential everyday contrasts: {{na}} vs imperative {{ne}}, {{amor}} vs {{ai}}, {{mura}} vs {{mahal}}, {{karib}} vs {{dur}}, and {{zo}} vs {{ret}}.",
        "Use Modifier-Head compounds naturally across daily domains: {{bus-jan}}, {{tiren-jan}}, {{bauna-luga}}, {{xinyo-karda}}, {{kompu-ci}}, {{kabela-din}}, {{alan-din}}, and {{nista-din}}."
      ],
      "examples": [
        [
          "Dosta: Halo! Kahan es tiren-jan? — Nas: Iku direto, pos e terna zo.",
          "Friend: Hello! Where is the train station? — Person: Go straight, then turn left."
        ],
        [
          "Jen: Dis kuzin es pikanta ma? — Kuzinajia: Poku, dan ito es mui deliso!",
          "Person: Is this dish spicy? — Chef: A little, and it is very delicious!"
        ],
        [
          "Dosta: Miyo fono es podo, i mi da bule tuyo bauna-luga. — Saudara: Ne cinta, mi va arsalu mesaje.",
          "Friend: My phone is broken, and I forgot your address. — Sibling: Don't worry, I will send a message."
        ]
      ],
      "exercises": [
        {
          "id": "chal-vocabulary-1",
          "type": "mcq",
          "prompt": "In this train-station dialogue, what problem does the traveler have and how does the clerk help?",
          "options": [
            "The traveler missed the early bus to Japan, asks for directions, and accepts the clerk's offer to call a taxi to the city.",
            "The traveler forgot their credit card at home, asks whether cash is accepted, and learns that tickets are sold out today.",
            "The traveler is lost on the station map, asks how to reach the hospital, and is told to turn right outside the main gate.",
            "The traveler wants to refund a six-dollar ticket because the nine o'clock train is running late, and the clerk refuses.",
            "The traveler speaks a little Baseyu, asks for slower speech, and learns that the train leaves at nine and a ticket costs six dollars."
          ],
          "correct": 4,
          "explanation": "The traveler ({{Safarere}}) says {{Mi cata poku Baseyu}} and {{Tu kan vas mas lenta ma?}}; the clerk ({{Denin}}) explains that {{Tiren likai a tisa ura}} (leaves at 9) and {{tiket kusto sis dolaru}} (costs 6 dollars).",
          "passage": "Safarere: Suba bon! Kiwan tiren a xi likai? Maf, mi cata poku Baseyu — tu kan vas mas lenta ma? — Denin: Na hanak konan! Tiren likai a tisa ura, i un tiket kusto sis dolaru. Safar bon!"
        },
        {
          "id": "chal-vocabulary-2",
          "type": "mcq",
          "prompt": "In this restaurant scene, what dietary rule does the guest mention and how do the diners feel at the end?",
          "options": [
            "The guest is allergic to cold water and spicy food, turns down the chef's offer, and leaves the restaurant still hungry.",
            "The guest complains that the meatless dish is too expensive and insists on paying with cash instead of a credit card.",
            "The guest receives the wrong bill after dinner, argues with the waiter, and asks the chef to lower the total price.",
            "The guest does not eat meat, takes the chef's recommendation for a spicy dish, and after eating they toast and feel full and happy.",
            "The guest feels sick and dizzy after eating the spicy meal and asks a friend to call a doctor before finishing dinner."
          ],
          "correct": 3,
          "explanation": "The guest ({{Geste}}) says {{Mi na kula niama}} (doesn't eat meat) and asks {{Ki tu suje?}}; after tasting {{kuzin pikanta}} (spicy dish) they say {{Kanbe!}} and {{Nos es poleno i mui kuxi}}.",
          "passage": "Geste: Meza pora dua, juseyo. Nos es fameyi i sediyi. Mi na kula niama; ki tu suje? — Kuzinajia: Dis kuzin pikanta es maxi deliso! — Geste: Kanbe! Alan nos es poleno i mui kuxi."
        },
        {
          "id": "chal-vocabulary-3",
          "type": "mcq",
          "prompt": "What happens during this taxi ride across the city?",
          "options": [
            "The passenger gives an address, warns about running late, asks the driver to turn left and stop, and pays with cash.",
            "The passenger asks to drive straight to the bus station, turns right at the corner, and pays the fare by credit card.",
            "The taxi breaks down near the city park, so the passenger cancels the ride early and walks the rest of the way home.",
            "The driver forgets the destination address halfway there, asks the passenger to show a map, and refuses cash payment.",
            "The passenger asks the driver to wait two hours outside the bookstore and promises to pay extra after shopping."
          ],
          "correct": 0,
          "explanation": "{{Pasajere}} gives {{dis bauna-luga}} (this address), says {{Mi va naru dir}} (I will be late), instructs {{Calawala}} with {{E terna zo, pos e texi aki!}}, and pays {{via moneta}} (with cash).",
          "passage": "Pasajere: Porta mi a dis bauna-luga, juseyo. Mi va naru dir! — Calawala: Ne cinta, ito es karib. — Pasajere: E terna zo, pos e texi aki! Ki konta ito? Mi kan paye via moneta ma? — Calawala: Ya, xexe maxi!"
        },
        {
          "id": "chal-vocabulary-4",
          "type": "mcq",
          "prompt": "What does the friend advise when a coworker calls about being ill with a broken computer?",
          "options": [
            "The friend tells the coworker to finish all the office work tonight before going to see a doctor at the hospital tomorrow.",
            "The friend says they cannot help with the computer this week because their own phone battery is dead and work is busy.",
            "The friend advises the coworker to ignore the illness and buy a much cheaper computer at the market right away today.",
            "The friend disagrees that the coworker is really sick, suggests taking a brisk walk outside, and asks for the report.",
            "The friend tells the coworker to stay calm, see a doctor at the hospital today, and let them help fix the broken computer tomorrow."
          ],
          "correct": 4,
          "explanation": "{{Korabotare}} is {{bimari}} and {{taka}} with a {{kompu-ci podo}}; {{Dosta}} advises {{E baki xanto}} (stay calm), {{viza yixa a hospital alan-din}} (see a doctor today), and {{nista-din mi va aide tu xuli tuyo kompu-ci}} (tomorrow I will help you fix your computer).",
          "passage": "Korabotare: Maf, alan-din mi es bimari i taka, i miyo kompu-ci es podo. — Dosta: Ne cinta! E baki xanto i viza yixa a hospital alan-din. Nista-din mi va aide tu xuli tuyo kompu-ci."
        },
        {
          "id": "chal-vocabulary-5",
          "type": "mcq",
          "prompt": "In this market conversation, what does the buyer purchase and how do they pay?",
          "options": [
            "The buyer purchases the first expensive coat by credit card because the seller promises it is already on sale.",
            "The buyer is only browsing the market stalls, dislikes the cheaper bags, and leaves without buying anything.",
            "The buyer finds the first bag too expensive, chooses a cheaper bag instead, and pays by credit card.",
            "The buyer bargains for medicine for an injured sibling and pays the seller using paper cash instead of a card.",
            "The buyer borrows a cheaper bag from a friend at the market after realizing they lost their wallet at home."
          ],
          "correct": 2,
          "explanation": "{{Bilire}} (buyer) says {{Dat es tai mahal}} (too expensive), asks {{Vendare}} (seller) for {{ayi kitu mas mura}} (anything cheaper), buys {{dis sak}}, and pays {{via xinyo-karda}}.",
          "passage": "Bilire: Ki konta dis sak? Dat es tai mahal! Tu ave ayi kitu mas mura ma? — Vendare: Ya, dis un es mas mura. — Bilire: Dat es lekeri! Mi va bili dis sak. Mi kan paye via xinyo-karda ma? — Vendare: Ya, juseyo."
        },
        {
          "id": "chal-vocabulary-6",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Don't worry! Tomorrow we will go to the train station early.",
          "answer": "Ne cinta! Nista-din nos va iku a tiren-jan zau.",
          "accept": [
            "Ne cinta! Din nista nos va iku a tiren-jan zau."
          ],
          "explanation": "Strict negative imperative {{Ne cinta!}}, {{Nista-din}} (tomorrow), {{tiren-jan}} (train station), and {{zau}} (early)."
        },
        {
          "id": "chal-vocabulary-7",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu: Is this dish spicy? I am hungry and thirsty.",
          "answer": "Dis kuzin es pikanta ma? Mi es fameyi i sediyi.",
          "accept": [
            "Dis kuzin es pikanta ma? Mi es fame i sedi."
          ],
          "explanation": "Yes/no question with {{ma}}, {{pikanta}} (spicy), and {{fameyi}}/{{fame}} + {{sediyi}}/{{sedi}}."
        },
        {
          "id": "chal-vocabulary-8",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate into English: {{Kabela-din mi da perde miyo fono, dan alan-din miyo dosta da tanci ito a bus-jan.}}",
          "answer": "Yesterday I lost my phone, but today my friend found it at the bus station.",
          "accept": [
            "Yesterday I lost my phone, and today my friend found it at the bus station."
          ],
          "explanation": "{{Kabela-din}} (yesterday), {{perde}} (lose), {{alan-din}} (today), {{tanci}} (find), and {{bus-jan}} (bus station)."
        },
        {
          "id": "chal-vocabulary-9",
          "type": "fill",
          "prompt": "Iku ___, pos e terna ___ a hospital. Miyo ___ es ___, asi mi haja ___.",
          "gloss": "Go straight, then turn right at the hospital. My phone is broken, so I need help.",
          "blanks": [
            {
              "answer": "direto",
              "accept": []
            },
            {
              "answer": "ret",
              "accept": []
            },
            {
              "answer": "fono",
              "accept": []
            },
            {
              "answer": "podo",
              "accept": []
            },
            {
              "answer": "aide",
              "accept": []
            }
          ],
          "explanation": "{{direto}} (straight), {{ret}} (right), {{fono}} (phone), {{podo}} (broken), and {{aide}} (help)."
        },
        {
          "id": "chal-vocabulary-10",
          "type": "fill",
          "prompt": "Mi ___ miyo famile, i mi es ___ de tu karan tu da ___ dis konan.",
          "gloss": "I love my family, and I am proud of you because you fixed this problem.",
          "blanks": [
            {
              "answer": "ai",
              "accept": []
            },
            {
              "answer": "fahari",
              "accept": []
            },
            {
              "answer": "xuli",
              "accept": []
            }
          ],
          "explanation": "{{ai}} (general/familial love), {{fahari}} (proud), and {{xuli}} (fix/repair)."
        }
      ]
    },
    {
      "id": "read-by-01-obeda",
      "area": "reading",
      "title": "Obeda i ni uma — Schleicher's Fable",
      "blurb": "A shorn sheep pities horses pulling loads and carrying a man, until the horses remind it whose warm wool the man wears.",
      "refs": [
        "Schleicher's Fable",
        "Reading practice"
      ],
      "notes": [
        "{{da}} marks the past tense ({{da viza}} 'saw', {{da firaru}} 'fled'), while {{zai}} marks continuous action ({{zai vuta}} 'pulling', {{zai porta}} 'carrying').",
        "Baseyu forms plurals by placing {{ni}} before the noun ({{ni uma}} 'horses', {{noso ni kor}} 'our hearts') and connects relative clauses with {{yan}} ('that, which').",
        "Reflexive pronouns add {{-se}} with a hyphen: {{ta-se}} means 'himself/herself', and the adverb suffix {{-mo}} turns {{rapida}} into {{rapidamo}} ('quickly')."
      ],
      "examples": [
        [
          "Obeda da dize a ni uma: “Miyo kor sakit mi, zai viza ome zai cala ni uma.”",
          "The sheep said to the horses: \"My heart pains me, seeing a man driving horses.\""
        ],
        [
          "Ko zai kiku dis, obeda da firaru en felda.",
          "Having heard this, the sheep fled into the field."
        ]
      ],
      "story": [
        "Obeda yan na da cuwan yomau da viza ni uma, un de hum zai vuta wagon jon, un uma zai porta kargo dai, i un uma zai porta rapidamo ome.",
        "Obeda da dize a ni uma: “Miyo kor sakit mi, zai viza ome zai cala ni uma.”",
        "Ni uma da vas: “Kiku, obeda, noso ni kor sakit nos kiwan nos viza dis: un ome, maisa, uso yomau de obeda viaza fu goram pora ta-se. I obeda na cuwan ayi yomau.”",
        "Ko zai kiku dis, obeda da firaru en felda."
      ],
      "exercises": [
        {
          "id": "read-by-01-obeda-1",
          "type": "mcq",
          "prompt": "Which sentence best describes what the sheep sees in {{Obeda i ni uma}}?",
          "passage": "Obeda yan na da cuwan yomau da viza ni uma, un de hum zai vuta wagon jon, un uma zai porta kargo dai, i un uma zai porta rapidamo ome.",
          "options": [
            "A sheep without wool sees horses pulling a heavy wagon, carrying a large load, and swiftly carrying a man.",
            "Three tired horses refuse to pull a heavy wagon across the field and scatter away from their master.",
            "A wool-covered sheep watches a man drive a fast horse down the road beside an empty wooden cart.",
            "A wealthy master buys three strong horses at the market to pull a heavy wagon for his farm.",
            "A shorn sheep carries a heavy load across the yard while the horses rest quietly beside the wagon."
          ],
          "correct": 0,
          "explanation": "The passage opens with {{Obeda yan na da cuwan yomau da viza ni uma...}} — a sheep without wool sees horses pulling a heavy wagon ({{vuta wagon jon}}), carrying a big load ({{porta kargo dai}}), and quickly carrying a man ({{porta rapidamo ome}})."
        },
        {
          "id": "read-by-01-obeda-2",
          "type": "mcq",
          "prompt": "Why does the sheep say its heart hurts in {{Obeda i ni uma}}?",
          "passage": "Obeda da dize a ni uma: “Miyo kor sakit mi, zai viza ome zai cala ni uma.”",
          "options": [
            "It has lost its wool during a cold winter storm.",
            "It is distressed at seeing a man driving horses.",
            "It is exhausted from pulling a wagon all morning.",
            "It fears that the horses are running too slowly.",
            "It cannot find its master anywhere in the field."
          ],
          "correct": 1,
          "explanation": "{{Miyo kor sakit mi, zai viza ome zai cala ni uma.}} literally means 'My heart pains me, seeing a man driving horses.'"
        },
        {
          "id": "read-by-01-obeda-3",
          "type": "mcq",
          "prompt": "What do the horses point out to the sheep in {{Obeda i ni uma}}?",
          "passage": "Ni uma da vas: “Kiku, obeda, noso ni kor sakit nos kiwan nos viza dis: un ome, maisa, uso yomau de obeda viaza fu goram pora ta-se. I obeda na cuwan ayi yomau.”",
          "options": [
            "The horses complain that the master works them all day without ever giving them enough grain to eat.",
            "The horses promise to guard the sheep from the master whenever winter cold arrives in the pasture.",
            "The horses say the man weaves warm clothes for himself from the sheep's wool, leaving the sheep bare.",
            "The horses claim that pulling heavy wagons along the road is easier than growing thick wool in summer.",
            "The horses advise the sheep to hide its thick fleece inside the barn before the master returns."
          ],
          "correct": 2,
          "explanation": "The horses reply that {{un ome, maisa, uso yomau de obeda viaza fu goram pora ta-se}} ('a man, the master, uses the sheep's wool to knit warm garments for himself') while {{obeda na cuwan ayi yomau}} ('the sheep wears no wool')."
        },
        {
          "id": "read-by-01-obeda-4",
          "type": "mcq",
          "prompt": "How does the sheep react at the end of {{Obeda i ni uma}}?",
          "passage": "Ko zai kiku dis, obeda da firaru en felda.",
          "options": [
            "It asks the master to return its warm garment.",
            "It joins the horses in pulling the heavy load.",
            "It argues that wool grows back quickly in spring.",
            "Upon hearing this, the sheep flees into the field.",
            "It falls asleep beside the horses on the plain."
          ],
          "correct": 3,
          "explanation": "{{Ko zai kiku dis, obeda da firaru en felda.}} means 'On hearing this, the sheep fled into the field.'"
        },
        {
          "id": "read-by-01-obeda-5",
          "type": "mcq",
          "prompt": "In {{Obeda i ni uma}}, what does {{yomau}} mean?",
          "passage": null,
          "options": [
            "wagon",
            "heart",
            "plain",
            "master",
            "wool"
          ],
          "correct": 4,
          "explanation": "{{yomau}} means 'wool, fleece', as in {{uso yomau de obeda}} ('uses the sheep's wool')."
        },
        {
          "id": "read-by-01-obeda-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Obeda i ni uma}}: {{Obeda da dize a ni uma: “Miyo kor sakit mi, zai viza ome zai cala ni uma.”}}",
          "answer": "The sheep said to the horses: \"My heart pains me, seeing a man driving horses.\"",
          "accept": [
            "The sheep said to the horses: My heart hurts me, seeing a man driving horses.",
            "A sheep said to the horses: \"My heart hurts me, seeing a man driving horses.\""
          ],
          "explanation": "{{dize}} is 'say', {{kor}} is 'heart', {{sakit}} is 'pain/hurt', and {{cala}} means 'drive'."
        },
        {
          "id": "read-by-01-obeda-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Obeda i ni uma}}: {{Obeda yan na da cuwan yomau da viza ni uma, un de hum zai vuta wagon jon, un uma zai porta kargo dai, i un uma zai porta rapidamo ome.}}",
          "answer": "A sheep that had no wool saw horses, one of them pulling a heavy wagon, one horse carrying a big load, and one horse carrying a man quickly.",
          "accept": [
            "A sheep that did not wear wool saw horses, one of them pulling a heavy wagon, one carrying a big load, and one carrying a man quickly.",
            "A sheep that had no wool saw horses, one of them pulling a heavy wagon, one carrying a large load, and one carrying a man swiftly."
          ],
          "explanation": "{{cuwan}} means 'wear', {{vuta}} is 'pull', {{jon}} is 'heavy', {{porta}} is 'carry/bring', and {{rapidamo}} is 'quickly'."
        },
        {
          "id": "read-by-01-obeda-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Obeda i ni uma}}): Upon hearing this, the sheep fled into the field.",
          "answer": "Ko zai kiku dis, obeda da firaru en felda.",
          "accept": [],
          "explanation": "{{Ko zai kiku dis}} ('with/upon hearing this'), {{obeda}} ('sheep'), {{da firaru}} ('fled'), {{en felda}} ('into the field')."
        },
        {
          "id": "read-by-01-obeda-9",
          "type": "fill",
          "prompt": "Obeda da dize a ni uma: “Miyo kor ___ mi, zai viza ome zai cala ni uma.”",
          "gloss": "\"My heart pains me, seeing a man driving horses,\" the sheep said to the horses.",
          "blanks": [
            {
              "answer": "sakit",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{sakit}} ('pain, hurt')."
        },
        {
          "id": "read-by-01-obeda-10",
          "type": "fill",
          "prompt": "Ni uma da vas: “Kiku, obeda, noso ni kor sakit nos kiwan nos viza dis: un ome, maisa, uso yomau de obeda viaza fu ___ pora ta-se. I obeda na cuwan ayi ___.”",
          "gloss": "\"Listen, sheep, our hearts pain us when we see this: a man, the master, uses the sheep's wool to knit warm clothes for himself. And the sheep wears no wool,\" the horses said.",
          "blanks": [
            {
              "answer": "goram",
              "accept": []
            },
            {
              "answer": "yomau",
              "accept": []
            }
          ],
          "explanation": "{{goram}} means 'warm' (modifying {{fu}} 'clothes') and {{yomau}} means 'wool'."
        }
      ]
    },
    {
      "id": "read-by-02-vento-sole",
      "area": "reading",
      "title": "Vento Nor i Sole — The North Wind and the Sun",
      "blurb": "The North Wind and the Sun test their strength on a cloaked traveler, proving that gentle warmth accomplishes what fierce force cannot.",
      "refs": [
        "The North Wind and the Sun",
        "Reading practice"
      ],
      "notes": [
        "Comparative constructions use {{mas ... ce}} ('more ... than'), as in {{mas forti ce}} ('stronger than'), and correlative {{mas ... mas ...}} ('the more ... the more ...').",
        "Adverbs are formed with {{-emo}} after consonants or {{-mo}} after vowels: {{fortimo}} ('hard/strongly'), {{karibemo}} ('closely'), {{goramemo}} ('warmly'), {{finemo}} ('finally').",
        "The suffix {{-ere}} forms habitual agent nouns ({{safarere}} 'traveler'), while {{-edo}} forms past-participle adjectives ({{balutedo}} 'wrapped')."
      ],
      "examples": [
        [
          "Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti, Kiwan safarere vu ariva balutedo en manto goram.",
          "The North Wind and the Sun were disputing which was stronger, when a traveler arrived wrapped in a warm cloak."
        ],
        [
          "I asi Vento Nor da es obigazau ilan yan Sole da es mas forti de hum.",
          "And so the North Wind was obliged to declare that the Sun was the stronger of them."
        ]
      ],
      "story": [
        "Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti, Kiwan safarere vu ariva balutedo en manto goram.",
        "Hum da kabul yan gui unemo da ceko zai yakin safarere udal tayo manto xude be dakikiza kama mas forti ce gui adero.",
        "Pos, Vento Nor fuku fortimo kama ta kude, dan mas ta fuku mas karibemo safarere lipat tayo manto uber ta; i finemo Vento Norde fanci tayo jaribu.",
        "Pos Sole da reyo goramemo, i safarere udal forimo tayo manto.",
        "I asi Vento Nor da es obigazau ilan yan Sole da es mas forti de hum."
      ],
      "exercises": [
        {
          "id": "read-by-02-vento-sole-1",
          "type": "mcq",
          "prompt": "What is happening at the start of {{Vento Nor i Sole}}?",
          "passage": "Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti, Kiwan safarere vu ariva balutedo en manto goram.",
          "options": [
            "The Sun hides behind dark clouds while the traveler searches for shelter.",
            "A traveler asks the Sun to melt snow blown in by the North Wind.",
            "The North Wind and the Sun are arguing over which is stronger when a cloaked traveler arrives.",
            "Two travelers debate whether winter wind or summer heat is harder to endure.",
            "The North Wind steals a warm cloak from a sleeping traveler."
          ],
          "correct": 2,
          "explanation": "{{Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti}} means they were arguing about which was stronger when {{safarere vu ariva balutedo en manto goram}} ('a traveler just arrived wrapped in a warm cloak')."
        },
        {
          "id": "read-by-02-vento-sole-2",
          "type": "mcq",
          "prompt": "What contest do the North Wind and the Sun agree on in {{Vento Nor i Sole}}?",
          "passage": "Hum da kabul yan gui unemo da ceko zai yakin safarere udal tayo manto xude be dakikiza kama mas forti ce gui adero.",
          "options": [
            "Whoever blows the traveler furthest down the road wins the contest.",
            "Whoever makes the traveler fall asleep first will be judged wiser.",
            "Whoever keeps the traveler's cloak dry through the storm wins the bet.",
            "Whoever first succeeds in getting the traveler to take off his cloak shall be counted stronger.",
            "Whoever warms the road fastest will rule the sky for the rest of the year."
          ],
          "correct": 3,
          "explanation": "They agree ({{Hum da kabul}}) that whichever one first succeeds ({{unemo da ceko}}) in getting the traveler to remove his cloak should be recognized as stronger than the other ({{mas forti ce gui adero}})."
        },
        {
          "id": "read-by-02-vento-sole-3",
          "type": "mcq",
          "prompt": "What happens when the North Wind tries first in {{Vento Nor i Sole}}?",
          "passage": "Pos, Vento Nor fuku fortimo kama ta kude, dan mas ta fuku mas karibemo safarere lipat tayo manto uber ta; i finemo Vento Norde fanci tayo jaribu.",
          "options": [
            "The first sudden gust rips the cloak off the traveler's shoulders and sends it tumbling straight into the river.",
            "The Sun steps in to shield the road with warm rays before the traveler even feels the biting chill of the wind.",
            "The traveler laughs at the cold breeze, unfastens his heavy coat, and folds it neatly over his arm as he walks.",
            "The North Wind covers the road with thick ice and snow so the traveler has to turn back and seek shelter.",
            "The harder the North Wind blows, the more tightly the traveler wraps his cloak around himself, until the Wind gives up."
          ],
          "correct": 4,
          "explanation": "{{mas ta fuku mas karibemo safarere lipat tayo manto uber ta}} ('the more he blew, the more closely the traveler folded his cloak around him'), and {{finemo Vento Norde fanci tayo jaribu}} ('finally the North Wind gave up his attempt')."
        },
        {
          "id": "read-by-02-vento-sole-4",
          "type": "mcq",
          "prompt": "How does the contest end in {{Vento Nor i Sole}}?",
          "passage": "Pos Sole da reyo goramemo, i safarere udal forimo tayo manto. I asi Vento Nor da es obigazau ilan yan Sole da es mas forti de hum.",
          "options": [
            "The Sun shines warmly, the traveler takes off his cloak at once, and the North Wind admits the Sun is stronger.",
            "The North Wind returns with a sharper gale, strips the cloak away, and proves itself stronger than the Sun.",
            "The Sun scorches the road so fiercely that the traveler keeps his cloak on for shade and turns back home.",
            "The traveler refuses to take off his cloak for either rival, so the Sun and Wind declare the contest a tie.",
            "Both the Sun and the North Wind stop arguing and apologize to the traveler for slowing down his journey."
          ],
          "correct": 0,
          "explanation": "{{Sole da reyo goramemo}} ('the Sun shone warmly'), the traveler immediately removed his cloak, and {{Vento Nor da es obigazau ilan yan Sole da es mas forti de hum}} ('the North Wind was obliged to declare that the Sun was the stronger of them')."
        },
        {
          "id": "read-by-02-vento-sole-5",
          "type": "mcq",
          "prompt": "In {{Vento Nor i Sole}}, what does {{safarere}} mean?",
          "passage": null,
          "options": [
            "cloak",
            "traveler",
            "storm",
            "contest",
            "attempt"
          ],
          "correct": 1,
          "explanation": "{{safarere}} combines {{safar}} ('travel') with the agent suffix {{-ere}} to mean 'traveler'."
        },
        {
          "id": "read-by-02-vento-sole-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Vento Nor i Sole}}: {{Pos Sole da reyo goramemo, i safarere udal forimo tayo manto.}}",
          "answer": "Then the Sun shone warmly, and the traveler immediately took off his cloak.",
          "accept": [
            "Then the Sun shined warmly, and immediately the traveler took off his cloak.",
            "Afterward the Sun shone warmly, and the traveler immediately removed his cloak."
          ],
          "explanation": "{{Pos}} is 'then/afterward', {{reyo}} is 'shine', {{goramemo}} is 'warmly', {{forimo}} is 'immediately', and {{manto}} is 'cloak/overcoat'."
        },
        {
          "id": "read-by-02-vento-sole-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Vento Nor i Sole}}: {{Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti, Kiwan safarere vu ariva balutedo en manto goram.}}",
          "answer": "The North Wind and the Sun were arguing about which was stronger, when a traveler arrived wrapped in a warm cloak.",
          "accept": [
            "The North Wind and the Sun were disputing which was stronger, when a traveler came along wrapped in a warm cloak.",
            "The North Wind and the Sun were debating about which one was stronger, when a traveler just arrived wrapped in a warm coat."
          ],
          "explanation": "{{tarko}} means 'argue/debate', {{kuhusu}} is 'about/concerning', {{vu ariva}} is 'just arrived', and {{balutedo}} is 'wrapped'."
        },
        {
          "id": "read-by-02-vento-sole-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Vento Nor i Sole}}): And so the North Wind was obliged to declare that the Sun was the stronger of them.",
          "answer": "I asi Vento Nor da es obigazau ilan yan Sole da es mas forti de hum.",
          "accept": [],
          "explanation": "{{I asi}} ('and so'), {{obigazau}} ('obliged'), {{ilan}} ('declare/announce'), {{yan}} ('that'), {{mas forti de hum}} ('the stronger of them')."
        },
        {
          "id": "read-by-02-vento-sole-9",
          "type": "fill",
          "prompt": "Vento Nor i Sole da zai tarko kuhusu ki gui da es mas forti, Kiwan safarere vu ariva ___ en manto goram.",
          "gloss": "The North Wind and the Sun were arguing about which was stronger, when a traveler just arrived wrapped in a warm cloak.",
          "blanks": [
            {
              "answer": "balutedo",
              "accept": []
            }
          ],
          "explanation": "{{balutedo}} is the past-participle adjective 'wrapped'."
        },
        {
          "id": "read-by-02-vento-sole-10",
          "type": "fill",
          "prompt": "Pos, Vento Nor ___ fortimo kama ta kude, dan mas ta fuku mas karibemo safarere lipat tayo manto uber ta; i finemo Vento Norde ___ tayo jaribu.",
          "gloss": "Then the North Wind blew as hard as he could, but the more he blew the more closely the traveler folded his cloak around him; and finally the North Wind gave up his attempt.",
          "blanks": [
            {
              "answer": "fuku",
              "accept": []
            },
            {
              "answer": "fanci",
              "accept": []
            }
          ],
          "explanation": "{{fuku}} means 'blow', and {{fanci}} means 'abandon, give up'."
        }
      ]
    },
    {
      "id": "read-by-03-ome-guba",
      "area": "reading",
      "title": "Ome i Guba — The Man and the Wood",
      "blurb": "A man begs the forest trees for a single small branch, fits it as an axe handle, and immediately begins felling the very trees that helped him.",
      "refs": [
        "Ni fabula — Ome i Guba",
        "Reading practice"
      ],
      "notes": [
        "Baseyu compounds place the modifier before the head with a hyphen: {{acet-atas}} means 'axe-head' ({{acet}} 'axe' + {{atas}} 'top/head').",
        "The past-tense particle {{dulu}} means 'a long time ago' or earlier past, contrasting with {{da}} in {{komu idiotayi hum dulu es}} ('how foolish they had been').",
        "Notice the reflexive {{humo-se}} ('themselves') and the suffix {{-yi}} forming adjectives from nouns, as in {{idiotayi}} ('foolish')."
      ],
      "examples": [
        [
          "Ni puno da es jentil i da done ta un de humo ni xaka.",
          "The trees were kind and gave him one of their branches."
        ],
        [
          "Pos ni puno da viza komu idiotayi hum dulu es kiwan hum da done a humo sataru metod pora po humo-se.",
          "Then the trees saw how foolish they had been when they gave their enemy the means to destroy themselves."
        ]
      ],
      "story": [
        "Un Ome da komen en guba un din ko un acet dakel tayo ruka, i da bik ala ni puno done ta un xaka xau yan ta da yau pora un kasud bixexi.",
        "Ni puno da es jentil i da done ta un de humo ni xaka.",
        "Ki ome da fa kirome fixo ito en acet-atas, i xigero kaixi rabota zai kata puno pos puno.",
        "Pos ni puno da viza komu idiotayi hum dulu es kiwan hum da done a humo sataru metod pora po humo-se."
      ],
      "exercises": [
        {
          "id": "read-by-03-ome-guba-1",
          "type": "mcq",
          "prompt": "What does the man ask the trees for in {{Ome i Guba}}?",
          "passage": "Un Ome da komen en guba un din ko un acet dakel tayo ruka, i da bik ala ni puno done ta un xaka xau yan ta da yau pora un kasud bixexi.",
          "options": [
            "He asks the trees for shelter from an approaching storm.",
            "He offers to repair the trees' broken branches with his tools.",
            "He asks the trees to show him the shortest trail out of the forest.",
            "He demands that every tree drop its fruit into his basket.",
            "He begs the trees to give him one small branch for a particular purpose."
          ],
          "correct": 4,
          "explanation": "He came into the forest with an axe in his hand and {{da bik ala ni puno done ta un xaka xau yan ta da yau pora un kasud bixexi}} ('begged all the trees to give him a small branch that he wanted for a particular purpose')."
        },
        {
          "id": "read-by-03-ome-guba-2",
          "type": "mcq",
          "prompt": "How do the trees respond to the man's request in {{Ome i Guba}}?",
          "passage": "Ni puno da es jentil i da done ta un de humo ni xaka.",
          "options": [
            "They kindly give him one of their branches.",
            "They refuse because they recognize the axe in his hand.",
            "They tell him to take only fallen leaves from the ground.",
            "They ask him to promise never to return to the wood.",
            "They hide their lowest branches behind thick bushes."
          ],
          "correct": 0,
          "explanation": "{{Ni puno da es jentil i da done ta un de humo ni xaka.}} means 'The trees were kind and gave him one of their branches.'"
        },
        {
          "id": "read-by-03-ome-guba-3",
          "type": "mcq",
          "prompt": "What does the man do with the branch in {{Ome i Guba}}?",
          "passage": "Ki ome da fa kirome fixo ito en acet-atas, i xigero kaixi rabota zai kata puno pos puno.",
          "options": [
            "He plants the branch in a sunny clearing to grow a new tree.",
            "He fits it into the axe-head and soon begins chopping down tree after tree.",
            "He burns the branch immediately to warm his hands.",
            "He carves the branch into a walking stick and leaves the forest.",
            "He ties the branch to his waist and climbs the tallest oak."
          ],
          "correct": 1,
          "explanation": "He did nothing other than {{fixo ito en acet-atas, i xigero kaixi rabota zai kata puno pos puno}} ('fit it into the axe-head, and soon began working, cutting tree after tree')."
        },
        {
          "id": "read-by-03-ome-guba-4",
          "type": "mcq",
          "prompt": "What realization do the trees reach at the end of {{Ome i Guba}}?",
          "passage": "Pos ni puno da viza komu idiotayi hum dulu es kiwan hum da done a humo sataru metod pora po humo-se.",
          "options": [
            "They realize that a stronger storm would have stopped the man.",
            "They decide that small branches are useless in winter.",
            "They see how foolish they were to give their enemy the means to destroy themselves.",
            "They believe the man will plant two saplings for every tree he cuts.",
            "They blame the axe-head rather than their own generosity."
          ],
          "correct": 2,
          "explanation": "{{da viza komu idiotayi hum dulu es kiwan hum da done a humo sataru metod pora po humo-se}} means they saw how foolish they had been in giving their enemy the means to destroy themselves."
        },
        {
          "id": "read-by-03-ome-guba-5",
          "type": "mcq",
          "prompt": "In {{Ome i Guba}}, what does {{sataru}} mean?",
          "passage": null,
          "options": [
            "branch",
            "forest",
            "purpose",
            "enemy",
            "handle"
          ],
          "correct": 3,
          "explanation": "{{sataru}} means 'enemy', appearing in {{hum da done a humo sataru metod pora po humo-se}}."
        },
        {
          "id": "read-by-03-ome-guba-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ome i Guba}}: {{Ki ome da fa kirome fixo ito en acet-atas, i xigero kaixi rabota zai kata puno pos puno.}}",
          "answer": "What did the man do but fit it into the axe-head, and soon begin working, cutting tree after tree.",
          "accept": [
            "What did the man do except fit it into the axe-head, and soon start working, cutting tree after tree.",
            "The man did nothing but fit it into the axe-head, and soon began to work cutting down tree after tree."
          ],
          "explanation": "{{kirome}} means 'except/but', {{fixo}} is 'set/fit', {{xigero}} is 'soon', {{kaixi}} is 'begin', and {{kata}} is 'cut'."
        },
        {
          "id": "read-by-03-ome-guba-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ome i Guba}}: {{Pos ni puno da viza komu idiotayi hum dulu es kiwan hum da done a humo sataru metod pora po humo-se.}}",
          "answer": "Then the trees saw how foolish they had been when they gave their enemy the means to destroy themselves.",
          "accept": [
            "Then the trees saw how idiotic they had been when they gave their enemy a method to destroy themselves.",
            "Afterward the trees saw how foolish they were when they gave to their enemy a way to break themselves."
          ],
          "explanation": "{{idiotayi}} is 'foolish/idiotic', {{dulu}} marks earlier past, {{sataru}} is 'enemy', {{po}} is 'break/destroy', and {{humo-se}} is 'themselves'."
        },
        {
          "id": "read-by-03-ome-guba-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Ome i Guba}}): The trees were kind and gave him one of their branches.",
          "answer": "Ni puno da es jentil i da done ta un de humo ni xaka.",
          "accept": [],
          "explanation": "{{Ni puno}} ('the trees'), {{da es jentil}} ('were kind'), {{da done ta}} ('gave him'), {{un de humo ni xaka}} ('one of their branches')."
        },
        {
          "id": "read-by-03-ome-guba-9",
          "type": "fill",
          "prompt": "Un Ome da komen en guba un din ko un acet dakel tayo ruka, i da bik ala ni puno done ta un ___ xau yan ta da yau pora un kasud bixexi.",
          "gloss": "A Man came into the forest one day with an axe in his hand, and begged all the trees to give him a small branch that he wanted for a particular purpose.",
          "blanks": [
            {
              "answer": "xaka",
              "accept": []
            }
          ],
          "explanation": "{{xaka}} means 'branch', followed by the adjective {{xau}} ('small')."
        },
        {
          "id": "read-by-03-ome-guba-10",
          "type": "fill",
          "prompt": "Pos ni puno da viza komu idiotayi hum dulu es kiwan hum da done a humo ___ metod pora ___ humo-se.",
          "gloss": "Then the trees saw how foolish they had been when they gave their enemy the means to destroy themselves.",
          "blanks": [
            {
              "answer": "sataru",
              "accept": []
            },
            {
              "answer": "po",
              "accept": []
            }
          ],
          "explanation": "{{sataru}} is 'enemy', and {{po}} is 'break, destroy'."
        }
      ]
    },
    {
      "id": "read-by-04-ome-morte",
      "area": "reading",
      "title": "Ome Lau i Morte — The Old Man and Death",
      "blurb": "An exhausted old woodgatherer throws down his bundle of sticks and calls for Death, only to change his mind the moment Death appears.",
      "refs": [
        "Ni fabula — Ome Lau i Morte",
        "Reading practice"
      ],
      "notes": [
        "The suffix {{-wala}} denotes someone whose trade or role centers on something: {{rabotawala}} ('worker') from {{rabota}} ('work').",
        "The prefix {{beza-}} means 'without': {{bezaxa}} ('hopeless') comes from {{beza-}} + {{axa}} ('hope').",
        "Conditional mood uses {{wude}} ('would'), and passive past places {{be}} before {{da}}: {{be da kamiliza}} ('were fulfilled/completed')."
      ],
      "examples": [
        [
          "Un rabotawala lau, kurvado ko umir i rabota, da zai jama baton en guba.",
          "An old laborer, bent with age and work, was gathering sticks in the forest."
        ],
        [
          "Nos wude yoku es duka agar noso ni axa be da kamiliza.",
          "We would often be sorry if our wishes were fulfilled."
        ]
      ],
      "story": [
        "Un rabotawala lau, kurvado ko umir i rabota, da zai jama baton en guba.",
        "Ahiremo ta da naru mui taka i bezaxa yan ta da lansa nijemo pak de baton, i da cerik: \"Mi na kan teni dis zinda ayi mas. Awe, mi axa Morte solo wude komen i toma mi!\"",
        "Kiwan ta da vas, Morte, un badan de os hofuyi, da apare i da dize a ta: \"Ki tu yau, human? Mi da kiku tu xokan mi.\"",
        "\"Juseyo, maisa,\" acetawala da jab, \"tu wude aide mi jentilemo leva dis pak de baton an miyo omberu?\"",
        "Nos wude yoku es duka agar noso ni axa be da kamiliza."
      ],
      "exercises": [
        {
          "id": "read-by-04-ome-morte-1",
          "type": "mcq",
          "prompt": "Who is the main character at the beginning of {{Ome Lau i Morte}}?",
          "passage": "Un rabotawala lau, kurvado ko umir i rabota, da zai jama baton en guba.",
          "options": [
            "A young hunter tracking deer across the mountains.",
            "An old worker, bent with age and labor, gathering sticks in the forest.",
            "A wealthy merchant selling firewood in the town square.",
            "A retired soldier resting beside a quiet river.",
            "A woodcarver searching the woods for a fallen oak."
          ],
          "correct": 1,
          "explanation": "{{Un rabotawala lau, kurvado ko umir i rabota, da zai jama baton en guba.}} introduces an old laborer bent with age and work collecting sticks in the forest."
        },
        {
          "id": "read-by-04-ome-morte-2",
          "type": "mcq",
          "prompt": "Why does the old man cry out for Death in {{Ome Lau i Morte}}?",
          "passage": "Ahiremo ta da naru mui taka i bezaxa yan ta da lansa nijemo pak de baton, i da cerik: \"Mi na kan teni dis zinda ayi mas. Awe, mi axa Morte solo wude komen i toma mi!\"",
          "options": [
            "He loses the trail in the gathering dark and hopes Death will guide him back to his village.",
            "He grows angry at his cruel master and calls on Death to punish the man who sent him out.",
            "He grows so exhausted and hopeless that he drops his bundle and wishes Death would take him.",
            "He accidentally drops his heavy woodcutting axe into a deep ravine and cannot reach it again.",
            "He hears hungry wolves closing in through the trees and decides he is too old to run away."
          ],
          "correct": 2,
          "explanation": "He became very tired and hopeless ({{mui taka i bezaxa}}), threw down the bundle of sticks ({{lansa nijemo pak de baton}}), and cried that he could no longer bear this life."
        },
        {
          "id": "read-by-04-ome-morte-3",
          "type": "mcq",
          "prompt": "What happens immediately after the old man speaks in {{Ome Lau i Morte}}?",
          "passage": "Kiwan ta da vas, Morte, un badan de os hofuyi, da apare i da dize a ta: \"Ki tu yau, human? Mi da kiku tu xokan mi.\"",
          "options": [
            "The old man falls asleep and only dreams of a skeleton.",
            "A neighbor arrives from the village to carry the firewood.",
            "Death laughs from the treetops and refuses to come closer.",
            "Death appears as a frightening skeleton and asks what the man wants.",
            "Death takes the sticks away without saying a single word."
          ],
          "correct": 3,
          "explanation": "{{Morte, un badan de os hofuyi, da apare}} ('Death, a frightening body of bones, appeared') and asked {{Ki tu yau, human? Mi da kiku tu xokan mi.}} ('What do you want, human? I heard you summon me.')."
        },
        {
          "id": "read-by-04-ome-morte-4",
          "type": "mcq",
          "prompt": "What does the old man ask Death to do, and what moral follows in {{Ome Lau i Morte}}?",
          "passage": "\"Juseyo, maisa,\" acetawala da jab, \"tu wude aide mi jentilemo leva dis pak de baton an miyo omberu?\" Nos wude yoku es duka agar noso ni axa be da kamiliza.",
          "options": [
            "He politely asks Death to return next winter instead, proving that patience always conquers fear in old age.",
            "He asks Death to chop a fresh pile of firewood for him, showing how greed blinds people even in great danger.",
            "He begs Death to spare his family and take his cattle instead, showing that love outweighs a life of hard toil.",
            "He asks Death to carry the sticks all the way to his cottage, showing that even harsh masters can be helpful.",
            "He politely asks Death to help lift the bundle onto his shoulder, showing we would often regret having our wishes granted."
          ],
          "correct": 4,
          "explanation": "He asks Death to kindly help lift the bundle onto his shoulder ({{leva dis pak de baton an miyo omberu}}), followed by the moral that we would often be sorry if our wishes were fulfilled."
        },
        {
          "id": "read-by-04-ome-morte-5",
          "type": "mcq",
          "prompt": "In {{Ome Lau i Morte}}, what does {{bezaxa}} mean?",
          "passage": null,
          "options": [
            "hopeless",
            "frightening",
            "grateful",
            "elderly",
            "exhausted"
          ],
          "correct": 0,
          "explanation": "{{bezaxa}} combines the prefix {{beza-}} ('without') with {{axa}} ('hope') to mean 'hopeless'."
        },
        {
          "id": "read-by-04-ome-morte-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ome Lau i Morte}}: {{Un rabotawala lau, kurvado ko umir i rabota, da zai jama baton en guba.}}",
          "answer": "An old worker, bent with age and work, was gathering sticks in the forest.",
          "accept": [
            "An old laborer, curved with age and labor, was collecting sticks in the woods.",
            "An old worker, bent by age and work, was collecting sticks in the forest."
          ],
          "explanation": "{{rabotawala}} is 'worker', {{kurvado}} is 'bent/curved', {{umir}} is 'age', {{jama}} is 'collect/gather', and {{baton}} is 'stick'."
        },
        {
          "id": "read-by-04-ome-morte-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ome Lau i Morte}}: {{Kiwan ta da vas, Morte, un badan de os hofuyi, da apare i da dize a ta: \"Ki tu yau, human? Mi da kiku tu xokan mi.\"}}",
          "answer": "As he spoke, Death, a frightening body of bones, appeared and said to him: \"What do you want, human? I heard you call me.\"",
          "accept": [
            "When he spoke, Death, a scary skeleton, appeared and said to him: \"What do you want, human? I heard you summon me.\"",
            "When he spoke, Death, a frightening body of bone, appeared and said to him: \"What do you want, human? I heard you calling me.\""
          ],
          "explanation": "{{badan de os}} literally means 'body of bones', {{hofuyi}} is 'scary/frightening', {{apare}} is 'appear', and {{xokan}} is 'call/summon'."
        },
        {
          "id": "read-by-04-ome-morte-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Ome Lau i Morte}}): We would often be sad if our wishes were fulfilled.",
          "answer": "Nos wude yoku es duka agar noso ni axa be da kamiliza.",
          "accept": [],
          "explanation": "{{wude}} ('would'), {{yoku}} ('often'), {{duka}} ('sad/sorry'), {{agar}} ('if'), {{noso ni axa}} ('our wishes'), {{be da kamiliza}} ('were fulfilled/completed')."
        },
        {
          "id": "read-by-04-ome-morte-9",
          "type": "fill",
          "prompt": "Un rabotawala lau, kurvado ko umir i rabota, da zai ___ baton en guba.",
          "gloss": "An old worker, bent with age and work, was gathering sticks in the forest.",
          "blanks": [
            {
              "answer": "jama",
              "accept": []
            }
          ],
          "explanation": "{{jama}} means 'collect, gather'."
        },
        {
          "id": "read-by-04-ome-morte-10",
          "type": "fill",
          "prompt": "Ahiremo ta da naru mui ___ i bezaxa yan ta da ___ nijemo pak de baton, i da cerik: \"Mi na kan teni dis zinda ayi mas. Awe, mi axa Morte solo wude komen i toma mi!\"",
          "gloss": "At last he became so tired and hopeless that he threw down the bundle of sticks and cried out that he could not bear this life any more and wished Death would only come and take him.",
          "blanks": [
            {
              "answer": "taka",
              "accept": []
            },
            {
              "answer": "lansa",
              "accept": []
            }
          ],
          "explanation": "{{taka}} means 'tired, exhausted', and {{lansa}} means 'throw, cast'."
        }
      ]
    },
    {
      "id": "read-by-05-pixere",
      "area": "reading",
      "title": "Pixere — The Fisherman Piping",
      "blurb": "A fisherman tries to charm fish out of a river with his bagpipe, catches them with his net instead, and mocks them as they leap to his music.",
      "refs": [
        "Ni fabula — Pixere",
        "Reading practice"
      ],
      "notes": [
        "{{pixe}} ('fish') takes the habitual agent suffix {{-ere}} to form {{pixere}} ('fisherman').",
        "Hyphenated compound verbs like {{ausi-vuta}} ('pull out', from {{ausi}} 'out' + {{vuta}} 'pull') keep their modifier before the verb head.",
        "{{muza}} expresses necessity ('must'): {{tu muza atu kama ta dize tu}} ('you must act as he tells you')."
      ],
      "examples": [
        [
          "Asi ta da lansa tayo jala en nadi i xigero da vuta ito ausi poleno de ni pixe.",
          "So he cast his net into the river and soon pulled it out full of fish."
        ],
        [
          "\"Awe, tu alan danse kiwan mi wan,\" ta da vas.",
          "\"Oh, now you dance when I play,\" he said."
        ]
      ],
      "story": [
        "Un pixere da toma tayo gaita a banko de un nadi, i da wan ko ito ko axa de fa ni pixe komen atas; dan un pixe neva da oku tayo naso bahari de voda.",
        "Asi ta da lansa tayo jala en nadi i xigero da vuta ito ausi poleno de ni pixe.",
        "Pos ta da ausi-vuta tayo gaita tena, i kiwan ta da wan, ni pixe da sauto en jala.",
        "\"Awe, tu alan danse kiwan mi wan,\" ta da vas.",
        "\"Ya,\" un pixe lau da vas: \"Kiwan tu es en maita de ome, tu muza atu kama ta dize tu.\""
      ],
      "exercises": [
        {
          "id": "read-by-05-pixere-1",
          "type": "mcq",
          "prompt": "What happens when the fisherman plays his bagpipe by the river in {{Pixere}}?",
          "passage": "Un pixere da toma tayo gaita a banko de un nadi, i da wan ko ito ko axa de fa ni pixe komen atas; dan un pixe neva da oku tayo naso bahari de voda.",
          "options": [
            "He slips on the wet riverbank, drops his bagpipe into the current, and dives in to save it.",
            "Dozens of silver fish leap onto the grassy riverbank and gather closely to hear his melody.",
            "His loud playing echoes across the water and drives every bird and fish away from the bank.",
            "He plays hoping the fish will come up, but not a single fish pokes its nose out of the water.",
            "An old river fish rises to the surface and tells him to play a slower, gentler tune instead."
          ],
          "correct": 3,
          "explanation": "He played hoping to make the fish come up ({{ko axa de fa ni pixe komen atas}}), yet {{un pixe neva da oku tayo naso bahari de voda}} ('not one fish ever put its nose out of the water')."
        },
        {
          "id": "read-by-05-pixere-2",
          "type": "mcq",
          "prompt": "How does the fisherman finally catch the fish in {{Pixere}}?",
          "passage": "Asi ta da lansa tayo jala en nadi i xigero da vuta ito ausi poleno de ni pixe.",
          "options": [
            "He borrows a boat and rows upstream to shallower water.",
            "He scatters bread crumbs until the fish gather near the shore.",
            "He waits until nightfall when the fish sleep near the bank.",
            "He builds a wooden trap across the narrowest bend of the river.",
            "He casts his net into the river and soon pulls it out full of fish."
          ],
          "correct": 4,
          "explanation": "{{ta da lansa tayo jala en nadi i xigero da vuta ito ausi poleno de ni pixe}} means he cast his net into the river and soon pulled it out full of fish."
        },
        {
          "id": "read-by-05-pixere-3",
          "type": "mcq",
          "prompt": "Why does the fisherman tease the fish in {{Pixere}}?",
          "passage": "Pos ta da ausi-vuta tayo gaita tena, i kiwan ta da wan, ni pixe da sauto en jala. \"Awe, tu alan danse kiwan mi wan,\" ta da vas.",
          "options": [
            "He takes out his bagpipe again, and as he plays, the fish flop and jump inside the net as if dancing.",
            "The trapped fish splash muddy water all over his bagpipe while he tries to pack up his gear.",
            "The fish slip back into the river and begin swimming in slow circles right around his feet.",
            "He laughs at himself after noticing a wide tear in the bottom of the net he forgot to mend.",
            "The fish lie completely still on the bank even after he pulls out his bagpipe and plays again."
          ],
          "correct": 0,
          "explanation": "When he pulls out his bagpipe again and plays ({{kiwan ta da wan}}), {{ni pixe da sauto en jala}} ('the fish jumped in the net'), prompting his remark: 'Oh, now you dance when I play.'"
        },
        {
          "id": "read-by-05-pixere-4",
          "type": "mcq",
          "prompt": "What reply does the old fish give at the end of {{Pixere}}?",
          "passage": "\"Ya,\" un pixe lau da vas: \"Kiwan tu es en maita de ome, tu muza atu kama ta dize tu.\"",
          "options": [
            "It admits that the fisherman plays better than any musician in town.",
            "It says that when you are in a man's power, you must do as he tells you.",
            "It begs the fisherman to return the younger fish to the water.",
            "It warns that the river will flood before the fisherman gets home.",
            "It explains that fish only enjoy music once the sun goes down."
          ],
          "correct": 1,
          "explanation": "{{Kiwan tu es en maita de ome, tu muza atu kama ta dize tu.}} translates as 'When you are in a man's power, you must act as he tells you.'"
        },
        {
          "id": "read-by-05-pixere-5",
          "type": "mcq",
          "prompt": "In {{Pixere}}, what does {{jala}} mean?",
          "passage": null,
          "options": [
            "bagpipe",
            "riverbank",
            "net",
            "power",
            "nose"
          ],
          "correct": 2,
          "explanation": "{{jala}} means 'net, web', as in {{lansa tayo jala en nadi}} ('cast his net into the river')."
        },
        {
          "id": "read-by-05-pixere-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Pixere}}: {{Asi ta da lansa tayo jala en nadi i xigero da vuta ito ausi poleno de ni pixe.}}",
          "answer": "So he cast his net into the river and soon pulled it out full of fish.",
          "accept": [
            "So he threw his net into the river and soon drew it out full of fish.",
            "Thus he launched his net in the river and soon pulled it out full of fish."
          ],
          "explanation": "{{lansa}} is 'throw/cast', {{jala}} is 'net', {{nadi}} is 'river', {{vuta ... ausi}} is 'pull out', and {{poleno de}} is 'full of'."
        },
        {
          "id": "read-by-05-pixere-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Pixere}}: {{\"Ya,\" un pixe lau da vas: \"Kiwan tu es en maita de ome, tu muza atu kama ta dize tu.\"}}",
          "answer": "\"Yes,\" an old fish said: \"When you are in a man's power, you must act as he tells you.\"",
          "accept": [
            "\"Yes,\" said an old fish: \"When you are in the power of a man, you must do as he tells you.\"",
            "\"Yes,\" an old fish spoke: \"When you are in a man's might, you must act like he tells you.\""
          ],
          "explanation": "{{maita}} means 'might, power', {{muza}} is 'must', {{atu}} is 'act, do', and {{kama}} is 'as'."
        },
        {
          "id": "read-by-05-pixere-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Pixere}}): \"Oh, now you dance when I play,\" he said.",
          "answer": "\"Awe, tu alan danse kiwan mi wan,\" ta da vas.",
          "accept": [],
          "explanation": "{{Awe}} ('oh'), {{alan}} ('now'), {{danse}} ('dance'), {{kiwan}} ('when'), {{wan}} ('play'), {{ta da vas}} ('he said')."
        },
        {
          "id": "read-by-05-pixere-9",
          "type": "fill",
          "prompt": "Asi ta da lansa tayo ___ en nadi i xigero da vuta ito ausi poleno de ni pixe.",
          "gloss": "So he cast his net into the river and soon pulled it out full of fish.",
          "blanks": [
            {
              "answer": "jala",
              "accept": []
            }
          ],
          "explanation": "{{jala}} is the noun 'net'."
        },
        {
          "id": "read-by-05-pixere-10",
          "type": "fill",
          "prompt": "\"Ya,\" un pixe lau da vas: \"Kiwan tu es en ___ de ome, tu ___ atu kama ta dize tu.\"",
          "gloss": "\"Yes, when you are in a man's power, you must act as he tells you,\" an old fish said.",
          "blanks": [
            {
              "answer": "maita",
              "accept": []
            },
            {
              "answer": "muza",
              "accept": []
            }
          ],
          "explanation": "{{maita}} means 'power, might', and {{muza}} is the modal verb 'must'."
        }
      ]
    },
    {
      "id": "read-by-06-ruba-kat",
      "area": "reading",
      "title": "Ruba i Kat — The Fox and the Cat",
      "blurb": "A fox boasts of having a hundred clever escape tricks, while a cat relies on just one—until a pack of hounds puts both to the test.",
      "refs": [
        "Ni fabula — Ruba i Kat",
        "Reading practice"
      ],
      "notes": [
        "The causative verb suffix {{-iza}} creates verbs like {{mokefiza}} ('hide/conceal'), while compound {{upe-pau}} ('run up') joins {{upe}} ('up') + {{pau}} ('run').",
        "Passive voice uses {{be}} before the past marker {{da}}, with the agent introduced by {{dara}} ('by'): {{be da bujo dara ni embua}} ('was caught by the dogs').",
        "Notice {{sat}} ('hundred') and the comparative {{mas betar ce}} ('better than') in the cat's final moral."
      ],
      "examples": [
        [
          "\"Mi ave solomo un,\" Kat da vas; \"dan yibanemo mi kan jere ko ito.\"",
          "\"I have only one,\" the Cat said; \"but generally I can manage with it.\""
        ],
        [
          "Kat, yan da zai viza, da vas: \"Un metod aman es mas betar ce sat yan tu na kan faham.\"",
          "The Cat, who was watching, said: \"One safe method is better than a hundred that you cannot count on.\""
        ]
      ],
      "story": [
        "Un ruba da zai banga a un kat de tayo ni ci catur pora firaru ni sataru de ta.",
        "\"Mi ave un sak kamil de ni tiruk,\" ta da vas, \"yan koteni sat metod pora firaru de miyo ni sataru.\"",
        "\"Mi ave solomo un,\" Kat da vas; \"dan yibanemo mi kan jere ko ito.\"",
        "Sudenemo fi dat momen hum da kiku cerik de un garupa de embua yan zai komen a hum, i Kat da upe-pau forimo en puno i da mokefiza en ni xaka.",
        "\"Dis es miyo ajenda,\" Kat da dize.",
        "\"Ki tu va fa?\"",
        "Ruba da fikar unemo de un metod, pos de un adero metod, i kiwan ta zai tarko ni embua da komen mas karib i mas karib, i finemo Ruba, duran tayo konua, be da bujo dara ni embua i xigero be da mar dara ni kajare.",
        "Kat, yan da zai viza, da vas: \"Un metod aman es mas betar ce sat yan tu na kan faham.\""
      ],
      "exercises": [
        {
          "id": "read-by-06-ruba-kat-1",
          "type": "mcq",
          "prompt": "What is the Fox boasting about at the start of {{Ruba i Kat}}?",
          "passage": "Un ruba da zai banga a un kat de tayo ni ci catur pora firaru ni sataru de ta. \"Mi ave un sak kamil de ni tiruk,\" ta da vas, \"yan koteni sat metod pora firaru de miyo ni sataru.\"",
          "options": [
            "The Fox claims it has a whole sack of tricks with a hundred ways to escape its enemies.",
            "The Fox boasts that it can outrun any bird in the sky.",
            "The Fox brags that it has made peace with all the local hunters.",
            "The Fox says it taught the Cat how to climb tall trees.",
            "The Fox insists it carries food enough to survive an entire winter."
          ],
          "correct": 0,
          "explanation": "The Fox boasts ({{zai banga}}) of its clever devices and says {{Mi ave un sak kamil de ni tiruk... yan koteni sat metod pora firaru de miyo ni sataru}}."
        },
        {
          "id": "read-by-06-ruba-kat-2",
          "type": "mcq",
          "prompt": "What happens as soon as the dogs' barking is heard in {{Ruba i Kat}}?",
          "passage": "\"Mi ave solomo un,\" Kat da vas; \"dan yibanemo mi kan jere ko ito.\" Sudenemo fi dat momen hum da kiku cerik de un garupa de embua yan zai komen a hum, i Kat da upe-pau forimo en puno i da mokefiza en ni xaka.",
          "options": [
            "The Cat digs a deep burrow beneath the tree roots.",
            "The Cat immediately runs up a tree and hides among the branches.",
            "The Cat freezes in fear and asks the Fox for one of its tricks.",
            "The Cat chases the dogs back toward the village.",
            "Both the Cat and the Fox leap into a nearby stream."
          ],
          "correct": 1,
          "explanation": "Hearing a pack of dogs coming toward them, {{Kat da upe-pau forimo en puno i da mokefiza en ni xaka}} ('the Cat ran up a tree at once and hid in the branches')."
        },
        {
          "id": "read-by-06-ruba-kat-3",
          "type": "mcq",
          "prompt": "Why does the Fox get caught in {{Ruba i Kat}}?",
          "passage": "Ruba da fikar unemo de un metod, pos de un adero metod, i kiwan ta zai tarko ni embua da komen mas karib i mas karib, i finemo Ruba, duran tayo konua, be da bujo dara ni embua i xigero be da mar dara ni kajare.",
          "options": [
            "The Fox trips over a fallen log while scrambling toward the tall tree where the Cat is hiding.",
            "The Fox decides to stand its ground and fight the pack of hounds instead of running for cover.",
            "The Fox wastes time hesitating between one plan and another until the dogs catch it in its confusion.",
            "The Cat shakes the high branches from above and accidentally reveals the Fox's hiding place.",
            "The Fox sprints straight into a hidden snare that the hunters have stretched across the trail."
          ],
          "correct": 2,
          "explanation": "The Fox kept thinking of one method, then another, debating while the dogs drew closer and closer, until in its confusion ({{duran tayo konua}}) it was caught by the dogs and killed by the hunters."
        },
        {
          "id": "read-by-06-ruba-kat-4",
          "type": "mcq",
          "prompt": "What lesson does the Cat draw at the end of {{Ruba i Kat}}?",
          "passage": "Kat, yan da zai viza, da vas: \"Un metod aman es mas betar ce sat yan tu na kan faham.\"",
          "options": [
            "Climbing trees is the only skill any woodland creature needs.",
            "Hunters can always be tricked if you run fast enough.",
            "Friends should always share their escape plans before danger arrives.",
            "One reliable, safe plan is better than a hundred you cannot depend on.",
            "Boasting loudly frightens away hounds before they can attack."
          ],
          "correct": 3,
          "explanation": "{{Un metod aman es mas betar ce sat yan tu na kan faham.}} expresses that one safe method is better than a hundred you cannot grasp or rely on."
        },
        {
          "id": "read-by-06-ruba-kat-5",
          "type": "mcq",
          "prompt": "In {{Ruba i Kat}}, what does {{mokefiza}} mean?",
          "passage": null,
          "options": [
            "to boast",
            "to bark",
            "to capture",
            "to debate",
            "to hide"
          ],
          "correct": 4,
          "explanation": "{{mokefiza}} means 'to hide', as in {{da mokefiza en ni xaka}} ('hid in the branches')."
        },
        {
          "id": "read-by-06-ruba-kat-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ruba i Kat}}: {{\"Mi ave solomo un,\" Kat da vas; \"dan yibanemo mi kan jere ko ito.\"}}",
          "answer": "\"I have only one,\" the Cat said; \"but generally I can manage with it.\"",
          "accept": [
            "\"I have solely one,\" Cat said; \"but usually I can manage with it.\"",
            "\"I have only one,\" said the Cat; \"but normally I can get by with it.\""
          ],
          "explanation": "{{solomo}} is 'only/solely', {{yibanemo}} is 'generally/normally', and {{jere}} is 'manage'."
        },
        {
          "id": "read-by-06-ruba-kat-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ruba i Kat}}: {{Kat, yan da zai viza, da vas: \"Un metod aman es mas betar ce sat yan tu na kan faham.\"}}",
          "answer": "The Cat, who was watching, said: \"One safe method is better than a hundred that you cannot understand.\"",
          "accept": [
            "The Cat, who was looking on, said: \"One safe way is better than a hundred that you cannot comprehend.\"",
            "Cat, who was watching, spoke: \"One safe plan is better than a hundred that you cannot rely on.\""
          ],
          "explanation": "{{aman}} is 'safe', {{mas betar ce}} is 'better than', {{sat}} is 'hundred', and {{faham}} is 'understand'."
        },
        {
          "id": "read-by-06-ruba-kat-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Ruba i Kat}}): \"This is my plan,\" the Cat said.",
          "answer": "\"Dis es miyo ajenda,\" Kat da dize.",
          "accept": [],
          "explanation": "{{Dis es miyo ajenda}} ('This is my plan/agenda'), {{Kat da dize}} ('the Cat said')."
        },
        {
          "id": "read-by-06-ruba-kat-9",
          "type": "fill",
          "prompt": "Un ruba da zai ___ a un kat de tayo ni ci catur pora firaru ni sataru de ta.",
          "gloss": "A fox was boasting to a cat about his clever devices for escaping his enemies.",
          "blanks": [
            {
              "answer": "banga",
              "accept": []
            }
          ],
          "explanation": "{{banga}} means 'boast, brag'."
        },
        {
          "id": "read-by-06-ruba-kat-10",
          "type": "fill",
          "prompt": "Sudenemo fi dat momen hum da kiku cerik de un garupa de embua yan zai komen a hum, i Kat da ___ forimo en puno i da ___ en ni xaka.",
          "gloss": "Suddenly at that moment they heard the cry of a pack of dogs coming toward them, and the Cat immediately ran up a tree and hid in the branches.",
          "blanks": [
            {
              "answer": "upe-pau",
              "accept": []
            },
            {
              "answer": "mokefiza",
              "accept": []
            }
          ],
          "explanation": "{{upe-pau}} is 'run up' and {{mokefiza}} is 'hide'."
        }
      ]
    },
    {
      "id": "read-by-07-ari-sautore",
      "area": "reading",
      "title": "Ari i Sau-Sautore — The Ant and the Grasshopper",
      "blurb": "A carefree grasshopper sings away the summer while an ant stores grain, learning too late the value of preparing for hard times.",
      "refs": [
        "Ni fabula — Ari i Sau-Sautore",
        "Reading practice"
      ],
      "notes": [
        "Compound nouns combine roots in modifier-head order: {{sau-sautore}} ('grasshopper', literally 'grass-jumper'), {{somar-din}} ('summer day'), and {{estok-pile}} ('stockpile').",
        "The abstract-noun prefix {{u-}} turns {{zaruri}} ('necessary') into {{uzaruri}} ('necessity') in the final proverb: {{Es bes junbi pora ni din de uzaruri.}}",
        "Notice {{badilamo de}} ('instead of') and the reflexive {{ta-se}} ('himself') in {{da tanci ta-se zai morte de fame}} ('found himself dying of hunger')."
      ],
      "examples": [
        [
          "Dan Ari da iku tayo dau i da persi tayo rabota.",
          "But the Ant went on its way and continued its work."
        ],
        [
          "Pos Sau-Sautore da jana: Es bes junbi pora ni din de uzaruri.",
          "Then the Grasshopper knew: It is best to prepare for the days of necessity."
        ]
      ],
      "story": [
        "En felda un somar-din Sau-Sautore da zai sauto karib, zai cip i kanta ko kor poleno.",
        "Un Ari da paso, zai porta ko mui urajin un orea de maise yan ta da zai toma a nedo.",
        "\"Kiyon na komen i cata ko mi,\" Sau-sautore da dize, \"badilamo de rabota i rabota dis metod?\"",
        "\"Mi zai aide pile kana pora zima,\" Ari da dize, \"i mi tosia tu fa sama.\"",
        "\"Kiyon cinta kuhusu zima?\" Sau-sautore da dize; \"nos ave anik kana alan.\"",
        "Dan Ari da iku tayo dau i da persi tayo rabota.",
        "Kiwan zima da komen, Sau-Sautore na da ave kana, i da tanci ta-se zai morte de fame, kiwan ta da viza ni ari zai tuzia kada din maise i girano de estok-pile yan hum da jama duran somar.",
        "Pos Sau-Sautore da jana: Es bes junbi pora ni din de uzaruri."
      ],
      "exercises": [
        {
          "id": "read-by-07-ari-sautore-1",
          "type": "mcq",
          "prompt": "How do the Grasshopper and the Ant differ on the summer day in {{Ari i Sau-Sautore}}?",
          "passage": "En felda un somar-din Sau-Sautore da zai sauto karib, zai cip i kanta ko kor poleno. Un Ari da paso, zai porta ko mui urajin un orea de maise yan ta da zai toma a nedo.",
          "options": [
            "The Ant rests inside its nest while the Grasshopper gathers corn for both of them.",
            "Both the Grasshopper and the Ant spend the afternoon singing in the meadow.",
            "The Grasshopper hops about chirping and singing, while the Ant toils hard carrying an ear of corn to its nest.",
            "The Grasshopper helps the Ant lift a heavy ear of corn across the field.",
            "The Ant searches for shade while the Grasshopper builds a winter shelter."
          ],
          "correct": 2,
          "explanation": "The Grasshopper was hopping, chirping, and singing with a full heart ({{ko kor poleno}}), while the Ant passed by carrying an ear of corn with great diligence ({{ko mui urajin}}) to its nest."
        },
        {
          "id": "read-by-07-ari-sautore-2",
          "type": "mcq",
          "prompt": "What advice does the Ant give the Grasshopper in {{Ari i Sau-Sautore}}?",
          "passage": "\"Kiyon na komen i cata ko mi,\" Sau-sautore da dize, \"badilamo de rabota i rabota dis metod?\" \"Mi zai aide pile kana pora zima,\" Ari da dize, \"i mi tosia tu fa sama.\"",
          "options": [
            "The Ant agrees to stop working and chat until evening.",
            "The Ant asks the Grasshopper to sing louder to keep the workers cheerful.",
            "The Ant warns the Grasshopper that birds are hunting nearby.",
            "The Ant explains it is helping store food for winter and recommends the Grasshopper do the same.",
            "The Ant tells the Grasshopper to move to a warmer field before autumn."
          ],
          "correct": 3,
          "explanation": "The Ant replies {{Mi zai aide pile kana pora zima... i mi tosia tu fa sama}} ('I am helping lay up food for winter, and I recommend you do the same')."
        },
        {
          "id": "read-by-07-ari-sautore-3",
          "type": "mcq",
          "prompt": "How does the Grasshopper react to the Ant's warning about winter in {{Ari i Sau-Sautore}}?",
          "passage": "\"Kiyon cinta kuhusu zima?\" Sau-sautore da dize; \"nos ave anik kana alan.\" Dan Ari da iku tayo dau i da persi tayo rabota.",
          "options": [
            "The Grasshopper feels ashamed of its idleness and immediately starts carrying kernels of grain beside the Ant.",
            "The Grasshopper agrees that winter will be harsh and begs the Ant to share its warm nest when the snow falls.",
            "The Ant decides the Grasshopper is right to enjoy the sunshine, leaves its corn behind, and joins in the song.",
            "The Grasshopper insists that winter will never reach their sunny valley and urges the Ant to stop hoarding food.",
            "The Grasshopper dismisses worrying about winter because food is plentiful now, and the Ant walks on to keep working."
          ],
          "correct": 4,
          "explanation": "The Grasshopper asks {{Kiyon cinta kuhusu zima?}} ('Why worry about winter?') since {{nos ave anik kana alan}} ('we have plenty of food now'), while the Ant goes on its way and continues its work."
        },
        {
          "id": "read-by-07-ari-sautore-4",
          "type": "mcq",
          "prompt": "What happens when winter arrives in {{Ari i Sau-Sautore}}?",
          "passage": "Kiwan zima da komen, Sau-Sautore na da ave kana, i da tanci ta-se zai morte de fame, kiwan ta da viza ni ari zai tuzia kada din maise i girano de estok-pile yan hum da jama duran somar. Pos Sau-Sautore da jana: Es bes junbi pora ni din de uzaruri.",
          "options": [
            "Starving with no food, the Grasshopper watches the ants share their summer stores and learns it is best to prepare for days of need.",
            "After wandering through the snow, the Grasshopper discovers a hidden barn full of summer grain and survives the winter easily.",
            "The winter turns out unusually warm and mild, so the Grasshopper still finds plenty of green grass and seeds in the meadow.",
            "The ants discover their summer stockpile has spoiled, so they go out into the frost to ask the Grasshopper for help and advice.",
            "Feeling sorry for their hungry neighbor, the ants invite the Grasshopper inside their nest to sing songs in exchange for grain."
          ],
          "correct": 0,
          "explanation": "In winter the Grasshopper has no food and finds itself dying of hunger ({{zai morte de fame}}) while the ants distribute corn and grain from their summer stockpile, teaching that {{Es bes junbi pora ni din de uzaruri}}."
        },
        {
          "id": "read-by-07-ari-sautore-5",
          "type": "mcq",
          "prompt": "In {{Ari i Sau-Sautore}}, what does {{uzaruri}} mean?",
          "passage": null,
          "options": [
            "diligence",
            "necessity",
            "hunger",
            "winter",
            "harvest"
          ],
          "correct": 1,
          "explanation": "{{uzaruri}} combines the abstract-noun prefix {{u-}} with {{zaruri}} ('necessary') to mean 'necessity, need'."
        },
        {
          "id": "read-by-07-ari-sautore-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ari i Sau-Sautore}}: {{\"Mi zai aide pile kana pora zima,\" Ari da dize, \"i mi tosia tu fa sama.\"}}",
          "answer": "\"I am helping store food for winter,\" the Ant said, \"and I recommend you do the same.\"",
          "accept": [
            "\"I am helping pile up food for winter,\" Ant said, \"and I recommend that you do the same.\"",
            "\"I am helping to pile food for winter,\" the Ant said, \"and I advise you to do the same.\""
          ],
          "explanation": "{{pile}} is 'pile/stack up', {{kana}} is 'food', {{zima}} is 'winter', and {{tosia}} is 'recommend'."
        },
        {
          "id": "read-by-07-ari-sautore-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ari i Sau-Sautore}}: {{Pos Sau-Sautore da jana: Es bes junbi pora ni din de uzaruri.}}",
          "answer": "Then the Grasshopper knew: It is best to prepare for the days of necessity.",
          "accept": [
            "Then the Grasshopper learned: It is best to prepare for days of need.",
            "Afterward the Grasshopper knew: It is best to be ready for the days of necessity."
          ],
          "explanation": "{{jana}} is 'know', {{bes}} is 'best', {{junbi}} is 'prepare/ready', and {{ni din de uzaruri}} is 'the days of necessity'."
        },
        {
          "id": "read-by-07-ari-sautore-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Ari i Sau-Sautore}}): But the Ant went its way and continued its work.",
          "answer": "Dan Ari da iku tayo dau i da persi tayo rabota.",
          "accept": [],
          "explanation": "{{Dan}} ('but'), {{da iku tayo dau}} ('went its way'), {{i da persi tayo rabota}} ('and continued its work')."
        },
        {
          "id": "read-by-07-ari-sautore-9",
          "type": "fill",
          "prompt": "\"Kiyon ___ kuhusu zima?\" Sau-sautore da dize; \"nos ave anik kana alan.\"",
          "gloss": "\"Why worry about winter? We have plenty of food now,\" the Grasshopper said.",
          "blanks": [
            {
              "answer": "cinta",
              "accept": []
            }
          ],
          "explanation": "{{cinta}} means 'worry' (about something: {{cinta kuhusu}})."
        },
        {
          "id": "read-by-07-ari-sautore-10",
          "type": "fill",
          "prompt": "Pos Sau-Sautore da jana: Es bes ___ pora ni din de ___.",
          "gloss": "Then the Grasshopper knew: It is best to prepare for the days of necessity.",
          "blanks": [
            {
              "answer": "junbi",
              "accept": []
            },
            {
              "answer": "uzaruri",
              "accept": []
            }
          ],
          "explanation": "{{junbi}} means 'prepare' and {{uzaruri}} means 'necessity'."
        }
      ]
    },
    {
      "id": "read-by-08-ruba-muskate",
      "area": "reading",
      "title": "Ruba i Ni Muskate — The Fox and the Mosquitoes",
      "blurb": "Trapped by its tail in a bush, a fox declines a hedgehog's offer to brush away the mosquitoes feeding on it, fearing hungrier ones will take their place.",
      "refs": [
        "Ni fabula — Ruba i Ni Muskate",
        "Reading practice"
      ],
      "notes": [
        "The prefix {{na-}} combined with the past participle suffix {{-edo}} creates negative adjectives like {{naturbado}} ('undisturbed', from {{turba}} 'disturb').",
        "{{ja}} marks the perfect aspect ('already'): {{dis ni muskate ja es poleno}} ('these mosquitoes are already full').",
        "Notice {{kude}} ('could/be able to'), {{wude}} ('would'), and {{hata}} ('until') introducing the result clause {{hata mi morte}} ('until I die')."
      ],
      "examples": [
        [
          "Un ruba pos zai kiruza nadi da ave tayo xipo gusotedo en buxo, i na da kude yido.",
          "A fox, after crossing a river, had its tail tangled in a bush, and could not move."
        ],
        [
          "\"Xexe, Maisa Erison,\" ruba da vas, \"dan mi wude pacando na fa ito.\"",
          "\"Thank you, Master Hedgehog,\" the fox said, \"but I would prefer not to do that.\""
        ]
      ],
      "story": [
        "Un ruba pos zai kiruza nadi da ave tayo xipo gusotedo en buxo, i na da kude yido.",
        "Anik muskate, yan zai viza tayo xarto duka, da sid an ruba i da kula kuzin bon, naturbado dara tayo xipo.",
        "Un erison yan zai sanpo da ave pite pora ruba i da iku karib a ta: \"Tu ave xarto bad, jarina,\" erison da vas; \"mi va aleva tu ko cedan dat ni muskate yan zai suga tuyo damu?\"",
        "\"Xexe, Maisa Erison,\" ruba da vas, \"dan mi wude pacando na fa ito.\"",
        "\"Kiyon, komu dat?\" erison da suali.",
        "\"Awe, tu viza,\" da es jab, \"dis ni muskate ja es poleno; agar tu cedan dis, adero muskate va komen ko fame taza i va suga damu de mi hata mi morte.\""
      ],
      "exercises": [
        {
          "id": "read-by-08-ruba-muskate-1",
          "type": "mcq",
          "prompt": "What predicament is the fox in at the start of {{Ruba i Ni Muskate}}?",
          "passage": "Un ruba pos zai kiruza nadi da ave tayo xipo gusotedo en buxo, i na da kude yido. Anik muskate, yan zai viza tayo xarto duka, da sid an ruba i da kula kuzin bon, naturbado dara tayo xipo.",
          "options": [
            "It refuses to wade across the wide river because thick swarms of hungry mosquitoes block both muddy banks.",
            "It falls asleep beside the river after swimming and wakes up surrounded by angry hedgehogs and biting flies.",
            "Its front paw is pinned beneath a heavy fallen branch while swarms of mosquitoes buzz loudly overhead.",
            "It crawls deep inside a thorny bush to hide from passing hunters and waits motionless until nightfall.",
            "Its tail is caught in a bush after crossing a river, leaving it unable to move while mosquitoes feast on it undisturbed."
          ],
          "correct": 4,
          "explanation": "After crossing a river ({{pos zai kiruza nadi}}), the fox got its tail tangled in a bush ({{tayo xipo gusotedo en buxo}}), could not move, and mosquitoes settled on it undisturbed by its tail."
        },
        {
          "id": "read-by-08-ruba-muskate-2",
          "type": "mcq",
          "prompt": "What does the passing hedgehog offer to do in {{Ruba i Ni Muskate}}?",
          "passage": "Un erison yan zai sanpo da ave pite pora ruba i da iku karib a ta: \"Tu ave xarto bad, jarina,\" erison da vas; \"mi va aleva tu ko cedan dat ni muskate yan zai suga tuyo damu?\"",
          "options": [
            "Feeling pity, the hedgehog offers to relieve the fox by removing the mosquitoes sucking its blood.",
            "The hedgehog offers to bring cool water from the river for the fox to drink.",
            "The hedgehog offers to chew through the thorny bush to free the fox's tail.",
            "The hedgehog warns the fox that a hunter is walking along the riverbank.",
            "The hedgehog promises to summon other animals to pull the fox free."
          ],
          "correct": 0,
          "explanation": "The hedgehog feels pity ({{da ave pite}}) and asks {{mi va aleva tu ko cedan dat ni muskate yan zai suga tuyo damu?}} ('shall I relieve you by driving away those mosquitoes sucking your blood?')."
        },
        {
          "id": "read-by-08-ruba-muskate-3",
          "type": "mcq",
          "prompt": "How does the fox respond to the hedgehog's offer in {{Ruba i Ni Muskate}}?",
          "passage": "\"Xexe, Maisa Erison,\" ruba da vas, \"dan mi wude pacando na fa ito.\" \"Kiyon, komu dat?\" erison da suali.",
          "options": [
            "The fox snaps angrily at the hedgehog and tells it to leave the bush immediately.",
            "The fox thanks the hedgehog but politely declines, prompting the hedgehog to ask why.",
            "The fox eagerly accepts the offer and begs the hedgehog to hurry before night falls.",
            "The fox asks the hedgehog to wait until sunset before trying to untangle its tail.",
            "The fox pretends it cannot feel the mosquito bites and claims it is only resting."
          ],
          "correct": 1,
          "explanation": "The fox says {{Xexe, Maisa Erison... dan mi wude pacando na fa ito}} ('Thank you, Master Hedgehog, but I would prefer not to do that'), and the hedgehog asks {{Kiyon, komu dat?}} ('Why, how so?')."
        },
        {
          "id": "read-by-08-ruba-muskate-4",
          "type": "mcq",
          "prompt": "Why does the fox want the current mosquitoes left alone in {{Ruba i Ni Muskate}}?",
          "passage": "\"Awe, tu viza,\" da es jab, \"dis ni muskate ja es poleno; agar tu cedan dis, adero muskate va komen ko fame taza i va suga damu de mi hata mi morte.\"",
          "options": [
            "The fox believes the swarming mosquitoes will slowly chew through the thorny branches and free its tail.",
            "The fox thinks the buzzing cloud of mosquitoes is keeping larger predators and hunters away from the bush.",
            "These mosquitoes are already full, and removing them would bring hungry new ones that would drain the fox to death.",
            "The fox worries that the hedgehog's sharp quills will poke its sides and hurt far worse than the bites.",
            "The fox expects a heavy afternoon rainstorm to wash all the mosquitoes away without anyone's help."
          ],
          "correct": 2,
          "explanation": "{{dis ni muskate ja es poleno}} ('these mosquitoes are already full'); driving them off would let {{adero muskate va komen ko fame taza}} ('other mosquitoes come with fresh hunger') and suck its blood until it dies."
        },
        {
          "id": "read-by-08-ruba-muskate-5",
          "type": "mcq",
          "prompt": "In {{Ruba i Ni Muskate}}, what does {{erison}} mean?",
          "passage": null,
          "options": [
            "mosquito",
            "neighbor",
            "bush",
            "hedgehog",
            "tail"
          ],
          "correct": 3,
          "explanation": "{{erison}} means 'hedgehog', as in {{Un erison yan zai sanpo da ave pite pora ruba}}."
        },
        {
          "id": "read-by-08-ruba-muskate-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ruba i Ni Muskate}}: {{Un ruba pos zai kiruza nadi da ave tayo xipo gusotedo en buxo, i na da kude yido.}}",
          "answer": "A fox, after crossing a river, had its tail tangled in a bush, and could not move.",
          "accept": [
            "A fox after crossing the river got its tail tangled in a bush and could not move.",
            "After crossing a river, a fox had its tail caught in a bush, and could not move."
          ],
          "explanation": "{{kiruza}} is 'cross', {{xipo}} is 'tail', {{gusotedo}} is 'tangled', {{buxo}} is 'bush', and {{yido}} is 'move'."
        },
        {
          "id": "read-by-08-ruba-muskate-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Ruba i Ni Muskate}}: {{\"Awe, tu viza,\" da es jab, \"dis ni muskate ja es poleno; agar tu cedan dis, adero muskate va komen ko fame taza i va suga damu de mi hata mi morte.\"}}",
          "answer": "\"Oh, you see,\" was the reply, \"these mosquitoes are already full; if you remove these, other mosquitoes will come with fresh hunger and will suck my blood until I die.\"",
          "accept": [
            "\"Oh, you see,\" was the answer, \"these mosquitoes are already full; if you drive these away, other mosquitoes will come with fresh hunger and suck blood from me until I die.\"",
            "\"Well, you see,\" was the reply, \"these mosquitoes are already full; if you remove them, other mosquitoes will come with fresh hunger and will suck blood from me until I die.\""
          ],
          "explanation": "{{jab}} is 'reply/answer', {{poleno}} is 'full', {{cedan}} is 'remove', {{fame taza}} is 'fresh hunger', and {{suga damu}} is 'suck blood'."
        },
        {
          "id": "read-by-08-ruba-muskate-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Ruba i Ni Muskate}}): \"Thank you, Master Hedgehog,\" the fox said, \"but I would prefer not to do that.\"",
          "answer": "\"Xexe, Maisa Erison,\" ruba da vas, \"dan mi wude pacando na fa ito.\"",
          "accept": [],
          "explanation": "{{Xexe}} ('thank you'), {{Maisa Erison}} ('Master Hedgehog'), {{wude pacando}} ('would prefer'), {{na fa ito}} ('not to do it')."
        },
        {
          "id": "read-by-08-ruba-muskate-9",
          "type": "fill",
          "prompt": "Un ruba pos zai kiruza nadi da ave tayo ___ gusotedo en buxo, i na da kude yido.",
          "gloss": "A fox, after crossing a river, had its tail tangled in a bush, and could not move.",
          "blanks": [
            {
              "answer": "xipo",
              "accept": []
            }
          ],
          "explanation": "{{xipo}} means 'tail'."
        },
        {
          "id": "read-by-08-ruba-muskate-10",
          "type": "fill",
          "prompt": "\"Awe, tu viza,\" da es jab, \"dis ni muskate ja es ___; agar tu cedan dis, adero muskate va komen ko ___ taza i va suga damu de mi hata mi morte.\"",
          "gloss": "\"Oh, you see, these mosquitoes are already full; if you remove these, other mosquitoes will come with fresh hunger and will suck my blood until I die,\" was the reply.",
          "blanks": [
            {
              "answer": "poleno",
              "accept": []
            },
            {
              "answer": "fame",
              "accept": []
            }
          ],
          "explanation": "{{poleno}} means 'full', and {{fame}} means 'hunger'."
        }
      ]
    },
    {
      "id": "read-by-09-usagi-tortu",
      "area": "reading",
      "title": "Usagi i tortu — The Hare and the Tortoise",
      "blurb": "A boastful hare mocks the slow tortoise, takes a scornful nap mid-race, and wakes up too late to beat steady persistence.",
      "refs": [
        "Ni fabula — Usagi i tortu",
        "Reading practice"
      ],
      "notes": [
        "The prefix {{pagu-}} forms verbal nouns ('the act of ...'): {{pagubanga}} ('boasting') comes from {{banga}} ('boast').",
        "The suffix {{-du}} indicates degree or quantity ({{rapidadu}} 'speed' from {{rapida}} 'fast'), while yes-no questions end with the particle {{ma}} ({{Nos va rasa ma?}} 'Shall we race?').",
        "Hyphenated compounds name parts of the course: {{pe-dau}} ('footpath/course'), {{kaixi-lina}} ('starting line'), and {{ariva-lina}} ('finish line')."
      ],
      "examples": [
        [
          "Usagi da zai banga de tayo rapidadu a adero ni hewan.",
          "The Hare was boasting of his speed to the other animals."
        ],
        [
          "Tortu da dize silensumo: \"Mi kabul tuyo jojen.\"",
          "The Tortoise said quietly: \"I accept your challenge.\""
        ]
      ],
      "story": [
        "Usagi da zai banga de tayo rapidadu a adero ni hewan.",
        "\"Mi neva sonxi bado,\" ta da dize, \"kiwan mi uso miyo rapidadu kamil. Mi jojen ayi hewan aki yan rasa ko mi.\"",
        "Tortu da dize silensumo: \"Mi kabul tuyo jojen.\"",
        "\"Dat es biro bon,\" Usagi da dize; \"mi kude danse ronda tu dau kamil.\"",
        "\"Raka tuyo pagubanga hata tu ja sonxi,\" Tortu da jab.",
        "\"Nos va rasa ma?\"",
        "Asi pe-dau be da fixo i kaixi-lina be da fa.",
        "Usagi da darto kuasi bahari de viza forimo, dan xigero da texi i, dekau tayo desdeno pora Tortu, da leje ave un lala xau.",
        "Tortu da estup lentamo i da estup lentamo, i kiwan Usagi da waki de tayo lala xau, ta da viza Tortu kuasi karib de ariva-lina i na da kude pau fi tem pora sava rasa.",
        "Pos Tortu da vas: \"Zai estup lentamo va jai rasa.\""
      ],
      "exercises": [
        {
          "id": "read-by-09-usagi-tortu-1",
          "type": "mcq",
          "prompt": "What boast does the Hare make to the other animals in {{Usagi i tortu}}?",
          "passage": "Usagi da zai banga de tayo rapidadu a adero ni hewan. \"Mi neva sonxi bado,\" ta da dize, \"kiwan mi uso miyo rapidadu kamil. Mi jojen ayi hewan aki yan rasa ko mi.\"",
          "options": [
            "He boasts that he can swim across the river faster than any fish.",
            "He claims he has never lost when running at full speed and challenges any animal to race him.",
            "He insists that no animal can leap higher over the bushes than he can.",
            "He tells the crowd that he has already defeated the Tortoise twice before.",
            "He offers a prize of fresh carrots to anyone who finishes the course."
          ],
          "correct": 1,
          "explanation": "The Hare boasts of his speed ({{rapidadu}}), declaring {{Mi neva sonxi bado... Mi jojen ayi hewan aki yan rasa ko mi}} ('I have never lost yet... I challenge any animal here to race with me')."
        },
        {
          "id": "read-by-09-usagi-tortu-2",
          "type": "mcq",
          "prompt": "How does the Hare react when the Tortoise accepts the challenge in {{Usagi i tortu}}?",
          "passage": "Tortu da dize silensumo: \"Mi kabul tuyo jojen.\" \"Dat es biro bon,\" Usagi da dize; \"mi kude danse ronda tu dau kamil.\"",
          "options": [
            "The Hare suddenly grows nervous and asks to postpone the race until the following morning.",
            "The Hare scoffs at the idea and refuses to waste his time racing such a slow opponent.",
            "The Hare laughs it off as a good joke, saying he could dance around the Tortoise the whole way.",
            "The Hare generously agrees to give the Tortoise a half-day head start down the dusty road.",
            "The Hare stops boasting for a moment and praises the Tortoise for its quiet determination."
          ],
          "correct": 2,
          "explanation": "After the Tortoise quietly accepts, the Hare calls it a good joke ({{Dat es biro bon}}) and says {{mi kude danse ronda tu dau kamil}} ('I could dance around you the whole way')."
        },
        {
          "id": "read-by-09-usagi-tortu-3",
          "type": "mcq",
          "prompt": "What does the Hare do shortly after the race begins in {{Usagi i tortu}}?",
          "passage": "Asi pe-dau be da fixo i kaixi-lina be da fa. Usagi da darto kuasi bahari de viza forimo, dan xigero da texi i, dekau tayo desdeno pora Tortu, da leje ave un lala xau.",
          "options": [
            "He loses his way along the forest trail and turns back to the starting line.",
            "He sprains his ankle on a stone and has to sit beside the path.",
            "He waits patiently at the starting line until the Tortoise passes halfway.",
            "He darts nearly out of sight, then stops to show his contempt and lies down for a short nap.",
            "He stops at a stream to drink water and chat with the other animals."
          ],
          "correct": 3,
          "explanation": "The Hare darts almost out of sight at once ({{darto kuasi bahari de viza forimo}}), then stops ({{da texi}}) and, to display his disdain for the Tortoise ({{dekau tayo desdeno pora Tortu}}), lies down for a little nap ({{da leje ave un lala xau}})."
        },
        {
          "id": "read-by-09-usagi-tortu-4",
          "type": "mcq",
          "prompt": "How does the race end in {{Usagi i tortu}}?",
          "passage": "Tortu da estup lentamo i da estup lentamo, i kiwan Usagi da waki de tayo lala xau, ta da viza Tortu kuasi karib de ariva-lina i na da kude pau fi tem pora sava rasa. Pos Tortu da vas: \"Zai estup lentamo va jai rasa.\"",
          "options": [
            "The Hare wakes up early from his nap and sprints past the Tortoise well before the finish line.",
            "Both animals reach the finish line at the exact same instant and agree to run a second race.",
            "The Tortoise stops beside the sleeping Hare and wakes him up so the contest will be completely fair.",
            "The watching animals call off the contest because dusk falls before either runner nears the finish.",
            "The Tortoise plods steadily on, and the Hare wakes too late to save the race, proving that slow and steady wins."
          ],
          "correct": 4,
          "explanation": "The Tortoise keeps stepping slowly until it is nearly at the finish line ({{ariva-lina}}); the Hare wakes up unable to run in time to save the race, and the Tortoise declares that stepping steadily wins the race."
        },
        {
          "id": "read-by-09-usagi-tortu-5",
          "type": "mcq",
          "prompt": "In {{Usagi i tortu}}, what does {{pagubanga}} mean?",
          "passage": null,
          "options": [
            "boasting",
            "finish line",
            "disdain",
            "short nap",
            "challenge"
          ],
          "correct": 0,
          "explanation": "{{pagubanga}} adds the gerund prefix {{pagu-}} ('act of') to {{banga}} ('boast'), meaning 'boasting'."
        },
        {
          "id": "read-by-09-usagi-tortu-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Usagi i tortu}}: {{Usagi da zai banga de tayo rapidadu a adero ni hewan.}}",
          "answer": "The Hare was boasting of his speed to the other animals.",
          "accept": [
            "Hare was boasting about his speed to the other animals.",
            "The rabbit was bragging of his speed to other animals."
          ],
          "explanation": "{{Usagi}} is 'hare/rabbit', {{banga}} is 'boast', {{rapidadu}} is 'speed', and {{hewan}} is 'animal'."
        },
        {
          "id": "read-by-09-usagi-tortu-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Usagi i tortu}}: {{Asi pe-dau be da fixo i kaixi-lina be da fa.}}",
          "answer": "So a course was fixed and a starting line was made.",
          "accept": [
            "So the path was set and the starting line was made.",
            "Thus a trail was fixed and a start line was made."
          ],
          "explanation": "{{pe-dau}} is 'course/footpath', {{be da fixo}} is 'was fixed/set', and {{kaixi-lina be da fa}} is 'the starting line was made'."
        },
        {
          "id": "read-by-09-usagi-tortu-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Usagi i tortu}}): The Tortoise said quietly: \"I accept your challenge.\"",
          "answer": "Tortu da dize silensumo: \"Mi kabul tuyo jojen.\"",
          "accept": [],
          "explanation": "{{silensumo}} is 'quietly/silently', {{kabul}} is 'accept', and {{jojen}} is 'challenge'."
        },
        {
          "id": "read-by-09-usagi-tortu-9",
          "type": "fill",
          "prompt": "Usagi da zai banga de tayo ___ a adero ni hewan.",
          "gloss": "The Hare was boasting of his speed to the other animals.",
          "blanks": [
            {
              "answer": "rapidadu",
              "accept": []
            }
          ],
          "explanation": "{{rapidadu}} ('speed') is formed from {{rapida}} ('fast') + {{-du}}."
        },
        {
          "id": "read-by-09-usagi-tortu-10",
          "type": "fill",
          "prompt": "Usagi da darto kuasi bahari de viza forimo, dan xigero da ___ i, dekau tayo desdeno pora Tortu, da leje ave un ___ xau.",
          "gloss": "The Hare darted almost out of sight at once, but soon stopped and, to show his disdain for the Tortoise, lay down to take a little nap.",
          "blanks": [
            {
              "answer": "texi",
              "accept": []
            },
            {
              "answer": "lala",
              "accept": []
            }
          ],
          "explanation": "{{texi}} means 'stop' and {{lala}} means 'sleep/nap'."
        }
      ]
    },
    {
      "id": "read-by-10-simba-mausa",
      "area": "reading",
      "title": "Simba i Mausa — The Lion and the Mouse",
      "blurb": "A lion spares a tiny mouse after laughing at its promise to repay the favor—until the mouse gnaws through the ropes of a hunter's trap.",
      "refs": [
        "Ni fabula — Simba i Mausa",
        "Reading practice"
      ],
      "notes": [
        "Notice the particle {{vu}} ('just, recently') in {{mausa xau vu paso acakemo}} ('the little mouse happened to pass by just then'), paired with the adverb {{acakemo}} ('by chance, randomly').",
        "The continuous-adjective suffix {{-ne}} turns {{zinda}} ('live') into {{zindane}} ('alive, living'), used in {{porta ta zindane a Reja}} ('carry him alive to the King').",
        "In the moral {{Ni dosta xau kan naru ni dosta maha}}, {{naru}} means 'become' and {{maha}} means 'great, major'."
      ],
      "examples": [
        [
          "Simba da es mui tikel de ide de Mausa abil aide ta, yan ta da leva tayo pe i da lasen ta iku.",
          "The Lion was so tickled at the idea of the Mouse being able to help him that he lifted his paw and let it go."
        ],
        [
          "Ni dosta xau kan naru ni dosta maha.",
          "Little friends can become great friends."
        ]
      ],
      "story": [
        "Un tem kiwan un Simba da lala, un Mausa xau da kaixi zai pau atas i nije an ta; dis da xigero waki Simba, yan da oku tayo pe dai an ta, i da buka ni jeba dai de ta enigola ta.",
        "\"Pardon, Reja,\" Mausa xau da cerik; \"pardon mi dis tem, mi neva va bule ito: kem jana agar mi mojet es abil aide tu fi un din?\"",
        "Simba da es mui tikel de ide de Mausa abil aide ta, yan ta da leva tayo pe i da lasen ta iku.",
        "Badi tem pos Simba be da bujo en un tirapa, i ni kajare, yan da xiwon porta ta zindane a Reja, da banda ta an puno duran hum da jau wagon porta ta an ito.",
        "Pos mausa xau vu paso acakemo, i zai viza yan Simba da ave xarto duka, i da iku avansemo a ta i xigero da jeba ni korda yan da banda Reja de ni hewan.",
        "\"Mi na da es sahi ma?\" Mausa xau da dize.",
        "Ni dosta xau kan naru ni dosta maha."
      ],
      "exercises": [
        {
          "id": "read-by-10-simba-mausa-1",
          "type": "mcq",
          "prompt": "What wakes the Lion up at the start of {{Simba i Mausa}}?",
          "passage": "Un tem kiwan un Simba da lala, un Mausa xau da kaixi zai pau atas i nije an ta; dis da xigero waki Simba, yan da oku tayo pe dai an ta, i da buka ni jeba dai de ta enigola ta.",
          "options": [
            "A sudden forest storm snaps heavy branches overhead and drops them right across the Lion's den.",
            "A bold mouse creeps into the cave to steal scraps of meat resting beside the Lion's front paws.",
            "A band of hunters blows loud brass horns from the edge of the trees, startling the Lion awake.",
            "A little mouse runs up and down on him, so the Lion traps it under his big paw and opens his jaws.",
            "Two noisy mice chase each other back and forth right outside the entrance of the Lion's cave."
          ],
          "correct": 3,
          "explanation": "While the Lion slept, {{un Mausa xau da kaixi zai pau atas i nije an ta}} ('a little mouse began running up and down on him'), waking the Lion, who placed his big paw on it and opened his great jaws to swallow it."
        },
        {
          "id": "read-by-10-simba-mausa-2",
          "type": "mcq",
          "prompt": "Why does the Lion let the Mouse go in {{Simba i Mausa}}?",
          "passage": "\"Pardon, Reja,\" Mausa xau da cerik; \"pardon mi dis tem, mi neva va bule ito: kem jana agar mi mojet es abil aide tu fi un din?\" Simba da es mui tikel de ide de Mausa abil aide ta, yan ta da leva tayo pe i da lasen ta iku.",
          "options": [
            "The quick little mouse wriggles free between the Lion's claws before he can close his heavy jaws.",
            "He is already full from an earlier hunt and decides to spare the tiny mouse for a later evening.",
            "The mouse promises to guide the Lion to a hidden meadow where a large herd of deer is grazing.",
            "The Lion worries that the rest of the mouse's family will gnaw his mane while he sleeps at night.",
            "He is so amused by the idea that a tiny mouse could ever help him that he lifts his paw and lets it go."
          ],
          "correct": 4,
          "explanation": "The Mouse pleads that it might someday help the Lion, and {{Simba da es mui tikel de ide de Mausa abil aide ta}} ('the Lion was very tickled at the idea'), so he lifted his paw and let it go."
        },
        {
          "id": "read-by-10-simba-mausa-3",
          "type": "mcq",
          "prompt": "What happens to the Lion later in {{Simba i Mausa}}?",
          "passage": "Badi tem pos Simba be da bujo en un tirapa, i ni kajare, yan da xiwon porta ta zindane a Reja, da banda ta an puno duran hum da jau wagon porta ta an ito.",
          "options": [
            "He is caught in a trap, and hunters tie him to a tree while looking for a wagon to carry him alive to the King.",
            "He steps on a sharp thorn while chasing deer through the brush and limps helplessly back to his den.",
            "He wanders into a dry, unfamiliar valley during a hunt and loses his way far from water and shelter.",
            "He slips off a steep rocky bank into a fast-flowing river and is carried far downstream by the current.",
            "He is cornered beneath a tall oak tree by a pack of wolves while resting after a long afternoon chase."
          ],
          "correct": 0,
          "explanation": "The Lion was caught in a trap ({{be da bujo en un tirapa}}), and the hunters, wanting to bring him alive to the King ({{porta ta zindane a Reja}}), tied him to a tree while seeking a wagon."
        },
        {
          "id": "read-by-10-simba-mausa-4",
          "type": "mcq",
          "prompt": "How does the Mouse rescue the Lion, and what lesson concludes {{Simba i Mausa}}?",
          "passage": "Pos mausa xau vu paso acakemo, i zai viza yan Simba da ave xarto duka, i da iku avansemo a ta i xigero da jeba ni korda yan da banda Reja de ni hewan. \"Mi na da es sahi ma?\" Mausa xau da dize. Ni dosta xau kan naru ni dosta maha.",
          "options": [
            "The Mouse scares the hunters' horses, proving that wit defeats strength.",
            "The Mouse happens by, gnaws through the ropes binding the Lion, and proves that little friends can become great friends.",
            "The Mouse brings the Lion food until the ropes rot away, proving patience heals all wounds.",
            "The Mouse calls other lions to break the trap, proving there is safety in numbers.",
            "The Mouse unties the wagon while the Lion breaks the tree, proving kings need loyal servants."
          ],
          "correct": 1,
          "explanation": "The Mouse passes by chance, sees the Lion's sad plight, and quickly gnaws the ropes ({{da jeba ni korda}}), concluding with {{Ni dosta xau kan naru ni dosta maha}} ('Little friends can become great friends')."
        },
        {
          "id": "read-by-10-simba-mausa-5",
          "type": "mcq",
          "prompt": "In {{Simba i Mausa}}, what does {{tirapa}} mean?",
          "passage": null,
          "options": [
            "rope",
            "paw",
            "trap",
            "jaw",
            "king"
          ],
          "correct": 2,
          "explanation": "{{tirapa}} means 'trap', appearing in {{Simba be da bujo en un tirapa}} ('the Lion was caught in a trap')."
        },
        {
          "id": "read-by-10-simba-mausa-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Simba i Mausa}}: {{Simba da es mui tikel de ide de Mausa abil aide ta, yan ta da leva tayo pe i da lasen ta iku.}}",
          "answer": "The Lion was so tickled at the idea of the Mouse being able to help him that he lifted his paw and let it go.",
          "accept": [
            "The Lion was very tickled by the idea of the Mouse being able to help him, so he raised his paw and let him go.",
            "Lion was very amused at the idea of Mouse being able to help him, that he lifted his foot and let it go."
          ],
          "explanation": "{{tikel}} is 'tickled', {{abil aide}} is 'able to help', {{leva}} is 'lift', and {{lasen ta iku}} is 'let it go'."
        },
        {
          "id": "read-by-10-simba-mausa-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Simba i Mausa}}: {{\"Mi na da es sahi ma?\" Mausa xau da dize.}}",
          "answer": "\"Was I not right?\" the little Mouse said.",
          "accept": [
            "\"Wasn't I right?\" said the little Mouse.",
            "\"Was I not correct?\" the small Mouse said."
          ],
          "explanation": "{{na da es sahi}} is 'was not right/correct', and sentence-final {{ma}} marks a yes-no question."
        },
        {
          "id": "read-by-10-simba-mausa-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Simba i Mausa}}): Little friends can become great friends.",
          "answer": "Ni dosta xau kan naru ni dosta maha.",
          "accept": [],
          "explanation": "{{Ni dosta xau}} ('little friends'), {{kan naru}} ('can become'), {{ni dosta maha}} ('great friends')."
        },
        {
          "id": "read-by-10-simba-mausa-9",
          "type": "fill",
          "prompt": "Simba da es mui tikel de ide de Mausa abil aide ta, yan ta da leva tayo pe i da ___ ta iku.",
          "gloss": "The Lion was so tickled at the idea of the Mouse being able to help him that he lifted his paw and let it go.",
          "blanks": [
            {
              "answer": "lasen",
              "accept": []
            }
          ],
          "explanation": "{{lasen}} means 'let, allow, permit'."
        },
        {
          "id": "read-by-10-simba-mausa-10",
          "type": "fill",
          "prompt": "\"Pardon, Reja,\" Mausa xau da cerik; \"pardon mi dis tem, mi neva va ___ ito: kem jana agar mi mojet es abil ___ tu fi un din?\"",
          "gloss": "\"Pardon, King; forgive me this time, I will never forget it: who knows if I might be able to help you one day?\" the little Mouse cried.",
          "blanks": [
            {
              "answer": "bule",
              "accept": []
            },
            {
              "answer": "aide",
              "accept": []
            }
          ],
          "explanation": "{{bule}} means 'forget', and {{aide}} means 'help'."
        }
      ]
    },
    {
      "id": "read-by-11-obedawala",
      "area": "reading",
      "title": "Obedawala-Boya — The Boy Who Cried Wolf",
      "blurb": "A lonely shepherd boy tricks the villagers twice with false cries of 'Wolf!', so nobody believes him when a real wolf attacks his flock.",
      "refs": [
        "Ni fabula — Obedawala-Boya",
        "Reading practice"
      ],
      "notes": [
        "Three agent patterns appear side by side: {{obedawala-boya}} ('shepherd boy', from {{obeda}} 'sheep' + {{-wala}} caretaker + {{boya}} 'boy'), {{kijiji-jen}} ('villager', with {{jen}} 'person'), and {{mentire}} ('liar', with {{-re}}).",
        "The causative verb {{kuxiza}} ('please, cheer up') comes from {{kuxi}} ('happy') + {{-za}}, while abstract {{usahi}} ('truth') comes from {{u-}} + {{sahi}} ('true').",
        "Notice the passive future with negation: {{na be va karedi}} ('will not be believed'), placing {{na}} before {{be}} and {{va}}."
      ],
      "examples": [
        [
          "Un tem hanak un obedawala-boya joven yan da kuida pora tayo ni obeda a fundo de montan karib guba darika.",
          "Once there was a young shepherd boy who tended his sheep at the foot of a mountain near a dark forest."
        ],
        [
          "\"Un mentire na be va karedi, hata kiwan ta vas usahi.\"",
          "\"A liar will not be believed, even when he speaks the truth.\""
        ]
      ],
      "story": [
        "Un tem hanak un obedawala-boya joven yan da kuida pora tayo ni obeda a fundo de montan karib guba darika.",
        "Ito da es mui solo pora ta ala din, asi ta da fikar un ajenda, asi ta kude kuha poku pei i poku amuse.",
        "Ta da dese a kijiji i zai cerik \"Lobo, Lobo,\" i ni kijiji-jen da ausi-komen temu ta, i badi de hum da baki ko ta fi lon tem.",
        "Dis da kuxiza boya mui asi yan poku din pos ta da jaribu sama tiruk, i tena ni kijiji-jen da komen aide ta.",
        "Dan berifemo pos dis Lobo da komen ausi de guba, i da kaixi cinta ni obeda, i boya wazimo da cerik \"Lobo, Lobo,\" bado mas gau ce kabela.",
        "Dan dis tem ni kijiji-jen, yan be da tiruk dua tem kabela, da fikar yan boya da zai tiruk hum tena, i na jen da kuida komen aide ta.",
        "Asi Lobo da fa kana bon de ni obeda de boya, i kiwan boya da xakua, ome hakimi de kijiji da vas:",
        "\"Un mentire na be va karedi, hata kiwan ta vas usahi.\""
      ],
      "exercises": [
        {
          "id": "read-by-11-obedawala-1",
          "type": "mcq",
          "prompt": "Why does the shepherd boy invent a plan in {{Obedawala-Boya}}?",
          "passage": "Un tem hanak un obedawala-boya joven yan da kuida pora tayo ni obeda a fundo de montan karib guba darika. Ito da es mui solo pora ta ala din, asi ta da fikar un ajenda, asi ta kude kuha poku pei i poku amuse.",
          "options": [
            "He is lonely all day and thinks of a scheme to get some company and amusement.",
            "He wants to chase away a bear hiding at the foot of the mountain.",
            "He hopes to sell his sheep to the villagers before winter begins.",
            "He wants to test how fast the village hunters can climb the hillside.",
            "He is tired of tending sheep and plans to run away to the city."
          ],
          "correct": 0,
          "explanation": "It was very lonely for him all day ({{mui solo pora ta ala din}}), so he devised a plan to get a little company and amusement ({{kuha poku pei i poku amuse}})."
        },
        {
          "id": "read-by-11-obedawala-2",
          "type": "mcq",
          "prompt": "What happens the first two times the boy shouts 'Wolf!' in {{Obedawala-Boya}}?",
          "passage": "Ta da dese a kijiji i zai cerik \"Lobo, Lobo,\" i ni kijiji-jen da ausi-komen temu ta, i badi de hum da baki ko ta fi lon tem. Dis da kuxiza boya mui asi yan poku din pos ta da jaribu sama tiruk, i tena ni kijiji-jen da komen aide ta.",
          "options": [
            "The villagers ignore him the first time but arrive to help the second time.",
            "The villagers come out to meet and help him both times, which delights the boy.",
            "The villagers scold him and take his sheep back to the village.",
            "A real wolf hears the shouting and runs back into the dark woods.",
            "Only one wise elder comes up the mountain to check on the flock."
          ],
          "correct": 1,
          "explanation": "The villagers came out to meet him and stayed awhile, which pleased the boy so much ({{kuxiza boya mui}}) that a few days later he tried the same trick, and again the villagers came to help him."
        },
        {
          "id": "read-by-11-obedawala-3",
          "type": "mcq",
          "prompt": "Why does nobody help the boy when a real wolf arrives in {{Obedawala-Boya}}?",
          "passage": "Dan berifemo pos dis Lobo da komen ausi de guba, i da kaixi cinta ni obeda, i boya wazimo da cerik \"Lobo, Lobo,\" bado mas gau ce kabela. Dan dis tem ni kijiji-jen, yan be da tiruk dua tem kabela, da fikar yan boya da zai tiruk hum tena, i na jen da kuida komen aide ta.",
          "options": [
            "The villagers are too far away in the fields to hear his voice.",
            "The boy is too frightened to shout louder than a whisper.",
            "Having been fooled twice before, the villagers think he is tricking them again and no one comes.",
            "The villagers are afraid of entering the dark forest after sunset.",
            "The villagers believe the sheep have already returned safely to the barn."
          ],
          "correct": 2,
          "explanation": "Having been tricked twice before ({{yan be da tiruk dua tem kabela}}), the villagers thought the boy was tricking them again, and nobody bothered to come help him."
        },
        {
          "id": "read-by-11-obedawala-4",
          "type": "mcq",
          "prompt": "What does the wise man tell the boy after the wolf eats the sheep in {{Obedawala-Boya}}?",
          "passage": "Asi Lobo da fa kana bon de ni obeda de boya, i kiwan boya da xakua, ome hakimi de kijiji da vas: \"Un mentire na be va karedi, hata kiwan ta vas usahi.\"",
          "options": [
            "He promises the village will buy the boy a new flock in the spring.",
            "He warns the boy never to graze sheep near a mountain again.",
            "He blames the villagers for failing to keep watch at the forest edge.",
            "He tells the boy that a liar will not be believed even when speaking the truth.",
            "He advises the boy to carry a horn instead of shouting for help."
          ],
          "correct": 3,
          "explanation": "When the boy complained ({{xakua}}), the wise man of the village said {{Un mentire na be va karedi, hata kiwan ta vas usahi}} ('A liar will not be believed, even when he tells the truth')."
        },
        {
          "id": "read-by-11-obedawala-5",
          "type": "mcq",
          "prompt": "In {{Obedawala-Boya}}, what does {{mentire}} mean?",
          "passage": null,
          "options": [
            "shepherd",
            "villager",
            "wolf",
            "trick",
            "liar"
          ],
          "correct": 4,
          "explanation": "{{mentire}} ('liar') combines {{menti}} ('lie') with the agent suffix {{-re}}."
        },
        {
          "id": "read-by-11-obedawala-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Obedawala-Boya}}: {{Un tem hanak un obedawala-boya joven yan da kuida pora tayo ni obeda a fundo de montan karib guba darika.}}",
          "answer": "Once there was a young shepherd boy who tended his sheep at the foot of a mountain near a dark forest.",
          "accept": [
            "Once there was a young shepherd boy who cared for his sheep at the bottom of a mountain near a dark forest.",
            "One time there was a young shepherd boy who took care of his sheep at the foot of a mountain near a dark wood."
          ],
          "explanation": "{{hanak}} is 'there is/was', {{obedawala-boya}} is 'shepherd boy', {{kuida}} is 'care/tend', {{fundo}} is 'foot/bottom', and {{darika}} is 'dark'."
        },
        {
          "id": "read-by-11-obedawala-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Obedawala-Boya}}: {{Dis da kuxiza boya mui asi yan poku din pos ta da jaribu sama tiruk, i tena ni kijiji-jen da komen aide ta.}}",
          "answer": "This pleased the boy so much that a few days later he tried the same trick, and again the villagers came to help him.",
          "accept": [
            "This cheered up the boy so much that a few days later he tried the same trick, and again the villagers came to help him.",
            "This made the boy very happy so that a few days after he tried the same trick, and again the villagers came to aid him."
          ],
          "explanation": "{{kuxiza}} is 'please/gladden', {{poku din pos}} is 'a few days later', {{jaribu}} is 'try', and {{kijiji-jen}} is 'villagers'."
        },
        {
          "id": "read-by-11-obedawala-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Obedawala-Boya}}): \"A liar will not be believed, even when he speaks the truth.\"",
          "answer": "\"Un mentire na be va karedi, hata kiwan ta vas usahi.\"",
          "accept": [],
          "explanation": "{{Un mentire}} ('a liar'), {{na be va karedi}} ('will not be believed'), {{hata kiwan}} ('even when'), {{ta vas usahi}} ('he speaks the truth')."
        },
        {
          "id": "read-by-11-obedawala-9",
          "type": "fill",
          "prompt": "Un tem hanak un obedawala-boya joven yan da ___ pora tayo ni obeda a fundo de montan karib guba darika.",
          "gloss": "Once there was a young shepherd boy who cared for his sheep at the foot of a mountain near a dark forest.",
          "blanks": [
            {
              "answer": "kuida",
              "accept": []
            }
          ],
          "explanation": "{{kuida}} means 'care, tend'."
        },
        {
          "id": "read-by-11-obedawala-10",
          "type": "fill",
          "prompt": "Dis da ___ boya mui asi yan poku din pos ta da jaribu sama ___, i tena ni kijiji-jen da komen aide ta.",
          "gloss": "This pleased the boy so much that a few days later he tried the same trick, and again the villagers came to help him.",
          "blanks": [
            {
              "answer": "kuxiza",
              "accept": []
            },
            {
              "answer": "tiruk",
              "accept": []
            }
          ],
          "explanation": "{{kuxiza}} means 'please, gladden', and {{tiruk}} means 'trick'."
        }
      ]
    },
    {
      "id": "read-by-12-anderokeles",
      "area": "reading",
      "title": "Anderokeles — Androcles and the Lion",
      "blurb": "A runaway slave pulls a thorn from a wounded lion's paw; later, in the Emperor's arena, the same lion recognizes its friend and spares him.",
      "refs": [
        "Ni fabula — Anderokeles",
        "Reading practice"
      ],
      "notes": [
        "The passive past {{be da}} recurs throughout the arena scene: {{be da bujo}} ('were captured'), {{be da lide}} ('was led'), {{be da liberiza}} ('was freed'), and {{be da pardon}} ('was pardoned').",
        "Adjectives are formed with {{-yi}} ({{dostayi}} 'friendly' from {{dosta}} 'friend') and past participles with {{-do}} ({{suelado}} 'swollen', {{jiyado}} 'surprised').",
        "The predeterminer {{uba}} ('both') precedes coordinated subjects: {{uba Anderokeles i simba be da bujo}} ('both Androcles and the lion were captured')."
      ],
      "examples": [
        [
          "Pos simba da toma Anderokeles a tayo gufa, i mai din da porta niama asi ta wude baki zindane.",
          "Then the lion took Androcles to his cave, and every day brought meat so he would stay alive."
        ],
        [
          "Xukir es sino de ni ruho xerif.",
          "Gratitude is the sign of noble souls."
        ]
      ],
      "story": [
        "Un eskalavo be da nama Anderokeles da firaru de tayo maisa i da fali a guba.",
        "Kiwan ta da zai vanderu tam, ta da tanci un simba zai leje, zai jemi i garun.",
        "Fi kaixi ta da terna pora fali, dan kiwan ta da tanci yan simba na da segi ta, ta da balik i da iku avansemo a ta.",
        "Kiwan ta da komen karib, simba da oku buka tayo pe, yan da es suelado i zai liu damu, i Anderokeles da tanci yan un dorin mui dai da suk en ito, i da es sabab pora tayo sakit.",
        "Ta da nuku dorin de pe de simba, yan da es berifemo abil estan i lek ruka de Anderokeles sim a embua.",
        "Pos simba da toma Anderokeles a tayo gufa, i mai din da porta niama asi ta wude baki zindane.",
        "Dan xigero pos, uba Anderokeles i simba be da bujo, i maisa da tukin dat eskalavo be da xude lansa a simba, pos simba be da raka beza kana fi anik din.",
        "Empirare i ala tayo nas de kastilo da komen pora viza, i Anderokeles be da lide ausi a med de arena.",
        "Xigero simba be da liberiza de tayo gufa, i da jale i garaxa a tayo viktima.",
        "Dan kiwan ta da komen karib a Anderokeles, ta da realiza tayo dosta, i da kuxiza ta, i da lek ni ruka de ta sim a embua dostayi.",
        "Empirare, yan da es jiyado ko dis, da xokan Anderokeles a ta, yan da dize ta kisa kamil.",
        "Pos dis eskalavo be da pardon i be da liberiza, i simba be da lasen iku a tayo guba asali.",
        "Xukir es sino de ni ruho xerif."
      ],
      "exercises": [
        {
          "id": "read-by-12-anderokeles-1",
          "type": "mcq",
          "prompt": "Whom does Androcles encounter after fleeing into the forest in {{Anderokeles}}?",
          "passage": "Un eskalavo be da nama Anderokeles da firaru de tayo maisa i da fali a guba. Kiwan ta da zai vanderu tam, ta da tanci un simba zai leje, zai jemi i garun.",
          "options": [
            "He discovers the Emperor's castle hidden deep inside the woods.",
            "He meets a band of hunters setting traps along the trail.",
            "He finds a lion lying on the ground, groaning and moaning in pain.",
            "He runs into a pack of friendly dogs looking for their master.",
            "He encounters a merchant whose wagon has broken down."
          ],
          "correct": 2,
          "explanation": "After escaping his master and fleeing to the forest, Androcles {{da tanci un simba zai leje, zai jemi i garun}} ('found a lion lying down, groaning and grunting')."
        },
        {
          "id": "read-by-12-anderokeles-2",
          "type": "mcq",
          "prompt": "How does Androcles help the injured lion in {{Anderokeles}}?",
          "passage": "Kiwan ta da komen karib, simba da oku buka tayo pe, yan da es suelado i zai liu damu, i Anderokeles da tanci yan un dorin mui dai da suk en ito, i da es sabab pora tayo sakit. Ta da nuku dorin de pe de simba, yan da es berifemo abil estan i lek ruka de Anderokeles sim a embua.",
          "options": [
            "He tears long strips of cloth from his own cloak and tightly binds the lion's bruised front leg.",
            "He gathers cool forest herbs and crushes them into a paste to soothe the lion's burning fever.",
            "He leads the limping lion down to a cold mountain stream and gently washes its bleeding wound.",
            "He pulls a huge thorn out of the lion's swollen, bleeding paw, and the lion licks his hand like a dog.",
            "He builds a low shelter of leafy branches over the lion and brings it water until it recovers."
          ],
          "correct": 3,
          "explanation": "Seeing a huge thorn stuck in the swollen, bleeding paw ({{un dorin mui dai da suk en ito}}), Androcles {{da nuku dorin de pe de simba}} ('pulled out the thorn'), and the lion soon stood and licked his hand like a dog."
        },
        {
          "id": "read-by-12-anderokeles-3",
          "type": "mcq",
          "prompt": "What scene unfolds in the arena in {{Anderokeles}}?",
          "passage": "Empirare i ala tayo nas de kastilo da komen pora viza, i Anderokeles be da lide ausi a med de arena. Xigero simba be da liberiza de tayo gufa, i da jale i garaxa a tayo viktima.",
          "options": [
            "Before the iron gate can open, Androcles scales the stone wall of the arena and slips away into the crowded streets.",
            "The Emperor arrives early and orders his soldiers to free the lion into the hills before the spectators take their seats.",
            "Guards hand Androcles a heavy iron spear and command him to defend himself against two starving lions in the sand.",
            "Even though the guards shout and bang on the bars, the frightened lion refuses to step out of its dark stone den.",
            "As the Emperor and his court watch, Androcles is led to the center of the arena and a released lion rushes roaring toward him."
          ],
          "correct": 4,
          "explanation": "The Emperor and his court came to watch, Androcles was led out to the middle of the arena, and soon the lion was released from its den, rushing and roaring toward its victim ({{da jale i garaxa a tayo viktima}})."
        },
        {
          "id": "read-by-12-anderokeles-4",
          "type": "mcq",
          "prompt": "What happens when the lion reaches Androcles in {{Anderokeles}}?",
          "passage": "Dan kiwan ta da komen karib a Anderokeles, ta da realiza tayo dosta, i da kuxiza ta, i da lek ni ruka de ta sim a embua dostayi. Empirare, yan da es jiyado ko dis, da xokan Anderokeles a ta, yan da dize ta kisa kamil.",
          "options": [
            "The lion recognizes its friend and licks his hands like a friendly dog, astonishing the Emperor, who summons Androcles to tell the whole story.",
            "The lion halts a few paces away, lets out a single loud roar at the watching crowd, and retreats silently back into its dark cage.",
            "The Emperor waves his hand to halt the match immediately after recognizing the old scar across the lion's front paw from a royal hunt.",
            "Instead of touching Androcles, the angry lion leaps straight over his head and charges toward the armed guards standing by the gate.",
            "Androcles calmly kneels on the arena floor and pulls a second sharp thorn from the lion's paw while the entire court watches in silence."
          ],
          "correct": 0,
          "explanation": "The lion recognized its friend ({{realiza tayo dosta}}) and licked his hands like a friendly dog; surprised ({{jiyado}}), the Emperor summoned Androcles, who told him the entire story ({{kisa kamil}})."
        },
        {
          "id": "read-by-12-anderokeles-5",
          "type": "mcq",
          "prompt": "In {{Anderokeles}}, what does {{dorin}} mean?",
          "passage": null,
          "options": [
            "cave",
            "thorn",
            "blood",
            "meat",
            "paw"
          ],
          "correct": 1,
          "explanation": "{{dorin}} means 'thorn', as in {{Ta da nuku dorin de pe de simba}} ('He pulled the thorn from the lion's paw')."
        },
        {
          "id": "read-by-12-anderokeles-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Anderokeles}}: {{Pos simba da toma Anderokeles a tayo gufa, i mai din da porta niama asi ta wude baki zindane.}}",
          "answer": "Then the lion took Androcles to his cave, and every day brought meat so he would stay alive.",
          "accept": [
            "Afterward the lion took Androcles to his den, and every day brought meat so that he would remain alive.",
            "Then the lion led Androcles to his cave, and each day brought him meat so he would stay alive."
          ],
          "explanation": "{{gufa}} is 'cave/den', {{mai din}} is 'every day', {{niama}} is 'meat', and {{baki zindane}} is 'stay/remain alive'."
        },
        {
          "id": "read-by-12-anderokeles-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Anderokeles}}: {{Pos dis eskalavo be da pardon i be da liberiza, i simba be da lasen iku a tayo guba asali.}}",
          "answer": "After this the slave was pardoned and freed, and the lion was allowed to go to its native forest.",
          "accept": [
            "After this the slave was pardoned and liberated, and the lion was let go to his original forest.",
            "Then the slave was forgiven and freed, and the lion was permitted to go back to its original forest."
          ],
          "explanation": "{{eskalavo}} is 'slave', {{be da pardon}} is 'was pardoned', {{be da liberiza}} is 'was freed', and {{guba asali}} is 'original/native forest'."
        },
        {
          "id": "read-by-12-anderokeles-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Anderokeles}}): Gratitude is the sign of noble souls.",
          "answer": "Xukir es sino de ni ruho xerif.",
          "accept": [],
          "explanation": "{{Xukir}} ('gratitude'), {{sino}} ('sign'), {{ni ruho}} ('souls'), {{xerif}} ('noble')."
        },
        {
          "id": "read-by-12-anderokeles-9",
          "type": "fill",
          "prompt": "Un eskalavo be da nama Anderokeles da ___ de tayo maisa i da fali a guba.",
          "gloss": "A slave named Androcles escaped from his master and fled to the forest.",
          "blanks": [
            {
              "answer": "firaru",
              "accept": []
            }
          ],
          "explanation": "{{firaru}} means 'escape, flee'."
        },
        {
          "id": "read-by-12-anderokeles-10",
          "type": "fill",
          "prompt": "Xigero simba be da ___ de tayo gufa, i da jale i ___ a tayo viktima.",
          "gloss": "Soon the lion was released from its den, and rushed and roared toward its victim.",
          "blanks": [
            {
              "answer": "liberiza",
              "accept": []
            },
            {
              "answer": "garaxa",
              "accept": []
            }
          ],
          "explanation": "{{liberiza}} means 'free, release', and {{garaxa}} means 'roar'."
        }
      ]
    },
    {
      "id": "read-by-13-fikar-1",
      "area": "reading",
      "title": "Fikar (I–III) — Mountain Reflections, Part 1",
      "blurb": "Longing to change an intolerable city life, a narrator walks up a quiet spring mountain trail to think—only to confront fear and inaction at the summit.",
      "refs": [
        "Fikar — Chapters I–III",
        "Reading practice"
      ],
      "notes": [
        "Abstract and gerund prefixes shape the narrator's inner monologue: {{usilensu}} ('silence', {{u-}} + {{silensu}}), {{ubezazixin}} ('self-doubt', {{u-}} + {{beza-}} + {{zixin}}), and {{pagufikar}} ('thinking', {{pagu-}} + {{fikar}}).",
        "Negative and aspect markers convey stagnation: {{we}} means 'not yet' ({{mi we fa ayi kitu}} 'I have not done anything yet'), {{ja}} marks completed experience ({{mi ja baca}} 'I have read'), and {{vu}} marks recent realization ({{Mi vu kaxefu}} 'I have just discovered').",
        "The suffix {{-ne}} turns a verb into a continuous adjective ({{ni tori kantane}} 'the singing birds'), while {{beza-}} ('without') forms {{bezakima}} ('worthless')."
      ],
      "examples": [
        [
          "Mi yau badila miyo zinda, dan ito es mui konani!",
          "I want to change my life, but it is very difficult!"
        ],
        [
          "Ardi es dakedo ko ni dawon, i vento jentil toka naramemo miyo waja.",
          "The ground is covered with leaves, and a gentle wind softly touches my face."
        ],
        [
          "Un zinda yan be zinda en takot es bezakima.",
          "A life that is lived in fear is worthless."
        ]
      ],
      "story": [
        "Mi rahat.",
        "Usilensu.",
        "Suba komen, i ko ito din de vesan yan alan zai kaixi.",
        "Ni tori kaixi zai kanta ko humo ni vas sundari, i mi waki.",
        "kiwan mi buka miyo ni mata, mi viza a din nu yan es avansayi de mi.",
        "Ya, un din nu.",
        "Mi yau badila miyo zinda, dan ito es mui konani!",
        "Komu nos kan badila noso ni zinda kiwan nos na bado jana kahan nos xude kaixi?",
        "Mi estan upe.",
        "Mi toma un nafas amik.",
        "Mi ja ariva a natija yan mi haja fikar.",
        "Miyo zinda en dis xi es natolerabil.",
        "Mi na jana kahan mi xude iku.",
        "Mi na jana ki mi yau fa ko miyo zinda.",
        "Mi vu kaxefu yan mi haja usilensu.",
        "Usilensu pora pagufikar.",
        "Usilensu tukin ki mi yau fa ko miyo zinda.",
        "Mi likai miyo doma.",
        "Awe! hawa jun, ni montan verdi, na kitu mas.",
        "Dis es ki mi haja.",
        "Mi balik a miyo doma.",
        "Mi iku a kuzin-sala.",
        "Mi inom badi milako.",
        "Dis milako es goram fi dis din.",
        "“Mi zai sanpo,” mi fikar. i dat es ki mi fa.",
        "Mi likai miyo doma.",
        "Un dau entaro ni puno apare, yan lide mi a montan.",
        "Mi xude iku: a sima de montan.",
        "Ni kanta de ni tori pei mi.",
        "Un suri apare an miyo waja.",
        "Komu lon tem ja paso sejak mi ahiremo paso en dis ruta?",
        "Mi na rememo.",
        "Dis sis tahun sabik dulu es konani.",
        "Takot, ubezazixin en mi-se—mi na jana ki hum ja fa a miyo zinda.",
        "Ala dis ni fikar komen en miyo kape.",
        "Mi texi.",
        "Un nadi xau apare an miyo ben ret.",
        "Badi dawon es zai falota an voda.",
        "Mi xude segi nadi...",
        "Dan xad nadi na porta mi a luga sahi?",
        "I ki es luga sahi?",
        "No, dat na es ide bon.",
        "Mi persi zai sanpo.",
        "Ardi es dakedo ko ni dawon, i vento jentil toka naramemo miyo waja.",
        "Mi toma un nafas amik.",
        "“Sima es karib,” mi fikar. i mi persi zai sanpo.",
        "Mi ariva a sima.",
        "Awe! Ki un viza sundari!",
        "Ni montan dakedo ko ni puno verdi, yan zai yido en vento jentil.",
        "Mi sed an batu.",
        "Mi guwan miyo ni mata i nafas amikemo.",
        "Usilensu.",
        "Alan, mi na zai kiku ni tori kantane.",
        "Mi yau fikar.",
        "Miama, miyo menta na zai lasen mi fa dis.",
        "Ito es konani men un alerta.",
        "Ki mi zai fa?",
        "Ki mi zai fa ko miyo zinda?",
        "Ki mi yau fa ko miyo zinda?",
        "Mi na jana.",
        "Duran dis sis tahun kako, mi ja baca anik kitab de aide-se, dan mi ja baca hum beza fa sahimo ayi kitu.",
        "I mi ja mira anik fim, dan mi na fa na kitu.",
        "Mi fikar i fikar, dan mi we fa ayi kitu.",
        "Tena.",
        "Takot.",
        "Mi na jana ki mojet gatina.",
        "Miama mi fa, mi ahiremo fa na kitu.",
        "Un zinda yan be zinda en takot es bezakima.",
        "Un zinda yan be zinda en takot es kama zai ju en nerak.",
        "Dat na es zinda."
      ],
      "exercises": [
        {
          "id": "read-by-13-fikar-1-1",
          "type": "mcq",
          "prompt": "What conclusion has the narrator reached in Chapter I of {{Fikar (I–III)}}?",
          "passage": "Mi ja ariva a natija yan mi haja fikar. Miyo zinda en dis xi es natolerabil. Mi na jana kahan mi xude iku.",
          "options": [
            "The narrator suddenly remembers the exact coastal town they promised to reach before evening falls.",
            "The narrator has already packed their suitcases and bought a ticket to move to a much larger city.",
            "The narrator decides to invite several old friends over tonight to talk about finding a better job.",
            "The narrator feels completely content with their quiet life in the city and resolves never to leave.",
            "The narrator realizes they need to think because their city life feels intolerable and they do not know where to go."
          ],
          "correct": 4,
          "explanation": "{{Mi ja ariva a natija yan mi haja fikar. Miyo zinda en dis xi es natolerabil. Mi na jana kahan mi xude iku.}} says the narrator has concluded they need to think, their life in this city is intolerable, and they do not know where to go."
        },
        {
          "id": "read-by-13-fikar-1-2",
          "type": "mcq",
          "prompt": "Where does the narrator decide to walk in Chapter II of {{Fikar (I–III)}}?",
          "passage": "Un dau entaro ni puno apare, yan lide mi a montan. Mi xude iku: a sima de montan. Ni kanta de ni tori pei mi.",
          "options": [
            "Up a path among the trees to the summit of the mountain, accompanied by birdsong.",
            "Along a crowded highway leading back to the city center.",
            "Around a quiet lake surrounded by farmhouses and gardens.",
            "Down a steep canyon where no birds can be heard.",
            "Straight back to the kitchen to drink another cup of warm milk."
          ],
          "correct": 0,
          "explanation": "A path among the trees ({{Un dau entaro ni puno}}) leads to the mountain, and the narrator decides to go to the summit ({{a sima de montan}}) accompanied by the song of the birds ({{Ni kanta de ni tori pei mi}})."
        },
        {
          "id": "read-by-13-fikar-1-3",
          "type": "mcq",
          "prompt": "What does the narrator notice on the right side of the trail in {{Fikar (I–III)}}?",
          "passage": "Un nadi xau apare an miyo ben ret. Badi dawon es zai falota an voda. Mi xude segi nadi...",
          "options": [
            "A steep rocky cliff rises across the slope and blocks the path toward the summit.",
            "A small river appears with leaves floating on the water, making the narrator wonder whether to follow it.",
            "A narrow wooden bridge covered in fresh snow leads across a deep ravine toward the trees.",
            "A small group of hikers rests quietly beside a glowing campfire beneath the tall pines.",
            "An abandoned stone cabin stands half-hidden beneath fallen branches along the steep ridge."
          ],
          "correct": 1,
          "explanation": "{{Un nadi xau apare an miyo ben ret}} ('a small river appears on my right side') with {{Badi dawon es zai falota an voda}} ('some leaves floating on the water'), making the narrator wonder whether to follow it."
        },
        {
          "id": "read-by-13-fikar-1-4",
          "type": "mcq",
          "prompt": "What frustrates the narrator about the past six years in Chapter III of {{Fikar (I–III)}}?",
          "passage": "Duran dis sis tahun kako, mi ja baca anik kitab de aide-se, dan mi ja baca hum beza fa sahimo ayi kitu. I mi ja mira anik fim, dan mi na fa na kitu.",
          "options": [
            "They never had enough free time to read books or watch films.",
            "They lost all their favorite self-help books during a move.",
            "They read many self-help books and watched many films without actually taking any action.",
            "They tried too many new jobs and grew exhausted from working.",
            "They spent six years living alone on the mountain without visiting the city."
          ],
          "correct": 2,
          "explanation": "Over the past six years ({{Duran dis sis tahun kako}}), the narrator read many self-help books ({{anik kitab de aide-se}}) and watched many films without truly doing anything ({{beza fa sahimo ayi kitu}})."
        },
        {
          "id": "read-by-13-fikar-1-5",
          "type": "mcq",
          "prompt": "In {{Fikar (I–III)}}, what does {{bezakima}} mean?",
          "passage": null,
          "options": [
            "intolerable",
            "peaceful",
            "difficult",
            "worthless",
            "fearful"
          ],
          "correct": 3,
          "explanation": "{{bezakima}} combines {{beza-}} ('without') and {{kima}} ('value, worth') to mean 'worthless'."
        },
        {
          "id": "read-by-13-fikar-1-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Fikar (I–III)}}: {{Ardi es dakedo ko ni dawon, i vento jentil toka naramemo miyo waja.}}",
          "answer": "The ground is covered with leaves, and a gentle wind softly touches my face.",
          "accept": [
            "The earth is covered with leaves, and a gentle wind touches my face softly.",
            "The ground is covered by leaves, and the gentle wind softly touches my face."
          ],
          "explanation": "{{Ardi}} is 'ground/earth', {{dakedo}} is 'covered', {{dawon}} is 'leaf', {{toka}} is 'touch', {{naramemo}} is 'softly', and {{waja}} is 'face'."
        },
        {
          "id": "read-by-13-fikar-1-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Fikar (I–III)}}: {{Un zinda yan be zinda en takot es bezakima.}}",
          "answer": "A life that is lived in fear is worthless.",
          "accept": [
            "A life lived in fear is worthless.",
            "A life that is lived in fear is valueless."
          ],
          "explanation": "{{zinda}} serves as both noun ('life') and verb ('live'); {{be zinda}} is passive ('is lived'), {{takot}} is 'fear', and {{bezakima}} is 'worthless'."
        },
        {
          "id": "read-by-13-fikar-1-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Fikar (I–III)}}): I want to change my life, but it is very difficult!",
          "answer": "Mi yau badila miyo zinda, dan ito es mui konani!",
          "accept": [],
          "explanation": "{{Mi yau badila}} ('I want to change'), {{miyo zinda}} ('my life'), {{dan ito es mui konani}} ('but it is very difficult')."
        },
        {
          "id": "read-by-13-fikar-1-9",
          "type": "fill",
          "prompt": "Mi vu kaxefu yan mi haja ___.",
          "gloss": "I have just discovered that I need silence.",
          "blanks": [
            {
              "answer": "usilensu",
              "accept": []
            }
          ],
          "explanation": "{{usilensu}} ('silence, quiet') is formed with the abstract-noun prefix {{u-}} + {{silensu}}."
        },
        {
          "id": "read-by-13-fikar-1-10",
          "type": "fill",
          "prompt": "Mi guwan miyo ni ___ i ___ amikemo.",
          "gloss": "I close my eyes and breathe deeply.",
          "blanks": [
            {
              "answer": "mata",
              "accept": []
            },
            {
              "answer": "nafas",
              "accept": []
            }
          ],
          "explanation": "{{mata}} means 'eye' ({{ni mata}} 'eyes'), and {{nafas}} means 'breathe'."
        }
      ]
    },
    {
      "id": "read-by-14-fikar-2",
      "area": "reading",
      "title": "Fikar (IV–V) — Mountain Reflections, Part 2",
      "blurb": "At the summit, the narrator resolves to step beyond their comfort zone, fight fear, and descend the mountain as a changed person.",
      "refs": [
        "Fikar — Chapters IV–V",
        "Reading practice"
      ],
      "notes": [
        "Derived modifiers and compounds express growth and courage: {{takoti}} ('fearful', from {{takot}} + {{-i}}), {{aman-luga}} ('safe place, comfort zone'), {{entaroza}} ('enter'), and {{najanado}} ('unknown', from {{na-}} + {{jana}} + {{-do}}).",
        "{{xad}} ('perhaps, maybe') softens self-questioning ({{Xad mi na xude es takoti}} 'Perhaps I should not be fearful'), while {{vu tukin}} ('have just decided') marks the turning point.",
        "Compare future {{va}} ({{mi na va lasen takot manda mi tena}} 'I will not let fear control me again') with perfect {{ja}} ({{mi ja sika}} 'I have learned')."
      ],
      "examples": [
        [
          "Ito es tem badila miyo zinda.",
          "It is time to change my life."
        ],
        [
          "Mi segi ruta sama yan mi da toma dat suba.",
          "I follow the same route that I took that morning."
        ],
        [
          "Dat es ki mi ja sika en montan.",
          "That is what I have learned on the mountain."
        ]
      ],
      "story": [
        "Dan ki mi kan fa?",
        "Xad mi na xude fikar.",
        "Xad mi na xude es takoti.",
        "Xad mi xude jaribu iku avansamo estup pos estup, zai likai miyo aman-luga i entaroza en landa najanado.",
        "Mi nafas amikemo.",
        "Ya, mi jana ki mi muza fanci.",
        "Mi jana ki mi muza segi.",
        "Dan takot daima es tam.",
        "Ito apare mai tem mi yau fa badi kitu.",
        "Xad?",
        "Xad badi kitu na es kama ki mi kidai?",
        "Karan hata alan, mi dulu fa na kitu.",
        "Mi jana dat.",
        "Mi nafas amikemo.",
        "Ito es tem likai.",
        "Ito es tem badila miyo zinda.",
        "Ito es tem ladai anti miyo takot.",
        "Ya. i dis tem, mi na zai pau duremo.",
        "Dis tem, mi zai fikar.",
        "Mi zai ajenda badi kitu.",
        "Kiwan mi balik, kiwan mi balik a xi, mi va naru badilado.",
        "Ya.",
        "Mi vu tukin.",
        "Alan es tem atu.",
        "Alan es tem kaixi zinda nu.",
        "Mi na jana komu lon tem mi dulu es en montan, dan kiwan mi kaixi dese, sole es nije en asman.",
        "Mi segi ruta sama yan mi da toma dat suba.",
        "Dis nadi es sama.",
        "Ni puno es sama.",
        "mai kitu es sama, dan mi na es.",
        "Mi es zixin yan mi yau badila miyo zinda, i mi na va lasen takot manda mi tena.",
        "Dat es ki mi ja sika en montan."
      ],
      "exercises": [
        {
          "id": "read-by-14-fikar-2-1",
          "type": "mcq",
          "prompt": "What new approach does the narrator consider in Chapter IV of {{Fikar (IV–V)}}?",
          "passage": "Xad mi na xude es takoti. Xad mi xude jaribu iku avansamo estup pos estup, zai likai miyo aman-luga i entaroza en landa najanado.",
          "options": [
            "Staying safely inside their comfort zone until fear disappears on its own.",
            "Trying to move forward step by step, leaving their safe place and entering unknown territory.",
            "Asking someone else to map out every detail of their future.",
            "Moving permanently into a cabin at the top of the mountain.",
            "Giving up on change because unknown land is too dangerous."
          ],
          "correct": 1,
          "explanation": "The narrator wonders if they should stop being fearful and {{jaribu iku avansamo estup pos estup, zai likai miyo aman-luga i entaroza en landa najanado}} ('try going forward step by step, leaving my safe place and entering unknown land')."
        },
        {
          "id": "read-by-14-fikar-2-2",
          "type": "mcq",
          "prompt": "What three resolutions does the narrator state after breathing deeply in {{Fikar (IV–V)}}?",
          "passage": "Ito es tem likai. Ito es tem badila miyo zinda. Ito es tem ladai anti miyo takot.",
          "options": [
            "It is time to read more books, watch fewer films, and rest longer.",
            "It is time to sleep, forget the past, and avoid the city.",
            "It is time to leave, change their life, and fight against their fear.",
            "It is time to follow the river, build a shelter, and wait for spring.",
            "It is time to apologize to friends, find a new job, and travel abroad."
          ],
          "correct": 2,
          "explanation": "The three parallel sentences state {{Ito es tem likai}} ('leave'), {{badila miyo zinda}} ('change my life'), and {{ladai anti miyo takot}} ('fight against my fear')."
        },
        {
          "id": "read-by-14-fikar-2-3",
          "type": "mcq",
          "prompt": "What does the narrator decide before descending from the summit in {{Fikar (IV–V)}}?",
          "passage": "Kiwan mi balik, kiwan mi balik a xi, mi va naru badilado. Ya. Mi vu tukin.",
          "options": [
            "They decide never to set foot in the city again.",
            "They decide to wait another six years before making a choice.",
            "They decide that returning to the city will erase everything they felt.",
            "They decide that when they return to the city, they will become changed.",
            "They decide to climb a higher peak before making any promise."
          ],
          "correct": 3,
          "explanation": "{{Kiwan mi balik a xi, mi va naru badilado. Ya. Mi vu tukin.}} means 'When I return to the city, I will become changed. Yes. I have just decided.'"
        },
        {
          "id": "read-by-14-fikar-2-4",
          "type": "mcq",
          "prompt": "What has changed by the time the narrator walks back down in Chapter V of {{Fikar (IV–V)}}?",
          "passage": "mai kitu es sama, dan mi na es. Mi es zixin yan mi yau badila miyo zinda, i mi na va lasen takot manda mi tena. Dat es ki mi ja sika en montan.",
          "options": [
            "The mountain stream has nearly dried up since morning, and a sudden chill has stripped the trees of their green leaves.",
            "The winding trail looks completely unfamiliar in the fading light because the sun has already set behind the distant peaks.",
            "By the time they reach the lower slope, the narrator has forgotten why they climbed the mountain earlier that morning.",
            "Walking back toward the noisy city makes the narrator feel even more anxious and afraid than when they first left home.",
            "The surroundings are unchanged, yet the narrator feels different—confident in wanting change and determined not to let fear control them again."
          ],
          "correct": 4,
          "explanation": "{{mai kitu es sama, dan mi na es}} ('everything is the same, but I am not'); the narrator is confident ({{zixin}}) and will not let fear control them ({{manda mi}}) again."
        },
        {
          "id": "read-by-14-fikar-2-5",
          "type": "mcq",
          "prompt": "In {{Fikar (IV–V)}}, what does {{zixin}} mean?",
          "passage": null,
          "options": [
            "confident",
            "fearful",
            "changed",
            "deep",
            "unknown"
          ],
          "correct": 0,
          "explanation": "{{zixin}} means 'confident', appearing in {{Mi es zixin yan mi yau badila miyo zinda}} ('I am confident that I want to change my life')."
        },
        {
          "id": "read-by-14-fikar-2-6",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Fikar (IV–V)}}: {{Mi na jana komu lon tem mi dulu es en montan, dan kiwan mi kaixi dese, sole es nije en asman.}}",
          "answer": "I do not know how long I was on the mountain, but when I begin to descend, the sun is low in the sky.",
          "accept": [
            "I don't know how much time I was on the mountain, but when I start to descend, the sun is low in the sky.",
            "I do not know how long I had been on the mountain, but when I begin going down, the sun is low in the sky."
          ],
          "explanation": "{{komu lon tem}} is 'how long', {{dese}} is 'descend', {{sole}} is 'sun', {{nije}} is 'low', and {{asman}} is 'sky'."
        },
        {
          "id": "read-by-14-fikar-2-7",
          "type": "translate",
          "direction": "by-en",
          "prompt": "Translate from {{Fikar (IV–V)}}: {{Mi es zixin yan mi yau badila miyo zinda, i mi na va lasen takot manda mi tena.}}",
          "answer": "I am confident that I want to change my life, and I will not let fear control me again.",
          "accept": [
            "I am sure that I want to change my life, and I won't let fear control me again.",
            "I am confident that I want to change my life, and I will not allow fear to control me again."
          ],
          "explanation": "{{zixin}} is 'confident', {{badila}} is 'change', {{lasen}} is 'let/allow', {{manda}} is 'control', and {{tena}} is 'again'."
        },
        {
          "id": "read-by-14-fikar-2-8",
          "type": "translate",
          "direction": "en-by",
          "prompt": "Translate into Baseyu (from {{Fikar (IV–V)}}): I follow the same route that I took that morning.",
          "answer": "Mi segi ruta sama yan mi da toma dat suba.",
          "accept": [],
          "explanation": "{{Mi segi}} ('I follow'), {{ruta sama}} ('the same route'), {{yan mi da toma}} ('that I took'), {{dat suba}} ('that morning')."
        },
        {
          "id": "read-by-14-fikar-2-9",
          "type": "fill",
          "prompt": "Dat es ki mi ja ___ en montan.",
          "gloss": "That is what I have learned on the mountain.",
          "blanks": [
            {
              "answer": "sika",
              "accept": []
            }
          ],
          "explanation": "{{sika}} means 'learn'."
        },
        {
          "id": "read-by-14-fikar-2-10",
          "type": "fill",
          "prompt": "Mi es ___ yan mi yau badila miyo zinda, i mi na va lasen takot ___ mi tena.",
          "gloss": "I am confident that I want to change my life, and I will not let fear control me again.",
          "blanks": [
            {
              "answer": "zixin",
              "accept": []
            },
            {
              "answer": "manda",
              "accept": []
            }
          ],
          "explanation": "{{zixin}} means 'confident', and {{manda}} means 'control'."
        }
      ]
    }
  ]
};
window.BASEYU_CURRICULUM.byId = {};
window.BASEYU_CURRICULUM.concepts.forEach(function (c) { window.BASEYU_CURRICULUM.byId[c.id] = c; });
window.BASEYU_CURRICULUM.totals = {
  concepts: window.BASEYU_CURRICULUM.concepts.length,
  exercises: window.BASEYU_CURRICULUM.concepts.reduce(function (n, c) { return n + c.exercises.length; }, 0)
};
