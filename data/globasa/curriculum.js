/* Hand-authored Globasa curriculum. Edit the concepts array below. */
window.GLOBASA_CURRICULUM = {
  "version": 1,
  "areas": [
    {
      "id": "foundations",
      "title": "Foundations & expansion",
      "blurb": "Sounds, nouns, pronouns, numbers, prepositions, and derivation."
    },
    {
      "id": "word-classes",
      "title": "Word categorization",
      "blurb": "Nouns, verbs, adjectives, adverbs, and verb transitivity."
    },
    {
      "id": "syntax",
      "title": "Rigid syntax",
      "blurb": "Strict SVO, adjective placement, the copula, tense, and negation."
    },
    {
      "id": "tenses",
      "title": "Verb tenses",
      "blurb": "Past, present, future, aspect, and the common compound tenses."
    },
    {
      "id": "relatives",
      "title": "Relative clauses",
      "blurb": "{{hu}}, resumptive {{da, dasu}}, and correlative adverbs."
    },
    {
      "id": "correlatives",
      "title": "Correlatives",
      "blurb": "The complete correlative table and its sentence behavior."
    },
    {
      "id": "vocabulary",
      "title": "Vocabulary in action",
      "blurb": "High-frequency verbs, objects, and daily situations in realistic sentences."
    },
    {
      "id": "nuances",
      "title": "Nuances & style",
      "blurb": "The author's follow-up notes: -ing forms, number, states and passives, derivation, clause types, and the real sentences behind them."
    },
    {
      "id": "reading",
      "title": "Reading real Globasa",
      "blurb": "Thirty short stories, read closely: comprehension, vocabulary in context, translation, and the grammar that carries the plot."
    }
  ],
  "concepts": [
    {
      "id": "bas-alphabet",
      "area": "foundations",
      "title": "Alphabet and sounds",
      "blurb": "Twenty-five letters, five vowels, and a small set of pronunciation rules.",
      "refs": [
        "Grammar pp. 2–11",
        "Lesson 1"
      ],
      "notes": [
        "The alphabet has 25 letters: a b c d e f g h i j k l m n o p r s t u v w x y z. There is no q.",
        "C is always /t͡ʃʰ/ as in chair; it is never [k] or [s].",
        "X is /ʃ/ as in shop and is never [ks]. J is /d͡ʒ/ as in jazz.",
        "S is always voiceless [s]; vowels are pronounced as in Spanish or Italian."
      ],
      "examples": [
        [
          "cay, cokolate, cudu",
          "tea, chocolate, get — all begin with /t͡ʃʰ/."
        ],
        [
          "xanti, xwexi, broxa",
          "peace, learn, brush — x is /ʃ/."
        ],
        [
          "basa, bete, idi",
          "language, child, go — vowels as in Spanish."
        ]
      ],
      "exercises": [
        {
          "id": "bas-alphabet-1",
          "type": "mcq",
          "prompt": "Which letter is pronounced like 'ch' in chair?",
          "options": [
            "c",
            "k",
            "s",
            "x",
            "j"
          ],
          "correct": 0,
          "explanation": "C is /t͡ʃʰ/. K is /kʰ/, s is /s/, x is /ʃ/, and j is /d͡ʒ/.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which letter is {term}?",
            "pool": [
              [
                "pronounced like 'ch' in chair",
                "c",
                "C is /t͡ʃʰ/. K is /kʰ/, s is /s/, x is /ʃ/, and j is /d͡ʒ/."
              ],
              [
                null,
                "k",
                null
              ],
              [
                null,
                "s",
                null
              ],
              [
                null,
                "x",
                null
              ],
              [
                null,
                "j",
                null
              ],
              [
                "pronounced like 'k' in kite",
                "k",
                "K is always /kʰ/."
              ],
              [
                "pronounced like 'sh' in shop",
                "x",
                "X is /ʃ/ and is never [ks]."
              ],
              [
                "pronounced like 'j' in jazz",
                "j",
                "J is /d͡ʒ/, as in jazz."
              ],
              [
                "pronounced like 'y' in yes",
                "y",
                "Y is /j/, as in yes."
              ]
            ]
          }
        },
        {
          "id": "bas-alphabet-2",
          "type": "mcq",
          "prompt": "Which letter is never pronounced [k]?",
          "options": [
            "c",
            "k",
            "g",
            "b",
            "d"
          ],
          "correct": 0,
          "explanation": "C is always /t͡ʃʰ/, never [k] as in cup or [s] as in cent.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which letter is {term}?",
            "pool": [
              [
                "never pronounced [k]",
                "c",
                "C is always /t͡ʃʰ/, never [k] as in cup or [s] as in cent."
              ],
              [
                null,
                "k",
                null
              ],
              [
                null,
                "g",
                null
              ],
              [
                null,
                "b",
                null
              ],
              [
                null,
                "d",
                null
              ],
              [
                "always hard [g]",
                "g",
                "G is always hard /g/."
              ],
              [
                "always [b]",
                "b",
                "B is always [b]."
              ],
              [
                "always [d]",
                "d",
                "D is always [d]."
              ],
              [
                "always voiced [z]",
                "z",
                "Z is voiced [z]."
              ]
            ]
          }
        },
        {
          "id": "bas-alphabet-3",
          "type": "mcq",
          "prompt": "Which letter is always voiceless [s]?",
          "options": [
            "s",
            "z",
            "x",
            "j",
            "c"
          ],
          "correct": 0,
          "explanation": "S is always [s]; z is voiced [z], x is [ʃ], j is [d͡ʒ], and c is [t͡ʃʰ].",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which letter is {term}?",
            "pool": [
              [
                "always voiceless [s]",
                "s",
                "S is always [s]; z is voiced [z], x is [ʃ], j is [d͡ʒ], and c is [t͡ʃʰ]."
              ],
              [
                null,
                "z",
                null
              ],
              [
                null,
                "x",
                null
              ],
              [
                null,
                "j",
                null
              ],
              [
                null,
                "c",
                null
              ],
              [
                "always voiced [z]",
                "z",
                "Z is the voiced counterpart of s."
              ],
              [
                "always [ʃ]",
                "x",
                "X is [ʃ], as in shop."
              ],
              [
                "always [d͡ʒ]",
                "j",
                "J is [d͡ʒ], as in jazz."
              ],
              [
                "always [t͡ʃʰ]",
                "c",
                "C is [t͡ʃʰ], as in chair."
              ]
            ]
          }
        },
        {
          "id": "bas-alphabet-4",
          "type": "mcq",
          "prompt": "Which letter sounds like 'sh' in shop?",
          "options": [
            "x",
            "c",
            "s",
            "h",
            "j"
          ],
          "correct": 0,
          "explanation": "X represents /ʃ/ and is never [ks].",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which letter {term}?",
            "pool": [
              [
                "sounds like 'sh' in shop",
                "x",
                "X represents /ʃ/ and is never [ks]."
              ],
              [
                null,
                "c",
                null
              ],
              [
                null,
                "s",
                null
              ],
              [
                null,
                "h",
                null
              ],
              [
                null,
                "j",
                null
              ],
              [
                "sounds like 'ch' in chair",
                "c",
                "C is /t͡ʃʰ/."
              ],
              [
                "sounds like 's' in sun",
                "s",
                "S is [s]."
              ],
              [
                "sounds like 'j' in jazz",
                "j",
                "J is [d͡ʒ]."
              ],
              [
                "sounds like 'z' in zoo",
                "z",
                "Z is [z]."
              ]
            ]
          }
        },
        {
          "id": "bas-alphabet-5",
          "type": "mcq",
          "prompt": "Which letter sounds like 'j' in jazz?",
          "options": [
            "j",
            "y",
            "g",
            "z",
            "c"
          ],
          "correct": 0,
          "explanation": "J is /d͡ʒ/. Y is /j/ as in yes, and g is always hard /g/.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which letter {term}?",
            "pool": [
              [
                "sounds like 'j' in jazz",
                "j",
                "J is /d͡ʒ/. Y is /j/ as in yes, and g is always hard /g/."
              ],
              [
                null,
                "y",
                null
              ],
              [
                null,
                "g",
                null
              ],
              [
                null,
                "z",
                null
              ],
              [
                null,
                "c",
                null
              ],
              [
                "sounds like 'y' in yes",
                "y",
                "Y is /j/."
              ],
              [
                "sounds like hard 'g' in get",
                "g",
                "G is always hard /g/."
              ],
              [
                "sounds like 'sh' in shop",
                "x",
                "X is [ʃ]."
              ],
              [
                "sounds like 'ch' in chair",
                "c",
                "C is [t͡ʃʰ]."
              ]
            ]
          }
        },
        {
          "id": "bas-alphabet-6",
          "type": "mcq",
          "prompt": "Which statement follows from the passage?",
          "options": [
            "The letters c and x represent different sounds, and q is not used.",
            "The letters c and x represent the same sound, and q is used for /k/.",
            "The letter c represents /k/, and x represents /tʃ/.",
            "The alphabet uses q instead of k.",
            "The letter x represents [ks], as in English taxi."
          ],
          "correct": 0,
          "explanation": "The passage states c = /tʃ/, x = /ʃ/, and no q; /k/ is written k.",
          "passage": "Globasa writes the sound /tʃ/ with c and the sound /ʃ/ with x. The alphabet has no q; the sound /k/ is always written k."
        },
        {
          "id": "bas-alphabet-7",
          "type": "fill",
          "prompt": "The letter ___ is pronounced /t͡ʃʰ/, as in chair.",
          "blanks": [
            {
              "answer": "c",
              "accept": []
            }
          ],
          "explanation": "C represents the voiceless postalveolar affricate."
        },
        {
          "id": "bas-alphabet-8",
          "type": "fill",
          "prompt": "The letter ___ is never pronounced [ks], as in taxi.",
          "blanks": [
            {
              "answer": "x",
              "accept": []
            }
          ],
          "explanation": "X is /ʃ/ in every position."
        },
        {
          "id": "bas-alphabet-9",
          "type": "fill",
          "prompt": "The name of the letter b is ___.",
          "blanks": [
            {
              "answer": "ibe",
              "accept": []
            }
          ],
          "explanation": "Consonant letter names follow the pattern i + consonant + e: {{ibe, ice, ide}}."
        },
        {
          "id": "bas-alphabet-10",
          "type": "fill",
          "prompt": "Globasa has no letter ___.",
          "blanks": [
            {
              "answer": "q",
              "accept": []
            }
          ],
          "explanation": "The alphabet omits q; [k] is written k."
        }
      ]
    },
    {
      "id": "bas-nouns",
      "area": "foundations",
      "title": "Nouns, articles, gender",
      "blurb": "Globasa nouns have no articles and no plural suffix; gender and number are optional and explicit.",
      "refs": [
        "Grammar p. 12",
        "Lesson 1"
      ],
      "notes": [
        "There is no definite or indefinite article: {{janela}} = a window, the window, or the windows.",
        "Nouns are not marked for plural: {{bwaw}} = dog or dogs. Use {{plu}} to emphasize plurality.",
        "Use {{un}} to emphasize singularity: {{un denta}} = one tooth.",
        "{{Fem-}} and {{man-}} emphasize gender: {{femnini}} (girl), {{mannini}} (boy), {{femgami}} (wife), {{mangami}} (husband)."
      ],
      "examples": [
        [
          "Bwaw sen lil. Mi hare dua bwaw.",
          "The dog is small. I have two dogs."
        ],
        [
          "Misu femsodar sen alimyen.",
          "My sister is a teacher."
        ],
        [
          "Mi hare dua bwaw: un manbwaw ji un fembwaw.",
          "I have two dogs: a male dog and a female dog."
        ]
      ],
      "exercises": [
        {
          "id": "bas-nouns-1",
          "type": "mcq",
          "prompt": "Which reply from Omar fits Lena's question about his dogs?",
          "options": [
            "{{Si, ete sen dua bwaw, ji ete sen daymo hox.}}",
            "{{Si, mi hare sol un bwaw in misu baytu nundin.}}",
            "{{Un bwaw sen manbwaw, ji alo bwaw sen fembwaw.}}",
            "{{Mi le kari plu kitabu in bazar nundin fe soba.}}",
            "{{Ete sen in misu baytu, mas mi no hare jarden.}}"
          ],
          "correct": 2,
          "explanation": "Lena sees {{dua bwaw}} and asks whether they are {{manbwaw}} or {{fembwaw}}. Only Omar's reply distinguishing {{un bwaw sen manbwaw}} and {{alo bwaw sen fembwaw}} matches two dogs and answers the gender question.",
          "passage": "Lena: \"Omar, yusu dua bwaw sen daymo hox in jarden! Kam ete sen manbwaw or fembwaw?\" — Omar: \"___\""
        },
        {
          "id": "bas-nouns-2",
          "type": "mcq",
          "prompt": "Which statement is true about Sam, Tim, and the animals in the park?",
          "options": [
            "{{Sam ji Tim hare tiga bwaw, ji piu lala in drevo.}}",
            "{{Tim hare dua bwaw, mas Sam hare sol un bwaw.}}",
            "{{Piu sen day, mas ete no lala in gao drevo.}}",
            "{{Sam ji Tim hare nil bwaw in parke nundin.}}",
            "{{Ete side in bazar, ji bwaw lala in drevo.}}"
          ],
          "correct": 0,
          "explanation": "The passage pairs {{Tim hare un bwaw}} with {{Sam hare dua bwaw}}, giving {{tiga bwaw}} together (with no plural suffix needed on {{bwaw}}). It also describes {{piu}} as small birds singing in tall trees ({{lala in gao drevo}}).",
          "passage": "Sam ji Tim side in parke. Piu sen lil, ji ete lala in gao drevo. Tim hare un bwaw, mas Sam hare dua bwaw."
        },
        {
          "id": "bas-nouns-3",
          "type": "mcq",
          "prompt": "What is true about Johan's sister and her family?",
          "options": [
            "{{Femsodar de Johan sen medisyen, ji te hare dua mannini.}}",
            "{{Te ergo in day eskol ji hare sol un femnini.}}",
            "{{Johan sen alimyen, mas femsodar de Johan no ergo.}}",
            "{{Ete no hare bete, mas Ana le visita Johan jaledin.}}",
            "{{Alimyen ergo in lil eskol ji hare un mannini ji un femnini.}}"
          ],
          "correct": 4,
          "explanation": "The prefix {{fem-}} marks female nouns ({{femsodar}}, {{femnini}}) and {{man-}} marks male nouns ({{mannini}}). Because Johan's sister is an {{alimyen}} with {{un femnini ji un mannini}}, she works at a small school and has one boy and one girl.",
          "passage": "Johan hare un femsodar; te sen alimyen in lil eskol. Te hare dua bete: un femnini ji un mannini. Nundin fe axam, Ana visita etesu baytu."
        },
        {
          "id": "bas-nouns-4",
          "type": "mcq",
          "prompt": "Which family member stays with Oliver to drink coffee?",
          "options": [
            "{{Femsodar de Oliver glu kafe ton Oliver.}}",
            "{{Femgami de Oliver glu kafe ton Oliver.}}",
            "{{Mangami de Oliver glu kafe ton Oliver.}}",
            "{{Mansodar de Oliver glu kafe ton Oliver.}}",
            "{{Femnini de Oliver glu kafe ton Oliver.}}"
          ],
          "correct": 1,
          "explanation": "Oliver says {{misu femgami}} drinks coffee with him, while {{misu femsodar}} (sister) and {{misu femnini}} (girl/daughter) go to the market. {{Fem-}} marks female and {{gami}} means spouse, so {{femgami}} is wife (distinct from {{mangami}}, husband).",
          "passage": "Beni visita Oliver in kafedom fe axam. Oliver loga: \"Misu femgami glu kafe ton mi, mas misu femsodar ji misu femnini idi cel bazar.\""
        },
        {
          "id": "bas-nouns-5",
          "type": "mcq",
          "prompt": "What is the most natural next step for Bela at the shop?",
          "options": [
            "{{Bela maydo un lama kitabu ji idi cel somnokamer.}}",
            "{{Bela idi ex dukan ji kari nil kalamu nundin.}}",
            "{{Bela kari un pingo ji idi cel parke ton bwaw.}}",
            "{{Bela kari plu neo kalamu ji plasi oto in bao.}}",
            "{{Bela kari sol un kopa ji ruata cel baytu fe axam.}}"
          ],
          "correct": 3,
          "explanation": "Bela has only {{un kalamu}} (one pen) and wants {{plu kalamu}} (several pens) for class. Because Globasa adds no plural suffix to {{kalamu}}, buying {{plu neo kalamu}} and putting them ({{oto}}) in her bag is the logical continuation.",
          "passage": "Bela idi cel dukan fe soba. Te hare sol un kalamu in bao, mas te vole plu kalamu cel darsu in eskol."
        },
        {
          "id": "bas-nouns-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The children are in the house.",
          "answer": "Nini sen in baytu.",
          "accept": [
            "Plu nini sen in baytu."
          ],
          "explanation": "{{Nini}} is unmarked for plural; {{sen}} links it to the location phrase."
        },
        {
          "id": "bas-nouns-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My sister is a teacher.",
          "answer": "Misu femsodar sen alimyen.",
          "accept": [],
          "explanation": "{{Femsodar}} is 'sister'; no article is needed before {{alimyen}}."
        },
        {
          "id": "bas-nouns-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi hare dua bwaw}}: {{un manbwaw ji un fembwaw}}.",
          "answer": "I have two dogs: a male dog and a female dog.",
          "accept": [
            "I have two dogs: one male dog and one female dog."
          ],
          "explanation": "{{Manbwaw}} and {{fembwaw}} explicitly mark the dogs' sex."
        },
        {
          "id": "bas-nouns-9",
          "type": "fill",
          "prompt": "Misu ___ sen alimyen.",
          "blanks": [
            {
              "answer": "{who:g}",
              "accept": []
            }
          ],
          "explanation": "The word {who:g} means '{who:e}'.",
          "gloss": "My {who:e} is a teacher.",
          "dyn": {
            "slots": {
              "who": [
                [
                  "sister",
                  "femsodar"
                ],
                [
                  "brother",
                  "mansodar"
                ],
                [
                  "mother",
                  "matre"
                ],
                [
                  "father",
                  "patre"
                ],
                [
                  "aunt",
                  "femtie"
                ]
              ]
            }
          }
        },
        {
          "id": "bas-nouns-10",
          "type": "fill",
          "prompt": "Bwaw ___ ___.",
          "blanks": [
            {
              "answer": "sen",
              "accept": []
            },
            {
              "answer": "lil",
              "accept": []
            }
          ],
          "explanation": "{{Sen}} links {{bwaw}} to the adjective {{lil}}.",
          "gloss": "The dog is small."
        }
      ]
    },
    {
      "id": "bas-pronouns",
      "area": "foundations",
      "title": "Pronouns and possession",
      "blurb": "Personal pronouns, the reflexive {{se}}, and possessive adjectives in {{-su}}.",
      "refs": [
        "Grammar pp. 39–41",
        "Lessons 5–7"
      ],
      "notes": [
        "Singular: {{mi, yu, te}} (animate), {{to}} (inanimate). Plural: {{imi, uyu, ete, oto}}.",
        "{{Se}} is the reflexive pronoun for all persons: {{Mi oko se}}.",
        "Possessive adjectives add {{-su}}: {{misu, yusu, tesu, tosu, imisu, uyusu, etesu, otosu}}.",
        "Possessive pronouns add {{te/to}}: {{misu to}} = mine, {{yusu to}} = yours."
      ],
      "examples": [
        [
          "Ete lubi etesu bete.",
          "They love their child."
        ],
        [
          "Mi oko se in ayna.",
          "I see myself in the mirror."
        ],
        [
          "Imi xa idi cel imisu ogar.",
          "We will go to our home."
        ]
      ],
      "exercises": [
        {
          "id": "bas-pronouns-1",
          "type": "mcq",
          "prompt": "Who does Musa see when he looks in the mirror?",
          "options": [
            "{{In ayna, Musa oko Musa, mas pia Tom oko Musa.}}",
            "{{In ayna, Musa oko Tom, mas pia Tom oko Musa.}}",
            "{{In ayna, Musa oko Tom, mas pia Tom oko Tom.}}",
            "{{In ayna, Musa oko nilte, mas pia Tom oko Musa.}}",
            "{{In ayna, Musa oko moyte, mas Tom oko nilte.}}"
          ],
          "correct": 0,
          "explanation": "The reflexive pronoun {{se}} always refers back to the clause subject. In {{Musa oko se}}, the subject is {{Musa}}, so Musa sees himself while Tom also sees Musa ({{Tom oko Musa}}).",
          "passage": "Musa ji Tom estay in kamer ner fe dwer. Tom oko Musa in day ayna. Mas Musa no oko Tom; Musa oko se in ayna."
        },
        {
          "id": "bas-pronouns-2",
          "type": "mcq",
          "prompt": "Which pronoun means 'we'?",
          "options": [
            "{{imi}}",
            "{{uyu}}",
            "{{ete}}",
            "{{oto}}",
            "{{yu}}"
          ],
          "correct": 0,
          "explanation": "{{Imi}} = we; {{uyu}} = you plural; {{ete/oto}} = they.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which pronoun means {term}?",
            "pool": [
              [
                "'we'",
                "imi",
                "{{Imi}} = we; {{uyu}} = you plural; {{ete/oto}} = they."
              ],
              [
                "'you' plural",
                "uyu",
                "{{Uyu}} is the plural 'you'."
              ],
              [
                "'they' (animate)",
                "ete",
                "{{Ete}} is the animate plural pronoun."
              ],
              [
                "'they' (inanimate)",
                "oto",
                "{{Oto}} is the inanimate plural pronoun."
              ],
              [
                "'you' singular",
                "yu",
                "{{Yu}} is the singular 'you'."
              ],
              [
                "'I'",
                "mi",
                "{{Mi}} is the first-person singular pronoun."
              ],
              [
                "'he' or 'she'",
                "te",
                "{{Te}} is the animate singular pronoun."
              ],
              [
                "'it'",
                "to",
                "To is the inanimate singular pronoun."
              ]
            ]
          }
        },
        {
          "id": "bas-pronouns-3",
          "type": "mcq",
          "prompt": "Which pronoun refers to 'they' for inanimate things?",
          "options": [
            "{{oto}}",
            "{{ete}}",
            "{{te}}",
            "{{to}}",
            "{{imi}}"
          ],
          "correct": 0,
          "explanation": "{{Oto}} is the inanimate plural pronoun; {{ete}} is for animate beings.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which pronoun refers to {term}?",
            "pool": [
              [
                "'they' for inanimate things",
                "oto",
                "{{Oto}} is the inanimate plural pronoun; {{ete}} is for animate beings."
              ],
              [
                "'they' for animate beings",
                "ete",
                "{{Ete}} is the animate plural pronoun."
              ],
              [
                "'he' or 'she'",
                "te",
                "{{Te}} is the animate singular pronoun."
              ],
              [
                "'it'",
                "to",
                "To is the inanimate singular pronoun."
              ],
              [
                "'we'",
                "imi",
                "{{Imi}} is the first-person plural pronoun."
              ],
              [
                "'you' plural",
                "uyu",
                "{{Uyu}} is the plural 'you'."
              ],
              [
                "'I'",
                "mi",
                "{{Mi}} is the first-person singular pronoun."
              ]
            ]
          }
        },
        {
          "id": "bas-pronouns-4",
          "type": "mcq",
          "prompt": "Which reply from Bela answers Ana's question about the red pen?",
          "options": [
            "{{No, hinto sen misu to; mi le plasi to denloka.}}",
            "{{Si, misu kalamu sen blue, mas mi no hare roso to.}}",
            "{{No, misu kalamu sen roso, mas Oliver no hare bao.}}",
            "{{Si, hinto sen tesu to; Oliver le kari to jaledin.}}",
            "{{No, hinto sen tesu to; misu to sen in misu bao.}}"
          ],
          "correct": 4,
          "explanation": "Ana asks whether the red pen is Bela's ({{yusu to}}), noting Oliver had a red pen yesterday. A consistent reply says {{No}} and assigns it to him with the possessive pronoun {{tesu to}} (his) while contrasting her own pen with {{misu to}} (mine) and the possessive adjective {{misu bao}} (my bag).",
          "passage": "Ana: \"Bela, mi oko un roso kalamu bax kursi. Kam to sen yusu to? Oliver le idi cel darsu har roso kalamu jaledin.\" — Bela: \"___\""
        },
        {
          "id": "bas-pronouns-5",
          "type": "mcq",
          "prompt": "Which word means 'our'?",
          "options": [
            "{{imisu}}",
            "{{misu}}",
            "{{yusu}}",
            "{{etesu}}",
            "{{otosu}}"
          ],
          "correct": 0,
          "explanation": "{{Imisu}} is 'our'; {{misu}} is 'my'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'our'",
                "imisu",
                "{{Imisu}} is 'our'; {{misu}} is 'my'."
              ],
              [
                "'my'",
                "misu",
                "{{Misu}} is the first-person singular possessive."
              ],
              [
                "'your'",
                "yusu",
                "{{Yusu}} is the second-person possessive."
              ],
              [
                "'their' (animate)",
                "etesu",
                "{{Etesu}} is the animate plural possessive."
              ],
              [
                "'their' (inanimate)",
                "otosu",
                "{{Otosu}} is the inanimate plural possessive."
              ],
              [
                "'his' or 'her'",
                "tesu",
                "{{Tesu}} is the animate singular possessive."
              ],
              [
                "'its'",
                "tosu",
                "{{Tosu}} is the inanimate singular possessive."
              ]
            ]
          }
        },
        {
          "id": "bas-pronouns-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: They love their child.",
          "answer": "Ete lubi etesu bete.",
          "accept": [
            "Ete lubi sesu bete."
          ],
          "explanation": "{{Ete}} is animate plural 'they'; {{etesu}} is 'their'."
        },
        {
          "id": "bas-pronouns-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I see myself in the mirror.",
          "answer": "Mi oko se in ayna.",
          "accept": [],
          "explanation": "{{Se}} is the reflexive object of {{oko}}; {{ayna}} is 'mirror'."
        },
        {
          "id": "bas-pronouns-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Imi xa idi cel imisu ogar}}.",
          "answer": "We will go to our home.",
          "accept": [
            "We will go to our house."
          ],
          "explanation": "{{Imi}} = we; {{imisu}} = our; {{xa}} marks future."
        },
        {
          "id": "bas-pronouns-9",
          "type": "fill",
          "prompt": "{subj:cap} lubi ___ bete.",
          "blanks": [
            {
              "answer": "{subj:possg}",
              "accept": [
                "sesu"
              ]
            }
          ],
          "explanation": "The word {subj:possg} is the possessive adjective '{subj:poss}'.",
          "gloss": "{subj:e} love {subj:poss} children.",
          "dyn": {
            "slots": {
              "subj": [
                {
                  "e": "They",
                  "poss": "their",
                  "g": "ete",
                  "possg": "etesu",
                  "cap": "Ete"
                },
                {
                  "e": "I",
                  "poss": "my",
                  "g": "mi",
                  "possg": "misu",
                  "cap": "Mi"
                },
                {
                  "e": "We",
                  "poss": "our",
                  "g": "imi",
                  "possg": "imisu",
                  "cap": "Imi"
                },
                {
                  "e": "You",
                  "poss": "your",
                  "g": "yu",
                  "possg": "yusu",
                  "cap": "Yu"
                },
                {
                  "e": "She",
                  "poss": "her",
                  "g": "te",
                  "possg": "tesu",
                  "cap": "Te"
                }
              ]
            }
          }
        },
        {
          "id": "bas-pronouns-10",
          "type": "fill",
          "prompt": "Mi oko ___ in ___.",
          "blanks": [
            {
              "answer": "se",
              "accept": []
            },
            {
              "answer": "ayna",
              "accept": []
            }
          ],
          "explanation": "{{Se}} is the reflexive object; {{ayna}} is the mirror.",
          "gloss": "I see myself in the mirror."
        }
      ]
    },
    {
      "id": "bas-numbers",
      "area": "foundations",
      "title": "Numbers, ordinals, months",
      "blurb": "Cardinals, ordinals, fractions, and the numbered months.",
      "refs": [
        "Grammar pp. 51–54",
        "Lesson 9"
      ],
      "notes": [
        "0–10: {{nil, un, dua, tiga, care, lima, sisa, sabe, oco, nue, des}}.",
        "Tens add {{-des}}: {{duades}} (20), {{tigades}} (30); hundreds add {{-cen}}: {{duacen}} (200).",
        "Ordinals add {{-yum}}: {{unyum}} (first), {{tigayum}} (third).",
        "Fractions use {{of-}}: {{un ofcare}} (one fourth). Months are {{mesi}} + number: {{mesi lima}} = May."
      ],
      "examples": [
        [
          "Mi hare caredes kitabu ji duades kalamu.",
          "I have forty books and twenty pens."
        ],
        [
          "Misu xencudin sen fe mesi lima.",
          "My birthday is in May."
        ],
        [
          "Mi le kari un ofcare de pingo.",
          "I bought a quarter of an apple."
        ]
      ],
      "exercises": [
        {
          "id": "bas-numbers-1",
          "type": "mcq",
          "prompt": "Which expression means 47?",
          "options": [
            "{{caredes sabe}}",
            "{{sabedes care}}",
            "{{care des sabe}}",
            "{{carecen sabe}}",
            "{{sabe caredes}}"
          ],
          "correct": 0,
          "explanation": "40 is {{caredes}}; add 7 ({{sabe}}) to make 47.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which expression means {term}?",
            "pool": [
              [
                "47",
                "caredes sabe",
                "40 is {{caredes}}; add 7 ({{sabe}}) to make 47."
              ],
              [
                null,
                "sabedes care",
                null
              ],
              [
                null,
                "care des sabe",
                null
              ],
              [
                null,
                "carecen sabe",
                null
              ],
              [
                null,
                "sabe caredes",
                null
              ],
              [
                "74",
                "sabedes care",
                "70 is {{sabedes}}; add 4 ({{care}})."
              ],
              [
                "26",
                "duades sisa",
                "20 is {{duades}}; add 6 ({{sisa}})."
              ],
              [
                "62",
                "sisades dua",
                "60 is {{sisades}}; add 2 ({{dua}})."
              ],
              [
                "35",
                "tigades lima",
                "30 is {{tigades}}; add 5 ({{lima}})."
              ]
            ]
          }
        },
        {
          "id": "bas-numbers-2",
          "type": "mcq",
          "prompt": "Which expression means 26?",
          "options": [
            "{{duades sisa}}",
            "{{sisades dua}}",
            "{{dua des sisa}}",
            "{{duacen sisa}}",
            "{{sisa duades}}"
          ],
          "correct": 0,
          "explanation": "20 is {{duades}}; add 6 ({{sisa}}).",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which expression means {term}?",
            "pool": [
              [
                "26",
                "duades sisa",
                "20 is {{duades}}; add 6 ({{sisa}})."
              ],
              [
                null,
                "sisades dua",
                null
              ],
              [
                null,
                "dua des sisa",
                null
              ],
              [
                null,
                "duacen sisa",
                null
              ],
              [
                null,
                "sisa duades",
                null
              ],
              [
                "62",
                "sisades dua",
                "60 is {{sisades}}; add 2 ({{dua}})."
              ],
              [
                "47",
                "caredes sabe",
                "40 is {{caredes}}; add 7 ({{sabe}})."
              ],
              [
                "58",
                "limades oco",
                "50 is {{limades}}; add 8 ({{oco}})."
              ],
              [
                "93",
                "nuedes tiga",
                "90 is {{nuedes}}; add 3 ({{tiga}})."
              ]
            ]
          }
        },
        {
          "id": "bas-numbers-3",
          "type": "mcq",
          "prompt": "Which word means 'third'?",
          "options": [
            "{{tigayum}}",
            "{{tiga}}",
            "{{tigades}}",
            "{{tigaple}}",
            "{{tigayen}}"
          ],
          "correct": 0,
          "explanation": "Ordinals add {{-yum}}: {{tiga}} + {{-yum}} = {{tigayum}}.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'third'",
                "tigayum",
                "Ordinals add {{-yum}}: {{tiga}} + {{-yum}} = {{tigayum}}."
              ],
              [
                "'three'",
                "tiga",
                "{{Tiga}} is the cardinal number three."
              ],
              [
                "'thirty'",
                "tigades",
                "{{Tigades}} is thirty."
              ],
              [
                "'triple'",
                "tigaple",
                "{{-ple}} multiplies: {{tigaple}} = triple."
              ],
              [
                "'trio'",
                "tigayen",
                "Collectives add {{-yen}} (beings) or {{-xey}} (things): {{tigayen}} = trio."
              ],
              [
                "'fourth'",
                "careyum",
                "care + yum = careyum."
              ],
              [
                "'second'",
                "duayum",
                "dua + yum = duayum."
              ],
              [
                "'fifth'",
                "limayum",
                "lima + yum = limayum."
              ]
            ]
          }
        },
        {
          "id": "bas-numbers-4",
          "type": "mcq",
          "prompt": "Which expression means one fourth?",
          "options": [
            "{{un ofcare}}",
            "{{care}} ofun",
            "{{un careple}}",
            "{{careyum}}",
            "{{un}} decare"
          ],
          "correct": 0,
          "explanation": "Fractions use the numerator plus {{of-}} + denominator: {{un ofcare}}.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which expression means {term}?",
            "pool": [
              [
                "one fourth",
                "un ofcare",
                "Fractions use the numerator plus {{of-}} + denominator: {{un ofcare}}."
              ],
              [
                null,
                "{{care}} ofun",
                null
              ],
              [
                null,
                "un careple",
                null
              ],
              [
                null,
                "careyum",
                null
              ],
              [
                null,
                "{{un}} decare",
                null
              ],
              [
                "one third",
                "un oftiga",
                "{{un}} + {{oftiga}}: one third."
              ],
              [
                "two fifths",
                "dua oflima",
                "{{dua}} + {{oflima}}: two fifths."
              ],
              [
                "three tenths",
                "tiga ofdes",
                "{{tiga}} + {{ofdes}}: three tenths."
              ]
            ]
          }
        },
        {
          "id": "bas-numbers-5",
          "type": "mcq",
          "prompt": "What is the order of the three birthdays during one year?",
          "options": [
            "{{Tim sen unyum, Nini sen duayum, ji mansodar sen tigayum.}}",
            "{{Nini sen unyum, mansodar sen duayum, ji Tim sen tigayum.}}",
            "{{Mansodar sen unyum, Nini sen duayum, ji Tim sen tigayum.}}",
            "{{Mansodar sen unyum, Tim sen duayum, ji Nini sen tigayum.}}",
            "{{Tim sen unyum, mansodar sen duayum, ji Nini sen tigayum.}}"
          ],
          "correct": 2,
          "explanation": "Months use {{mesi}} plus a number: {{mesi lima}} is month 5 (May), {{mesi sabe}} is month 7 (July), and {{mesi nue}} is month 9 (September). So Tim's brother ({{mansodar}}) is {{unyum}}, Nini is {{duayum}}, and Tim is {{tigayum}}.",
          "passage": "Nini: \"Misu xencudin sen fe mesi sabe.\" — Tim: \"Misu xencudin sen fe mesi nue, mas xencudin de misu mansodar sen fe mesi lima.\""
        },
        {
          "id": "bas-numbers-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I have three books and two pens.",
          "answer": "Mi hare tiga kitabu ji dua kalamu.",
          "accept": [],
          "explanation": "Numbers precede the nouns; nouns have no plural suffix."
        },
        {
          "id": "bas-numbers-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My birthday is in May.",
          "answer": "Misu xencudin sen fe mesi lima.",
          "accept": [
            "Misu xencudin sen fe mesi 5."
          ],
          "explanation": "Months use {{mesi}} + number; May is {{mesi lima}}."
        },
        {
          "id": "bas-numbers-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi hare caredes kitabu ji duades kalamu}}.",
          "answer": "I have forty books and twenty pens.",
          "accept": [],
          "explanation": "{{Caredes}} = 40; {{duades}} = 20."
        },
        {
          "id": "bas-numbers-9",
          "type": "fill",
          "prompt": "Misu xencudin sen fe mesi ___.",
          "gloss": "My birthday is in the {ord:e} month.",
          "blanks": [
            {
              "answer": "{ord:g}",
              "accept": []
            }
          ],
          "explanation": "{{Mesi}} {ord:g} is the {ord:e} month.",
          "dyn": {
            "slots": {
              "ord": [
                [
                  "fifth",
                  "lima"
                ],
                [
                  "third",
                  "tiga"
                ],
                [
                  "fourth",
                  "care"
                ],
                [
                  "sixth",
                  "sisa"
                ],
                [
                  "second",
                  "dua"
                ]
              ]
            }
          }
        },
        {
          "id": "bas-numbers-10",
          "type": "fill",
          "prompt": "One fourth is {{un}} ___.",
          "blanks": [
            {
              "answer": "ofcare",
              "accept": []
            }
          ],
          "explanation": "The fraction prefix {{of-}} precedes the denominator {{care}}."
        }
      ]
    },
    {
      "id": "bas-prepositions",
      "area": "foundations",
      "title": "Prepositions and location",
      "blurb": "{{In}}, {{ex, fe, per, bax, ton, har, yon}}, and {{cel}} anchor phrases in space, time, and instrument.",
      "refs": [
        "Grammar pp. 67–68",
        "Lesson 8"
      ],
      "notes": [
        "{{In}} = {{in}}/inside; {{ex}} = out/outside; {{fe}} = at/in/on for time, place, or address.",
        "{{Per}} = on a surface; {{bax}} = under; {{ton}} = together with; {{har}} = having; {{yon}} = by means of.",
        "{{Cel}} marks destination or goal; it is not the same as {{in}}.",
        "{{Ogar}} can be transitive (inhabit a home) or intransitive with {{in}} (live in a place)."
      ],
      "examples": [
        [
          "Myaw sen bax mesa, ji piu sen per drevo.",
          "The cat is under the table, and the bird is in the tree."
        ],
        [
          "Mi eskri yon kalamu.",
          "I write with a pen."
        ],
        [
          "Imi le idi ex baytu.",
          "We went out of the house."
        ]
      ],
      "exercises": [
        {
          "id": "bas-prepositions-1",
          "type": "mcq",
          "prompt": "Which statement accurately describes where the objects and pet are in Oliver's home?",
          "options": [
            "{{Myaw somno per eskrimesa, ji kopa sen bax mesa.}}",
            "{{Syahe bao sen ex sanduku, ji bol sen in baytu.}}",
            "{{Blue kopa sen in sanduku, ji myaw sen ex baytu.}}",
            "{{Myaw sen bax eskrimesa, ji bol no sen in baytu.}}",
            "{{Bol sen per mesa, mas syahe bao sen ex jarden.}}"
          ],
          "correct": 3,
          "explanation": "The passage places the cat under the desk ({{bax eskrimesa}}), the cup on the table ({{per mesa}}), the bag inside the box ({{in sanduku}}), and the ball outside the house ({{ex baytu}}). Being outside means {{bol no sen in baytu}}.",
          "passage": "In kamer de Oliver, lil myaw somno bax eskrimesa, ji blue kopa sen per mesa. Syahe bao sen in sanduku, mas bol sen ex baytu in jarden."
        },
        {
          "id": "bas-prepositions-2",
          "type": "mcq",
          "prompt": "How are Lena and Musa doing their tasks at the table?",
          "options": [
            "{{Lena eskri to yon pensil, mas Musa kata roti yon kaxoke.}}",
            "{{Musa side ton femsodar, ji Lena no eskri to yon pensil.}}",
            "{{Lena eskri to ton femsodar, mas Musa kata roti yon kalamu.}}",
            "{{Musa eskri to yon katatul, mas Lena kata roti yon forke.}}",
            "{{Lena eskri to yon kalamu, mas Musa side ton mansodar.}}"
          ],
          "correct": 1,
          "explanation": "{{Yon}} marks a tool or instrument ({{yon kalamu}}, {{yon katatul}}), while {{ton}} marks accompaniment ({{ton femsodar}}). The passage explicitly states {{te no eskri to yon pensil}} and that Musa sits with his sister ({{ton femsodar}}).",
          "passage": "Lena eskri neo darsu per paper. Te no eskri to yon pensil; te eskri to yon kalamu. Ner fe Lena, Musa side ton femsodar ji kata roti yon katatul."
        },
        {
          "id": "bas-prepositions-3",
          "type": "mcq",
          "prompt": "Which reply from Omar answers Sam's question about where he is going?",
          "options": [
            "{{No, mi idi cel kitabudom koski mi vole na doxo kitabu.}}",
            "{{Si, mi le ruata ex kafedom jaledin fe axam.}}",
            "{{No, mi no sen in bazar, mas mi yam roti nundin.}}",
            "{{Si, mi idi cel bazar koski mi vole na kari pingo.}}",
            "{{No, mi somno in somnokamer fe noce ton misu myaw.}}"
          ],
          "correct": 0,
          "explanation": "Sam asks where Omar is going ({{cel keloka}}) and guesses {{cel eskol}}. Saying {{No}} and giving a new destination with {{cel}} ({{mi idi cel kitabudom}}) correctly answers a destination question, unlike {{in}} (location) or {{ex}} (out of).",
          "passage": "Sam: \"Omar, yu idi cel keloka nundin fe soba? Kam yu idi cel eskol?\" — Omar: \"___\""
        },
        {
          "id": "bas-prepositions-4",
          "type": "mcq",
          "prompt": "What is true about where Ana and Beni live?",
          "options": [
            "{{Beni ogar in day xaher, ji Ana ogar lil baytu in deha.}}",
            "{{Ana ji Beni ogar sama baytu ner fe day bazar.}}",
            "{{Ana ogar ner fe bazar, mas Beni ogar in deha.}}",
            "{{Ana no ogar in xaher, mas Beni ogar ner fe bazar.}}",
            "{{Beni ogar in sotipul deha, ner fe xaher de Ana.}}"
          ],
          "correct": 2,
          "explanation": "{{Ogar}} can be intransitive with {{in}} ({{Ana ogar in day xaher}}) or transitive ({{te ogar lil baytu}}). The passage places Ana close to the market ({{ner fe bazar}}) and Beni in a quiet village ({{in sotikal deha}}) far from the market.",
          "passage": "Ana ogar in day xaher, ner fe bazar. Beni no ogar in xaher; te ogar lil baytu in sotikal deha, teli fe bazar."
        },
        {
          "id": "bas-prepositions-5",
          "type": "mcq",
          "prompt": "What is the most helpful thing Tom can do before Johan leaves?",
          "options": [
            "{{Tom plasi xansia bax bistar ji idi cel somnokamer.}}",
            "{{Tom klosi dwer ji resta in kokikamer har kopa.}}",
            "{{Tom idi ex baytu ji no gibe xansia tas Johan.}}",
            "{{Tom gibe kalamu tas Johan, mas Johan no hare paper.}}",
            "{{Tom gibe xansia tas Johan leki te idi ex baytu.}}"
          ],
          "correct": 4,
          "explanation": "Because heavy rain falls outside ({{ex baytu}}) and Johan has no umbrella ({{no hare xansia}}), the helpful action is giving him the umbrella ({{gibe xansia tas Johan}}) before he goes out ({{ex baytu}}).",
          "passage": "Johan ji Tom side in baytu fe axam. Barix sen day ex baytu, mas Johan no hare xansia. Tom hare xansia in bao, ji Johan vole na idi cel bus."
        },
        {
          "id": "bas-prepositions-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The bottle is on the table.",
          "answer": "Botela sen per mesa.",
          "accept": [],
          "explanation": "{{Per}} marks position on a surface; {{sen}} is the copula."
        },
        {
          "id": "bas-prepositions-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He is walking with his friend.",
          "answer": "Te anda ton tesu doste.",
          "accept": [
            "Te anda ton sesu doste."
          ],
          "explanation": "{{Ton}} means 'together with'."
        },
        {
          "id": "bas-prepositions-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le ogar in lil baytu bax drevo}}.",
          "answer": "I lived in a small house under a tree.",
          "accept": [],
          "explanation": "{{Ogar}} + {{in}} marks the residence; {{bax drevo}} is 'under a tree'."
        },
        {
          "id": "bas-prepositions-9",
          "type": "fill",
          "prompt": "Myaw sen ___ mesa.",
          "blanks": [
            {
              "answer": "{prep:g}",
              "accept": []
            }
          ],
          "explanation": "The word {prep:g} means '{prep:e}'.",
          "gloss": "The cat is {prep:e} the table.",
          "dyn": {
            "slots": {
              "prep": [
                [
                  "under",
                  "bax"
                ],
                [
                  "on",
                  "per"
                ],
                [
                  "in",
                  "in"
                ],
                [
                  "above",
                  "supra"
                ],
                [
                  "near",
                  "ner fe"
                ]
              ]
            }
          }
        },
        {
          "id": "bas-prepositions-10",
          "type": "fill",
          "prompt": "Mi eskri ___ {tool:g}.",
          "blanks": [
            {
              "answer": "yon",
              "accept": []
            }
          ],
          "explanation": "{{Yon}} marks the instrument: 'with a {tool:e}'.",
          "gloss": "I write with a {tool:e}.",
          "dyn": {
            "slots": {
              "tool": [
                [
                  "pen",
                  "kalamu"
                ],
                [
                  "brush",
                  "broxa"
                ],
                [
                  "pencil",
                  "pensil"
                ]
              ]
            }
          }
        }
      ]
    },
    {
      "id": "bas-comparatives",
      "area": "foundations",
      "title": "Comparatives",
      "blurb": "{{Max/min}} compare nouns and verbs; {{maxmo/minmo}} compare adjectives and adverbs; {{kom}} introduces the standard.",
      "refs": [
        "Grammar pp. 20–22, 48–50",
        "Lesson 16"
      ],
      "notes": [
        "More/fewer + noun: {{max kitabu kom yu, min kitabu kom mi}}.",
        "More/less + adjective/adverb: {{maxmo bon kom mi, minmo day kom yu}}.",
        "As ... as: {{denmo}} + adjective + {{kom}}; as many/much as: {{dennumer/denkwanti}} + noun + {{kom}}.",
        "{{Folki maxmo}} ... {{maxmo}} ... expresses 'the more ..., the more ...'."
      ],
      "examples": [
        [
          "Mi hare max kitabu kom yu.",
          "I have more books than you."
        ],
        [
          "Te lala maxmo bon kom mi.",
          "She sings better than me."
        ],
        [
          "Misu baytu sen denmo day kom yusu to.",
          "My house is as big as yours."
        ]
      ],
      "exercises": [
        {
          "id": "bas-comparatives-1",
          "type": "mcq",
          "prompt": "Which statement is true about Ana and Beni's concert plans?",
          "options": [
            "{{Beni sen maxmo lao kom Ana, ji Beni hare min tiketo kom Ana.}}",
            "{{Ana hare dennumer tiketo kom Beni, mas Ana sen minmo lao.}}",
            "{{Beni sen minmo lao kom Ana, ji Ana hare min tiketo kom Beni.}}",
            "{{Ana hare max tiketo kom Beni, mas Beni sen maxmo lao kom Ana.}}",
            "{{Ana ji Beni hare samanumer tiketo, mas Ana sen maxmo lao.}}"
          ],
          "correct": 2,
          "explanation": "The passage says {{Ana sen maxmo lao kom Beni}} (Ana is older) and {{Beni hare max tiketo kom Ana}} (Beni has five tickets to Ana's three). Reversing both comparisons gives {{minmo lao}} for Beni and {{min tiketo}} for Ana, using {{maxmo/minmo}} before adjectives and {{max/min}} before nouns.",
          "passage": "Ana ji Beni xa idi cel musikaxow fe xanidin. Ana hare tiga tiketo, ji Beni hare lima tiketo. Ana sen maxmo lao kom Beni, mas Beni hare max tiketo kom Ana."
        },
        {
          "id": "bas-comparatives-2",
          "type": "mcq",
          "prompt": "What can we conclude from Musa and Lena's lunch?",
          "options": [
            "{{Musa le yam max risi kom Lena, mas ete le glu samakwanti sui.}}",
            "{{Lena le yam max risi kom Musa, ji te le glu min sui kom Musa.}}",
            "{{Musa le glu max sui kom Lena, fe folo Lena haji sen yamkal.}}",
            "{{Musa ji Lena le yam samakwanti risi, mas Lena le glu max sui.}}",
            "{{Lena le yam denkwanti risi kom Musa, fe folo te le sen yamkal.}}"
          ],
          "correct": 0,
          "explanation": "{{Lena le yam min risi kom Musa}} means Lena ate less rice, so Musa ate more rice ({{max risi kom Lena}}). {{Denkwanti sui kom Musa}} means Lena drank as much water as Musa, so both drank {{samakwanti sui}}.",
          "passage": "Fe midiyam, Musa le yam risi ton pingo in restoran. Lena le yam min risi kom Musa, mas te le glu denkwanti sui kom Musa. Xafe yam, Lena le no sen yamkal, mas Musa haji sen yamkal."
        },
        {
          "id": "bas-comparatives-3",
          "type": "mcq",
          "prompt": "Which reply from Bela accurately answers both of Omar's questions?",
          "options": [
            "{{No, mi lala minmo bon kom yu, mas mi xa danse ton yu fe parti.}}",
            "{{Si, mi lala maxmo bon kom yu, ji mi multi suki na danse denloka.}}",
            "{{No, mi lala denmo bon kom yu, ji mi no vole na danse fe parti.}}",
            "{{No, mi lala minmo bon, mas mi suki na danse in parti ton yu.}}",
            "{{Si, mi abil na lala maxmo bon, mas mi no vole na danse denloka.}}"
          ],
          "correct": 4,
          "explanation": "The passage establishes that Omar cannot sing well yet, Bela sings very well, and Bela dislikes dancing. Using {{maxmo bon}} confirms Bela's better singing ability, while {{no vole na danse denloka}} accurately answers Omar's invitation to dance at the party.",
          "passage": "Omar xwexi na lala, mas te no abil na lala bon nun. Bela lala daymo bon, mas te no suki na danse. Omar: \"Bela, kam yu lala maxmo bon kom mi, ji kam yu vole na danse fe parti?\" — Bela: \"___\""
        },
        {
          "id": "bas-comparatives-4",
          "type": "mcq",
          "prompt": "Which statement accurately compares Sam's house and Tim's house?",
          "options": [
            "{{Baytu de Sam sen maxmo day kom baytu de Tim, ji Tim hare min kamer.}}",
            "{{Tim hare max kamer kom Sam, mas dua baytu hare sama dayje.}}",
            "{{Baytu de Tim sen minmo day kom baytu de Sam, ji Sam hare max kamer.}}",
            "{{Sam ji Tim hare samanumer kamer, mas baytu de Sam sen minmo day.}}",
            "{{Sam hare max kamer kom Tim, mas baytu de Tim sen maxmo day.}}"
          ],
          "correct": 1,
          "explanation": "{{Denmo day kom}} states that both houses are equally big ({{sama dayje}}), while {{Sam hare min kamer kom Tim}} reverses to {{Tim hare max kamer kom Sam}}.",
          "passage": "Baytu de Sam sen denmo day kom baytu de Tim, mas Sam hare min kamer kom Tim. Tim ogar ton day famil in sesu baytu, fe folo te haja max kamer."
        },
        {
          "id": "bas-comparatives-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Johan's study progress?",
          "options": [
            "{{Fe folo, Johan xa doxo min kitabu ji te xa wanji moy neo lexi.}}",
            "{{Johan le karar na no xwexi Globasa ton Nini fe jaxadin.}}",
            "{{Nini no suki na abyasa Globasa, fe folo ete xa klosi kitabu.}}",
            "{{Folki te xa duregi na doxo, te xa maxmo bon pala Globasa.}}",
            "{{Johan hare min watu fe axam, fe folo te xa doxo nil kitabu.}}"
          ],
          "correct": 3,
          "explanation": "{{Folki}} expresses proportional progress: the more books Johan reads, the more words he knows than yesterday ({{max kitabu ... max lexi kom jaledin}}). Continuing to read so he speaks better ({{maxmo bon}}) is the only logical continuation.",
          "passage": "Johan abyasa Globasa moy din ton sesu doste Nini. Folki Johan doxo max kitabu, te jixi max lexi kom jaledin. Nundin fe soba, te le fini dua neo darsu."
        },
        {
          "id": "bas-comparatives-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I have more tickets than you.",
          "answer": "Mi hare max tiketo kom yu.",
          "accept": [],
          "explanation": "{{Max}} precedes the noun; {{kom}} introduces the standard."
        },
        {
          "id": "bas-comparatives-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My house is as big as yours.",
          "answer": "Misu baytu sen denmo day kom yusu to.",
          "accept": [],
          "explanation": "{{Denmo}} modifies {{day}}; {{yusu to}} is 'yours'."
        },
        {
          "id": "bas-comparatives-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te lala maxmo bon kom mi}}.",
          "answer": "She sings better than me.",
          "accept": [],
          "explanation": "{{Maxmo bon}} = better; {{kom mi}} = than me."
        },
        {
          "id": "bas-comparatives-9",
          "type": "fill",
          "prompt": "Mi hare max tiketo ___ yu.",
          "blanks": [
            {
              "answer": "kom",
              "accept": []
            }
          ],
          "explanation": "{{Kom}} introduces the standard of comparison.",
          "gloss": "I have more tickets than you."
        },
        {
          "id": "bas-comparatives-10",
          "type": "fill",
          "prompt": "Te lala maxmo bon ___ mi.",
          "blanks": [
            {
              "answer": "kom",
              "accept": []
            }
          ],
          "explanation": "{{Kom}} means 'than' in this comparative.",
          "gloss": "She sings better than me."
        }
      ]
    },
    {
      "id": "bas-word-formation",
      "area": "foundations",
      "title": "Word formation",
      "blurb": "Affixes change transitivity, state, or degree without creating irregular forms.",
      "refs": [
        "Grammar pp. 82–93",
        "Lessons 13–18"
      ],
      "notes": [
        "{{-gi}} makes a causative/transitive verb: {{haha}} → {{hahagi}} (make someone laugh).",
        "{{-cu}} marks an intransitive change of state: {{buka}} → {{bukacu}} (become open).",
        "{{-ne}} means 'in the active process of': {{bukane dwer}} = the opening door.",
        "{{-do}} means 'in an inactive state': {{klosido dwer}} = the closed door.",
        "Prefixes: {{xor-}} (begin), {{nen-}} (not), {{day-}} (big), {{lil-}} (small)."
      ],
      "examples": [
        [
          "Mi le hahagi nini.",
          "I made the child laugh."
        ],
        [
          "Misu sodar le xorsomno in kursi.",
          "My sibling fell asleep in the chair."
        ],
        [
          "Hin xey sen nenmuhim.",
          "This thing is unimportant."
        ]
      ],
      "exercises": [
        {
          "id": "bas-word-formation-1",
          "type": "mcq",
          "prompt": "What did Oliver and Tom see happening to the library door?",
          "options": [
            "{{Dwer le sen bukado moy watu, mas ete le no vole na inidi to.}}",
            "{{Oliver le buka dwer cel Tom, ji ete le inidi kitabudom velosi.}}",
            "{{Dwer le nun bukacu fe satu lima, mas to le xorsen klosido xafe to.}}",
            "{{Dwer le sen klosido fe satu lima, fe folo nilte le buka to.}}",
            "{{Tom le klosi dwer xafe satu lima, mas Oliver le resta in kamer.}}"
          ],
          "correct": 2,
          "explanation": "The suffix {{-ne}} in {{bukane dwer}} marks an active process (the door was opening, {{le nun bukacu}}), while {{-do}} in {{klosido}} marks an inactive closed state. Because it became closed two minutes later, Oliver and Tom stayed outside.",
          "passage": "Oliver le ata cel kitabudom ton Tom fe satu lima. Fe denwatu, ete le oko bukane dwer, mas dua minuto xafe to, dwer le sen klosido. Oliver ji Tom le resta ex kitabudom."
        },
        {
          "id": "bas-word-formation-2",
          "type": "mcq",
          "prompt": "What does {{xorsomno}} mean?",
          "options": [
            "It means 'fall asleep'.",
            "It means 'wake up'.",
            "It means 'sleep deeply'.",
            "It means 'dream'.",
            "It means 'sleep in a chair'."
          ],
          "correct": 0,
          "explanation": "{{Xor-}} means 'begin, come to'; {{xorsomno}} = begin to sleep.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "What does {term} mean?",
            "pool": [
              [
                "xorsomno",
                "It means 'fall asleep'.",
                "{{Xor-}} means 'begin, come to'; {{xorsomno}} = begin to sleep."
              ],
              [
                null,
                "It means 'wake up'.",
                null
              ],
              [
                null,
                "It means 'sleep deeply'.",
                null
              ],
              [
                null,
                "It means 'dream'.",
                null
              ],
              [
                null,
                "It means 'sleep in a chair'.",
                null
              ],
              [
                "finsomno",
                "It means 'finish sleeping'.",
                "{{Fin-}} marks the end: {{finsomno}} = finish sleeping."
              ],
              [
                "daypawbu",
                "It means 'sprint'.",
                "{{Day-}} means big; {{daypawbu}} is a big run, a sprint."
              ]
            ]
          }
        },
        {
          "id": "bas-word-formation-3",
          "type": "mcq",
          "prompt": "What does {{nenmuhim}} mean?",
          "options": [
            "It means 'unimportant'.",
            "It means 'very important'.",
            "It means 'important again'.",
            "It means 'important to everyone'.",
            "It means 'not yet important but becoming so'."
          ],
          "correct": 0,
          "explanation": "{{Nen-}} negates: {{muhim}} (important) → {{nenmuhim}} (unimportant).",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "What does {term} mean?",
            "pool": [
              [
                "nenmuhim",
                "It means 'unimportant'.",
                "{{Nen-}} negates: {{muhim}} (important) → {{nenmuhim}} (unimportant)."
              ],
              [
                null,
                "It means 'very important'.",
                null
              ],
              [
                null,
                "It means 'important again'.",
                null
              ],
              [
                null,
                "It means 'important to everyone'.",
                null
              ],
              [
                null,
                "It means 'not yet important but becoming so'.",
                null
              ],
              [
                "nenible",
                "It means 'impossible'.",
                "{{Nen-}} negates: {{ible}} (possible) → {{nenible}} (impossible)."
              ]
            ]
          }
        },
        {
          "id": "bas-word-formation-4",
          "type": "mcq",
          "prompt": "What does {{daybaytu}} mean?",
          "options": [
            "It means 'mansion' or 'big house'.",
            "It means 'small house'.",
            "It means 'household'.",
            "It means 'house builder'.",
            "It means 'ruined house'."
          ],
          "correct": 0,
          "explanation": "The prefix {{day-}} means big/large.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "What does {term} mean?",
            "pool": [
              [
                "daybaytu",
                "It means 'mansion' or 'big house'.",
                "The prefix {{day-}} means big/large."
              ],
              [
                null,
                "It means 'small house'.",
                null
              ],
              [
                null,
                "It means 'household'.",
                null
              ],
              [
                null,
                "It means 'house builder'.",
                null
              ],
              [
                null,
                "It means 'ruined house'.",
                null
              ],
              [
                "neobaytu",
                "It means 'new house'.",
                "{{Neo}} means new."
              ]
            ]
          }
        },
        {
          "id": "bas-word-formation-5",
          "type": "mcq",
          "prompt": "What happened between Musa and Nini in the evening?",
          "options": [
            "{{Nini le hahagi Musa yon humorpul hikaye, ji Musa le no xorsomno.}}",
            "{{Musa le xorsomno in kursi, mas Nini le no haha koski to sen nenmuhim.}}",
            "{{Nini le xorsomno in kursi, koski Musa le loga bur hikaye.}}",
            "{{Musa le sen daymo pilodo, ji Nini le vole na hahagi Musa in baytu.}}",
            "{{Nini le haha kos hikaye de Musa, fe folo Nini le no xorsomno.}}"
          ],
          "correct": 4,
          "explanation": "The causative suffix {{-gi}} in {{hahagi}} means \"make someone laugh\": Musa told a funny story so Nini laughed ({{Nini le haha}}). The prefix {{xor-}} in {{xorsomno}} means \"fall asleep\", and {{le no xorsomno}} tells us Nini stayed awake.",
          "passage": "Fe axam, Nini le sen daymo pilodo in kursi. Musa le vole na hahagi Nini, fe folo Musa le loga un lil humorpul hikaye. Nini le haha multi, ji te le no xorsomno."
        },
        {
          "id": "bas-word-formation-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I made the child laugh.",
          "answer": "Mi le hahagi nini.",
          "accept": [],
          "explanation": "{{Haha}} + {{-gi}} = {{hahagi}}, 'cause to laugh'."
        },
        {
          "id": "bas-word-formation-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My sibling fell asleep in the chair.",
          "answer": "Misu sodar le xorsomno in kursi.",
          "accept": [],
          "explanation": "{{Xor-}} + {{somno}} = {{xorsomno}}, 'fall asleep'."
        },
        {
          "id": "bas-word-formation-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hin xey sen nenmuhim}}.",
          "answer": "This thing is unimportant.",
          "accept": [],
          "explanation": "{{Nen-}} negates {{muhim}}; {{sen}} links the subject to the adjective."
        },
        {
          "id": "bas-word-formation-9",
          "type": "fill",
          "prompt": "Te le ___ nini.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "The word {v:g} means 'made (someone) {v:e}'.",
          "gloss": "She made the child {v:e}.",
          "dyn": {
            "slots": {
              "v": [
                [
                  "laugh",
                  "hahagi"
                ],
                [
                  "cry",
                  "wawagi"
                ],
                [
                  "sleep",
                  "somnogi"
                ]
              ]
            }
          }
        },
        {
          "id": "bas-word-formation-10",
          "type": "fill",
          "prompt": "Hin xey sen ___.",
          "blanks": [
            {
              "answer": "{adj:g}",
              "accept": []
            }
          ],
          "explanation": "The word {adj:g} means '{adj:e}'.",
          "gloss": "This thing is {adj:e}.",
          "dyn": {
            "slots": {
              "adj": [
                [
                  "unimportant",
                  "nenmuhim"
                ],
                [
                  "small",
                  "lil"
                ],
                [
                  "beautiful",
                  "meli"
                ],
                [
                  "new",
                  "neo"
                ]
              ]
            }
          }
        }
      ]
    },
    {
      "id": "bas-infinitive",
      "area": "foundations",
      "title": "Infinitive complements",
      "blurb": "{{Na}} marks infinitive verb phrases in noun/verb complements; auxiliaries take {{na}} + verb.",
      "refs": [
        "Grammar pp. 16, 61–62, 74–75",
        "Lessons 15–16"
      ],
      "notes": [
        "{{Na}} + verb forms an infinitive: {{na lala}} = to sing.",
        "Transitive and intransitive verbs can take infinitive complements: {{Mi suki na lala}}; {{Mi abil na danse}}.",
        "Auxiliaries {{abil, ingay}}, and {{musi}} are followed by {{na}} + verb; {{na}} may be omitted after the first auxiliary.",
        "Negation precedes the auxiliary: {{Mi no abil na danse}}."
      ],
      "examples": [
        [
          "Mi suki na lala.",
          "I like to sing."
        ],
        [
          "Imi musi na idi cel eskol.",
          "We must go to school."
        ],
        [
          "Mi no abil na danse, mas mi vole na xwexi.",
          "I cannot dance, but I want to learn."
        ]
      ],
      "exercises": [
        {
          "id": "bas-infinitive-1",
          "type": "mcq",
          "prompt": "Which reply from Tim matches his likes and abilities?",
          "options": [
            "{{Mi suki na danse, mas mi no abil na lala ton uyu fe xanidin.}}",
            "{{Mi no abil na danse, fe folo mi vole na lala ton uyu.}}",
            "{{Mi abil na danse daymo bon, fe folo mi no vole na lala ton uyu.}}",
            "{{Mi no suki na lala, ji mi no vole na idi cel parti fe xanidin.}}",
            "{{Mi musi na danse fe xanidin, koski mi no jixi na lala nun.}}"
          ],
          "correct": 1,
          "explanation": "Negation goes before the auxiliary: {{no abil na danse}} means \"cannot dance\". Paired with {{suki na lala}}, only Tim's reply declining to dance and choosing to sing ({{vole na lala}}) fits.",
          "passage": "Tim suki na lala, mas te no abil na danse nun. Lena: \"Tim, kam yu vole na danse or na lala ton imi fe xanidin?\" — Tim: \"___\""
        },
        {
          "id": "bas-infinitive-2",
          "type": "mcq",
          "prompt": "What must Tom do this evening?",
          "options": [
            "{{Tom no musi na estudi Globasa, fe folo te xa oko filme.}}",
            "{{Bela musi na estudi Globasa, mas Tom abil na idi cel filmedom.}}",
            "{{Matre de Tom vole na oko filme ton Bela fe axam in baytu.}}",
            "{{Tom musi na resta in baytu ji na xwexi Globasa fe axam.}}",
            "{{Tom no vole na oko filme, koski te no suki na idi ton Bela.}}"
          ],
          "correct": 3,
          "explanation": "The auxiliary {{musi}} takes an infinitive phrase with {{na}}: {{te musi na estudi Globasa}}. Although Tom wants to watch a movie ({{vole na oko filme}}), his mother says he must stay home and study.",
          "passage": "Tom hare muhim eksame fe lunadin. Te vole na oko filme ton Bela nundin fe axam, mas matre de Tom loga ki te musi na estudi Globasa in baytu."
        },
        {
          "id": "bas-infinitive-3",
          "type": "mcq",
          "prompt": "What is true about Ana and Omar at the beach?",
          "options": [
            "{{Ana no jixi na suyon nun, mas Omar vole na alim te fe xanidin.}}",
            "{{Omar no abil na suyon, fe folo Ana xa alim te in sahel.}}",
            "{{Ana no suki na idi cel sahel, mas te musi na suyon ton Omar.}}",
            "{{Ana abil na suyon daymo bon, mas Omar no vole na idi cel sahel.}}",
            "{{Omar no vole na alim Ana, koski Ana uje abil na suyon bon.}}"
          ],
          "correct": 0,
          "explanation": "In the passage, {{Ana no abil na suyon}} puts {{no}} before the auxiliary {{abil}} to state that Ana cannot swim yet, while {{Omar vole na alim Ana}} shows that Omar wants to teach her.",
          "passage": "Ana no abil na suyon, mas te suki na idi cel sahel ton Omar. Omar abil na suyon daymo bon, ji te vole na alim Ana fe moy xanidin."
        },
        {
          "id": "bas-infinitive-4",
          "type": "mcq",
          "prompt": "What advice does Musa give to Johan?",
          "options": [
            "{{Johan musi na fini moy kitabu in kitabudom fe un nyan.}}",
            "{{Johan no ingay na doxo hikaye, mas te musi na xwexi to moy axam.}}",
            "{{Johan ingay na doxo kurto hikaye moy din cel na bon xwexi Globasa.}}",
            "{{Musa ingay na doxo hikaye tas Johan, koski Johan no abil na doxo.}}",
            "{{Johan no vole na xwexi Globasa, fe folo Musa no gibe nasiha.}}"
          ],
          "correct": 2,
          "explanation": "{{Ingay}} plus {{na}} expresses advice (\"should\"): {{te ingay na doxo un kurto hikaye moy din}} advises Johan to read a short story every day to learn well, rather than requiring every book or claiming he cannot read.",
          "passage": "Johan jale xoru na xwexi Globasa. Musa loga tas Johan ki te ingay na doxo un kurto hikaye moy din. Johan vole na bon pala Globasa xafe un nyan."
        },
        {
          "id": "bas-infinitive-5",
          "type": "mcq",
          "prompt": "What is the most likely next step for Sam and Nini?",
          "options": [
            "{{Nini xa peti tas Sam na alim te, koski Nini no abil na koki supa.}}",
            "{{Sam xa karar na no koki to, koski te no suki na yam taze supa.}}",
            "{{Sam ji Nini no hare watu fe zuhuradin, fe folo ete xa resta.}}",
            "{{Sam xa alim Nini na koki supa in kokikamer fe zuhuradin.}}",
            "{{Sam xa peti tas Nini na sahay te na koki supa fe zuhuradin.}}"
          ],
          "correct": 4,
          "explanation": "Because Sam wants to learn to cook ({{vole na xwexi na koki}}) but cannot cook well yet ({{no abil na bon koki to nun}}), asking the good cook Nini for help on Friday ({{peti tas Nini na sahay te na koki supa}}) is the only natural continuation.",
          "passage": "Sam vole na xwexi na koki taze supa, mas te no abil na bon koki to nun. Nini sen bon kokiyen, ji te hare watu fe zuhuradin."
        },
        {
          "id": "bas-infinitive-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I like to sing.",
          "answer": "Mi suki na lala.",
          "accept": [],
          "explanation": "{{Na lala}} is the infinitive complement of {{suki}}."
        },
        {
          "id": "bas-infinitive-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We must go to school.",
          "answer": "Imi musi na idi cel eskol.",
          "accept": [],
          "explanation": "{{Musi}} + {{na idi}}; {{cel}} marks the destination."
        },
        {
          "id": "bas-infinitive-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi no abil na danse, mas mi vole na xwexi}}.",
          "answer": "I cannot dance, but I want to learn.",
          "accept": [],
          "explanation": "{{No abil na}} = cannot; {{vole na xwexi}} = want to learn."
        },
        {
          "id": "bas-infinitive-9",
          "type": "fill",
          "prompt": "Mi suki ___ ___.",
          "blanks": [
            {
              "answer": "na",
              "accept": []
            },
            {
              "answer": "lala",
              "accept": []
            }
          ],
          "explanation": "The infinitive complement is {{na}} + verb: {{na lala}}.",
          "gloss": "I like to sing."
        },
        {
          "id": "bas-infinitive-10",
          "type": "fill",
          "prompt": "Imi musi ___ idi cel eskol.",
          "blanks": [
            {
              "answer": "na",
              "accept": []
            }
          ],
          "explanation": "{{Musi}} is followed by {{na}} + verb.",
          "gloss": "We must go to school."
        }
      ]
    },
    {
      "id": "bas-imperative",
      "area": "foundations",
      "title": "Imperative and jussive",
      "blurb": "{{Am}} marks commands, exhortations, and mandative subjunctive clauses.",
      "refs": [
        "Grammar pp. 60–61",
        "Lesson 17"
      ],
      "notes": [
        "{{Am}} + verb gives a command: {{Am yam}}! = Eat!",
        "The subject pronoun may be omitted for commands; {{Imi am yam}}! = Let's eat!",
        "Negative command: {{Am no}} + verb.",
        "With {{kam, am}} makes polite requests: {{Kam yu am sahay mi}}? = Could you help me?"
      ],
      "examples": [
        [
          "Am klosi janela.",
          "Close the window."
        ],
        [
          "Am no wanji misu kitabu.",
          "Don't forget my book."
        ],
        [
          "Kam yu am sahay mi?",
          "Could you help me?"
        ]
      ],
      "exercises": [
        {
          "id": "bas-imperative-1",
          "type": "mcq",
          "prompt": "What is Beni telling Lena to do?",
          "options": [
            "{{Beni vole ki Lena am resta in estodom ji intizar alo bus.}}",
            "{{Beni loga ki ete am no inidi bus, koski to sen godomo dyer.}}",
            "{{Beni swal ku kam Lena abil na awidi cel baytu fe axam.}}",
            "{{Beni vole ki Lena am velosi pawbu cel bus nun.}}",
            "{{Beni loga tas Lena ki te ingay na idi cel baytu velosi.}}"
          ],
          "correct": 3,
          "explanation": "The command {{Am pawbu!}} uses {{am}} before the verb to urge Lena to run quickly toward the bus right now ({{am velosi pawbu cel bus}}) before it departs, instead of staying behind at the stop.",
          "passage": "Beni ji Lena oko bus in dolo, ji to jaxa awidi. Beni loga tas Lena: \"Am pawbu! Eger imi no pawbu, imi xa resta in estodom.\""
        },
        {
          "id": "bas-imperative-2",
          "type": "mcq",
          "prompt": "Which suggestion from Ana invites both of them to eat together?",
          "options": [
            "{{Imi am idi cel restoran ner fe parke cel na yam midiyam!}}",
            "{{Am idi cel restoran solo, koski mi no sen yamkal nundin.}}",
            "{{Am no yam nundin, mas am intizar axam in yusu baytu.}}",
            "{{Mi xa idi cel bazar sol cel na kari pingo tas misu famil.}}",
            "{{Kam yu am gibe tas mi kufi roti ji fruta in kokikamer?}}"
          ],
          "correct": 0,
          "explanation": "{{Imi am}} expresses a joint exhortation (\"Let's ...\"), matching the question about what both Oliver and Ana should do. The other replies use a solo command ({{am}}), a negative command ({{am no}}), a solo plan ({{mi xa}}), or a polite request ({{kam yu am}}).",
          "passage": "Oliver sen yamkal, ji Ana pia le no yam fe soba. Oliver: \"Ana, imi no hare kufi yam in baytu. Imi ingay na fale keto?\" — Ana: \"___\""
        },
        {
          "id": "bas-imperative-3",
          "type": "mcq",
          "prompt": "What does Omar tell Sam about the drinks?",
          "options": [
            "{{Omar vole ki Sam am glu lama jusu ji am no glu taze sui.}}",
            "{{Sam am no glu lama jusu, mas te ingay na glu taze sui.}}",
            "{{Omar loga ki jusu sen daymo taze, fe folo Sam am glu to.}}",
            "{{Sam loga tas Omar ki te am no glu sui in den botela.}}",
            "{{Omar vole ki Sam am kari neo jusu in bazar fe soba.}}"
          ],
          "correct": 1,
          "explanation": "{{Am no glu den jusu}} is a negative command forbidding Sam from drinking the old juice, while {{Am glu taze sui}} tells him to drink fresh water instead.",
          "passage": "Omar oko lama jusu per mesa in kokikamer. Te loga tas Sam: \"Am no glu den jusu, koski to no sen taze! Am glu taze sui in botela.\""
        },
        {
          "id": "bas-imperative-4",
          "type": "mcq",
          "prompt": "What is Bela asking Musa to do?",
          "options": [
            "{{Bela loga ki Musa am no harka sanduku ner fe dwer.}}",
            "{{Musa swal ku kam Bela abil na porta sanduku tas te.}}",
            "{{Bela loga tas Musa ki te am awidi ex baytu velosi.}}",
            "{{Bela swal ku kam dwer sen klosido, koski te no oko to.}}",
            "{{Bela vole ki Musa am porta wazenpul sanduku ton te.}}"
          ],
          "correct": 4,
          "explanation": "{{Kam yu am sahay mi ...?}} pairs {{kam}} with {{am}} to form a polite request (\"Could you help me ...?\"). Bela is asking Musa to help carry the heavy boxes together with her.",
          "passage": "Bela hare dua day wazenpul sanduku, ji te no abil na porta oto solo. Te oko Musa ner fe dwer ji te swal: \"Kam yu am sahay mi cel na porta hin sanduku?\""
        },
        {
          "id": "bas-imperative-5",
          "type": "mcq",
          "prompt": "What will Johan most likely do next?",
          "options": [
            "{{Johan xa buka janela ji dwer, koski kamer sen termopul.}}",
            "{{Johan xa klosi dwer, ji te xa no klosi janela.}}",
            "{{Johan xa klosi janela, ji te xa no buka dwer nun.}}",
            "{{Johan xa awidi ex baytu ji te xa no klosi janela.}}",
            "{{Johan xa buka dwer velosi, koski barix jaxa fini.}}"
          ],
          "correct": 2,
          "explanation": "Tim gives two instructions: {{Am klosi janela}} (close the window) and {{am no buka dwer}} (do not open the door). Because Johan understands the cold wind and approaching rain, he will close the window and not open the door.",
          "passage": "Bardipul vento ata in kamer, ji barix jaxa xoru. Tim loga tas Johan: \"Am klosi janela, ji am no buka dwer!\" Johan aham seba de Tim."
        },
        {
          "id": "bas-imperative-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Close the window.",
          "answer": "Am klosi janela.",
          "accept": [],
          "explanation": "{{Am}} marks the command; {{klosi}} takes {{janela}} as object."
        },
        {
          "id": "bas-imperative-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Don't forget my card.",
          "answer": "Am no wanji misu karta.",
          "accept": [],
          "explanation": "{{Am}} + {{no}} + verb gives a negative command; {{karta}} is the object."
        },
        {
          "id": "bas-imperative-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi vole ki te am safegi sesu kamer}}.",
          "answer": "I want him to clean his room.",
          "accept": [
            "I want her to clean her room.",
            "I want them to clean their room."
          ],
          "explanation": "{{Ki}} introduces the clause; {{am}} marks the mandative subjunctive; {{sesu}} = his own."
        },
        {
          "id": "bas-imperative-9",
          "type": "fill",
          "prompt": "___ ___ janela.",
          "blanks": [
            {
              "answer": "Am",
              "accept": [
                "am"
              ]
            },
            {
              "answer": "klosi",
              "accept": []
            }
          ],
          "explanation": "{{Am}} marks the imperative; {{klosi}} is the verb and {{janela}} is its object.",
          "gloss": "Close the window."
        },
        {
          "id": "bas-imperative-10",
          "type": "fill",
          "prompt": "Kam yu ___ sahay mi?",
          "blanks": [
            {
              "answer": "am",
              "accept": []
            }
          ],
          "explanation": "{{Am}} follows the subject in a polite request.",
          "gloss": "Could you help me?"
        }
      ]
    },
    {
      "id": "chal-foundations",
      "area": "foundations",
      "title": "Challenge",
      "blurb": "Fe hin darsu, imi xwexi na hesabu xey, na fale multi jumle, ji na pala maxmo bon.",
      "refs": [
        "Grammar pp. 67–68",
        "Grammar pp. 20–22, 48–50"
      ],
      "notes": [
        "Numbers are bare roots placed before the noun: {{dua sanduku}} (two boxes), {{caredes kitabu}} (forty books), {{duades kitabu}} (twenty books). There is no plural ending, so the numeral alone carries the count; {{un}} and {{plu}} are used only when number matters.",
        "Prepositions keep separate jobs: {{cel}} marks a destination, {{tas}} a recipient, {{ton}} company, {{ex}} a source, {{per}} a surface, {{in}} containment, and {{fe}} time or loose location. {{Mi porta to cel eskol}} needs no {{tas}}; {{Mi gibe to tas Ana}} needs no {{cel}}.",
        "{{Max}} and {{min}} compare nouns and verbs ({{te hare max kitabu kom mi}}), while {{maxmo}} and {{minmo}} compare adjectives and adverbs ({{te lala maxmo bon kom mi}}); {{kom}} introduces the standard. Derivation stays regular: {{bukacu}} (become open) and {{bukagi}} (make open) sit beside the prefixes day- and lil- ({{daybaytu}}, {{lilbaytu}}) and the negating nen- ({{nenmuhim}})."
      ],
      "examples": [
        [
          "Ana le porta dua sanduku cel darsukamer ton sesu sodar.",
          "Ana carried two boxes to the classroom with her own sibling."
        ],
        [
          "Dukan de Sam hare min pingo kom dukan de Bela, mas pingo de Sam sen maxmo bon.",
          "Sam's shop has fewer apples than Bela's shop, but Sam's apples are better."
        ]
      ],
      "exercises": [
        {
          "id": "chal-foundations-1",
          "type": "mcq",
          "passage": "Jaledin Ana le awidi ex dukan ton tiga sanduku. Per dolo, te le gibe un sanduku tas Beni ji te le porta dua sanduku cel eskol. Fe axam, Beni le buka sesu sanduku in ogar ji te le ewreka sol kitabu in to.",
          "prompt": "Ana le porta kenumer sanduku cel eskol jaledin, ji kete le ewreka kitabu xafe ki te le buka sanduku?",
          "options": [
            "{{Beni le porta dua sanduku cel eskol, ji Ana le ewreka kitabu in sesu sanduku.}}",
            "{{Ana le gibe dua sanduku tas Beni, ji Beni le ewreka kitabu fe soba in dukan.}}",
            "{{Ana le porta sol dua sanduku cel eskol, ji Beni le ewreka kitabu in sesu sanduku.}}",
            "{{Ana le porta tiga sanduku cel eskol, ji te le ewreka kitabu in un sanduku.}}",
            "{{Beni le gibe un sanduku tas Ana per dolo, ji te le buka to in darsukamer.}}"
          ],
          "correct": 2,
          "explanation": "{{Porta dua sanduku cel eskol}} keeps the destination with {{cel}}, while {{gibe un sanduku tas Beni}} marks the receiver with {{tas}}. Ana gives one box away and carries the remaining two to school, so the box opened at home and holding only a book must be Beni's: {{sesu sanduku}} is his own box, while {{tesu}} would point to someone else's."
        },
        {
          "id": "chal-foundations-2",
          "type": "mcq",
          "passage": "Misu darsukamer hare caredes kitabu. Darsukamer de Bela hare max kitabu kom misu to, ji darsukamer de Sam hare min kitabu kom misu to: sol duades. Tim le loga ki te vole na hare sama numer fe kitabu kom darsukamer de Bela.",
          "prompt": "Keto sen sati tem kitabu in darsukamer de Sam?",
          "options": [
            "{{Darsukamer de Sam hare max kitabu kom darsukamer de Bela, mas min kom misu to.}}",
            "{{Moy darsukamer hare sama numer fe kitabu, ji den numer sen duades.}}",
            "{{Darsukamer de Bela hare min kitabu kom darsukamer de Sam, mas max kom misu to.}}",
            "{{Misu darsukamer hare duades kitabu, ji darsukamer de Sam hare caredes.}}",
            "{{Kitabu in darsukamer de Sam sen min kom misu caredes kitabu.}}"
          ],
          "correct": 4,
          "explanation": "{{Min ... kom}} compares two nouns: twenty ({{duades}}) is fewer than forty ({{caredes}}), so Sam's classroom sits below the speaker's. Bela's classroom is the one above forty, which makes the reversed {{max}} and the swapped {{duades}}/{{caredes}} pair in the other options false. A noun head like {{kitabu}} takes {{min}}, not {{minmo}}."
        },
        {
          "id": "chal-foundations-3",
          "type": "mcq",
          "passage": "Fe soba, janela de kokikamer le awtobukacu. Bardipul vento le ata in kamer, ji Bela le klosi janela fori koski te le hisi bardipul. Matre de Bela le loga: \"Am buka to dur lima minuto.\" Xafe ki Bela le fale to, janela le haji sen bukado, mas kamer le resta bardipul.",
          "prompt": "Keseba Bela le klosi janela de kokikamer, ji keto le sen sati xafe lima minuto?",
          "options": [
            "{{Te le klosi to koski te le hisi bardipul, ji xafe ki te le ribuka to, kamer le resta bardipul.}}",
            "{{Te le klosi to koski termo le sen day in kamer, ji xafe to bardipul vento le awidi ex kamer.}}",
            "{{Janela le awtobukacu lefe ki Bela le klosi to, ji matre le no loga he ban lexi tem to.}}",
            "{{Matre de Bela le klosi janela, ji Bela le loga ki te am buka to dur lima minuto.}}",
            "{{Bela le buka janela koski te le hisi bardipul, ji te le no klosi to xafe to.}}"
          ],
          "correct": 0,
          "explanation": "{{Awtobukacu}} combines awto- ('by itself') with the -cu suffix ('become') to report the window opening on its own; {{bebuka}} would be a passive event ('be opened' by someone), not a state. {{Koski te le hisi bardipul}} supplies Bela's reason for closing it, the mother's {{Am buka to dur lima minuto}} is an imperative plus a duration, and {{haji sen bukado}} / {{resta bardipul}} express the resulting states with the adjective {{bardipul}}."
        },
        {
          "id": "chal-foundations-4",
          "type": "mcq",
          "passage": "Jaxadin sen xencudin de Nini. Te le invita lima doste cel ogar fe satu care, ji te vole na gibe tas ete cay ton roti ji pingo. Mas te hare sol dua pingo in kamer. Fori, te le irsal mesaje tas Beni.",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem xencudin de Nini?",
          "options": [
            "{{Nini xa fini total cay lefe ki doste xa ata, ji te no haja pingo.}}",
            "{{Doste xa ata fe satu lima, fe folo Nini hare multi watu.}}",
            "{{Nini le no invita doste koski te hare sol dua pingo in kamer.}}",
            "{{Beni xa porta max kom dua pingo, celki Nini abil na gibe pingo tas moy doste.}}",
            "{{Beni le koki supa tas Nini fe soba, mas te le no yam to.}}"
          ],
          "correct": 3,
          "explanation": "{{Na gibe tas ete}} is the infinitive ({{na}} + verb) with the recipient in {{tas}}, and it is what Nini plans at {{satu care}}. With only {{dua pingo}} for {{lima}} friends she is short of fruit, so asking Beni for more than two apples ({{max kom dua pingo}}) is the only continuation that follows; {{celki}} adds the purpose 'so that'."
        },
        {
          "id": "chal-foundations-5",
          "type": "mcq",
          "passage": "Sam ergo in lil dukan per dolo de misu baytu. Te sen maxmo juni kom Johan, mas te fale day ergo moy din. Paya de Sam sen min kom paya de Johan, fe hataya ki te ergo max satu. Kos to, Sam le karar na xwexi neo profesi fe axam.",
          "prompt": "Keseba Sam le karar na xwexi neo profesi fe axam?",
          "options": [
            "{{Te sen maxmo lao kom Johan, fe folo te haja na resta in dukan dur total din.}}",
            "{{Te cudu min pesa kom Johan fe hataya ki te fale max ergo, fe folo te vole neo profesi.}}",
            "{{Dukan xa klosi, ji Sam no hare ergo xafe axam, fe folo te hare multi watu.}}",
            "{{Sam le karar na awidi ex dukan koski te le suki na ergo dur axam ton Johan.}}",
            "{{Paya in dukan de Sam le sen maxmo day kom paya in alo dukan, fe folo te le resta dur lungo watu.}}"
          ],
          "correct": 1,
          "explanation": "{{Fe hataya ki}} concedes ('although') and {{kos to}} draws the conclusion: Sam works more hours ({{max satu}}) for less money ({{min ... kom}}), so he decides to learn a new profession. Note that {{ergo}} changes class by position: {{te ergo}} is the verb 'he works', {{day ergo}} is the noun 'hard work'."
        },
        {
          "id": "chal-foundations-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Bela carried two boxes from the shop to our classroom, and she put three books on the teacher's table.",
          "answer": "Bela le porta dua sanduku ex dukan cel imisu darsukamer, ji te le plasi tiga kitabu per mesa de alimyen.",
          "accept": [],
          "explanation": "{{Ex}} marks the source and {{cel}} the destination, so one clause can travel from {{dukan}} to {{darsukamer}}; {{per mesa}} sets the books on a surface. Repeating {{te}} after {{ji}} keeps the second verb's subject from drifting to the boxes ({{ji le plasi}} would also work)."
        },
        {
          "id": "chal-foundations-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My sibling is two years younger than I am, but sings better than I do.",
          "answer": "Misu sodar sen dua nyan maxmo juni kom mi, mas te lala maxmo bon kom mi.",
          "accept": [],
          "explanation": "{{Juni}} and {{bon}} are adjectives/adverbs, so the comparison uses {{maxmo ... kom}}; {{dua nyan}} supplies the number and {{sen}} is obligatory before the adjective predicate. A noun comparison would instead take bare {{max}}/{{min}}."
        },
        {
          "id": "chal-foundations-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Lefe ki imi le xoru darsu, alimyen le loga ki imi musi na fale max ergo in min watu.}}",
          "answer": "Before we started the lesson, the teacher said that we must do more work in less time.",
          "accept": [
            "Before we started the lesson, the teacher said we had to do more work in less time.",
            "Before we started the lesson, the teacher said that we had to do more work in less time."
          ],
          "explanation": "{{Lefe ki}} places the starting of the lesson before the teacher's statement, {{ki}} opens the reported clause, and {{max ergo}} / {{min watu}} compare the nouns {{ergo}} and {{watu}} inside prepositional phrases."
        },
        {
          "id": "chal-foundations-9",
          "type": "fill",
          "prompt": "Misu kamer hare ___ kursi kom yusu kamer, ji yusu kamer hare ___ kursi kom misu to.",
          "blanks": [
            {
              "answer": "min",
              "accept": []
            },
            {
              "answer": "max",
              "accept": []
            }
          ],
          "gloss": "My room has fewer chairs than your room, and your room has more chairs than mine.",
          "explanation": "{{Kursi}} is a noun, so quantity is compared with bare {{min ... kom}} and {{max ... kom}}; {{minmo}} or {{maxmo}} would be required only before an adjective or adverb such as {{day}}."
        },
        {
          "id": "chal-foundations-10",
          "type": "fill",
          "prompt": "Am porta dua sanduku ___ darsukamer de Bela, ji am gibe un kitabu ___ moy nini in to.",
          "blanks": [
            {
              "answer": "cel",
              "accept": []
            },
            {
              "answer": "tas",
              "accept": []
            }
          ],
          "gloss": "Carry two boxes to Bela's classroom, and give one book to every child in it.",
          "explanation": "{{Am}} opens each imperative verb, {{cel}} marks where {{porta}} goes, and {{tas}} marks who receives the book from {{gibe}}; the pronoun {{to}} refers back to the classroom."
        }
      ]
    },
    {
      "id": "wc-noun-verb",
      "area": "word-classes",
      "title": "Noun-verb words",
      "blurb": "Many Globasa words are both nouns and verbs without changing form. Context decides the role.",
      "refs": [
        "Grammar p. 97",
        "Lessons 2–4"
      ],
      "notes": [
        "A dictionary class of b means noun/verb: the same word can name a thing or an action.",
        "There is no conjugation and no article, so word order and the object decide the role.",
        "A word before {{sen}} is normally a noun phrase; a word after a subject is normally the predicate verb."
      ],
      "examples": [
        [
          "Mi le doxo lungo kitabu.",
          "I read a long book."
        ],
        [
          "Doxo sen bon.",
          "Reading is good."
        ],
        [
          "Yam sen bon, mas mi no vole na yam nun.",
          "The food is good, but I don't want to eat now."
        ]
      ],
      "exercises": [
        {
          "id": "wc-noun-verb-1",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Ana's questions about his evening?",
          "options": [
            "{{Mi le no doxo fe axam, koski mi le koki risi tas misu doste.}}",
            "{{Mi xa doxo kurto kitabu fe jaxadin, mas nun mi sen godomo pilodo.}}",
            "{{Si, mi le doxo kurto kitabu, ji doxo lefe somno sen daymo bon.}}",
            "{{No, mi nefra doxo, fe folo mi le lala meli lala ton misu sodar.}}",
            "{{Ana le doxo lungo suratu fe axam, mas mi le idi cel parke ton bwaw.}}"
          ],
          "correct": 2,
          "explanation": "Ana asks what Beni did after dinner and whether he likes reading ({{doxo}}) in the evening. Because Beni just finished a short book ({{le fini kurto kitabu}}), only his reply confirming he read a short book ({{le doxo kurto kitabu}}) and that reading before sleep is good ({{doxo lefe somno sen daymo bon}}) answers both questions.",
          "passage": "Beni le fini kurto kitabu xafe axamyam. Ana swal tas te: \"Beni, yu le fale keto xafe axamyam? Kam yu suki doxo fe axam?\" — Beni: \"___\""
        },
        {
          "id": "wc-noun-verb-2",
          "type": "mcq",
          "prompt": "What is true about the meal Musa cooked in the kitchen?",
          "options": [
            "{{Musa le koki bon yam, mas te no vole na yam nun.}}",
            "{{Yam de Musa le sen bardipul, mas te le yam to.}}",
            "{{Musa le no koki supa, koski te le no sen yampeldo.}}",
            "{{Musa sen daymo yampeldo, fe folo te nun yam risi.}}",
            "{{Musa le koki supa, ji te le daymo velosi yam to.}}"
          ],
          "correct": 0,
          "explanation": "The passage uses {{yam}} both for the meal ({{hin yam sen termopul ji xetocubon}}) and for the action of eating ({{no vole na yam}}). So Musa cooked good food, but does not want to eat now.",
          "passage": "Musa le koki supa ji risi in kokikamer. Hin yam sen termopul ji xetocubon, mas Musa sen daymo pilodo ji te no vole na yam nundin fe axam."
        },
        {
          "id": "wc-noun-verb-3",
          "type": "mcq",
          "prompt": "Why did Sam calm down and fall asleep quickly?",
          "options": [
            "{{Sam le lala sotipul lala tas Lena, fe folo te le rahatu.}}",
            "{{Lena le doxo lungo kitabu, mas Sam le no suki hin kitabu.}}",
            "{{Lala de Lena le sen godomo sotipul, fe folo Sam le wawa.}}",
            "{{Sam le somno velosi, koski te le yam termopul axamyam.}}",
            "{{Lala de Lena le sen trankwilo ji sotilil, fe folo Sam le somno.}}"
          ],
          "correct": 4,
          "explanation": "Lena sang a soft song ({{le lala sotilil lala}}), and that song ({{hin lala}}) was very calm ({{daymo trankwilo}}). Because of Lena's calm, soft song, Sam calmed down and fell asleep quickly.",
          "passage": "Lefe somno, Lena le lala sotilil lala tas sesu juni mansodar Sam. Hin lala le sen daymo trankwilo, fe folo Sam le trankwilocu ji te le somno velosi."
        },
        {
          "id": "wc-noun-verb-4",
          "type": "mcq",
          "prompt": "What did Oliver and Tom do with the bottles, and what is their plan for tomorrow?",
          "options": [
            "{{Ete le glu moy jusu jaledin, mas ete no hare safe botela.}}",
            "{{Ete le woxa des botela, ji jaxadin ete xa botela jusu de pingo.}}",
            "{{Ete le posxuli des botela, ji jaxadin ete xa kari neo botela.}}",
            "{{Ete le maydo moy botela in bazar, mas ete le no woxa den botela.}}",
            "{{Ete le botela jusu de pingo jaledin, mas ete xa resta in baytu.}}"
          ],
          "correct": 1,
          "explanation": "In the passage, {{botela}} names the containers they washed ({{des safe botela}}) and later names the action of bottling more apple juice tomorrow ({{xa botela max jusu de pingo}}).",
          "passage": "Oliver le sahay Tom in dukan. Ete le woxa des safe botela ji le plasi taze jusu in den botela. Fe jaxadin, ete xa botela max jusu de pingo."
        },
        {
          "id": "wc-noun-verb-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Bela's Saturday?",
          "options": [
            "{{Bela xa resta in baytu, koski te nefra danse ji sotipul musika.}}",
            "{{Danse xa okur fe lunadin, fe folo Bela xa no idi cel parke.}}",
            "{{Bela xa idi cel bahari na suyon, koski te le wanji den danse.}}",
            "{{Fe xanidin, Bela xa idi cel parke na danse ton sesu doste.}}",
            "{{Doste de Bela le no invita te, fe folo Bela xa doxo solo.}}"
          ],
          "correct": 3,
          "explanation": "Bela enjoys dancing ({{suki na danse}}), practiced all week for the big dance event ({{day danse in parke}}), and was invited by her friend. Going to the park on Saturday to dance with her friend ({{na danse ton sesu doste}}) is the only logical continuation.",
          "passage": "Bela multi suki na danse ton doste. Fe xanidin, hay day danse in parke ner fe baytu de Bela. Doste de Bela le invita te, ji Bela le abyasa to dur total safta."
        },
        {
          "id": "wc-noun-verb-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The children read the new newspaper.",
          "answer": "Nini doxo neo gazeta.",
          "accept": [],
          "explanation": "{{Doxo}} is the verb; {{neo gazeta}} is its object."
        },
        {
          "id": "wc-noun-verb-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Food is good, but work is hard.",
          "answer": "Yam sen bon, mas ergo sen katina.",
          "accept": [],
          "explanation": "{{Yam}} and {{ergo}} are b words used here as nouns; both need the copula {{sen}} before an adjective."
        },
        {
          "id": "wc-noun-verb-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu lala sen bon, mas misu ergo no sen asan}}.",
          "answer": "My song is good, but my work is not easy.",
          "accept": [
            "My song is good, but my work isn't easy."
          ],
          "explanation": "{{Lala}} is a noun here ('song'), {{ergo}} is a noun ('work'), and {{no}} negates the copula."
        },
        {
          "id": "wc-noun-verb-9",
          "type": "fill",
          "prompt": "___ sen bon, mas ___ no sen asan.",
          "blanks": [
            {
              "answer": "{pair:g}",
              "accept": []
            },
            {
              "answer": "{pair:g2}",
              "accept": []
            }
          ],
          "explanation": "{{Yam}} and {{ergo}} are b words used as nouns; both are subjects of {{sen}}.",
          "gloss": "{pair:e} is good, but {pair:e2} is not easy.",
          "dyn": {
            "slots": {
              "pair": [
                {
                  "e": "Food",
                  "g": "Yam",
                  "e2": "work",
                  "g2": "ergo"
                },
                {
                  "e": "Water",
                  "g": "Sui",
                  "e2": "play",
                  "g2": "yuxi"
                },
                {
                  "e": "Music",
                  "g": "Musika",
                  "e2": "study",
                  "g2": "xwexi"
                }
              ]
            }
          }
        },
        {
          "id": "wc-noun-verb-10",
          "type": "fill",
          "prompt": "Nini le ___ lungo gazeta.",
          "blanks": [
            {
              "answer": "doxo",
              "accept": []
            }
          ],
          "explanation": "{{Doxo}} is the verb; {{lungo gazeta}} is its object.",
          "gloss": "The children read a long newspaper."
        }
      ]
    },
    {
      "id": "wc-adjective-adverb",
      "area": "word-classes",
      "title": "Adjectives vs. adverbs",
      "blurb": "Adjectives sit before nouns; adverbs modify verbs, adjectives, or other adverbs.",
      "refs": [
        "Grammar pp. 12–15, 66–67",
        "Lessons 13–15"
      ],
      "notes": [
        "An adjective precedes the noun it modifies: {{meli kamisa}} = beautiful shirt.",
        "An adverb typically precedes the verb, or follows the verb when there is no object.",
        "The suffix {{-mo}} turns an adjective into an adverb modifier: {{daymo day}} = very big; {{perfetomo syahe}} = perfectly black.",
        "The class t covers adjective/adverb words; the class m covers pure adverbs such as {{pimpan}} (often)."
      ],
      "examples": [
        [
          "Daymo lao alimyen doxo neo kitabu.",
          "The very old teacher reads a new book."
        ],
        [
          "Te lala meli ji danse bon.",
          "She sings beautifully and dances well."
        ],
        [
          "Femyen pimpan doxo in kokikamer.",
          "The woman often reads in the kitchen."
        ]
      ],
      "exercises": [
        {
          "id": "wc-adjective-adverb-1",
          "type": "mcq",
          "prompt": "What is true about Nini and the shirt Johan gave her?",
          "options": [
            "{{Nini le kari meli kamisa tas Johan, mas te le lala bur.}}",
            "{{Johan le gibe colo kamisa tas Nini, ji Johan le lala meli.}}",
            "{{Nini le no labas kamisa de Johan, mas te le danse bon.}}",
            "{{Kamisa de Nini le sen meli, mas tesu lala le sen daymo bur.}}",
            "{{Kamisa le sen meli, ji Nini le lala fe meli maner tas moyte.}}"
          ],
          "correct": 4,
          "explanation": "The passage uses {{meli}} before a noun to describe the shirt ({{meli blue kamisa}}) and after the verb to describe how Nini sang ({{le lala meli}}). That matches both the shirt being pretty and Nini singing in a beautiful way ({{lala fe meli maner}}).",
          "passage": "Johan le kari meli blue kamisa ji te le gibe to tas Nini. Fe xencudin de Nini, Nini le labas den kamisa ji te le lala meli tas moy doste."
        },
        {
          "id": "wc-adjective-adverb-2",
          "type": "mcq",
          "prompt": "Which statement accurately describes Tim and his bicycle today?",
          "options": [
            "{{Duacalun de Tim sen velosi, mas te moywatu hanman yonidi to.}}",
            "{{Omar le yonidi hanman duacalun de Tim tras dolo ner fe eskol.}}",
            "{{Duacalun de Tim sen hanman, mas nundin Tim le harka velosi.}}",
            "{{Tim le no sen dyer nundin, fe folo te le harka daymo hanman.}}",
            "{{Tim hare neo mobil, mas te le karar na hanman idi cel eskol.}}"
          ],
          "correct": 2,
          "explanation": "{{Hanman}} sits before {{duacalun}} to describe a slow bicycle, while {{velosi}} modifies {{yonidi}} (before the verb with object {{to}}) and {{harka}} (after the verb without an object). Thus Tim's bike is slow, yet he moved quickly today.",
          "passage": "Tim hare hanman duacalun, mas eger te sen dyer, te velosi yonidi to. Nundin, Omar le oko Tim ner fe eskol, ji Tim le harka velosi tras dolo."
        },
        {
          "id": "wc-adjective-adverb-3",
          "type": "mcq",
          "prompt": "Why did Ana give Lena a scarf before walking to the market?",
          "options": [
            "{{Klima sen daymo bardipul, ji kotu de Lena no sen kufimo mote.}}",
            "{{Ex baytu klima sen godomo termopul, fe folo Lena nefra kotu.}}",
            "{{Lena le gibe daymo mote gardankumax tas Ana koski Ana sen bardipul.}}",
            "{{Bazar sen daymo ner fe baytu, mas Ana no vole na idi ton Lena.}}",
            "{{Lena xa yonidi mobil cel bazar, fe folo te no musi na labas kotu.}}"
          ],
          "correct": 0,
          "explanation": "{{Daymo}} intensifies both adjectives: the weather is very cold ({{daymo bardipul}}) and Ana gives a very thick scarf ({{daymo mote gardankumax}}). That is because Lena's coat is thin and not thick enough ({{no sen kufimo mote}}) for the cold walk.",
          "passage": "Ex baytu, klima sen daymo bardipul ji ventopul, mas Lena hare sol dambo kotu. Te vole na idi teli cel bazar ton Ana, fe folo Ana gibe daymo mote gardankumax tas Lena."
        },
        {
          "id": "wc-adjective-adverb-4",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Sam's question about evening meals?",
          "options": [
            "{{Mi nilwatu koki risi, koski mi no suki na koki yam in kokikamer.}}",
            "{{Mi pimpan koki risi in restoran, mas mi no idi cel bazar.}}",
            "{{Sam, yu pimpan koki supa in baytu, mas mi no suki supa.}}",
            "{{No, mi nadir yam in restoran; mi pimpan koki risi in baytu.}}",
            "{{Si, mi le kari neo kitabu in kitabudom, mas mi no yam denloka.}}"
          ],
          "correct": 3,
          "explanation": "Sam notes that Beni often cooks rice at home ({{pimpan koki risi in baytu}}) and asks whether he also goes to restaurants often. Replying that he rarely eats at a restaurant and often cooks at home ({{nadir yam in restoran; mi pimpan koki risi in baytu}}) is the only consistent answer.",
          "passage": "Sam: \"Beni, yu le loga ki yu pimpan koki risi in baytu. Kam yu pimpan idi pia cel restoran?\" — Beni: \"___\""
        },
        {
          "id": "wc-adjective-adverb-5",
          "type": "mcq",
          "prompt": "Which statement best matches how Tom works at the library?",
          "options": [
            "{{Kamer sen daymo sotipul, mas Tom velosi ji bur eskri darsu.}}",
            "{{Kamer no hare multi bursoti, ji Tom bon fini sesu ogarkadya.}}",
            "{{Tom ore sotipul musika dur xwexi, koski to sahay te.}}",
            "{{Tom hanman eskri darsu in baytu, mas te no fini ogarkadya.}}",
            "{{Kitabudom sen daymo sotikal, mas Tom no suki na xwexi denloka.}}"
          ],
          "correct": 1,
          "explanation": "{{Sotikal}} describes a room with little noise ({{no hare multi bursoti}}), which fits why Tom avoids loud music that bothers him ({{lawfen te}}). The adverbs {{hanman}}, {{juipul}}, and {{bon}} show that he writes carefully and finishes his homework well.",
          "passage": "Tom xwexi Globasa in daymo sotikal kamer in kitabudom, koski bursoti de musika lawfen te. Denloka, Tom hanman ji juipul eskri darsu, ji te bon fini sesu lungo ogarkadya."
        },
        {
          "id": "wc-adjective-adverb-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The very old teacher reads a new book.",
          "answer": "Daymo lao alimyen doxo neo kitabu.",
          "accept": [
            "Daymo lama alimyen doxo neo kitabu."
          ],
          "explanation": "{{Daymo}} modifies {{lao}}; both precede {{alimyen}}. {{Neo kitabu}} is the object."
        },
        {
          "id": "wc-adjective-adverb-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She sings beautifully and dances well.",
          "answer": "Te lala meli ji danse bon.",
          "accept": [],
          "explanation": "With no object, the adverbs follow the verbs. {{Ji}} joins the two predicates."
        },
        {
          "id": "wc-adjective-adverb-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu lil sodar pimpan yuxi in day parke}}.",
          "answer": "My little sibling often plays in the big park.",
          "accept": [
            "My little brother often plays in the big park.",
            "My little sister often plays in the big park."
          ],
          "explanation": "{{Pimpan}} is an adverb of frequency; {{lil}} and {{day}} are adjectives before their nouns."
        },
        {
          "id": "wc-adjective-adverb-9",
          "type": "fill",
          "prompt": "Hinto sen ___ kamisa.",
          "blanks": [
            {
              "answer": "meli",
              "accept": []
            }
          ],
          "explanation": "The adjective {{meli}} precedes the noun {{kamisa}}; {{sen}} is the copula.",
          "gloss": "This is a beautiful shirt."
        },
        {
          "id": "wc-adjective-adverb-10",
          "type": "fill",
          "prompt": "Te le kari ___ day baytu.",
          "blanks": [
            {
              "answer": "daymo",
              "accept": []
            }
          ],
          "explanation": "{{Daymo}} modifies the adjective day, yielding 'a very big house'.",
          "gloss": "He bought a very big house."
        }
      ]
    },
    {
      "id": "wc-transitive",
      "area": "word-classes",
      "title": "Transitive verbs",
      "blurb": "Transitive verbs take a direct object. Some often omit it; echo-object verbs repeat their own noun.",
      "refs": [
        "Grammar pp. 16–17",
        "Lesson 11"
      ],
      "notes": [
        "Class b.oj marks a transitive verb: {{gibe}} (give), {{kari}} (buy), {{bujo}} (catch).",
        "The direct object follows the verb without a preposition: {{Mi bujo myaw}}.",
        "An indirect object uses {{tas}}: {{Mi gibe kitabu tas te}}.",
        "Echo-object verbs (b.oj.ru) often omit their object or repeat it: {{Mi le somno lungo somno}}."
      ],
      "examples": [
        [
          "Alimyen le gibe neo kitabu tas estudiyen.",
          "The teacher gave the new book to the student."
        ],
        [
          "Bwaw bujo lil mahi.",
          "The dog is catching a small fish."
        ],
        [
          "Mi le somno lungo somno.",
          "I slept a long sleep."
        ]
      ],
      "exercises": [
        {
          "id": "wc-transitive-1",
          "type": "mcq",
          "prompt": "Which statement about the book and bread Musa bought is true?",
          "options": [
            "{{Bela le taslum neo kitabu, ji Musa le porta termopul roti.}}",
            "{{Bela le gibe neo kitabu tas Musa, ji Musa le maydo roti.}}",
            "{{Musa le gibe termopul roti tas Bela, ji te le porta kitabu.}}",
            "{{Musa le maydo roti ji kitabu in bazar, mas te le no kari den xey.}}",
            "{{Bela le kari termopul roti in bazar, ji te le gibe to tas Musa.}}"
          ],
          "correct": 0,
          "explanation": "{{Gibe}} marks what moves ({{kitabu}}) and {{tas}} marks the receiver ({{Bela}}). So Bela received the new book ({{taslum neo kitabu}}), while Musa carried the warm bread home.",
          "passage": "Jaledin, Musa le kari termopul roti ji neo kitabu in bazar. Te le gibe kitabu tas Bela kom hadya, ji te le porta roti cel baytu."
        },
        {
          "id": "wc-transitive-2",
          "type": "mcq",
          "prompt": "Which reply from Oliver directly answers Ana's question?",
          "options": [
            "{{Mi le maydo multi ovo ji milko in bazar, mas mi no hare bao.}}",
            "{{Mi le koki axamyam jaledin, fe folo yu no musi na koki to nundin.}}",
            "{{No, mi le no idi cel dukan, koski mi le xorwala misu bao.}}",
            "{{Mi le kari ovo, milko, ji taze pingo in dukan cel soba.}}",
            "{{Ana, yu le maydo keto in dukan fe xanidin ton yusu doste?}}"
          ],
          "correct": 3,
          "explanation": "Ana asks what Oliver bought ({{yu le kari keto}}), using {{kari}} with {{keto}} as its direct object. Only Oliver's answer listing what he purchased ({{le kari ovo, milko, ji taze pingo}}) replies directly.",
          "passage": "Oliver ata cel baytu ton day bao. Ana swal tas te: \"Oliver, yu le kari keto in dukan cel sobayam fe jaxadin?\" — Oliver: \"___\""
        },
        {
          "id": "wc-transitive-3",
          "type": "mcq",
          "prompt": "What happened to the red ball Johan threw in the yard?",
          "options": [
            "{{Tim le bujo roso bol, fe folo bwaw le no pawbu tras patyo.}}",
            "{{Bwaw de Tim le bujo roso bol ji le gibe to tas Johan.}}",
            "{{Johan le jeti bol per bagor, fe folo bwaw le xorwala to.}}",
            "{{Bwaw le bujo bol, mas te le no preporta to tas Johan.}}",
            "{{Johan le gibe yam tas bwaw de Tim, mas te le no jeti bol.}}"
          ],
          "correct": 1,
          "explanation": "{{Bujo}} names the catching action with direct object {{bol}}, and {{preporta}} shows the dog bringing {{to}} back to Johan ({{tas Johan}}). So Tim's dog caught the red ball and gave it back to Johan.",
          "passage": "Johan le jeti roso bol tras patyo cel bwaw de Tim. Bwaw le pawbu daymo velosi; te le bujo bol leki bol le preata cel bagor, ji te le preporta to tas Johan."
        },
        {
          "id": "wc-transitive-4",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Omar in the morning?",
          "options": [
            "{{Fe soba, Omar le no somno bon, fe folo te haji sen pilodo.}}",
            "{{Omar le ergo in patyo dur total noce, ji te le no yam axamyam.}}",
            "{{Nini le somno lungo somno, mas Omar le resta in patyo.}}",
            "{{Omar le wanji na idi cel bistar, fe folo te sen hazuni.}}",
            "{{Fe soba, Omar sen energipul ji jumbi na sahay Nini nundin.}}"
          ],
          "correct": 4,
          "explanation": "The echo-object phrase {{somno lungo somno}} shows that Omar slept a long sleep until morning after a tiring day. Feeling energetic and ready to help Nini ({{energipul ji jumbi na sahay Nini}}) is the only natural continuation.",
          "passage": "Jaledin, Omar le ergo dur total din in patyo ji te le sencu daymo pilodo. Xafe termopul axamyam, te le idi jaldi cel bistar ji te le somno lungo somno finfe soba."
        },
        {
          "id": "wc-transitive-5",
          "type": "mcq",
          "prompt": "What happened to the two fish Beni caught at the sea?",
          "options": [
            "{{Jara le bujo dua mahi, ji te le gibe un mahi tas Lena.}}",
            "{{Lena le gibe moydua mahi tas jara, fe folo ete no yam mahi.}}",
            "{{Jara le taslum maxmo lil mahi, ji Lena le hifazi alo mahi.}}",
            "{{Beni le kari dua mahi in bazar, mas te le xorwala un mahi.}}",
            "{{Beni le gibe maxmo day mahi tas jara, ji te le hifazi lil mahi.}}"
          ],
          "correct": 2,
          "explanation": "{{Beni le bujo dua day mahi}} tells us Beni caught two fish, and {{gibe ... tas jara}} shows the neighbor received the smaller one. Because {{hifazi}} means keep or save, Lena kept the other, bigger fish for dinner.",
          "passage": "Fe soba, Lena le idi cel bahari ton sesu mansodar Beni. Beni le bujo dua day mahi, mas Lena le gibe maxmo lil mahi tas jara ji ete le hifazi maxmo day mahi cel axamyam."
        },
        {
          "id": "wc-transitive-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The teacher gave the new card to the student.",
          "answer": "Alimyen le gibe neo karta tas estudiyen.",
          "accept": [],
          "explanation": "{{Gibe}} takes {{neo karta}} as its direct object; {{tas estudiyen}} is the recipient phrase."
        },
        {
          "id": "wc-transitive-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The dog is catching the small fish.",
          "answer": "Bwaw bujo lil mahi.",
          "accept": [],
          "explanation": "{{Bujo}} is transitive, so {{lil mahi}} follows directly with no preposition."
        },
        {
          "id": "wc-transitive-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le kari dua kitabu ji gibe un kitabu tas misu sodar}}.",
          "answer": "I bought two books and gave one book to my sibling.",
          "accept": [
            "I bought two books and gave one to my sibling.",
            "I bought two books and gave one book to my brother.",
            "I bought two books and gave one book to my sister.",
            "I bought two books and gave one to my brother.",
            "I bought two books and gave one to my sister."
          ],
          "explanation": "{{Kari}} and {{gibe}} are transitive; {{un kitabu}} means \"one book\"; {{tas}} marks the recipient."
        },
        {
          "id": "wc-transitive-9",
          "type": "fill",
          "prompt": "Alimyen le ___ karta tas nini.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "The word {v:g} ('{v:e}') is transitive; {{karta}} is its direct object.",
          "gloss": "The teacher {v:e} a card to the child.",
          "dyn": {
            "slots": {
              "v": [
                [
                  "gave",
                  "gibe"
                ],
                [
                  "sent",
                  "irsal"
                ],
                [
                  "carried",
                  "porta"
                ]
              ]
            }
          }
        },
        {
          "id": "wc-transitive-10",
          "type": "fill",
          "prompt": "Mi le ___ misu pingo.",
          "blanks": [
            {
              "answer": "yam",
              "accept": []
            }
          ],
          "explanation": "{{Yam}} is transitive here, with {{misu pingo}} as its direct object.",
          "gloss": "I ate my apple."
        }
      ]
    },
    {
      "id": "wc-intransitive",
      "area": "word-classes",
      "title": "Intransitive verbs",
      "blurb": "Intransitive verbs do not take a direct object; destinations and locations use prepositions.",
      "refs": [
        "Grammar p. 17",
        "Lessons 4–8"
      ],
      "notes": [
        "Class b.nenoj marks intransitive verbs: {{idi}} (go), {{ata}} (come), {{side}} (sit), {{loka}} (be located).",
        "A destination uses {{cel}}: {{Mi idi cel eskol}}.",
        "A location uses {{in}}, {{fe, per, bax}}, and similar prepositions, never a bare object.",
        "Some intransitives become transitive with {{-gi}}: {{garaku}} → {{garakugi}} (cause to drown/sink)."
      ],
      "examples": [
        [
          "Nini side in kokikamer.",
          "The children are sitting in the kitchen."
        ],
        [
          "Mi le idi cel eskol.",
          "I went to school."
        ],
        [
          "Misu kitabu loka per mesa.",
          "My book is on the table."
        ]
      ],
      "exercises": [
        {
          "id": "wc-intransitive-1",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Ana's question?",
          "options": [
            "{{No, mi le idi cel dukan ton misu doste, ji imi le resta denloka.}}",
            "{{Si, mi le resta in ofisikamer dur hin soba cel na eskri mesaje.}}",
            "{{Si, mi le preata cel dukan, ji fe xafesoba mi le ruata cel ofisikamer.}}",
            "{{No, mi le side in ofisikamer fe soba, koski dukan le sen klosido.}}",
            "{{Si, mi le xorsomno in somnokamer, fe folo mi le no preata cel dukan.}}"
          ],
          "correct": 2,
          "explanation": "Ana asks whether Beni went to the store ({{idi cel dukan}}) because she did not see him in the office. Only the reply confirming that he arrived at the store ({{preata cel dukan}}) and returned to the office ({{ruata cel ofisikamer}}) matches both facts.",
          "passage": "Ana: \"Beni, kam yu le idi cel dukan fe soba? Mi le no oko yu in ofisikamer.\" — Beni: \"___\""
        },
        {
          "id": "wc-intransitive-2",
          "type": "mcq",
          "prompt": "What is true about Oliver's phone?",
          "options": [
            "{{Ciberfon de Oliver loka bax sofa, no per mesa in yamkamer.}}",
            "{{Ciberfon de Tom loka per mesa in yamkamer, ner fe lampu.}}",
            "{{Oliver le ewreka ciberfon de Sam per sofa in somnokamer.}}",
            "{{Ciberfon de Oliver loka supra mesa, teli fe kamer de Tom.}}",
            "{{Sam le plasi ciberfon de Oliver in sanduku bax mesa.}}"
          ],
          "correct": 0,
          "explanation": "The intransitive verb {{loka}} takes prepositional locations rather than a direct object: it is not {{per mesa in yamkamer}}, and Sam found it {{bax sofa}}.",
          "passage": "Ciberfon de Oliver no loka per mesa in yamkamer. Sam le ewreka to bax sofa in kamer de Tom, ner fe lil lampu."
        },
        {
          "id": "wc-intransitive-3",
          "type": "mcq",
          "prompt": "What happened to Musa's toy boat in the park?",
          "options": [
            "{{Lena le garakugi lilnavi de Musa koski te le sen gadibu.}}",
            "{{Musa le garakugi lilnavi de Lena durki hay day barix.}}",
            "{{Lilnavi de Musa le resta per hosu, ji to le no garaku.}}",
            "{{Lena le porta lilnavi de Musa ex hosu lefe barix.}}",
            "{{Lilnavi le garaku in hosu, mas Lena le no kosa to.}}"
          ],
          "correct": 4,
          "explanation": "Intransitive {{garaku}} describes the boat sinking on its own, while causative {{garakugi}} means making something sink. Because {{Lena le no garakugi to}} and rain filled the boat with water, Lena did not cause the sinking.",
          "passage": "In parke, lilnavi de Musa le garaku in hosu. Lena le no garakugi to; le hay day barix dur dua satu, fe folo sui le pulgi to."
        },
        {
          "id": "wc-intransitive-4",
          "type": "mcq",
          "prompt": "What is the most natural next event for Bela and Omar?",
          "options": [
            "{{Bela le ruidi cel baytu lefe satu sabe cel na somno.}}",
            "{{Fe folo, Omar le intizar Bela in trendom finki te le preata.}}",
            "{{Bela le preata cel trendom lefe satu sabe ton Omar.}}",
            "{{Omar le awidi ex trendom fe satu sisa, leki bus le esto.}}",
            "{{Bela le resta in bus dur total din, ji Omar le idi cel eskol.}}"
          ],
          "correct": 1,
          "explanation": "Bela left home ({{xoridi ex baytu}}) to meet with Omar ({{tonata ton Omar}}), but arrived an hour after the bus stopped. Waiting at the station until Bela arrived ({{finki te le preata}}) is the only natural continuation.",
          "passage": "Bela le xoridi ex baytu fe satu sabe cel na tonata ton Omar in trendom. Mas bus le esto in dolo, fe folo Bela le preata xafe un satu."
        },
        {
          "id": "wc-intransitive-5",
          "type": "mcq",
          "prompt": "Where was Nini when Johan found them?",
          "options": [
            "{{Nini le estay ner fe dwer in kokikamer, ton Johan.}}",
            "{{Nini le xorside per sofa in yamkamer dur moy axam.}}",
            "{{Nini le somno per bistar in somnokamer de Johan.}}",
            "{{Nini le xorsomno in somnokamer, bax day mesa.}}",
            "{{Nini le awidi ex baytu cel na side in parke.}}"
          ],
          "correct": 3,
          "explanation": "Each intransitive posture verb pairs with a prepositional location: Nini did not stand {{in kokikamer}} or sit {{per sofa}}, and Johan found them having fallen asleep {{bax day mesa in somnokamer}}.",
          "passage": "Fe axam, Johan le xerca Nini in moy kamer de baytu. Nini le no estay in kokikamer ji le no xorside per sofa. Fe fini, Johan le ewreka Nini: te le xorsomno bax day mesa in somnokamer."
        },
        {
          "id": "wc-intransitive-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The children are sitting in the kitchen.",
          "answer": "Nini side in kokikamer.",
          "accept": [],
          "explanation": "{{Side}} is intransitive; {{in kokikamer}} tells the location."
        },
        {
          "id": "wc-intransitive-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We will go to the city tomorrow.",
          "answer": "Imi xa idi cel xaher jaxadin.",
          "accept": [],
          "explanation": "{{Xa}} marks future; {{cel}} marks destination; {{jaxadin}} means tomorrow."
        },
        {
          "id": "wc-intransitive-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Myaw le side per kursi ji oko piu}}.",
          "answer": "The cat sat on the chair and watched a bird.",
          "accept": [
            "The cat was sitting on the chair and watching a bird.",
            "The cat sat on the chair and looked at a bird."
          ],
          "explanation": "Side is intransitive with {{per kursi}}; {{oko}} is transitive with {{piu}}. The past tense is established by {{le}}."
        },
        {
          "id": "wc-intransitive-9",
          "type": "fill",
          "prompt": "Imi le ___ cel parke.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "Here {v:g} is the intransitive verb '{v:e}'.",
          "gloss": "We {v:e} to the park.",
          "dyn": {
            "slots": {
              "v": [
                [
                  "went",
                  "idi"
                ],
                [
                  "came",
                  "ata"
                ],
                [
                  "returned",
                  "ruidi"
                ]
              ]
            }
          }
        },
        {
          "id": "wc-intransitive-10",
          "type": "fill",
          "prompt": "Bwaw le ___ in lil sanduku.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "The word {v:g} is intransitive and pairs with the location phrase {{in lil sanduku}}.",
          "gloss": "The dog {v:e} in a little box.",
          "dyn": {
            "slots": {
              "v": [
                [
                  "sat",
                  "side"
                ],
                [
                  "stood",
                  "estay"
                ]
              ]
            }
          }
        }
      ]
    },
    {
      "id": "wc-ambitransitive",
      "area": "word-classes",
      "title": "Ambitransitive verbs",
      "blurb": "Patientive ambitransitives can take an object or be used intransitively, often with a change of perspective.",
      "refs": [
        "Grammar pp. 17–19",
        "Grammar p. 97"
      ],
      "notes": [
        "Class b.oro marks patientive ambitransitive verbs; subtypes include feeling ({{hisi}}), state ({{jotay}}), non-agentive, and motion ({{harka}}).",
        "Transitive: {{Filme le interes mi}}. Intransitive: {{Mi interes tem filme}}.",
        "The intransitive meaning can also be expressed with {{sen}} + root-do: {{Mi sen interesdo tem filme}}.",
        "For some verbs the intransitive form uses {{-cu}}: {{Dwer le bukacu}} (the door opened)."
      ],
      "examples": [
        [
          "Filme le interes mi.",
          "The movie interested me."
        ],
        [
          "Mi sen interesdo tem filme.",
          "I am interested in the movie."
        ],
        [
          "Dwer le bukacu.",
          "The door opened."
        ]
      ],
      "exercises": [
        {
          "id": "wc-ambitransitive-1",
          "type": "mcq",
          "prompt": "What is true about Tom's feelings toward the book and the movie?",
          "options": [
            "{{Tom le interes Ana tem bahari, fe folo ete le doxo kitabu.}}",
            "{{Kitabu tem bahari le interes Ana, mas Tom le no oko filme.}}",
            "{{Tom le sen interesdo tem filme, mas te le no suki kitabu.}}",
            "{{Filme le no interes Tom, fe folo te le karar na doxo kitabu.}}",
            "{{Tom le interes tem kitabu, mas filme tem bahari le pilo te.}}"
          ],
          "correct": 2,
          "explanation": "{{interes}} works both ways: {{Tom le no interes tem to}} says Tom was not interested in the book, while {{Filme tem bahari le day interes Tom}} makes the movie the cause of his interest. So Tom was interested in the movie ({{sen interesdo tem filme}}) but not the book.",
          "passage": "Ana le gibe neo kitabu tas Tom, mas Tom le no interes tem to. Filme tem bahari le day interes Tom, fe folo te le oko to fe axam."
        },
        {
          "id": "wc-ambitransitive-2",
          "type": "mcq",
          "prompt": "What is true about Sam and Lena after the morning?",
          "options": [
            "{{Sam le pilo Lena fe soba, fe folo Lena le no idi cel bazar.}}",
            "{{Lena le amusa Sam in parke, mas neo filme le pilo Lena.}}",
            "{{Sam le idi cel parke fe soba, koski ergo le no pilo te.}}",
            "{{Neo filme le day pilo Lena, fe folo te le xorleta in baytu.}}",
            "{{Sam le sen pilodo kos ergo, mas Lena le sen amusado kos filme.}}"
          ],
          "correct": 4,
          "explanation": "In {{Ergo in bazar le day pilo Sam}}, the work is the cause tiring Sam ({{sen pilodo kos ergo}}). In {{Neo filme le day amusa Lena}}, the movie entertains Lena ({{sen amusado kos filme}}), and {{te le no xorpilo}} confirms she did not get tired.",
          "passage": "Ergo in bazar le day pilo Sam fe soba, mas Lena le amusa fe axam. Neo filme le day amusa Lena, fe folo te le no xorpilo."
        },
        {
          "id": "wc-ambitransitive-3",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Musa's question about the window?",
          "options": [
            "{{Si, mi le klosi janela fe soba, fe folo kamer nun sen termopul.}}",
            "{{No, mi le no buka to; janela le bukacu kos velosi vento.}}",
            "{{Si, mi le buka dwer in somnokamer, mas janela le klosicu.}}",
            "{{No, vento le no ata in kamer, koski dwer le sen klosido.}}",
            "{{Si, mi le buka janela, mas kamer le termocu xafe un minuto.}}"
          ],
          "correct": 1,
          "explanation": "Musa asks whether Beni opened the window ({{buka janela}}). Answering with {{mi le no buka to}} and {{janela le bukacu kos velosi vento}} denies acting on it and explains that the window came open on its own because of strong wind.",
          "passage": "Musa: \"Beni, kam yu le buka janela in yamkamer? Bardipul vento nun ata in kamer.\" — Beni: \"___\""
        },
        {
          "id": "wc-ambitransitive-4",
          "type": "mcq",
          "prompt": "Why did Oliver heat the soup before Bela ate?",
          "options": [
            "{{Supa le sen godomo termopul, fe folo Oliver le bardi to.}}",
            "{{Bela le bardi supa per mesa leki te le preata cel baytu.}}",
            "{{Supa le termocu dur un satu, fe folo Bela le no vole to.}}",
            "{{Supa le sen bardipul, koski Bela le no preata jaldi.}}",
            "{{Oliver le wanji na koki supa, fe folo pyale le sen kal.}}"
          ],
          "correct": 3,
          "explanation": "Because Bela arrived an hour later, the soup cooled down on its own ({{bardicu}}), becoming cold ({{sen bardipul}}). That is why Oliver heated it ({{termo to}}) before the meal.",
          "passage": "Oliver le koki supa fe axam, mas Bela le preata xafe un satu. Supa le bardicu per mesa, fe folo Oliver le termo to lefe yam."
        },
        {
          "id": "wc-ambitransitive-5",
          "type": "mcq",
          "prompt": "What is the most natural thing Omar says when entering the kitchen?",
          "options": [
            "{{Johan, kam yu le kasiru to, or glasu le sokutu per dixan?}}",
            "{{Johan, kam yu le kari neo mesa cel na plasi yusu glasu?}}",
            "{{Johan, am buka janela, koski kokikamer sen godomo termopul.}}",
            "{{Johan, kam yu le plasi yusu glasu in sanduku bax mesa?}}",
            "{{Johan, mi le kasiru yusu glasu fe axam in somnokamer.}}"
          ],
          "correct": 0,
          "explanation": "Omar only heard the sound and did not see the glass fall and break ({{kasirucu}}). Asking whether Johan broke it ({{kasiru to}}) or whether it fell onto the floor ({{sokutu per dixan}}) directly fits what Omar just walked into.",
          "passage": "Fe soba, glasu de Johan le sokutu of mesa, ji to le kasirucu per dixan. Omar le no oko to, mas te le ore soti, fe folo te le ata in kokikamer."
        },
        {
          "id": "wc-ambitransitive-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The long lesson tired the students.",
          "answer": "Lungo darsu le pilo estudiyen.",
          "accept": [],
          "explanation": "{{Pilo}} is transitive here: the lesson is the subject, the students are the object."
        },
        {
          "id": "wc-ambitransitive-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I am interested in Globasa.",
          "answer": "Mi interes tem Globasa.",
          "accept": [
            "Mi sen interesdo tem Globasa."
          ],
          "explanation": "{{Interes}} is used intransitively with {{tem}}. {{Mi sen interesdo tem}} Globasa is also correct."
        },
        {
          "id": "wc-ambitransitive-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Dwer le bukacu, ji nini le idi cel kamer}}.",
          "answer": "The door opened, and the child went into the room.",
          "accept": [
            "The door opened, and the children went into the room.",
            "The door opened, and the child went to the room.",
            "The door opened, and the children went to the room."
          ],
          "explanation": "{{Bukacu}} is intransitive 'became open'; {{idi cel}} marks movement into the room."
        },
        {
          "id": "wc-ambitransitive-9",
          "type": "fill",
          "prompt": "Mi sen ___do tem basa.",
          "blanks": [
            {
              "answer": "interes",
              "accept": []
            }
          ],
          "explanation": "The adjective {{interesdo}} is built from {{interes}} + {{-do}}.",
          "gloss": "I am interested in languages."
        },
        {
          "id": "wc-ambitransitive-10",
          "type": "fill",
          "prompt": "Tesu lungo ergo le ___ te.",
          "blanks": [
            {
              "answer": "pilo",
              "accept": []
            }
          ],
          "explanation": "{{Pilo}} is transitive: 'His long work tired him.'",
          "gloss": "His long work tired him."
        }
      ]
    },
    {
      "id": "wc-function",
      "area": "word-classes",
      "title": "Function words",
      "blurb": "Pronouns, determiners, prepositions, conjunctions, numerals, and particles carry the grammar.",
      "refs": [
        "Grammar pp. 30–41, 97–98",
        "Lessons 3–10"
      ],
      "notes": [
        "Determiners ({{ke, hin, den, ban, moy, nil, alo, sama}}) precede a noun and cannot stand alone.",
        "Prepositions introduce phrases: {{in}} (in), {{cel}} (to), {{ton}} (together with), {{per}} (on), {{bax}} (under).",
        "Conjunctions join words or clauses: {{ji}} (and), {{or}} (or), {{mas}} (but), {{koski}} (because).",
        "Particles mark grammar: {{le}} (past), {{xa}} (future), {{na}} (infinitive), {{am}} (imperative), no (negation)."
      ],
      "examples": [
        [
          "Imi le ata ex eskol ton misu doste.",
          "We came out of school with my friend."
        ],
        [
          "Mi suki kafe ji cay.",
          "I like coffee and tea."
        ],
        [
          "Mi no vole kafe, mas mi vole cay.",
          "I don't want coffee, but I want tea."
        ]
      ],
      "exercises": [
        {
          "id": "wc-function-1",
          "type": "mcq",
          "prompt": "What is true about the learners in Ana's class?",
          "options": [
            "{{Ban xwexiyen le fini sama kitabu, mas Tim le doxo nil kitabu.}}",
            "{{Moy xwexiyen le fini sama kitabu fe axam in kitabudom.}}",
            "{{Nilte in darsu le fini kitabu, mas moyte le doxo sama kitabu.}}",
            "{{Moy xwexiyen le doxo alo kitabu, ji Tim le fini moyto.}}",
            "{{Tim le doxo sama kitabu in kitabudom ton moy xwexiyen.}}"
          ],
          "correct": 2,
          "explanation": "The determiners {{moy}}, {{sama}}, {{nil}}, and {{alo}} match the pronouns {{moyte}} and {{nilte}}: every learner read the same book ({{moy xwexiyen le doxo sama kitabu}}), and no one finished it ({{nilte in darsu le fini kitabu}}).",
          "passage": "In darsu de Ana, moy xwexiyen le doxo sama kitabu, mas nil xwexiyen le fini to. Fe axam, Tim le doxo alo kitabu in kitabudom."
        },
        {
          "id": "wc-function-2",
          "type": "mcq",
          "prompt": "What happened during Lena and Sam's trip to the market?",
          "options": [
            "{{Lena le idi cel bazar nenton Sam, ji te le kari roti tas Sam.}}",
            "{{Lena le ata har pesa, fe folo te le kari jubin tas Sam.}}",
            "{{Sam le idi cel bazar nenton Lena, koski Lena le sen pilodo.}}",
            "{{Lena le kari roti ji jubin tas Sam, mas Sam le no idi ton te.}}",
            "{{Sam le kari yam tas Lena, koski Lena le no hare pesa in bazar.}}"
          ],
          "correct": 4,
          "explanation": "{{ton Sam}} tells us Lena went with Sam, {{nenhar pesa}} tells us she arrived without money, and {{tas Lena}} marks Lena as the recipient of the food Sam bought. Thus Sam bought food for Lena because she had no money.",
          "passage": "Lena le idi cel bazar ton Sam, mas Lena le ata nenhar pesa. Fe folo, Sam le kari roti ji jubin tas Lena."
        },
        {
          "id": "wc-function-3",
          "type": "mcq",
          "prompt": "Which reply from Oliver matches what Musa offered?",
          "options": [
            "{{Mi vole kafe har milko, koski mi no suki kafe nenhar milko.}}",
            "{{Am gibe cay tas mi, koski mi no suki kafe nenhar milko.}}",
            "{{Mi no vole kafe, ji mi no vole cay; am gibe milko tas mi.}}",
            "{{Eger yu hare kafe, am gibe milko ji jusu tas mi fe soba.}}",
            "{{Mi vole kafe har jusu, koski mi no suki cay fe soba.}}"
          ],
          "correct": 1,
          "explanation": "Musa offers both coffee and tea ({{iji kafe ji cay}}) but explicitly states he has no milk ({{mas mi no hare milko}}). Asking for tea because he dislikes coffee without milk ({{Am gibe cay tas mi, koski mi no suki kafe nenhar milko}}) is the only matching reply.",
          "passage": "Musa: \"Oliver, kam yu vole kafe or cay? Mi hare iji kafe ji cay, mas mi no hare milko.\" — Oliver: \"___\""
        },
        {
          "id": "wc-function-4",
          "type": "mcq",
          "prompt": "Why could Tom not find his bag in the bedroom?",
          "options": [
            "{{Tom le porta bao de Bela cel busdom lefe yam.}}",
            "{{Bela le plasi bao de Tom bax mesa in yamkamer.}}",
            "{{Tom le wanji sesu bao in busdom fe soba ton Bela.}}",
            "{{Bela le porta bao de Tom cel busdom xafe yam.}}",
            "{{Bela le porta sesu bao, mas Tom le hare bao de Bela.}}"
          ],
          "correct": 3,
          "explanation": "In Globasa, {{sesu}} refers back to the clause's own subject (so Tom searches for his own bag), whereas {{tesu}} refers to someone else (so Bela took Tom's bag to the bus station).",
          "passage": "Bela le visita Tom fe axam. Xafe yam, Bela le porta tesu bao cel busdom, mas Tom le xerca sesu bao in somnokamer."
        },
        {
          "id": "wc-function-5",
          "type": "mcq",
          "prompt": "What will Nini and Johan most likely do this evening?",
          "options": [
            "{{Ete xa resta in baytu, koski xa hay barix fe axam.}}",
            "{{Ete xa idi cel parke, koski nil megu sen in asman.}}",
            "{{Nini le idi cel parke jaledin, mas Johan le somno.}}",
            "{{Ete xa no resta in baytu, eger hay barix fe axam.}}",
            "{{Johan xa xorsomno in parke, durki hay barix fe noce.}}"
          ],
          "correct": 0,
          "explanation": "The conditional {{eger}} sets the rule ({{xa no idi cel parke}} if it rains), and the heavy clouds and strong wind point to rain this evening. Staying indoors because it will rain ({{Ete xa resta in baytu, koski xa hay barix fe axam}}) follows logically.",
          "passage": "Eger hay barix fe axam, Nini xa no idi cel parke ton Johan. Nun day megu sen in asman, ji vento sen daymo velosi."
        },
        {
          "id": "wc-function-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We will go to the city with my brother.",
          "answer": "Imi xa idi cel xaher ton misu sodar.",
          "accept": [
            "Imi xa idi cel xaher ton misu mansodar."
          ],
          "explanation": "{{Imi}} is the pronoun, {{xa}} marks future, {{cel}} marks destination, and {{ton}} means 'together with'."
        },
        {
          "id": "wc-function-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The bottle is on the table, not under the chair.",
          "answer": "Botela sen per mesa, no sen bax kursi.",
          "accept": [
            "Botela sen per mesa, no bax kursi."
          ],
          "explanation": "{{Per}} and {{bax}} are prepositions; {{no}} negates the second copula."
        },
        {
          "id": "wc-function-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi no vole kafe, mas mi vole cay}}.",
          "answer": "I don't want coffee, but I want tea.",
          "accept": [
            "I do not want coffee, but I want tea."
          ],
          "explanation": "No negates {{vole}}; {{mas}} is the conjunction 'but'."
        },
        {
          "id": "wc-function-9",
          "type": "fill",
          "prompt": "Imi le ata ___ misu doste.",
          "blanks": [
            {
              "answer": "ton",
              "accept": []
            }
          ],
          "explanation": "{{Ton}} is the preposition 'together with'.",
          "gloss": "We came with my friend."
        },
        {
          "id": "wc-function-10",
          "type": "fill",
          "prompt": "Te no yam roti, ___ te glu cay.",
          "blanks": [
            {
              "answer": "mas",
              "accept": []
            }
          ],
          "explanation": "{{Mas}} is the conjunction 'but'.",
          "gloss": "He does not eat bread, but he drinks tea."
        }
      ]
    },
    {
      "id": "chal-word-classes",
      "area": "word-classes",
      "title": "Challenge",
      "blurb": "Klase de falelexi ji plasi de ojeto sen muhim cel sati mena, fe folo na jixi oto sen bon cel na doxo ji na eskri.",
      "refs": [
        "Grammar pp. 16–17",
        "Grammar pp. 17–19"
      ],
      "notes": [
        "Transitive verbs (class b.oj) take the direct object at once, with no preposition, and the receiver takes {{tas}} — {{Alimyen le gibe harita tas Tim}}.",
        "Intransitive verbs (class b.nenoj) take no bare object. A destination takes {{cel}} ({{ruata cel baytu}}), while a location takes {{in}}, {{fe}}, {{per}} or {{bax}}.",
        "Ambitransitive verbs (class b.oro) can carry either role. {{Filme le interes mi}} makes the film the cause, {{Mi interes tem filme}} makes me the experiencer, and a state verb such as {{bardi}} means 'be cold', while {{bukacu}} means 'become open'."
      ],
      "examples": [
        [
          "Alimyen le gibe neo harita tas estudiyen.",
          "The teacher gave the new map to the student."
        ],
        [
          "Fe noce, dwer le bukacu koski vento le sen bala.",
          "At night the door opened because the wind was strong."
        ]
      ],
      "exercises": [
        {
          "id": "chal-word-classes-1",
          "type": "mcq",
          "passage": "Jaledin fe axam, Beni le oko filme tem lama xaher. Filme le multi interes te, fe folo te le idi cel baytu de sesu sodar cel na diskusi tem to. Mas tesu sodar le loga ki filme le no interes te.",
          "prompt": "In the passage, how did Beni and his brother each respond to the film about the old city?",
          "options": [
            "{{Beni le ganjon day interes tem filme, mas tesu sodar le no hare interes tem to.}}",
            "{{Filme le gibe interes tas tesu sodar, mas Beni le no vole na diskusi tem to.}}",
            "{{Beni le multi interes sesu sodar, fe folo ete le diskusi filme dur lungo watu.}}",
            "{{Tesu sodar le ganjon interes tem filme, fe kompara ki Beni le no suki to.}}",
            "{{Beni le no suki filme, mas te le idi cel baytu de sesu sodar cel na oko to un mara.}}"
          ],
          "correct": 0,
          "explanation": "With {{interes}} the film is the source and the person is the experiencer: {{Filme le interes te}} means the film aroused interest in him, and {{Te ganjon interes tem filme}} describes his own feeling. The passage makes Beni the interested one and his brother the one who said the film did not interest him."
        },
        {
          "id": "chal-word-classes-2",
          "type": "mcq",
          "passage": "Fe soba, Nini le idi cel dukan cel na kari roti. Per dolo, te le sonxi sesu harita in day grupo de insan. Te le xerca to dur lungo watu, mas te le no ewreka to. Fe fini, te le ruata cel baytu wal roti.",
          "prompt": "Keseba Nini le ruata cel baytu wal roti?",
          "options": [
            "{{Dukan le sen klosido, fe folo te le resta in dolo dur total soba.}}",
            "{{Te le sonxi pesa in dolo, fe folo te le no hare pesa cel roti.}}",
            "{{Te le xerca harita dur lungo watu, denseba te le ruata cel ogar wal roti.}}",
            "{{Matre le no vole roti, fe folo Nini le resta in baytu dur total soba.}}",
            "{{Nini le ewreka harita xafe lungo watu, mas dukan le sen teli of dolo.}}"
          ],
          "correct": 2,
          "explanation": "{{Sonxi}} and {{xerca}} are transitive, so {{harita}} and {{to}} follow them directly. She lost her map ({{sonxi sesu harita}}) in the crowd and could not find it again ({{le no abil na ewreka to}}), so she came home without bread. {{Ruata}} is intransitive, and its destination takes {{cel}}: {{ruata cel baytu}}."
        },
        {
          "id": "chal-word-classes-3",
          "type": "mcq",
          "passage": "Fe noce, kamer le multi bardi. Ana le klosi janela, mas kamer le haji bardi. Fe folo te le porta day koberi cel bistar ji te le somno lungo.",
          "prompt": "Ke jumle hare sama mena kom hin texto tem noce de Ana?",
          "options": [
            "{{Ana le buka janela cel na termo kamer, mas kamer le haji bardi.}}",
            "{{Na klosi janela le no termo kamer, fe folo Ana le somno bax day koberi.}}",
            "{{Kamer le bardi koski Ana le klosi janela, fe folo te le buka to.}}",
            "{{Ana le termo kamer yon na klosi janela, fe folo te le no haja koberi.}}",
            "{{Janela le resta bukado, fe folo kamer le sencu termopul fe soba.}}"
          ],
          "correct": 1,
          "explanation": "{{bardi}} here is a state verb, not an action: {{kamer le bardi}} means the room was cold, not that it became cold. Closing the window did nothing, so {{Na klosi janela le no termo kamer}} restates the passage, and the cover is the practical answer to a room that stayed {{bardi}}."
        },
        {
          "id": "chal-word-classes-4",
          "type": "mcq",
          "passage": "Jaledin, Johan le gibe sesu lama harita tas Tim. Tim le loga ki te xa hifazi to, mas fe soba te le sonxi to in tren. Te le xerca to dur total din, mas te le no ewreka to.",
          "prompt": "In the passage, what became of the old map that Johan handed to Tim?",
          "options": [
            "{{Johan le sonxi harita in tren xafe ki Tim le gibe to tas te.}}",
            "{{Tim le gibe harita tas Johan, mas Johan le hifazi to dur lungo watu.}}",
            "{{Tim le ewreka harita in tren fe soba xafe ki te le xerca to.}}",
            "{{Tim le sonxi harita in tren ji te le no ewreka to dur total din.}}",
            "{{Johan le hifazi harita dur lungo watu, ji te le gibe to tas Tim in tren.}}"
          ],
          "correct": 3,
          "explanation": "{{gibe}} takes the thing given as its direct object and the receiver with {{tas}}: {{Johan le gibe harita tas Tim}}. From then on Tim is the one who acts, so {{sonxi to}} and {{xerca to}} describe his loss and his failed search, not Johan's."
        },
        {
          "id": "chal-word-classes-5",
          "type": "mcq",
          "passage": "Dur darsu, vento le bala buka janela, ji paper le fley cel geo. Alimyen Bela le klosi janela, mas xafe dua minuto janela le bukacu fe rimara.",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem Bela ji janela?",
          "options": [
            "{{Fe folo, Bela le buka janela maxmo day koski kamer le sen termopul.}}",
            "{{Estudiyen le klosi janela, fe hataya ki Bela le buka to.}}",
            "{{Janela le no bukacu fe rimara, fe folo nilte le klosi to.}}",
            "{{Bela le klosi janela, fe folo nilte le buka to dur darsu.}}",
            "{{Bela le klosi janela ji le loga ki nilte am buka to finki darsu xa fini.}}"
          ],
          "correct": 4,
          "explanation": "The wind first acts on the window ({{vento le buka janela}}), then the window opens by itself ({{janela le bukacu}}). Since one closing attempt failed, closing it again and forbidding anyone to open it until the class ends is the only continuation that fits both the story and the {{am}} mandate."
        },
        {
          "id": "chal-word-classes-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Sam gave the new map to the student, but the student lost it in the big city.",
          "answer": "Sam le gibe neo harita tas estudiyen, mas estudiyen le sonxi to in day xaher.",
          "accept": [
            "Sam le gibe neo harita tas estudiyen, mas te le sonxi to in day xaher."
          ],
          "explanation": "{{gibe}} is transitive, so {{neo harita}} follows it directly and the receiver takes {{tas}}. {{sonxi}} then takes the pronoun {{to}} as a bare object, while the place of the loss needs {{in}}."
        },
        {
          "id": "chal-word-classes-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Although the room was cold, Ana did not close the window, because she wanted to hear the birds.",
          "answer": "Fe hataya ki kamer le bardi, Ana le no klosi janela koski te le vole na ore piu.",
          "accept": [
            "Ana le no klosi janela fe hataya ki kamer le bardi, koski te le vole na ore piu."
          ],
          "explanation": "Concession uses {{fe hataya ki}}; negation follows the tense ({{le no klosi}}), and the object of {{klosi}} stays right after the verb. The state verb {{bardi}} takes no object, and wanting takes {{na}} + verb: {{vole na ore piu}}."
        },
        {
          "id": "chal-word-classes-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Filme le multi interes Bela, fe folo te le xerca neo filme de sama tipo, mas tesu sodar le no interes tem filme.}}",
          "answer": "The film interested Bela a lot, so she looked for a new film of the same type, but her brother was not interested in films.",
          "accept": [
            "The film interested Bela a lot, so she looked for a new film of the same kind, but her brother was not interested in films."
          ],
          "explanation": "The same verb carries two roles. {{Filme le interes Bela}} makes the film the cause and Bela the experiencer, while {{le no interes tem filme}} describes the brother's own feeling, with {{tem}} naming what the feeling is about."
        },
        {
          "id": "chal-word-classes-9",
          "type": "fill",
          "prompt": "Xafe darsu, Nini ji Beni le idi ___ kitabudom, ji ete le resta ___ doxokamer dur tiga satu.",
          "blanks": [
            {
              "answer": "cel",
              "accept": []
            },
            {
              "answer": "in",
              "accept": []
            }
          ],
          "gloss": "After class, Nini and Beni went to the library, and they stayed in the reading room for three hours.",
          "explanation": "{{idi}} is intransitive, so its destination needs {{cel}}. {{resta}} is also intransitive and cannot take a bare object, so the place where the students stayed takes {{in}}."
        },
        {
          "id": "chal-word-classes-10",
          "type": "fill",
          "prompt": "Beni le xidu na ___ dwer koski kamer le multi termo, mas dwer le no ___.",
          "blanks": [
            {
              "answer": "buka",
              "accept": []
            },
            {
              "answer": "bukacu",
              "accept": []
            }
          ],
          "gloss": "Beni tried to open the door because the room was very hot, but the door did not open.",
          "explanation": "{{buka}} is ambitransitive. With {{dwer}} as a direct object it means to open something, but the door's own change of state takes {{bukacu}}, where the suffix -cu marks becoming."
        }
      ]
    },
    {
      "id": "syn-svo",
      "area": "syntax",
      "title": "Strict SVO order",
      "blurb": "The unmarked sentence is Subject–Verb–Object. Reordering needs the object marker {{el}} and belongs to marked style.",
      "refs": [
        "Grammar pp. 73–74",
        "Lessons 4–8"
      ],
      "notes": [
        "Default order: Subject + Verb + Object + other phrases.",
        "The direct object follows the verb with no preposition.",
        "S-O-V and O-S-V require {{el}} before the object and are typical of poetry and song lyrics.",
        "Prepositional phrases follow the object: {{Mi le doxo kitabu in kokikamer}}."
      ],
      "examples": [
        [
          "Patre mwa matre.",
          "The father kisses the mother."
        ],
        [
          "Patre el matre mwa.",
          "The father kisses the mother. (S-O-V, marked)"
        ],
        [
          "El matre patre mwa.",
          "The father kisses the mother. (O-S-V, marked)"
        ]
      ],
      "exercises": [
        {
          "id": "syn-svo-1",
          "type": "mcq",
          "prompt": "In the poem Musa read to Oliver, what actually happened in the garden?",
          "options": [
            "{{Lil myaw le takibu day bwaw, fe folo bwaw le awpawbu ex jarden.}}",
            "{{Day bwaw le takibu lil myaw, ji myaw le velosi idi of jarden.}}",
            "{{Day bwaw ji lil myaw le takibu kargux in parke fe axam.}}",
            "{{Lil myaw le ewreka day bwaw in jarden, mas bwaw le somno.}}",
            "{{Day bwaw le intizar lil myaw ner fe dwer, koski myaw le somno.}}"
          ],
          "correct": 1,
          "explanation": "The object marker {{el}} opens the clause with the direct object (O-S-V), so {{el lil myaw}} is the one being chased and {{day bwaw}} is the subject doing the chasing. Therefore the big dog chased the little cat, and the cat ran out of the garden.",
          "passage": "Fe axam, Musa le doxo lama poema tas Oliver. In poema, el lil myaw day bwaw le takibu in jarden, mas myaw le velosi awpawbu."
        },
        {
          "id": "syn-svo-2",
          "type": "mcq",
          "prompt": "Which statement matches what Ana saw in the park?",
          "options": [
            "{{Lil myaw le bujo day bwaw ner fe drevo in parke fe soba.}}",
            "{{Bwaw le yao lil myaw, ji bwaw le awpawbu cel baytu de Ana.}}",
            "{{Beni le bujo bwaw in parke, fe folo Ana le oko lil myaw.}}",
            "{{Bwaw le bujo myaw, mas myaw le yao te ji le idi cel ogar de Beni.}}",
            "{{Myaw le no yao bwaw; te le sol intizar bwaw ner fe dwer.}}"
          ],
          "correct": 3,
          "explanation": "Globasa uses strict Subject–Verb–Object order: {{Bwaw le bujo lil myaw}} means the dog caught the cat, and {{myaw le yao bwaw}} means the cat bit the dog before running to Beni's home.",
          "passage": "Fe soba, Ana le oko bwaw in parke. Bwaw le bujo lil myaw ner fe drevo, mas myaw le yao bwaw ji le awpawbu cel baytu de Beni."
        },
        {
          "id": "syn-svo-3",
          "type": "mcq",
          "prompt": "Which reply from Nini accurately answers Lena's question about the notebook?",
          "options": [
            "{{Bela le gibe daftari tas alimyen, ji Tom le gibe kalamu tas te.}}",
            "{{Alimyen le gibe neo daftari tas Bela lefe darsu in darsukamer.}}",
            "{{Tom le gibe neo daftari tas Bela, ji Bela le gibe kalamu tas mi.}}",
            "{{Alimyen le kari neo daftari in dukan, fe folo nilte le gibe to.}}",
            "{{Bela le wanji daftari in baytu, fe folo te le gibe kalamu tas alimyen.}}"
          ],
          "correct": 0,
          "explanation": "Lena asks {{kete le gibe neo daftari tas alimyen}} (who gave the notebook to the teacher). Only {{Bela le gibe daftari tas alimyen}} keeps the right subject, direct object, and {{tas}}-marked recipient while matching Tom holding the pen.",
          "passage": "Lena: \"Nini, kete le gibe neo daftari tas alimyen in darsukamer? Mi le oko Tom har kalamu, mas mi le no oko daftari.\" — Nini: \"___\""
        },
        {
          "id": "syn-svo-4",
          "type": "mcq",
          "prompt": "According to the song Sam wrote for Johan, who helped whom during the difficult class?",
          "options": [
            "{{Sam le sahay Tim dur katina darsu, fe folo Tim le no wanji to.}}",
            "{{Johan le sahay Sam ji Tim in eskol, mas Sam le wanji den sahay.}}",
            "{{Sam le sahay Johan dur katina darsu, ji Tim le oko ete denloka.}}",
            "{{Nilte le sahay Sam dur katina darsu, fe folo Sam le sencu hazuni.}}",
            "{{Tim le sahay Sam in katina darsu, ji Sam le xukra Tim fe axam.}}"
          ],
          "correct": 4,
          "explanation": "In {{Tim el Sam le sahay}}, the S-O-V marker {{el}} flags {{Sam}} as the direct object, so {{Tim}} is the subject who helped {{Sam}}.",
          "passage": "Sam le eskri lala tas Johan. In lala, Tim el Sam le sahay dur katina darsu, ji Sam le no wanji den bon sahay."
        },
        {
          "id": "syn-svo-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Bela and Omar?",
          "options": [
            "{{Omar le koki supa tas Bela, fe folo Bela le doxo kitabu in dukan.}}",
            "{{Omar le no ata cel baytu, fe folo Bela le gibe kitabu tas dukan.}}",
            "{{Fe axam, Omar le xorata, le yam supa, ji le oko kitabu per mesa.}}",
            "{{Bela le wanji kitabu in parke, fe folo te le xerca to dur dua satu.}}",
            "{{Omar le doxo kitabu in kokikamer lefe soba, fe folo Bela le kari supa.}}"
          ],
          "correct": 2,
          "explanation": "In SVO order with trailing prepositional phrases, {{te le plasi kitabu per mesa}} puts the book on the table, and {{le koki tami supa tas Omar}} prepares soup for Omar. Omar arriving, eating the soup, and seeing the book on the table is the only consistent continuation.",
          "passage": "Bela le doxo lungo kitabu in kokikamer fe soba. Xafe un satu, te le plasi kitabu per mesa ji le koki tami supa tas Omar."
        },
        {
          "id": "syn-svo-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The father kissed the mother.",
          "answer": "Patre le mwa matre.",
          "accept": [],
          "explanation": "Subject {{patre}}, verb {{mwa}} with past {{le}}, object {{matre}}."
        },
        {
          "id": "syn-svo-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The teacher gave the message to the student in the classroom.",
          "answer": "Alimyen le gibe mesaje tas estudiyen in darsukamer.",
          "accept": [],
          "explanation": "Order is subject, verb, direct object, recipient phrase, location phrase."
        },
        {
          "id": "syn-svo-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Bwaw le bujo lil myaw in day parke}}.",
          "answer": "The dog caught the little cat in the big park.",
          "accept": [
            "The dog caught the small cat in the big park."
          ],
          "explanation": "{{Bwaw}} is subject, {{bujo}} is verb, {{lil myaw}} is object, and {{in day parke}} is a locative phrase."
        },
        {
          "id": "syn-svo-9",
          "type": "fill",
          "prompt": "Patre ___ matre.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "The word {v:g} ('{v:e}') is transitive; {{matre}} is its object.",
          "gloss": "The father {v:e} the mother.",
          "dyn": {
            "slots": {
              "v": [
                [
                  "kisses",
                  "mwa"
                ],
                [
                  "catches",
                  "bujo"
                ],
                [
                  "sees",
                  "oko"
                ],
                [
                  "loves",
                  "lubi"
                ]
              ]
            }
          }
        },
        {
          "id": "syn-svo-10",
          "type": "fill",
          "prompt": "Alimyen le gibe mesaje ___ estudiyen.",
          "blanks": [
            {
              "answer": "tas",
              "accept": []
            }
          ],
          "explanation": "{{Tas}} marks the recipient of {{gibe}}.",
          "gloss": "The teacher gave the message to the student."
        }
      ]
    },
    {
      "id": "syn-adjective",
      "area": "syntax",
      "title": "Mandatory adjective placement",
      "blurb": "Adjectives precede nouns; specifiers and quantifiers come first; complex adjective phrases follow the noun.",
      "refs": [
        "Grammar pp. 64–67",
        "Lesson 13"
      ],
      "notes": [
        "Noun phrase order: determiner / possessive / quantifier + adverb + adjective(s) + noun.",
        "{{Misu, yusu}}, and {{tesu}} are possessive adjectives and precede the noun.",
        "The suffix {{-li}} derives an adjective from a noun: Engli → Englili (English).",
        "A complex adjective phrase (with a preposition) follows its noun: {{kitabu eskrido fal misu doste}}."
      ],
      "examples": [
        [
          "Hin misu care daymo lama kitabu sen per lil mesa.",
          "These four very old books of mine are on the small table."
        ],
        [
          "Kitabu eskrido fal misu doste sen meli.",
          "The book written by my friend is beautiful."
        ],
        [
          "Mi le glu Englili cay.",
          "I drank English tea."
        ]
      ],
      "exercises": [
        {
          "id": "syn-adjective-1",
          "type": "mcq",
          "prompt": "What is true about the letters on the table in the office?",
          "options": [
            "{{Oto sen care daymo neo suratu de Tom per day mesa in ofisi.}}",
            "{{Oto sen tiga daymo neo suratu de Nini bax lil mesa in ofisi.}}",
            "{{Oto sen tiga lil suratu de Nini per day mesa in kokikamer.}}",
            "{{Nini le irsal tiga lama suratu tas Tom, mas oto okocu kotor.}}",
            "{{Oto sen tiga lama suratu hu Tom le irsal da tas Nini of Doyci.}}"
          ],
          "correct": 4,
          "explanation": "In {{hin tiga daymo lama suratu de Nini}}, the determiner, quantifier, modifying adverb {{daymo}}, and adjective {{lama}} all precede the noun {{suratu}}. They are three very old letters that Tom sent to Nini from Germany.",
          "passage": "Hin tiga daymo lama suratu de Nini sen per lil mesa in ofisi. Tom le irsal oto of Doyci, mas oto haji okocu daymo safe."
        },
        {
          "id": "syn-adjective-2",
          "type": "mcq",
          "prompt": "Which reply from Lena points Omar to the exact book he asked for?",
          "options": [
            "{{Kitabu eskrido fal Tom sen per kursi, ner fe dwer in kokikamer.}}",
            "{{Kitabu eskrido fal Bela sen per mesa, ner fe janela in darsukamer.}}",
            "{{Kitabu karido fal Bela sen per mesa, mas Johan le eskri to jaledin.}}",
            "{{Kitabu eskrido fal Omar sen bax mesa, ner fe lil sanduku in ofisi.}}",
            "{{Kitabu karido fal Lena sen per kursi in somnokamer, ner fe lampu.}}"
          ],
          "correct": 1,
          "explanation": "The complex adjective phrase {{eskrido fal Bela}} follows its noun {{kitabu}} and specifies that Bela wrote it. Only the reply locating {{kitabu eskrido fal Bela}} answers Omar's question about that book.",
          "passage": "Omar: \"Lena, mi vole na doxo kitabu eskrido fal Bela. Kam yu jixi ku to sen keloka?\" — Lena: \"___\""
        },
        {
          "id": "syn-adjective-3",
          "type": "mcq",
          "prompt": "Which detail accurately describes what Musa and Ana chose?",
          "options": [
            "{{Musa le glu Cungwoli cay ji le yam Englili roti in restoran.}}",
            "{{Ana le glu Franseli cay ton Musa in neo restoran ner fe banko.}}",
            "{{Musa le yam Espanili roti ton jubin ji le glu Doycili cay.}}",
            "{{Musa le yam roti of Franse ji le glu cay of Engli in restoran.}}",
            "{{Ana le kari Franseli roti ji Englili kitabu in neo dukan.}}"
          ],
          "correct": 3,
          "explanation": "The suffix {{-li}} forms adjectives preceding the noun: {{Englili cay}} means English tea (tea from England), {{Franseli roti}} means French bread (bread from France), and {{Cungwoli musika}} means Chinese music.",
          "passage": "Fe soba, Musa le visita neo restoran ner fe banko. Te le glu Englili cay ji le yam Franseli roti ton jubin. Ana le kari Cungwoli musika in dukan ner fe restoran."
        },
        {
          "id": "syn-adjective-4",
          "type": "mcq",
          "prompt": "What did Beni and Sam actually buy at the shop?",
          "options": [
            "{{Beni le kari dua neo jaketa ji un lama topi; Sam le kari un kamisa.}}",
            "{{Beni le kari un daymo neo syahe jaketa ji dua lil lama blue topi.}}",
            "{{Sam le kari dua daymo neo blue jaketa ji un lil lama syahe topi.}}",
            "{{Beni le kari dua lama blue jaketa ji un daymo neo sefide topi.}}",
            "{{Beni le kari un lil neo kamisa; Sam le kari dua day syahe jaketa.}}"
          ],
          "correct": 0,
          "explanation": "Each adjective stack modifies the noun immediately after it: {{dua daymo neo blue jaketa}} are two very new blue jackets, {{un lil lama syahe topi}} is one small old black hat, and Sam bought one large white shirt.",
          "passage": "Beni le kari dua daymo neo blue jaketa ji un lil lama syahe topi in dukan. Sam le kari sol un day sefide kamisa."
        },
        {
          "id": "syn-adjective-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence for Johan and Oliver's meal?",
          "options": [
            "{{Johan le no vole na yam supa, koski Beni le koki to in restoran.}}",
            "{{Oliver le wanji na koki supa, fe folo ete le idi cel restoran.}}",
            "{{Oliver ji Johan le yam termopul supa ton taze roti fe axam.}}",
            "{{Roti karido fal Oliver le sen kotor, fe folo ete le no yam to.}}",
            "{{Johan le plasi supa kokido fal Oliver bax mesa, fe folo ete le somno.}}"
          ],
          "correct": 2,
          "explanation": "Because the complex adjective phrases specify soup cooked by Oliver ({{supa kokido fal Oliver}}) smelling great and bread bought by Johan ({{roti karido fal Johan}}) sitting right beside it, sitting down to eat the warm soup with fresh bread is the natural continuation.",
          "passage": "Johan le oko supa kokido fal Oliver in day pyale per mesa. Supa nasacu daymo bon, ji roti karido fal Johan sen ner fe pyale."
        },
        {
          "id": "syn-adjective-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: These four very old cards are on the small table.",
          "answer": "Hin care daymo lama karta sen per lil mesa.",
          "accept": [],
          "explanation": "Specifier {{hin}}, quantifier {{care}}, degree {{daymo}}, adjective {{lama}}, noun {{karta}}."
        },
        {
          "id": "syn-adjective-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The card written by my friend is beautiful.",
          "answer": "Karta eskrido fal misu doste sen meli.",
          "accept": [],
          "explanation": "The complex adjective phrase follows {{karta}}; {{sen}} links it to {{meli}}."
        },
        {
          "id": "syn-adjective-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hin misu care daymo lama foto sen per lil mesa}}.",
          "answer": "These four very old photos of mine are on the small table.",
          "accept": [
            "These four very old photos of mine are on the little table."
          ],
          "explanation": "{{Hin}} + {{misu}} + {{care}} + {{daymo lama}} modify {{foto}}."
        },
        {
          "id": "syn-adjective-9",
          "type": "fill",
          "prompt": "Mi le kari dua ___ botela.",
          "blanks": [
            {
              "answer": "{adj:g}",
              "accept": []
            }
          ],
          "explanation": "The adjective {adj:g} precedes {{botela}}.",
          "gloss": "I bought two {adj:e} bottles.",
          "dyn": {
            "slots": {
              "adj": [
                [
                  "beautiful",
                  "meli"
                ],
                [
                  "big",
                  "day"
                ],
                [
                  "new",
                  "neo"
                ],
                [
                  "small",
                  "lil"
                ]
              ]
            }
          }
        },
        {
          "id": "syn-adjective-10",
          "type": "fill",
          "prompt": "Karta eskrido ___ misu doste sen meli.",
          "blanks": [
            {
              "answer": "fal",
              "accept": []
            }
          ],
          "explanation": "{{Fal}} is the preposition '(done) by' inside the adjective phrase.",
          "gloss": "The card written by my friend is beautiful."
        }
      ]
    },
    {
      "id": "syn-copula",
      "area": "syntax",
      "title": "Mandatory sen",
      "blurb": "The copula {{sen}} links a subject to a noun, adjective, prepositional phrase, or clause.",
      "refs": [
        "Grammar pp. 73–74",
        "Lessons 4–5"
      ],
      "notes": [
        "Use {{sen}} when the predicate is not a verb phrase: {{Nini sen misu bete}}; {{Uma sen syahe}}.",
        "{{Sen}} is required before noun phrases, adjective phrases, prepositional phrases, and clauses.",
        "Only in informal speech may {{sen}} be omitted before an adjective phrase; standard written Globasa keeps it.",
        "Question words such as {{keloka}} and {{kewatu}} also link to subjects with {{sen}}: {{Myaw sen keloka}}?"
      ],
      "examples": [
        [
          "Uma sen perfetomo syahe.",
          "The horse is perfectly black."
        ],
        [
          "Myaw sen in sanduku.",
          "The cat is in the box."
        ],
        [
          "Yusu problema sen ki yu godo fikir.",
          "Your problem is that you think too much."
        ]
      ],
      "exercises": [
        {
          "id": "syn-copula-1",
          "type": "mcq",
          "prompt": "Which reply from Omar fits Lena's question?",
          "options": [
            "{{Yusu yawxe sen per mesa, fe folo am xerca to denloka.}}",
            "{{Yusu bao sen in kokikamer, mas mi no hare yusu tiketo.}}",
            "{{Yusu yawxe sen bax kursi in kokikamer, ner fe dwer.}}",
            "{{Misu jaketa sen in somnokamer, ner fe day janela.}}",
            "{{Yusu yawxe sen in yusu bao, koski yu le plasi to denloka.}}"
          ],
          "correct": 2,
          "explanation": "Lena asks {{misu yawxe sen keloka}} and rules out both {{in bao}} and {{per mesa}}. Only {{Yusu yawxe sen bax kursi in kokikamer, ner fe dwer}} answers her question using {{sen}} with a new prepositional location.",
          "passage": "Lena: \"Omar, misu yawxe sen keloka? Mi le xerca to in bao ji per mesa, mas to no sen denloka.\" — Omar: \"___\""
        },
        {
          "id": "syn-copula-2",
          "type": "mcq",
          "prompt": "What is true about the new café Musa visited?",
          "options": [
            "{{Kafe le sen godomo bardipul, mas kamer in kafedom le sen daymo sotikal.}}",
            "{{Roti le no sen taze, fe folo Musa le no vole na visita kafedom.}}",
            "{{Kafedom le sen teli fe parke, mas kafe ji roti le sen godomo bardipul.}}",
            "{{Yam ji kafe in kafedom le sen bon, mas kamer le no sen kufimo sotikal.}}",
            "{{Kamer le sen daymo safe ji sotikal, fe folo Musa xa ruata denloka fe axam.}}"
          ],
          "correct": 3,
          "explanation": "In the passage, {{sen}} links three adjective phrases: {{kufimo termopul}} (warm enough), {{daymo taze}} (very fresh), and {{godomo sotipul}} (too loud). That matches the food and coffee being good while the room was not quiet enough ({{le no sen kufimo sotikal}}).",
          "passage": "Fe soba, Musa le visita neo kafedom ner fe parke. Kafe le sen kufimo termopul ji roti le sen daymo taze, mas kamer le sen godomo sotipul. Fe folo, Musa le karar na glu cay in baytu fe axam."
        },
        {
          "id": "syn-copula-3",
          "type": "mcq",
          "prompt": "Which statement about Johan and Bela's family is true?",
          "options": [
            "{{Johan sen medisyen in day hospital, ji Bela sen alimyen in lil eskol.}}",
            "{{Bela ergo in hospital, ji matre de Johan sen kokiyen in restoran.}}",
            "{{Matre de Bela sen medisyen in hospital, mas Johan sen kokiyen in bazar.}}",
            "{{Bela ji matre de Bela sen alimyen in sama lil eskol ner fe bazar.}}",
            "{{Johan sen kokiyen in restoran, ji femsodar de Johan no ergo in hospital.}}"
          ],
          "correct": 1,
          "explanation": "Each role uses {{sen}} before a noun phrase: {{Johan sen alimyen}}, {{Bela sen medisyen}}, and {{te sen kokiyen}} (referring to {{etesu matre}}). Therefore Bela works in a hospital and Johan's mother is a cook in a restaurant.",
          "passage": "Johan sen alimyen in lil eskol, ji femsodar de Johan, Bela, sen medisyen in day hospital. Etesu matre no sen medisyen; te sen kokiyen in restoran ner fe bazar."
        },
        {
          "id": "syn-copula-4",
          "type": "mcq",
          "prompt": "What is the main obstacle facing Sam and Tim?",
          "options": [
            "{{Kitabudom sen klosido fe axam, fe folo nilte abil na doxo denloka.}}",
            "{{Sam ji Tim no vole na idi cel kitabudom koski ete sen pilodo.}}",
            "{{Ete hare mobil, mas ete le wanji harita de xaher in baytu.}}",
            "{{Bus cel xaher ata moy satu fe axam, mas ete no hare kufi pesa.}}",
            "{{Ete no hare mobil, ji nil bus ata cel xaher xafe satu lima.}}"
          ],
          "correct": 4,
          "explanation": "{{Etesu problema sen ki ...}} uses {{sen}} to link the subject {{etesu problema}} to the {{ki}}-clause explaining that no bus comes after five o'clock, alongside having no car.",
          "passage": "Sam ji Tim vole na visita kitabudom nundin fe axam. Mas etesu problema sen ki bus cel xaher no ata xafe satu lima, ji ete no hare mobil."
        },
        {
          "id": "syn-copula-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Ana's goal?",
          "options": [
            "{{Fe axam, Ana xa duregi na abyasa to cel na sen jumbi xafe tiga mesi.}}",
            "{{Fe folo, Ana le karar na no haji xwexi Globasa dur hin nyan.}}",
            "{{Ana no vole na pala Globasa ton doste, koski to sen godomo katina.}}",
            "{{Ana le fini moy darsu jaledin, fe folo te no haja na abyasa to.}}",
            "{{Doste de Ana no suki Globasa, fe folo Ana xa wanji neo darsu.}}"
          ],
          "correct": 0,
          "explanation": "{{Cele de Ana sen na bon pala Globasa ...}} uses {{sen}} before the infinitive phrase {{na bon pala ...}}. Because Ana is working toward that goal in three months, continuing to practice in the evening ({{xa duregi na abyasa to}}) is the only natural continuation.",
          "passage": "Ana xwexi Globasa moy din. Cele de Ana sen na bon pala Globasa ton doste in alo xaher xafe tiga mesi. Nundin fe soba, Ana le fini dua neo darsu."
        },
        {
          "id": "syn-copula-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The horse is perfectly black.",
          "answer": "Uma sen perfetomo syahe.",
          "accept": [],
          "explanation": "{{Sen}} links {{uma}} to the adjective phrase {{perfetomo syahe}}."
        },
        {
          "id": "syn-copula-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: My problem is that you think too much.",
          "answer": "Misu problema sen ki yu godo fikir.",
          "accept": [],
          "explanation": "{{Ki}} introduces the clause complement; {{godo}} modifies {{fikir}}."
        },
        {
          "id": "syn-copula-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu bete sen daymo hox, koski te le ewreka neo doste}}.",
          "answer": "My child is very happy because she found a new friend.",
          "accept": [
            "My child is very happy because he found a new friend.",
            "My child is very happy because they found a new friend."
          ],
          "explanation": "{{Sen}} links {{bete}} to {{daymo hox}}; {{koski}} introduces the reason clause."
        },
        {
          "id": "syn-copula-9",
          "type": "fill",
          "prompt": "Uma ___ perfetomo ___.",
          "blanks": [
            {
              "answer": "sen",
              "accept": []
            },
            {
              "answer": "syahe",
              "accept": []
            }
          ],
          "explanation": "{{Sen}} is the copula; {{syahe}} is the adjective complement.",
          "gloss": "The horse is perfectly black."
        },
        {
          "id": "syn-copula-10",
          "type": "fill",
          "prompt": "Misu problema ___ ki yu godo fikir.",
          "blanks": [
            {
              "answer": "sen",
              "accept": []
            }
          ],
          "explanation": "{{Sen}} links the subject to the clause complement.",
          "gloss": "My problem is that you think too much."
        }
      ]
    },
    {
      "id": "syn-copula-verbs",
      "area": "syntax",
      "title": "Copula verbs vs. lexical verbs",
      "blurb": "{{Sen, xorsen, kwasisen, xetocu}}, and related verbs link a subject to a complement; lexical verbs do not.",
      "refs": [
        "Grammar pp. 16–17",
        "Lesson 18"
      ],
      "notes": [
        "{{Sen}} = be; {{xorsen/sencu}} = become; {{sengi}} = cause to be/become.",
        "Perception copulas: {{okocu}} (look), {{orecu}} (sound), {{nasacu}} (smell), {{xetocu}} (taste), {{pifucu}} (feel by touch).",
        "{{Kwasisen}} means 'seem'; {{hisicu}} and {{ganjoncu}} cover physical and emotional feeling.",
        "A lexical verb such as {{doxo}} takes an object; it cannot link to an adjective complement."
      ],
      "examples": [
        [
          "Supa xetocu bon.",
          "The soup tastes good."
        ],
        [
          "Te kwasisen pilodo.",
          "She seems tired."
        ],
        [
          "Te le xorsen alimyen.",
          "She became a teacher."
        ]
      ],
      "exercises": [
        {
          "id": "syn-copula-verbs-1",
          "type": "mcq",
          "prompt": "How did Ana react to Oliver's soup?",
          "options": [
            "{{Supa le nasacu bon, mas to le no xetocu bon koski to le sen godomo namakepul.}}",
            "{{Supa le xetocu daymo tami, mas to le nasacu bur in kokikamer fe axam.}}",
            "{{Ana le no xeto supa, koski to le pifucu godomo bardipul in pyale.}}",
            "{{Supa le xetocu kufimo bon, fe folo Ana le yam moy pyale in kokikamer.}}",
            "{{Supa le nasacu bur, fe folo Oliver le no gibe to tas Ana fe axam.}}"
          ],
          "correct": 0,
          "explanation": "Perception copulas link the subject directly to an adjective complement: {{nasacu daymo bon}} (smells very good) contrasts with {{xetocu godomo namakepul}} (tastes too salty).",
          "passage": "Oliver le koki supa tas Ana fe axam. Supa nasacu daymo bon in kokikamer, mas xafe un xeto, Ana le loga ki to xetocu godomo namakepul."
        },
        {
          "id": "syn-copula-verbs-2",
          "type": "mcq",
          "prompt": "What is the most natural thing for Bela to do when Lena gets home?",
          "options": [
            "{{Bela le vole na velosi pawbu ton Lena in parke nundin fe noce.}}",
            "{{Bela le gibe multi neo ergo tas Lena, koski te kwasisen daymo hox.}}",
            "{{Bela le loga ki Lena le no ergo nundin, fe folo te no haja somno.}}",
            "{{Bela le idi ex baytu cel dukan, fe folo Lena le koki yam tas moyte.}}",
            "{{Bela le koki termopul supa tas Lena, fe folo Lena le trankwilocu.}}"
          ],
          "correct": 4,
          "explanation": "{{Kwasisen daymo pilodo}} (seemed very tired) and {{okocu hazuni}} (looked sad) describe Lena's state after ten hours at the hospital, so cooking her warm soup to help her relax is the only caring response.",
          "passage": "Lena le ergo in hospital dur des satu nundin. Denwatu hu te le ruata cel baytu, te le kwasisen daymo pilodo ji le okocu hazuni."
        },
        {
          "id": "syn-copula-verbs-3",
          "type": "mcq",
          "prompt": "Which reply from Tim agrees naturally with Beni's impressions?",
          "options": [
            "{{Si, termokumax pifucu godomo sahte, ji musika orecu godomo bur.}}",
            "{{No, kafe in fenjan xetocu namakepul, ji supa nasacu daymo bur.}}",
            "{{Si, mi ganjoncu trankwilo hinloka, koski kamer sen termopul ji bon.}}",
            "{{No, Beni, mi le no lamese topi, fe folo mi no jixi ku to pifucu kemaner.}}",
            "{{Si, mi le kari termokumax in restoran, mas musika orecu godomo sotipul.}}"
          ],
          "correct": 2,
          "explanation": "Beni praises how the blanket feels by touch ({{pifucu daymo narem}}) and how the music sounds ({{orecu daymo bon}}). Only Tim saying he feels calm there ({{ganjoncu trankwilo}}) agrees with both positive impressions.",
          "passage": "Beni: \"Tim, hin neo termokumax pifucu daymo narem, ji musika in hin kamer orecu daymo bon!\" — Tim: \"___\""
        },
        {
          "id": "syn-copula-verbs-4",
          "type": "mcq",
          "prompt": "What changed in Johan's life this month?",
          "options": [
            "{{Johan le xorsen kokiyen in restoran ner fe xaher, mas te sen hazuni.}}",
            "{{Johan le sencu alimyen in day eskol, ji te hisicu hox fe neo ergo.}}",
            "{{Musa le xorsen alimyen in day eskol, mas Johan haji ergo in dukan.}}",
            "{{Johan le awidi of dukan, mas te le no xorsen alimyen in eskol.}}",
            "{{Johan le xorsen medisyen in hospital, ji Musa le sencu alimyen.}}"
          ],
          "correct": 1,
          "explanation": "{{Xorsen}} and {{sencu}} are synonymous copula verbs meaning become. Johan became a teacher at a big school and feels happy ({{ganjoncu}} / {{hisicu}} {{hox}}).",
          "passage": "Dur lima nyan, Johan le ergo in lil dukan ner fe xaher. Mas fe hin mesi, te le xorsen alimyen in day eskol, ji Musa loga ki Johan ganjoncu daymo hox."
        },
        {
          "id": "syn-copula-verbs-5",
          "type": "mcq",
          "prompt": "What happened to Nini's room after Sam closed the window and turned on the lamp?",
          "options": [
            "{{Kamer le sencu maxmo bardipul ji luminkal, fe folo Nini le sencu hazuni.}}",
            "{{Nini le sengi kamer maxmo kotor, koski te le buka day janela.}}",
            "{{Kamer le kwasisen samamo bardipul, koski Sam le no klosi janela.}}",
            "{{Kamer le xorsen maxmo termopul ji brilapul, fe folo Nini le trankwilocu.}}",
            "{{Sam le sencu bimar, koski kamer de Nini le sen godomo termopul.}}"
          ],
          "correct": 3,
          "explanation": "The causative verb {{sengi}} means cause to become: turning on the lamp and closing the window caused the room to become ({{xorsen}}) warmer and brighter.",
          "passage": "Kamer de Nini le sen godomo bardipul fe soba. Fe folo, Sam le klosi janela ji le pregi lampu, hu da le sengi kamer maxmo termopul ji brilapul."
        },
        {
          "id": "syn-copula-verbs-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The soup smells good.",
          "answer": "Supa nasacu bon.",
          "accept": [],
          "explanation": "{{Nasacu}} is the copula 'smell (have a particular smell)'."
        },
        {
          "id": "syn-copula-verbs-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She became a teacher.",
          "answer": "Te le xorsen alimyen.",
          "accept": [],
          "explanation": "{{Xorsen}} links {{te}} to the noun complement {{alimyen}}; {{le}} marks past."
        },
        {
          "id": "syn-copula-verbs-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Din xorsen bardipul, ji imi xa idi cel ogar}}.",
          "answer": "The day is getting cold, and we will go home.",
          "accept": [
            "The day is turning cold, and we will go home."
          ],
          "explanation": "{{Xorsen}} marks becoming; {{xa}} marks future; {{ogar}} is 'home'."
        },
        {
          "id": "syn-copula-verbs-9",
          "type": "fill",
          "prompt": "Supa ___ bon.",
          "blanks": [
            {
              "answer": "xetocu",
              "accept": []
            }
          ],
          "explanation": "{{Xetocu}} is the copula for taste.",
          "gloss": "The soup tastes good."
        },
        {
          "id": "syn-copula-verbs-10",
          "type": "fill",
          "prompt": "Te le ___ alimyen.",
          "blanks": [
            {
              "answer": "xorsen",
              "accept": []
            }
          ],
          "explanation": "{{Xorsen}} is the copula 'become' before a noun complement.",
          "gloss": "She became a teacher."
        }
      ]
    },
    {
      "id": "syn-tense",
      "area": "syntax",
      "title": "Tense and aspect order",
      "blurb": "Tense and mood particles open the verb phrase; negation and adverbs follow them in a fixed order.",
      "refs": [
        "Grammar pp. 55–59, 65–66",
        "Lessons 6–10"
      ],
      "notes": [
        "Verb-phrase order: tense/mood marker → affirmation/negation → modifying adverb → adverb → passive → durative → verb.",
        "Simple tenses: {{le}} (past), {{xa}} (future), {{nun}} (present), {{jale}} (just), {{jaxa}} (about to).",
        "Compound tenses combine two: {{le nun}} (past progressive), {{nun le}} (present perfect), {{xa le}} (future perfect).",
        "{{Du-}} marks habitual/durative aspect: {{Mi le duyam pingo}} = I used to eat apples."
      ],
      "examples": [
        [
          "Mi le no yam pingo.",
          "I did not eat the apple."
        ],
        [
          "Mi le nun doxo kitabu.",
          "I was reading a book."
        ],
        [
          "Imi xa le fini ergo.",
          "We will have finished the work."
        ]
      ],
      "exercises": [
        {
          "id": "syn-tense-1",
          "type": "mcq",
          "prompt": "Which statement about Tom's meals is true?",
          "options": [
            "{{Tom le yam pingo jaledin fe axam, mas te xa no kari fruta nundin.}}",
            "{{Tom jale yam pingo in kokikamer, fe folo te no haja na idi cel bazar.}}",
            "{{Tom le no kari fruta jaledin, mas te xa no yam pingo nundin fe soba.}}",
            "{{Tom le no yam pingo jaledin, ji te xa kari fruta nundin fe soba.}}",
            "{{Tom jaxa yam pingo in bazar, koski te le sen daymo yamkal jaledin.}}"
          ],
          "correct": 3,
          "explanation": "Negation follows the tense marker: {{le no yam}} is past negative (did not eat) and {{xa kari}} is future (will buy), matching Tom skipping the apple yesterday and planning to buy fruit today.",
          "passage": "Jaledin fe axam, Tom le no yam pingo in kokikamer, koski te le no sen yamkal. Mas nundin fe soba, te xa kari taze fruta in bazar."
        },
        {
          "id": "syn-tense-2",
          "type": "mcq",
          "prompt": "Which reply from Omar tells Bela that the eggs are already bought?",
          "options": [
            "{{Si, mi nun le kari ovo, ji oto sen per mesa in kokikamer.}}",
            "{{No, mi xa kari ovo xafe dua satu, denwatu hu dukan xa buka.}}",
            "{{No, mi jaxa idi cel bazar, koski mi le no ewreka ovo jaledin.}}",
            "{{No, mi le no kari ovo, koski bazar le sen klosido fe soba.}}",
            "{{No, mi xa no kari ovo nundin, koski mi le wanji misu pesa.}}"
          ],
          "correct": 0,
          "explanation": "The compound tense {{nun le}} marks present perfective (have bought). Only {{Si, mi nun le kari ovo}} confirms that Omar has completed the purchase with present relevance.",
          "passage": "Bela: \"Omar, kam yu nun le kari ovo in bazar? Mi haja oto cel na koki keke nundin.\" — Omar: \"___\""
        },
        {
          "id": "syn-tense-3",
          "type": "mcq",
          "prompt": "What was happening at the exact moment Ana arrived at Musa's house?",
          "options": [
            "{{Musa le uje fini na koki supa, ji te le nun somno in somnokamer.}}",
            "{{Musa jaxa xoru na koki supa, mas Ana le uje yam roti in kokikamer.}}",
            "{{Ana le nun koki supa, denwatu hu Musa le xorata ton taze roti.}}",
            "{{Musa xa nun koki supa jaxadin, koski Ana xa no ata nundin fe axam.}}",
            "{{Musa le no uje fini supa; te le nun koki to, ji Ana le porta roti.}}"
          ],
          "correct": 4,
          "explanation": "{{Le nun}} marks past progressive (was cooking), and {{le xa}} is past prospective (was going to be ready). So when Ana arrived carrying bread, Musa was still in the middle of cooking the soup.",
          "passage": "Jaledin fe axam, Musa le nun koki supa in kokikamer, denwatu hu Ana le xorata cel baytu. Supa le xa sen jumbi, mas Ana le ata ton taze roti."
        },
        {
          "id": "syn-tense-4",
          "type": "mcq",
          "prompt": "What is true about Sam and Nini tomorrow at five o'clock?",
          "options": [
            "{{Sam xa le fini moy suratu, mas Nini xa nun ergo in ofisi.}}",
            "{{Nini xa no haji ergo fe satu lima, mas Sam xa nun eskri suratu.}}",
            "{{Nini ji Sam xa le fini moy ergo, fe folo ete xa idi cel bazar.}}",
            "{{Sam le nun eskri suratu jaledin, ji Nini le fini ergo lefe satu lima.}}",
            "{{Sam xa no eskri suratu jaxadin, mas Nini xa xoru sesu ergo fe satu lima.}}"
          ],
          "correct": 1,
          "explanation": "{{Xa nun}} marks future progressive (will be writing) while {{xa le}} marks future perfective (will have finished). At five tomorrow, Nini will already be done working while Sam is still writing.",
          "passage": "Jaxadin fe satu lima, Sam xa nun eskri lungo suratu tas doste. Mas Nini xa le fini sesu moy ergo, fe folo te xa abil na idi cel parke."
        },
        {
          "id": "syn-tense-5",
          "type": "mcq",
          "prompt": "How do Johan's morning drinking habits now compare with two years ago?",
          "options": [
            "{{Johan le duglu cay lefe dua nyan, mas nun te duglu kafe moy soba.}}",
            "{{Johan le glu kafe sol un mara lefe dua nyan, mas nun te glu to pimpan.}}",
            "{{Johan le pimpan glu kafe lefe dua nyan, mas nun te no glu to.}}",
            "{{Johan jaxa xoru na glu kafe moy soba, koski te no suki cay.}}",
            "{{Lena le duglu kafe ton Johan moy soba, mas nun Johan glu sol sui.}}"
          ],
          "correct": 2,
          "explanation": "The durative/habitual prefix {{du-}} in {{le duglu}} means used to drink habitually, contrasting with a single past event and with {{nun le no glu kafe dur tiga mesi}} (has not drunk coffee for three months).",
          "passage": "Lefe dua nyan, Johan le duglu kafe moy soba in baytu. Mas fe hin nyan, te nun suki cay, ji te nun le no glu kafe dur tiga mesi."
        },
        {
          "id": "syn-tense-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I was writing a message.",
          "answer": "Mi le nun eskri mesaje.",
          "accept": [],
          "explanation": "Past progressive is {{le nun}} + verb."
        },
        {
          "id": "syn-tense-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I will be cooking soup when you arrive.",
          "answer": "Mi xa nun koki supa, denwatu hu yu xa ata.",
          "accept": [
            "Mi xa nun koki supa, denwatu hu yu xa preata.",
            "Denwatu hu yu xa ata, mi xa nun koki supa.",
            "Denwatu hu yu xa preata, mi xa nun koki supa."
          ],
          "explanation": "{{Xa nun}} marks future progressive; {{denwatu hu}} introduces the time clause."
        },
        {
          "id": "syn-tense-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le no abil na danse, mas nun mi abil}}.",
          "answer": "I could not dance, but now I can.",
          "accept": [
            "I couldn't dance, but now I can."
          ],
          "explanation": "{{Le no abil}} is past negation; {{nun}} marks the present contrast."
        },
        {
          "id": "syn-tense-9",
          "type": "fill",
          "prompt": "Mi ___ no kari ovo.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "{{Le}} is the past marker and comes before no.",
          "gloss": "I did not buy eggs."
        },
        {
          "id": "syn-tense-10",
          "type": "fill",
          "prompt": "Imi xa ___ kari ovo.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "Future perfective is {{xa le}} + verb: will have bought.",
          "gloss": "We will have bought eggs."
        }
      ]
    },
    {
      "id": "syn-negation",
      "area": "syntax",
      "title": "Negation and questions",
      "blurb": "No precedes what it negates; {{kam}} opens yes/no questions; question words replace the questioned phrase.",
      "refs": [
        "Grammar pp. 61–62, 76–81",
        "Lessons 3–4"
      ],
      "notes": [
        "The negating adverb no immediately precedes the word or phrase being negated.",
        "{{Kam}} marks a yes/no question at the start of the sentence: {{Kam yu suki kafe}}?",
        "Question words such as {{keto, kete, keloka}}, and {{kewatu}} occupy the position of the answer.",
        "{{Am no}} + verb gives a negative command: {{Am no yam pingo}}."
      ],
      "examples": [
        [
          "Mi no sen lao.",
          "I am not old."
        ],
        [
          "Kam yu suki kafe or cay?",
          "Do you like coffee or tea?"
        ],
        [
          "Am no yam pingo.",
          "Don't eat the apple."
        ]
      ],
      "exercises": [
        {
          "id": "syn-negation-1",
          "type": "mcq",
          "prompt": "What does Sam tell Beni about himself?",
          "options": [
            "{{Sam sen daymo lao, fe folo te no abil na pawbu velosi nundin.}}",
            "{{Sam no sen lao, ji te abil na pawbu daymo velosi in neo sapatu.}}",
            "{{Sam sen juni, mas nundin te hanman pawbu in lama sapatu.}}",
            "{{Beni no sen lao, mas Sam abil na pawbu velosi in parke nundin.}}",
            "{{Sam sen pilodo, mas te no hare lama sapatu ji te no vole na pawbu.}}"
          ],
          "correct": 2,
          "explanation": "Each {{no}} negates only the word immediately following it: {{no sen lao}} denies being old (so Sam is young), while {{no abil na pawbu velosi}} denies being able to run fast.",
          "passage": "Sam le loga tas Beni: \"Mi no sen lao, mas mi no abil na pawbu velosi. Misu sapatu sen lama, ji mi ganjoncu lilmo pilodo nundin.\""
        },
        {
          "id": "syn-negation-2",
          "type": "mcq",
          "prompt": "Which reply from Ana answers Oliver's question naturally?",
          "options": [
            "{{Mi le idi cel bazar jaledin, mas mi le no oko yusu doste.}}",
            "{{Fenjan sen per mesa in kokikamer, ner fe dwer ji janela.}}",
            "{{Oliver xa koki roti fe axam, koski bazar sen klosido nundin.}}",
            "{{Mi no jixi ku kete le glu kafe in restoran jaledin fe axam.}}",
            "{{Mi max suki cay, xukra! Mi le no glu kafe dur dua mesi.}}"
          ],
          "correct": 4,
          "explanation": "{{Kam}} introduces a yes/no or choice question asking whether Ana prefers coffee or tea in the morning. Only {{Mi max suki cay, xukra!}} actually chooses one of the two drinks.",
          "passage": "Oliver: \"Ana, kam yu suki kafe or cay fe soba? Mi jaxa koki termopul glu!\" — Ana: \"___\""
        },
        {
          "id": "syn-negation-3",
          "type": "mcq",
          "prompt": "Which reply from Tom directly answers Lena's question?",
          "options": [
            "{{Mi le plasi to fe satu care jaledin, denwatu hu yu le somno.}}",
            "{{Mi le plasi to in yusu blue bao, ner fe lil sanduku in kokikamer.}}",
            "{{Yusu doste Bela le gibe to tas mi lefe soba in darsukamer.}}",
            "{{Mi le plasi to koski janela le sen bukado, ji mi le sen yolyudo.}}",
            "{{Mi le plasi to hanman, fe folo nilte le ore soti in baytu.}}"
          ],
          "correct": 1,
          "explanation": "The question word {{keloka}} (where) asks for a location in place of the missing prepositional phrase. Only {{in yusu blue bao, ner fe lil sanduku in kokikamer}} answers where the key was put.",
          "passage": "Lena: \"Tom, yu le plasi misu yawxe keloka? Mi musi na awidi cel eskol nundin, mas mi no ewreka to per mesa!\" — Tom: \"___\""
        },
        {
          "id": "syn-negation-4",
          "type": "mcq",
          "prompt": "What does Musa want Nini to do right now?",
          "options": [
            "{{Nini ingay na intizar lima minuto, koski kafe sen godomo termopul nundin.}}",
            "{{Nini ingay na velosi glu kafe nundin, koski to xa sencu bardipul.}}",
            "{{Nini ingay na plasi kafe in blue fenjan, fe folo to xa sencu tami.}}",
            "{{Musa xa glu kafe of roso fenjan nundin, koski te suki termopul glu.}}",
            "{{Nini ingay na nilwatu glu kafe, koski to sen godomo namakepul.}}"
          ],
          "correct": 0,
          "explanation": "{{Am no glu}} is a negative command telling Nini not to drink the coffee right now because it is too hot; since it will cool enough in five minutes, Nini should wait before drinking it.",
          "passage": "Musa le loga tas Nini: \"Am no glu den kafe in roso fenjan! To sen godomo termopul, ji to xa xorsen kufimo bardipul xafe lima minuto.\""
        },
        {
          "id": "syn-negation-5",
          "type": "mcq",
          "prompt": "How did Bela evaluate Johan's dancing?",
          "options": [
            "{{Bela le fikir ki Johan danse godomo bur, fe folo nilte le oko te.}}",
            "{{Bela le loga ki Johan nilwatu abil na danse in parke fe axam.}}",
            "{{Bela le loga ki Johan danse maxmo bur fe axam, koski te sen pilodo.}}",
            "{{Bela le fikir ki danse de Johan no sen godomo bur; to sen kufimo bon.}}",
            "{{Johan le loga ki Bela danse no godomo bur, mas Ana le no suki to.}}"
          ],
          "correct": 3,
          "explanation": "Placing {{no}} directly before {{godomo bur}} softens the claim into partial negation (not too badly), which aligns with Bela's surprise that Johan dances well enough ({{kufimo bon}}).",
          "passage": "Bela le oko Johan in parke fe axam. Te le loga tas Ana: \"Johan no godomo bur danse! Mi le fikir ki te sen maxmo bur, mas te danse kufimo bon.\""
        },
        {
          "id": "syn-negation-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I am not old.",
          "answer": "Mi no sen lao.",
          "accept": [],
          "explanation": "No precedes the copula {{sen}}."
        },
        {
          "id": "syn-negation-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Do you like coffee or tea?",
          "answer": "Kam yu suki kafe or cay?",
          "accept": [],
          "explanation": "{{Kam}} opens the question; or joins the alternatives."
        },
        {
          "id": "syn-negation-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Kam yu no vole na idi cel xaher ton imi}}?",
          "answer": "Don't you want to go to the city with us?",
          "accept": [
            "Do you not want to go to the city with us?"
          ],
          "explanation": "{{Kam}} marks the question; no negates {{vole}}; {{na idi}} is the infinitive complement."
        },
        {
          "id": "syn-negation-9",
          "type": "fill",
          "prompt": "___ yu suki kafe?",
          "blanks": [
            {
              "answer": "kam",
              "accept": []
            }
          ],
          "explanation": "{{Kam}} marks a yes/no question.",
          "gloss": "Do you like coffee?"
        },
        {
          "id": "syn-negation-10",
          "type": "fill",
          "prompt": "Mi ___ sen lao.",
          "blanks": [
            {
              "answer": "no",
              "accept": []
            }
          ],
          "explanation": "No immediately precedes {{sen}}.",
          "gloss": "I am not old."
        }
      ]
    },
    {
      "id": "chal-syntax",
      "area": "syntax",
      "title": "Challenge",
      "blurb": "Hin darsu gibe multi misal fe bon jumle tas yu, ji yu xa abil na eskri sesu jumle.",
      "refs": [
        "Grammar pp. 73–74",
        "Lessons 4–8"
      ],
      "notes": [
        "Unmarked sentences follow subject, verb, object, and prepositional phrases come after the object: {{Ana le kari dua tiketo in dukan}}.",
        "Adjectives precede their noun, and every non-verbal predicate needs {{sen}}: a noun ({{Baytu de Ana sen lama}}), an adjective ({{Ana sen hox}}), a prepositional phrase ({{Kitabu sen per mesa}}), or a {{ki}}-clause ({{Problema sen ki nilte le ata}}).",
        "Tense and aspect precede {{no}} ({{Beni le no ata}}). {{Kam}} opens a yes/no question and {{ku}} marks a content question inside a statement, while after an object noun phrase {{ji}} needs a fresh subject or tense marker: {{Ana le kari dua tiketo ji te le danse}}."
      ],
      "examples": [
        [
          "Ana le no kari lama syahe baytu.",
          "Ana did not buy the old black house."
        ],
        [
          "Bela le swal kama Tim xa ata, ji te le lala dua meli lala.",
          "Bela asked whether Tim would come, and she sang two beautiful songs."
        ]
      ],
      "exercises": [
        {
          "id": "chal-syntax-1",
          "type": "mcq",
          "passage": "Baytu de Bela sen daymo lama ji syahe. Te le no vole na resta in to, fe folo te le xerca neo ogar in xaher. Nundin te ogar in lil neo baytu ner fe parke.",
          "prompt": "Keto sen sati tem baytu de Bela nundin?",
          "options": [
            "{{Bela le awidi ex sesu lama baytu, ji nun te ogar in neo baytu ner fe parke.}}",
            "{{Bela haji ogar in sesu day lama baytu koski te le suki to daymo multi.}}",
            "{{Bela nun ogar in day syahe baytu in xaher, no in lil baytu ner fe parke.}}",
            "{{Bela le xerca neo baytu in xaher, mas te le resta in sesu lama baytu.}}",
            "{{Bela xa kari neo baytu ner fe parke xafe ki te le awidi ex xaher.}}"
          ],
          "correct": 0,
          "explanation": "{{Baytu de Bela sen daymo lama ji syahe}} and {{te le no vole na resta in to}} explain the move, and {{Nundin te ogar in lil neo baytu ner fe parke}} gives her present home. The option with {{haji}} reverses the move, and the size, colour, and future-tense details rule out the other distractors."
        },
        {
          "id": "chal-syntax-2",
          "type": "mcq",
          "passage": "Jaledin, Sam le xa irsal informe tas kwanliyen fe soba. Mas komputer le kasiru, ji te le no abil na fini to. Fe folo, te le loga ki te xa no irsal to nundin.",
          "prompt": "Keto le okur tem informe de Sam xafe ki komputer le kasiru?",
          "options": [
            "{{Kwanliyen le irsal informe tas Sam fe soba, mas Sam le no abil na doxo to.}}",
            "{{Sam le no abil na fini informe koski komputer le kasiru, denseba te le no irsal to.}}",
            "{{Sam le irsal informe tas kwanliyen fe soba jaledin lefe ki komputer le kasiru.}}",
            "{{Sam le fini total informe jaledin, mas te le karar na no irsal to nundin.}}",
            "{{Sam xa irsal informe tas kwanliyen nundin koski tesu komputer no haji kasiru.}}"
          ],
          "correct": 1,
          "explanation": "{{Le xa irsal}} states only a past intention, so the report never left; {{komputer le kasiru}} causes {{te le no abil na fini to}}, and the closing {{xa no irsal}} keeps it unsent today. Both negations keep the tense marker first: {{le no abil}} and {{xa no irsal}}."
        },
        {
          "id": "chal-syntax-3",
          "type": "mcq",
          "passage": "Nini le koki termopul supa ji te le gibe to tas famil. Xafe ki ete le yam total supa, ete le loga ki supa le sen daymo bon. Nini le haha ji te le loga ki te xa koki to fe duayum mara.",
          "prompt": "Keseba Nini le haha xafe ki famil le yam supa?",
          "options": [
            "{{Famil le suki supa, fe folo Nini le ganjon hox ji te le vole na koki to fe duayum mara.}}",
            "{{Nini le yam total supa, fe folo te le haha ji te le no vole na koki to fe duayum mara.}}",
            "{{Famil le loga ki supa le sen bardipul, fe folo Nini le sen hazuni ji te le awidi ex kamer.}}",
            "{{Nini le no koki supa, mas famil le koki to ji ete le gibe to tas te.}}",
            "{{Nini le xa koki supa tas famil, mas ete le no yam to koski to le sen bardipul.}}"
          ],
          "correct": 0,
          "explanation": "The family ate all of the soup and praised it, so Nini laughed and announced a second cooking: {{Nini le haha ji te le loga ki te xa koki to fe duayum mara}}. After the object {{to}}, the conjunction {{ji}} takes {{te le}} to mark the new verb phrase; a bare {{koki}} there would read as another noun phrase."
        },
        {
          "id": "chal-syntax-4",
          "type": "mcq",
          "passage": "Bela le swal tas Tim: “Kam tren cel xaher awidi fe soba?” Tim le gibe jawabu ki te no jixi, mas te le loga ki te le swal ku tren awidi kewatu, ji kwanliyen le loga ki to awidi fe satu care fe axam.",
          "prompt": "Tim le jixi keto tem tren cel xaher xafe ki te le swal tas kwanliyen?",
          "options": [
            "{{Tim jixi ku tren awidi keloka, fe folo te le no swal tas kwanliyen.}}",
            "{{Tren awidi fe soba, mas to no awidi fe satu care fe axam.}}",
            "{{Tim le swal tas kwanliyen ku Bela xa awidi keloka, mas te le no jawabu.}}",
            "{{Fe axam fe satu care, tren cel xaher xa awidi.}}",
            "{{Bela le loga ki tren xa awidi fe axam, mas Tim le no aham to.}}"
          ],
          "correct": 3,
          "explanation": "{{Kam tren cel xaher awidi fe soba?}} asks for a yes or no, and {{te no jixi}} refuses it. Tim then asks {{ku tren awidi kewatu}} (when the train departs), and the manager's answer {{fe satu care fe axam}} gives the departure time."
        },
        {
          "id": "chal-syntax-5",
          "type": "mcq",
          "passage": "Supa de Ana le sen daymo termopul denwatu hu imi le xoru na yam to. Mas xafe ban minuto, to le sencu bardipul. Fe folo, Bela le loga ki imi ingay na yam to fori.",
          "prompt": "Ke jumle hare sama mena kom hin texto tem supa de Ana?",
          "options": [
            "{{To le xencu bardipul xafe ban minuto, fe folo Bela le no vole na yam to.}}",
            "{{To le sen termopul fe xoru, mas to le sencu bardipul xafe ban minuto.}}",
            "{{To le sen bardipul fe xoru, mas to le sencu termopul xafe ban minuto.}}",
            "{{To le resta termopul dur total din, fe folo nilte le vole na yam to.}}",
            "{{Ana le koki bardipul supa koski te le vole na yam to fori.}}"
          ],
          "correct": 1,
          "explanation": "{{Sen}} names a quality ({{supa le sen termopul}}), while {{sencu}} marks the change into a new state ({{to le sencu bardipul}}). {{Xencu}} means 'be born', so it cannot describe cooling soup, and the order in the passage is hot first, cold after {{ban minuto}}."
        },
        {
          "id": "chal-syntax-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Beni did not buy the old black car because it was too small for his family.",
          "answer": "Beni le no kari lama syahe mobil koski to le sen godomo lil tas tesu famil.",
          "accept": [
            "Beni le no kari lama syahe mobil koski to le sen godomo lil tas famil de Beni.",
            "Beni le no kari lama syahe mobil koski to le sen godomo lil tas famil de te."
          ],
          "explanation": "Keep subject, verb, object: {{Beni le no kari lama syahe mobil}}. The tense marker comes before {{no}}, both adjectives precede {{mobil}}, and {{koski}} introduces a reason clause that still needs {{sen}} before {{godomo lil}}."
        },
        {
          "id": "chal-syntax-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Ana asked whether Sam would come to the small new school, and then she sang two beautiful songs.",
          "answer": "Ana le swal kama Sam xa ata cel lil neo eskol, ji te le lala dua meli lala.",
          "accept": [
            "Ana le swal kama Sam xa ata cel lil neo eskol, ji xafe to te le lala dua meli lala."
          ],
          "explanation": "{{Swal kama}} introduces the embedded yes/no question, {{cel lil neo eskol}} marks the destination with its adjectives before the noun, and {{ji te le lala}} adds the second verb phrase with its own subject and tense marker after the object {{dua meli lala}}."
        },
        {
          "id": "chal-syntax-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Tim le no jixi ku kwanliyen xa irsal informe keloka, mas te le jixi ki to xa sen daymo muhim}}.",
          "answer": "Tim did not know where the manager would send the information, but he knew that it would be very important.",
          "accept": [
            "Tim did not know where the manager would send the report, but he knew that it would be very important."
          ],
          "explanation": "{{Ku ... keloka}} builds the embedded content question 'where', {{le no jixi}} keeps the past tense before {{no}}, and the {{ki}}-clause after {{jixi}} keeps {{sen}} before the adjective predicate {{daymo muhim}}."
        },
        {
          "id": "chal-syntax-9",
          "type": "fill",
          "prompt": "Supa de Bela le ___ termopul, mas to ___ sencu bardipul xafe ban minuto.",
          "blanks": [
            {
              "answer": "sen",
              "accept": []
            },
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "{{Sen}} is obligatory before the adjective predicate {{termopul}}, and the second clause keeps its own tense marker before the verb: {{mas to le sencu bardipul}}.",
          "gloss": "Bela's soup was hot, but it became cold after a few minutes."
        },
        {
          "id": "chal-syntax-10",
          "type": "fill",
          "prompt": "___ yu jixi ___ Tim xa ata cel randevu fe soba?",
          "blanks": [
            {
              "answer": "kam",
              "accept": []
            },
            {
              "answer": "kama",
              "accept": [
                "ku kam"
              ]
            }
          ],
          "explanation": "{{Kam}} opens the yes/no question, and the embedded yes/no question takes {{kama}} (or {{ku kam}}): {{Kam yu jixi kama Tim xa ata cel randevu}}?",
          "gloss": "Do you know whether Tim will come to the appointment in the morning?"
        }
      ]
    },
    {
      "id": "tense-simple",
      "area": "tenses",
      "title": "Past, present & future",
      "blurb": "Use the dictionary present, {{le}} for past, and {{xa}} for future without changing the verb.",
      "refs": [
        "Grammar pp. 55–57",
        "Lessons 6–10"
      ],
      "notes": [
        "Globasa verbs never conjugate; person and number never change the verb.",
        "The dictionary form is the general present. {{Nun}} may make the present explicit.",
        "{{Le}} marks past and {{xa}} marks future. Both stand before the verb; negation follows the tense marker."
      ],
      "examples": [
        [
          "Mi (nun) doxo gazeta.",
          "I read the newspaper. / I am reading the newspaper."
        ],
        [
          "Mi le doxo gazeta.",
          "I read the newspaper."
        ],
        [
          "Mi xa doxo gazeta.",
          "I will read the newspaper."
        ]
      ],
      "exercises": [
        {
          "id": "tense-simple-1",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Ana's question about the message?",
          "options": [
            "{{Si, te le taslum to jaledin; mi le fini to fe soba, ji mi xa doxo gazeta jaxadin.}}",
            "{{No, te xa no taslum to jaxadin; mi le fini to nundin, mas mi xa no irsal to.}}",
            "{{No, te xa no taslum to nundin; mi le no eskri to jaledin, mas mi xa fini to jaxadin.}}",
            "{{Si, te xa taslum to nundin; mi xa no eskri to jaxadin, koski mi le fini to jaledin.}}",
            "{{No, te xa no taslum to nundin; mi le fini to jaledin, mas mi xa irsal to xafe dua din.}}"
          ],
          "correct": 2,
          "explanation": "The passage places the unfinished action in the past ({{le no fini}}) and the writing in the future ({{xa eskri to jaxadin}}). Therefore Ana's friend will not receive it today ({{xa no taslum to nundin}}), matching Beni's reply with negation after the tense marker ({{xa no}}, {{le no}}).",
          "passage": "Beni le no fini mesaje jaledin, mas te xa eskri to jaxadin. Ana swal: \"Beni, kam misu doste xa taslum yusu mesaje nundin?\" — Beni jawabu: \"___\""
        },
        {
          "id": "tense-simple-2",
          "type": "mcq",
          "prompt": "What can be inferred about Bela's preparation for Sam's visit?",
          "options": [
            "{{Bela le kari roti ji supa jaledin, ji Sam le uje preata cel baytu fe satu tiga.}}",
            "{{Sam xa no visita Bela jaxadin, koski Bela le no koki yam nundin fe axam.}}",
            "{{Bela xa koki supa nundin fe axam, mas te xa no kari roti fe soba jaxadin.}}",
            "{{Bela le koki yam nundin fe axam, mas te xa kari supa xafe ki Sam xa preata.}}",
            "{{Bela le no koki yam nundin; fe soba te xa kari supa ji roti lefe satu tiga.}}"
          ],
          "correct": 4,
          "explanation": "Bela did not cook tonight ({{le no koki yam}}) and will buy food tomorrow morning ({{xa kari roti ji supa fe soba}}). Since Sam arrives tomorrow at three ({{xa preata fe satu tiga}}), the buying happens before that arrival ({{lefe satu tiga}}).",
          "passage": "Sam xa visita Bela in neo baytu jaxadin. Nundin fe axam, Bela le no koki yam, mas te xa kari roti ji supa fe soba cel etesu yam. Sam xa preata fe satu tiga."
        },
        {
          "id": "tense-simple-3",
          "type": "mcq",
          "prompt": "Which statement matches the timeline of Nini and Tim at the library?",
          "options": [
            "{{Jaledin Tim le idi cel kitabudom, mas Nini le no sen denloka; Tim xa visita to jaxadin.}}",
            "{{Jaledin Nini le ergo in kitabudom, mas Tim le no visita to dur total axam.}}",
            "{{Tim le oko Nini in kitabudom jaledin, fe folo te xa no ruata denloka jaxadin.}}",
            "{{Nini no ergo in kitabudom moy din, mas te xa visita to ton Tim jaledin.}}",
            "{{Tim xa visita kitabudom fe un mara nundin, mas te le ruata denloka jaxadin.}}"
          ],
          "correct": 0,
          "explanation": "In the past ({{jaledin}}), Nini did not work at the library ({{le no ergo denloka}}) while Tim visited and did not see her ({{le no oko Nini}}). In the future ({{jaxadin}}), Tim will return ({{xa ruata}}), matching the true paraphrase.",
          "passage": "Nini ergo in kitabudom moy din, mas jaledin te le no ergo denloka. Tim le visita kitabudom fe axam ji te le no oko Nini. Te xa ruata cel kitabudom jaxadin."
        },
        {
          "id": "tense-simple-4",
          "type": "mcq",
          "prompt": "Why did Oliver drink coffee alone, and what happens next for Johan?",
          "options": [
            "{{Oliver le no invita Johan cel kafedom, fe folo Johan le solo glu kafe fe axam.}}",
            "{{Johan le idi cel kafedom fe axam, mas Oliver le resta in baytu koski te le sen pilodo.}}",
            "{{Johan le sen pilodo, denseba te xa no idi ton Oliver cel kafedom fe xanidin.}}",
            "{{Johan le resta in baytu koski te le sen pilodo, mas te xa idi fe xanidin.}}",
            "{{Oliver le sen daymo pilodo, denseba Johan le solo glu kafe in baytu fe axam.}}"
          ],
          "correct": 3,
          "explanation": "Negation follows the past marker in {{Johan le no idi}} (he stayed home because he was tired, {{le sen pilodo}}). The future plan uses {{xa}} before the verb ({{te xa idi ton Oliver fe xanidin}}), showing Johan will join Oliver on Saturday.",
          "passage": "Oliver le invita Johan cel kafedom fe axam, mas Johan le no idi koski te le sen daymo pilodo. Fe folo, Oliver le solo glu kafe, mas Johan xa idi ton te fe xanidin."
        },
        {
          "id": "tense-simple-5",
          "type": "mcq",
          "prompt": "Which sentence most naturally continues Tom and Musa's story?",
          "options": [
            "{{Fe axam, Musa le oko parke ji bazar ton Tom, fe folo te le no haja harita.}}",
            "{{Fe axam, Tom ji Musa xa visita parke ji bazar, fe folo Musa xa kone xaher.}}",
            "{{Fe folo, Tom xa no onexa bazar tas Musa koski Musa le preata cel xaher jaledin.}}",
            "{{Jaledin, Musa le onexa parke ji bazar tas Tom koski Tom no kone hin xaher.}}",
            "{{Nundin fe soba, Tom ji Musa nun xwexi Globasa in alo eskol teli fe hin xaher.}}"
          ],
          "correct": 1,
          "explanation": "The passage sets present study ({{nun xwexi}}), past arrival ({{le preata}}), and Tom's future plan tonight ({{xa onexa ... nundin fe axam}}). Because Musa is not yet familiar with many places ({{no kone multi loka}}), visiting the park and market tonight with {{xa}} is the natural continuation.",
          "passage": "Tom ji Musa nun xwexi Globasa in sama eskol. Musa le preata cel hin xaher jaledin, ji Tom xa onexa parke ji bazar tas te nundin fe axam. Musa no kone multi loka in hin xaher."
        },
        {
          "id": "tense-simple-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I will write a message tomorrow.",
          "answer": "Mi xa eskri mesaje jaxadin.",
          "accept": [],
          "explanation": "{{Xa}} marks the future and {{jaxadin}} means tomorrow."
        },
        {
          "id": "tense-simple-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I did not buy bread.",
          "answer": "Mi le no kari roti.",
          "accept": [],
          "explanation": "{{Le}} comes first, then no, then the verb {{kari}}."
        },
        {
          "id": "tense-simple-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu doste xa safegi sesu kamer}}.",
          "answer": "My friend will clean his room.",
          "accept": [
            "My friend will clean her room.",
            "My friend will clean their room."
          ],
          "explanation": "{{Xa}} marks the future; {{sesu}} means his, her, or their own."
        },
        {
          "id": "tense-simple-9",
          "type": "fill",
          "prompt": "Mi ___ no koki supa.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "{{Le}} is the past marker and comes before the negating no.",
          "gloss": "I did not cook soup."
        },
        {
          "id": "tense-simple-10",
          "type": "fill",
          "prompt": "Imi ___ koki supa jaxadin.",
          "blanks": [
            {
              "answer": "xa",
              "accept": []
            }
          ],
          "explanation": "{{Xa}} marks the future; {{jaxadin}} means tomorrow.",
          "gloss": "We will cook soup tomorrow."
        }
      ]
    },
    {
      "id": "tense-aspect",
      "area": "tenses",
      "title": "Habitual, immediate & ongoing",
      "blurb": "Use {{du-, jale, jaxa}}, and {{nun}} to show habit, immediacy, and ongoing action.",
      "refs": [
        "Grammar pp. 55–58",
        "Lessons 6–10"
      ],
      "notes": [
        "{{Du-}} attaches to the verb for habitual or durative aspect: {{duyam, dudoxo, dudanse}}.",
        "{{Jale}} marks the immediate past and {{jaxa}} marks the immediate future.",
        "{{Nun}} stresses an ongoing present; {{nun le}} is present perfective, not a simple present."
      ],
      "examples": [
        [
          "Mi le dudoxo gazeta.",
          "I used to read the newspaper."
        ],
        [
          "Mi jale fini ergo.",
          "I just finished work."
        ],
        [
          "Mi nun le fini ergo.",
          "I have finished work."
        ]
      ],
      "exercises": [
        {
          "id": "tense-aspect-1",
          "type": "mcq",
          "prompt": "What changed in Lena and Omar's morning habits?",
          "options": [
            "{{Omar le dudanse fe soba, mas nundin te no danse koski te sen daymo bimar.}}",
            "{{Lena xa dudanse moy soba, mas Omar le no duyam pingo ton te fe soba.}}",
            "{{Lena haji dudanse moy soba nundin, mas Omar le esto na yam pingo jaledin.}}",
            "{{Lena le esto na dudanse fe soba, mas Omar haji duyam pingo moy soba.}}",
            "{{Lena ji Omar le nilwatu danse fe soba, mas ete duyam roti in restoran.}}"
          ],
          "correct": 3,
          "explanation": "{{Le dudanse}} expresses a past habit that Lena no longer keeps ({{nundin te no danse}}). By contrast, Omar still keeps his habit ({{haji duyam pingo nundin}}), using {{du-}} for habitual action.",
          "passage": "Lena le dudanse fe soba dur sesu juni watu, mas nundin te no danse koski te sen ixgalupul. Omar le duyam pingo ton Lena moy soba, ji te haji duyam pingo nundin."
        },
        {
          "id": "tense-aspect-2",
          "type": "mcq",
          "prompt": "Which reply from Musa accurately answers Ana's question about the message?",
          "options": [
            "{{No, mi jale eskri to, mas mi jaxa irsal to tas alimyen.}}",
            "{{Si, mi jaxa eskri to, mas mi jale irsal to tas alimyen.}}",
            "{{No, mi xa eskri to fe axam, mas mi le no fini mesaje.}}",
            "{{Si, mi nun eskri to nundin, ji mi no jixi ku mi xa irsal to kewatu.}}",
            "{{No, mi le no eskri mesaje, mas alimyen jale irsal mesaje tas mi.}}"
          ],
          "correct": 0,
          "explanation": "{{Jale}} marks the immediate past (just wrote), whereas {{jaxa}} marks the immediate future (about to send). Ana asks if Musa is about to write it, so Musa corrects her by placing {{jale}} with {{eskri}} and {{jaxa}} with {{irsal}}.",
          "passage": "Musa jale eskri mesaje tas alimyen, mas te jaxa irsal to. Ana swal: \"Musa, kam yu jaxa eskri mesaje?\" — Musa jawabu: \"___\""
        },
        {
          "id": "tense-aspect-3",
          "type": "mcq",
          "prompt": "What is most likely to happen right after this scene with Beni and Nini?",
          "options": [
            "{{Beni le le fini na safegi kokikamer lefe ki Nini le ata fe soba.}}",
            "{{Nini jaxa burgi mesa ji fenjan, fe folo Beni xa idi cel bazar.}}",
            "{{Beni fori xoru na safegi mesa ji fenjan leki Nini xa preata cel baytu.}}",
            "{{Beni nun karar na safegi kokikamer jaxadin, fe folo te nun somno in kamer.}}",
            "{{Beni le duergo in kokikamer moy axam, mas nundin te no vole na ergo.}}"
          ],
          "correct": 2,
          "explanation": "{{Jaxa safegi}} signals an immediate future action that is about to happen, and {{Nini xa ata xafe un satu}} adds urgency. Therefore Beni immediately begins cleaning the table and cups before Nini arrives ({{leki Nini preata}}).",
          "passage": "Beni jaxa safegi kokikamer koski Nini xa ata xafe un satu. Mesa sen disordenudo ji fenjan sen kotor, fe folo Beni musi na ergo velosi."
        },
        {
          "id": "tense-aspect-4",
          "type": "mcq",
          "prompt": "Which statement correctly describes Oliver's old and new routines?",
          "options": [
            "{{Dur leli nyan, Oliver le dudoxo kitabu moy axam, mas te le no ergo in bazar.}}",
            "{{Fe neo nyan, Oliver xa no duergo in bazar, koski te xa dudoxo moy din.}}",
            "{{Oliver jale fini sesu ergo in bazar, fe folo te no duergo fe xanidin.}}",
            "{{Oliver le duergo in bazar fe lunadin ji xanidin, mas nundin te solo ergo.}}",
            "{{Fe neo nyan, Oliver xa dudoxo moy axam, ji te xa duergo max din in bazar.}}"
          ],
          "correct": 4,
          "explanation": "In the past year ({{dur leli nyan}}), Oliver used to work only on Saturdays ({{le duergo ... sol fe xanidin}}). In the new year, {{xa dudoxo}} and {{xa duergo ... fe lunadin ji xanidin}} show future habits: regular evening reading and working more days at the market.",
          "passage": "Dur leli nyan, Oliver le duergo in bazar sol fe xanidin. Fe neo nyan, te xa dudoxo kitabu moy axam in baytu, ji te xa duergo in bazar fe lunadin ji xanidin."
        },
        {
          "id": "tense-aspect-5",
          "type": "mcq",
          "prompt": "What is the status of the house and the soup right now for Bela and Johan?",
          "options": [
            "{{Bela nun safegi kamer nundin, ji Johan nun le plasi moy dyex per mesa.}}",
            "{{Baytu sen safe koski Bela nun le fini ergo, ji Johan jaxa plasi dyex.}}",
            "{{Bela le no safegi kamer, mas Johan nun koki supa in kotor kokikamer.}}",
            "{{Johan jaxa xoru na koki supa, mas Bela le nun safegi kamer fe axam.}}",
            "{{Bela le nun safegi kamer denwatu hu Johan le fini na plasi dyex per mesa.}}"
          ],
          "correct": 1,
          "explanation": "{{Nun le safegi}} is present perfective: Bela has finished cleaning, so the house is clean now. {{Le nun koki}} describes Johan's past ongoing cooking when Bela arrived, while {{jaxa plasi}} says he is now about to set the plates.",
          "passage": "Bela nun le safegi moy kamer, fe folo baytu sen safe nundin. Johan le nun koki supa denwatu hu Bela le ata, mas nundin te jaxa plasi dyex per mesa."
        },
        {
          "id": "tense-aspect-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I used to read the newspaper.",
          "answer": "Mi le dudoxo gazeta.",
          "accept": [],
          "explanation": "{{Le}} marks the past and {{du-}} marks the habit: {{le dudoxo}}."
        },
        {
          "id": "tense-aspect-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I am about to send a message.",
          "answer": "Mi jaxa irsal mesaje.",
          "accept": [],
          "explanation": "{{Jaxa}} marks the immediate future and precedes the verb."
        },
        {
          "id": "tense-aspect-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi nun le fini misu supa}}.",
          "answer": "I have finished my soup.",
          "accept": [
            "I have finished my soup already."
          ],
          "explanation": "{{Nun le}} is present perfective: the soup is finished and the result is relevant now."
        },
        {
          "id": "tense-aspect-9",
          "type": "fill",
          "prompt": "Complete with the immediate-past marker: {{Mi}} ___ {{glu jusu}}.",
          "blanks": [
            {
              "answer": "jale",
              "accept": []
            }
          ],
          "explanation": "{{Jale}} marks what has just happened.",
          "gloss": "I just drank the juice."
        },
        {
          "id": "tense-aspect-10",
          "type": "fill",
          "prompt": "Complete with the habitual form of {{doxo}}: {{Mi le}} ___ {{gazeta}}.",
          "blanks": [
            {
              "answer": "dudoxo",
              "accept": []
            }
          ],
          "explanation": "The prefix {{du-}} attaches to the verb: {{dudoxo}} = read habitually.",
          "gloss": "I used to read the newspaper."
        }
      ]
    },
    {
      "id": "tense-compound",
      "area": "tenses",
      "title": "Compound tenses",
      "blurb": "Build common two-marker tenses for progressive, perfective, and prospective meaning.",
      "refs": [
        "Grammar pp. 57–58",
        "Lessons 8–10"
      ],
      "notes": [
        "Compound tenses combine two of {{nun, le}}, and {{xa}}. The first marker sets the viewpoint; the second adds aspect.",
        "Common patterns: {{le nun}} (past progressive), {{nun le}} (present perfective), {{xa le}} (future perfective), {{le xa}} (past prospective).",
        "Order is meaningful: {{nun le}} means have done, while {{le nun}} means was doing."
      ],
      "examples": [
        [
          "Mi le nun doxo gazeta.",
          "I was reading the newspaper."
        ],
        [
          "Mi nun le fini ergo.",
          "I have finished work."
        ],
        [
          "Mi xa le fini ergo.",
          "I will have finished work."
        ]
      ],
      "exercises": [
        {
          "id": "tense-compound-1",
          "type": "mcq",
          "prompt": "What was Tom doing at the moment Lena arrived at the restaurant?",
          "options": [
            "{{Lefe ki Lena le preata, Tom le uje fini supa, ji te le haji glu cay.}}",
            "{{Tom le nun yam sesu supa, ji te le no uje glu cay fe den watu.}}",
            "{{Tom le le glu cay leki te le xoru na yam sesu supa in restoran.}}",
            "{{Tom le xa fini sesu supa, mas Lena le awidi of restoran fori.}}",
            "{{Lena le le fini sesu supa leki Tom le preata cel restoran ton doste.}}"
          ],
          "correct": 0,
          "explanation": "{{Le le fini}} is past perfective (had already finished the soup before Lena arrived), while {{le nun glu}} is past progressive (was drinking tea at that moment). Together they match already having finished soup and still drinking tea.",
          "passage": "Denwatu hu Lena le preata cel restoran, Tom le le fini sesu supa ji te le nun glu cay. Fe folo, Tom le abil na fori glu cay ton Lena."
        },
        {
          "id": "tense-compound-2",
          "type": "mcq",
          "prompt": "How does Musa's progress on the message compare with Sam's earlier action?",
          "options": [
            "{{Iji Musa ji Sam nun le fini sesu mesaje lefe ki Musa le swal tas Sam.}}",
            "{{Musa nun eskri mesaje nundin, mas Sam le le fini mesaje lefe satu dua.}}",
            "{{Sam le le fini sesu mesaje leki Musa le swal tas Sam in ofisikamer.}}",
            "{{Musa nun le fini mesaje, mas Sam le no haji fini sesu mesaje denwatu.}}",
            "{{Nilte le xoru na eskri mesaje tas kwanliyen nundin in ofisikamer.}}"
          ],
          "correct": 3,
          "explanation": "Marker order changes meaning: Musa's {{nun le eskri}} (present perfective) means he has finished writing, whereas Sam's {{le nun eskri}} (past progressive) means he was still writing when Musa asked him.",
          "passage": "Musa loga: \"Mi nun le eskri mesaje tas kwanliyen.\" Mas Sam loga: \"Denwatu hu yu le swal tas mi, mi le nun eskri misu mesaje.\""
        },
        {
          "id": "tense-compound-3",
          "type": "mcq",
          "prompt": "Which statement accurately describes Ana's timeline tomorrow afternoon?",
          "options": [
            "{{Fe satu tiga, Ana xa le fini kitabu, ji fe satu lima te xa xoru darsu.}}",
            "{{Fe satu lima, Ana xa nun doxo moy darsu, ji Omar xa awidi cel baytu.}}",
            "{{Fe satu tiga, Ana ji Omar xa nun glu kafe ton etesu doste in kafedom.}}",
            "{{Ana le fini moy darsu jaledin, fe folo te xa no idi cel kitabudom jaxadin.}}",
            "{{Fe satu tiga Ana xa haji doxo, ji fe satu lima te xa uje fini moy darsu.}}"
          ],
          "correct": 4,
          "explanation": "{{Xa nun doxo}} is future progressive (will still be reading at three), while {{xa le fini}} is future perfective (will have already finished the lessons by five). The matching paraphrase captures both ongoing progress and later completion.",
          "passage": "Fe satu tiga jaxadin, Ana xa nun doxo kitabu in kitabudom. Fe satu lima, te xa le fini moy darsu, ji Omar xa ata na glu kafe ton te."
        },
        {
          "id": "tense-compound-4",
          "type": "mcq",
          "prompt": "Which reply from Oliver fits Nini's question about six o'clock?",
          "options": [
            "{{Si, mi xa nun koki to fe satu sisa, fe folo imi xa no yam fe den watu.}}",
            "{{No, mi le le fini supa fe satu care, fe folo to sen bardipul nundin.}}",
            "{{No, mi xa le fini to fe satu lima, fe folo imi xa abil na yam fe satu sisa.}}",
            "{{Si, mi xa xoru na koki to fe satu sisa, mas mi xa fini to fe satu lima.}}",
            "{{No, mi le xa koki supa fe satu lima, mas mi le no fini to in kokikamer.}}"
          ],
          "correct": 2,
          "explanation": "Because cooking runs from four to five, Oliver will not still be cooking at six ({{xa nun koki}}). Instead, the future perfective {{xa le fini to fe satu lima}} accurately reports that the soup will already be finished by five, ready to eat at six.",
          "passage": "Oliver xa xoru na koki supa fe satu care, ji te xa fini to fe satu lima. Nini swal: \"Kam yu xa nun koki supa fe satu sisa?\" — Oliver jawabu: \"___\""
        },
        {
          "id": "tense-compound-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Beni's room-cleaning plan?",
          "options": [
            "{{Beni le le safegi sesu kamer denwatu hu Bela le preata ton mobil.}}",
            "{{Fe folo, Beni xa safegi sesu kamer jaxadin fe soba koski te le no fini to.}}",
            "{{Bela le sahay Beni na safegi kamer dur dua satu lefe ki ete le yam.}}",
            "{{Mobil de Beni le hare lil problema, fe folo te le idi cel bazar solo.}}",
            "{{Beni le no vole na sahay Bela, fe folo te le safegi sesu kamer fe axam.}}"
          ],
          "correct": 1,
          "explanation": "{{Le xa safegi}} is past prospective (was going to clean), which here remained unfulfilled because Beni spent two hours helping Bela ({{le no safegi kamer}}). Moving the room cleaning to tomorrow morning ({{xa safegi ... jaxadin fe soba}}) is the natural continuation.",
          "passage": "Beni le xa safegi sesu kamer fe axam, mas Bela le ata ton lil problema in mobil. Beni le sahay Bela dur dua satu, fe folo te le no safegi kamer."
        },
        {
          "id": "tense-compound-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I was cooking soup.",
          "answer": "Mi le nun koki supa.",
          "accept": [],
          "explanation": "Past progressive is {{le nun}} plus the verb."
        },
        {
          "id": "tense-compound-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I will have bought the tickets.",
          "answer": "Mi xa le kari tiketo.",
          "accept": [],
          "explanation": "Future perfective is {{xa le}} plus the verb {{kari}}."
        },
        {
          "id": "tense-compound-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi nun le kari ovo}}.",
          "answer": "I have bought eggs.",
          "accept": [],
          "explanation": "{{Nun le}} is present perfective: have bought."
        },
        {
          "id": "tense-compound-9",
          "type": "fill",
          "prompt": "Complete with the future-perfective pattern: {{Mi xa}} ___ {{kari tiketo}}.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "{{Xa le}} is future perfective: will have bought.",
          "gloss": "I will have bought the tickets."
        },
        {
          "id": "tense-compound-10",
          "type": "fill",
          "prompt": "Complete with the past-progressive pattern: {{Mi}} ___ ___ {{eskri mesaje}}.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            },
            {
              "answer": "nun",
              "accept": []
            }
          ],
          "explanation": "{{Le nun}} is past progressive: was writing.",
          "gloss": "I was writing a message."
        }
      ]
    },
    {
      "id": "chal-tenses",
      "area": "tenses",
      "title": "Challenge",
      "blurb": "Le, nun ji xa no sen sama; otosu ordenu in jumle sen muhim.",
      "refs": [
        "Grammar pp. 55–58",
        "Lessons 8–10"
      ],
      "notes": [
        "Tense markers open the verb phrase and negation follows them: {{Mi le no kari karta}}, never {{Mi no le kari karta}}.",
        "Two markers stack in a fixed order: {{le nun}} (was doing), {{nun le}} (has done), {{le le}} (had done), {{xa le}} (will have done), {{xa nun}} (will be doing), {{le xa}} (was going to).",
        "The prefix du- marks habit or duration ({{le dudoxo}} = used to read), and an {{eger}} clause keeps the bare verb while the main clause takes {{ger}} or {{ger le}}."
      ],
      "examples": [
        [
          "Ana le nun koki supa denwatu hu Beni le preata.",
          "Ana was cooking soup when Beni arrived."
        ],
        [
          "Lefe ki tren le awidi, Sam le le fini total ergo.",
          "Before the train left, Sam had finished all the work."
        ]
      ],
      "exercises": [
        {
          "id": "chal-tenses-1",
          "type": "mcq",
          "passage": "Ana le xa irsal karta tas Sam jaledin, mas te le no ewreka adresu de Sam. Fe folo, te le telifon te. Nundin fe soba, Sam nun le gibe jawabu.",
          "prompt": "What happened to Ana's plan to send Sam a card yesterday?",
          "options": [
            "{{Ana le irsal karta tas Sam, ji xafe dento te le telifon te.}}",
            "{{Sam le no gibe jawabu koski te le no hare telifon.}}",
            "{{Ana le xa irsal karta, mas te le no abil na ewreka adresu de Sam.}}",
            "{{Ana le no vole na irsal karta, fe folo te le telifon Sam.}}",
            "{{Sam le irsal adresu tas Ana, mas karta le preata dyer.}}"
          ],
          "correct": 2,
          "explanation": "{{Le xa irsal}} means she was going to send, an intention that did not happen; {{mas}} introduces the obstacle {{te le no ewreka adresu de Sam}}. The call is the replacement action, and {{nun le gibe jawabu}} shows Sam has now replied, so no card was sent."
        },
        {
          "id": "chal-tenses-2",
          "type": "mcq",
          "passage": "Eger Bela le hare yawxe, imi ger le buka dwer de kamer. Mas te le no hare to, fe folo imi le intizar in dolo dur des minuto. Xafe to, manixu hu da le ogar in baytu le ata ji le buka dwer tas imi.",
          "prompt": "Ke jumle hare sama mena kom hin texto tem Bela ji dwer?",
          "options": [
            "{{Bela le buka dwer de kamer, fe hataya ki te le no hare yawxe.}}",
            "{{Imi ger le buka dwer, eger Bela le hare yawxe.}}",
            "{{Imi le buka dwer de kamer xafe ki Bela le ewreka yawxe.}}",
            "{{Bela le xa buka dwer, mas manixu le buka to lefe dento.}}",
            "{{Imi le intizar dur des minuto koski dwer le sen klosido.}}"
          ],
          "correct": 1,
          "explanation": "The text is a past counterfactual: {{Eger Bela le hare yawxe, imi ger le buka dwer}}. The key was missing, so we waited ten minutes and then the resident opened the door. Only the option that keeps the unreal condition with {{ger le}} preserves that meaning; the distractor with {{fe hataya ki}} wrongly states that Bela opened the door."
        },
        {
          "id": "chal-tenses-3",
          "type": "mcq",
          "passage": "Denwatu hu Nini le preata cel ofisikamer, Johan le nun diskusi neo plani ton kwanliyen. Ete le le xoru to lefe ki Nini le awidi ex baytu, ji nundin ete nun le fini to.",
          "prompt": "Keto le nun okur denwatu hu Nini le preata cel ofisikamer?",
          "options": [
            "{{Johan ji kwanliyen le nun diskusi neo plani denwatu hu Nini le preata.}}",
            "{{Johan le le fini plani lefe ki Nini le awidi ex baytu.}}",
            "{{Johan le xoru na diskusi plani xafe ki Nini le preata cel ofisikamer.}}",
            "{{Nini le nun diskusi plani ton Johan dur total soba.}}",
            "{{Johan nun le fini na diskusi plani lefe ki Nini le preata.}}"
          ],
          "correct": 0,
          "explanation": "{{Le nun diskusi}} is past progressive: the discussion was already in progress at the moment of arrival. {{Le le xoru}} puts the start before Nini left home, and {{nun le fini}} says it is complete only now, so at her arrival the talk was still running."
        },
        {
          "id": "chal-tenses-4",
          "type": "mcq",
          "passage": "Denwatu hu Johan le sen juni, te le dudoxo gazeta ton sesu patre moy soba. Nundin te no haji doxo to, mas te jale doxo un lungo reporti tem deha de sesu patre. To le sen daymo interesne.",
          "prompt": "Keto sen sati tem Johan ji dudoxo de gazeta ton patre?",
          "options": [
            "{{Te haji doxo gazeta moy soba ton patre, fe hataya ki te le dudoxo to fe sesu juniya.}}",
            "{{Te le nilwatu doxo gazeta, mas te jale doxo reporti.}}",
            "{{Patre jale doxo reporti tem deha de sesu atre ton te.}}",
            "{{Te le dudoxo gazeta ton patre fe sesu juniya, mas nun te no haji fale dento.}}",
            "{{Te xa dudoxo gazeta ton patre xafe ki te xa fini reporti.}}"
          ],
          "correct": 3,
          "explanation": "{{Le dudoxo}} is habitual past, so the daily reading with his father belongs to childhood. {{No haji doxo}} states that the habit has ended, and {{jale doxo}} only reports one report read just now. The distractor with {{haji doxo}} reverses the ending, and the one with {{xa dudoxo}} moves the habit into the future."
        },
        {
          "id": "chal-tenses-5",
          "type": "mcq",
          "passage": "Sam le loga ki te xa le fini total reporti lefe ki kwanliyen xa ruata of xaher fe axam. Mas fe satu lima, te le no haji hare watu. Te jale telifon kwanliyen ji le loga ki te xa le fini to jaxadin fe soba.",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem Sam ji reporti?",
          "options": [
            "{{Sam le fini reporti fe satu lima, ji te le telifon kwanliyen kos to.}}",
            "{{Kwanliyen le ruata of xaher fe soba, fe folo Sam le hare total watu.}}",
            "{{Sam jale fini total reporti, ji te le telifon kwanliyen xafe dento.}}",
            "{{Sam xa le fini reporti fe axam, lefe ki kwanliyen xa ruata cel ofisikamer.}}",
            "{{Sam xa le no fini to fe axam lefe ki kwanliyen xa preata, mas te xa fini to jaxadin.}}"
          ],
          "correct": 4,
          "explanation": "{{Xa le fini}} is a future perfect promise with a deadline in {{lefe ki kwanliyen xa ruata}}. At five o'clock {{te le no haji hare watu}}, so the deadline cannot be met; the promise moves to tomorrow morning, which is what the correct option with {{xa le no fini}} reports."
        },
        {
          "id": "chal-tenses-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: When the manager returned, Ana had sent all the messages and was waiting in the street.",
          "answer": "Denwatu hu kwanliyen le ruata, Ana le le irsal total mesaje ji te le nun intizar in dolo.",
          "accept": [
            "Ana le le irsal total mesaje ji te le nun intizar in dolo denwatu hu kwanliyen le ruata."
          ],
          "explanation": "{{Le le irsal}} is past perfective, placing the sending before the manager's return in {{denwatu hu kwanliyen le ruata}}, while {{le nun intizar}} is past progressive: the waiting was ongoing at that past moment."
        },
        {
          "id": "chal-tenses-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: If Sam had remembered the address, we would have sent the card before the train left.",
          "answer": "Eger Sam le memori adresu, imi ger le irsal karta lefe ki tren le awidi.",
          "accept": [
            "Imi ger le irsal karta lefe ki tren le awidi, eger Sam le memori adresu."
          ],
          "explanation": "A past counterfactual keeps {{le}} in the {{eger}} clause and puts {{ger le}} in the result: {{Eger Sam le memori adresu, imi ger le irsal karta}}. {{Lefe ki}} anchors the sending before the departure."
        },
        {
          "id": "chal-tenses-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Lefe ki mi le awidi ex ofisikamer, mi le le irsal total mesaje, ji mi le xa telifon kwanliyen, mas te le no sen in kamer}}.",
          "answer": "Before I left the office, I had sent all the messages, and I was going to call the manager, but she was not in the room.",
          "accept": [
            "Before I left the office, I had sent all the messages, and I was going to call the manager, but he was not in the room.",
            "Before I left the office, I had sent all the messages, and I was going to call the manager, but they were not in the room."
          ],
          "explanation": "{{Le le irsal}} is had sent, {{le xa telifon}} is was going to call (a past intention), and {{le no sen}} keeps the manager's absence inside the same past frame."
        },
        {
          "id": "chal-tenses-9",
          "type": "fill",
          "prompt": "Lefe ki tren ___ awidi, imi ___ fini total ergo.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            },
            {
              "answer": "le le",
              "accept": []
            }
          ],
          "gloss": "Before the train left, we had finished all the work.",
          "explanation": "The departure is the past reference point, so it takes plain {{le}}; the work was already complete before that point, which requires the past perfective {{le le fini}}."
        },
        {
          "id": "chal-tenses-10",
          "type": "fill",
          "prompt": "Mi ___ glu cay, ji mi ___ awidi cel ergo.",
          "blanks": [
            {
              "answer": "jale",
              "accept": []
            },
            {
              "answer": "jaxa",
              "accept": []
            }
          ],
          "gloss": "I have just drunk tea, and I am about to leave for work.",
          "explanation": "{{Jale}} marks the immediate past, so the tea was drunk moments ago, and {{jaxa}} marks the immediate future for leaving. A general {{le}} or {{xa}} would lose that closeness to the present."
        }
      ]
    },
    {
      "id": "rel-subject",
      "area": "relatives",
      "title": "Subject relatives: hu + da",
      "blurb": "When the relativized noun is the subject of the relative clause, resumptive {{da}} is obligatory.",
      "refs": [
        "Grammar pp. 68–69",
        "Lessons 19–20"
      ],
      "notes": [
        "{{Hu}} introduces every relative clause; it translates who, which, or that.",
        "{{Da}} refers back to the antecedent when the antecedent is the subject of the relative clause.",
        "The relative clause follows the noun it modifies and keeps normal SVO order.",
        "Without {{da}}, the relative clause would have no subject and the reference would be unclear."
      ],
      "examples": [
        [
          "Te sen femixu hu da lubi mi.",
          "She is the woman who loves me."
        ],
        [
          "Bwaw hu da le bujo myaw sen lil.",
          "The dog that caught the cat is small."
        ],
        [
          "Alimyen hu da le gibe kitabu tas mi sen misu doste.",
          "The teacher who gave the book to me is my friend."
        ]
      ],
      "exercises": [
        {
          "id": "rel-subject-1",
          "type": "mcq",
          "prompt": "Which reply from Omar correctly identifies the woman Ana asks about?",
          "options": [
            "{{Femixu hu yu le salom da sen alimyen de Beni in day hospital.}}",
            "{{Te sen misu jara hu yu le sahay da fe marihidin ner fe bazar.}}",
            "{{Te sen alimyen hu da nun ergo in sama lil eskol ton Bela.}}",
            "{{Femixu hu mi le oko da fe soba nun ogar teli fe xaher.}}",
            "{{Te sen kokiyen hu da le no ata cel trendom fe lunadin.}}"
          ],
          "correct": 2,
          "explanation": "Ana asks about {{femixu hu da le salom imi}} — the woman who greeted them (subject relative with {{da}}). The fitting reply identifies her with another subject relative, {{alimyen hu da nun ergo ... ton Bela}}. The distractors flip the role to object relatives ({{hu yu le salom da}}, {{hu yu le sahay da}}) or claim she did not come to the station ({{le no ata}}).",
          "passage": "Ana: \"Omar, femixu hu da le salom imi ner fe trendom sen kete? Te le oko mi mas mi no kone te.\" — Omar: \"___\""
        },
        {
          "id": "rel-subject-2",
          "type": "mcq",
          "prompt": "Which statement matches what happened between Bela's dog and Johan's cat in the park?",
          "options": [
            "{{Bwaw de Bela le bujo myaw de Johan, ji myaw le oko bwaw.}}",
            "{{Myaw de Johan le bujo bwaw de Bela, ji bwaw le idi per drevo.}}",
            "{{Bwaw de Bela le idi per day drevo xafe ki myaw le pawbu cel jarden.}}",
            "{{Myaw de Johan le bujo bwaw de Bela xafe ki bwaw le oko myaw.}}",
            "{{Bwaw de Bela le no bujo myaw, koski myaw le pawbu cel baytu.}}"
          ],
          "correct": 0,
          "explanation": "Each subject relative uses {{hu da}}: {{bwaw de Bela hu da le bujo myaw de Johan}} means Bela's dog caught Johan's cat, and {{myaw hu da le oko bwaw}} means the cat saw the dog. The distractors reverse who caught whom or swap which animal climbed the tree.",
          "passage": "Fe soba, bwaw de Bela hu da le bujo myaw de Johan le pawbu cel jarden. Mas myaw hu da le oko bwaw le idi per day drevo."
        },
        {
          "id": "rel-subject-3",
          "type": "mcq",
          "prompt": "Which statement accurately describes the two men Musa mentioned to Lena?",
          "options": [
            "{{Medisyen le preporta hadya tas Lena, ji Musa le xuli duacalun.}}",
            "{{Mansodar de Musa le xuli duacalun, mas medisyen le preporta hadya.}}",
            "{{Musa le gibe duacalun tas medisyen, ji Lena le xuli hadya.}}",
            "{{Manixu hu da le preporta hadya tas Musa sen medisyen in hospital.}}",
            "{{Medisyen le xuli duacalun de Musa, ji mansodar de Musa le gibe hadya tas Lena.}}"
          ],
          "correct": 4,
          "explanation": "Two separate subject relatives identify two men: {{manixu hu da le xuli duacalun de Musa}} is the doctor, and {{manixu hu da le preporta hadya tas Lena}} is Musa's brother. The distractors swap the doctor and the brother or change who received the gift.",
          "passage": "Musa le loga tas Lena ki manixu hu da le xuli duacalun de Musa sen medisyen. Manixu hu da le preporta hadya tas Lena sen mansodar de Musa."
        },
        {
          "id": "rel-subject-4",
          "type": "mcq",
          "prompt": "Which next sentence logically follows what Oliver observed about the teacher?",
          "options": [
            "{{Fe folo, Tim le gibe neo kitabu tas alimyen fe muxtaridin.}}",
            "{{Nun, Tim abil na doxo neo kitabu in baytu fe axam.}}",
            "{{Oliver le no kari kitabu, koski Tim le maydo kitabu in dukan.}}",
            "{{Alimyen le no gibe kitabu tas Tim, mas te le kari to tas Oliver.}}",
            "{{Tim le no taslum kitabu, koski alimyen le wanji kitabu in eskol.}}"
          ],
          "correct": 1,
          "explanation": "{{Alimyen hu da le gibe neo kitabu tas Tim}} states that the teacher gave the new book to Tim because Tim could not afford to buy it. Therefore Tim can now read the new book at home, rather than giving, selling, or losing it.",
          "passage": "Oliver le xukra alimyen hu da le gibe neo kitabu tas Tim fe bududin. Tim le no hare kufi pesa cel na kari kitabu in dukan."
        },
        {
          "id": "rel-subject-5",
          "type": "mcq",
          "prompt": "Why does Beni want to invite the neighbor?",
          "options": [
            "{{Beni le sahay jara na koki supa, mas jara le no xukra Beni.}}",
            "{{Sam le koki supa tas jara, koski Beni le sen bimar fe xanidin.}}",
            "{{Jara le no visita Beni, fe folo Beni le invita alo manixu.}}",
            "{{Jara le sahay Beni ji le koki supa, fe folo Beni vole na xukra te.}}",
            "{{Beni le vole na maydo supa tas jara, koski jara le no hare yam.}}"
          ],
          "correct": 3,
          "explanation": "Both {{hu da}} clauses make the neighbor the agent acting for Beni: {{jara hu da le sahay Beni}} and {{jara hu da le koki termopul supa tas Beni}}. Reversing the roles turns Beni or Sam into the helper and misses why Beni wants to thank the kind neighbor.",
          "passage": "Beni le loga tas Sam ki te vole na invita jara hu da le sahay Beni fe xanidin. Jara hu da le koki termopul supa tas Beni sen daymo lutufpul."
        },
        {
          "id": "rel-subject-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She is the woman who loves me.",
          "answer": "Te sen femixu hu da lubi mi.",
          "accept": [],
          "explanation": "{{Hu}} introduces the clause; {{da}} is its subject and {{mi}} is its object."
        },
        {
          "id": "rel-subject-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The dog that caught the cat is small.",
          "answer": "Bwaw hu da le bujo myaw sen lil.",
          "accept": [],
          "explanation": "{{Da}} is the subject of the relative clause; {{le}} marks past; the main predicate is {{sen lil}}."
        },
        {
          "id": "rel-subject-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Alimyen hu da le gibe kitabu tas mi sen misu doste}}.",
          "answer": "The teacher who gave the book to me is my friend.",
          "accept": [
            "The teacher who gave the book to me is a friend of mine."
          ],
          "explanation": "{{Da}} is the subject of the relative clause; the main clause is {{Alimyen}} ... {{sen misu doste}}."
        },
        {
          "id": "rel-subject-9",
          "type": "fill",
          "prompt": "Te sen femixu hu ___ lubi ___.",
          "blanks": [
            {
              "answer": "da",
              "accept": []
            },
            {
              "answer": "mi",
              "accept": []
            }
          ],
          "explanation": "{{Da}} is the subject of the relative clause; {{mi}} is its object.",
          "gloss": "She is the woman who loves me."
        },
        {
          "id": "rel-subject-10",
          "type": "fill",
          "prompt": "Bwaw hu da le ___ myaw sen lil.",
          "blanks": [
            {
              "answer": "bujo",
              "accept": []
            }
          ],
          "explanation": "{{Bujo}} is the transitive verb 'catch'; {{myaw}} is its object.",
          "gloss": "The dog that caught the cat is small."
        }
      ]
    },
    {
      "id": "rel-object",
      "area": "relatives",
      "title": "Object relatives: hu … da",
      "blurb": "When the relativized noun is the object inside the relative clause, {{da}} still resumes it after the verb.",
      "refs": [
        "Grammar pp. 68–69",
        "Lessons 19–20"
      ],
      "notes": [
        "The relative clause keeps SVO order even when the antecedent is its object.",
        "The resumptive {{da}} appears where the object would normally appear: {{hu mi lubi da}}.",
        "Do not replace {{da}} with {{dasu}}; {{dasu}} is for possession.",
        "The main clause predicate follows the whole relative clause: {{Kitabu hu mi le kari da sen neo}}."
      ],
      "examples": [
        [
          "Te sen femixu hu mi lubi da.",
          "She is the woman whom I love."
        ],
        [
          "Kitabu hu mi le kari da sen neo.",
          "The book that I bought is new."
        ],
        [
          "Kitabu hu mi le doxo da sen misu to.",
          "The book that I read is mine."
        ]
      ],
      "exercises": [
        {
          "id": "rel-object-1",
          "type": "mcq",
          "prompt": "Which reply from Sam correctly answers Lena's question about the package?",
          "options": [
            "{{Paketi hu yu le kari da fe soba le no preata in ofisikamer.}}",
            "{{Paketi hu mi le taslum da jaledin nun sen per mesa in kokikamer.}}",
            "{{Paketi hu mi le irsal da tas yu nun sen bax kursi in baytu.}}",
            "{{Kitabu hu mi le gibe da tas yu fe bududin sen in yusu bao.}}",
            "{{Paketi hu yu le xuli da jaledin nun sen ner fe dwer de dukan.}}"
          ],
          "correct": 1,
          "explanation": "Lena asks about {{paketi hu mi le irsal da tas yu}} — the package that she sent to Sam. Sam is the receiver, so {{Paketi hu mi le taslum da jaledin}} (the package that I received yesterday) keeps the sender and receiver roles intact. Saying {{paketi hu mi le irsal da tas yu}} flips who sent it.",
          "passage": "Lena: \"Sam, paketi hu mi le irsal da tas yu fe lunadin sen keloka?\" — Sam: \"___\""
        },
        {
          "id": "rel-object-2",
          "type": "mcq",
          "prompt": "Which statement is true about the items Tom and Nini encountered?",
          "options": [
            "{{Tom le oko lama foto in dukan, ji Nini le kari neo karta.}}",
            "{{Karta hu Nini le kari da sen lama, mas foto de Tom sen neo.}}",
            "{{Karta ji foto le sen daymo neo ji kimapul in sama dukan.}}",
            "{{Tom le kari neo karta, ji Nini le oko lama foto in dukan.}}",
            "{{Nini le maydo lama karta tas Tom, ji Tom le kari neo foto.}}"
          ],
          "correct": 3,
          "explanation": "Each object relative puts the actor before the verb and resumes the item with {{da}}: {{Karta hu Tom le kari da}} (the card that Tom bought) is new, while {{foto hu Nini le oko da}} (the photo that Nini saw) is old and cheap. Distractors swap Tom and Nini or mix up the adjectives.",
          "passage": "Karta hu Tom le kari da sen daymo neo ji meli. Mas foto hu Nini le oko da in dukan le sen lama ji nenkimapul."
        },
        {
          "id": "rel-object-3",
          "type": "mcq",
          "prompt": "Which statement correctly explains Omar's relationship with the woman he mentioned?",
          "options": [
            "{{Omar lubi femixu ner fe parke, ji alo femixu in alo xaher kone Bela.}}",
            "{{Femixu ner fe parke lubi Omar, mas Bela no kone femixu in alo xaher.}}",
            "{{Bela lubi femixu hu da ogar teli, ji Omar kone femixu ner fe parke.}}",
            "{{Femixu in alo xaher lubi Omar, mas Omar no kone femixu ner fe parke.}}",
            "{{Omar ji Bela ogar ton sama femixu in baytu ner fe parke.}}"
          ],
          "correct": 0,
          "explanation": "Notice the contrast between the object relative {{femixu hu Omar lubi da}} (whom Omar loves, living near the park) and the subject relative {{femixu hu da kone Bela}} (who knows Bela, living far from the park in another city). The distractors confuse who loves whom or merge the two women.",
          "passage": "Omar le loga tas Bela ki femixu hu Omar lubi da ogar ner fe parke. Mas femixu hu da kone Bela ogar teli fe parke in alo xaher."
        },
        {
          "id": "rel-object-4",
          "type": "mcq",
          "prompt": "Why does Ana feel disappointed about the shirt Tim borrowed?",
          "options": [
            "{{Tim le kari neo roso kamisa mas Ana le no suki tosu kolor.}}",
            "{{Ana le karducudu safe kamisa of Tim, mas Tim le wanji to in baytu.}}",
            "{{Kamisa hu Ana le woxa da le sen bur lefe ki Ana le kardugibe da.}}",
            "{{Tim le gibe neo roso kamisa tas Ana, mas Ana le haja syahe kamisa.}}",
            "{{Ana le kardugibe safe kamisa tas Tim, mas Tim le preporta bur kamisa.}}"
          ],
          "correct": 4,
          "explanation": "{{Kamisa hu Ana le kardugibe da tas Tim}} shows Ana lent a clean red shirt to Tim, whereas {{kamisa hu Tim le preporta da cel Ana}} shows Tim returned it in bad, dirty condition. Distractors reverse who lent the shirt or change its prior condition.",
          "passage": "Kamisa hu Ana le kardugibe da tas Tim le sen daymo safe ji roso. Nun, kamisa hu Tim le preporta da cel Ana sen bur ji no safe."
        },
        {
          "id": "rel-object-5",
          "type": "mcq",
          "prompt": "What will Musa most likely do after reading Beni's message?",
          "options": [
            "{{Musa xa eskri neo poema tas Beni in blue bao fe dyernuru.}}",
            "{{Beni xa doxo poema hu Musa le irsal da tas Beni in blue bao.}}",
            "{{Musa xa buka blue bao xafe ergo cel na doxo poema de Beni.}}",
            "{{Musa xa maydo blue bao in bazar lefe ki te xa fini sesu ergo.}}",
            "{{Beni xa plasi poema hu Musa le eskri da bax mesa in ofisikamer.}}"
          ],
          "correct": 2,
          "explanation": "{{Poema hu mi le eskri da tas yu}} identifies Beni as the writer and Musa as the recipient. Because Beni tells Musa to read it after finishing work, opening the blue bag after work to read Beni's poem is the only logical next action.",
          "passage": "Beni: \"Musa, poema hu mi le eskri da tas yu sen in blue bao per mesa. Am doxo to xafe ki yu xa fini yusu ergo.\""
        },
        {
          "id": "rel-object-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The woman whom I love is a teacher.",
          "answer": "Femixu hu mi lubi da sen alimyen.",
          "accept": [],
          "explanation": "{{Da}} fills the object slot after {{lubi}}; {{sen alimyen}} is the main predicate."
        },
        {
          "id": "rel-object-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The card that I bought yesterday is new.",
          "answer": "Karta hu mi le kari da jaledin sen neo.",
          "accept": [],
          "explanation": "{{Jaledin}} means yesterday; the relative clause precedes the main predicate."
        },
        {
          "id": "rel-object-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Sayfa hu mi le doxo da sen misu to}}.",
          "answer": "The page that I read is mine.",
          "accept": [],
          "explanation": "{{Da}} refers to {{sayfa}} as the object of {{doxo}}; {{misu to}} is the possessive pronoun 'mine'."
        },
        {
          "id": "rel-object-9",
          "type": "fill",
          "prompt": "Karta hu mi le kari ___ sen ___.",
          "blanks": [
            {
              "answer": "da",
              "accept": []
            },
            {
              "answer": "neo",
              "accept": []
            }
          ],
          "explanation": "{{Da}} is the resumptive object of {{kari}}; {{neo}} is the main predicate complement.",
          "gloss": "The card that I bought is new."
        },
        {
          "id": "rel-object-10",
          "type": "fill",
          "prompt": "Femixu hu mi lubi ___ sen alimyen.",
          "blanks": [
            {
              "answer": "da",
              "accept": []
            }
          ],
          "explanation": "{{Da}} resumes {{femixu}} as the object of {{lubi}}.",
          "gloss": "The woman whom I love is a teacher."
        }
      ]
    },
    {
      "id": "rel-possessive",
      "area": "relatives",
      "title": "Possessive relatives: hu … dasu",
      "blurb": "{{Dasu}} is the resumptive possessive adjective inside a relative clause; it means whose.",
      "refs": [
        "Grammar p. 69",
        "Lesson 20"
      ],
      "notes": [
        "{{Dasu}} replaces {{tesu/etesu}} inside a relative clause.",
        "Pattern: noun + {{hu}} + {{dasu}} + possessed noun + predicate.",
        "The possessor can be the subject or object of the relative clause; {{dasu}} marks the possessor role.",
        "Do not use {{tesu}} in this position: {{hu dasu sodar}}, not {{hu tesu sodar}}."
      ],
      "examples": [
        [
          "Te sen manixu hu dasu sodar kone mi.",
          "He is the man whose brother knows me."
        ],
        [
          "Femixu hu dasu bete sen misu doste ogar in xaher.",
          "The woman whose child is my friend lives in the city."
        ],
        [
          "Mi kone manixu hu dasu gami lala meli.",
          "I know a man whose spouse sings beautifully."
        ]
      ],
      "exercises": [
        {
          "id": "rel-possessive-1",
          "type": "mcq",
          "prompt": "Which statement correctly describes the family ties Johan mentioned to Ana?",
          "options": [
            "{{Mansodar de Ana kone manixu, ji bete de manixu xwexi basa in eskol.}}",
            "{{Manixu kone Johan, ji bete de Ana le invita mansodar de Johan cel yam.}}",
            "{{Mansodar de Johan kone Ana, ji bete de manixu le invita Johan cel yam.}}",
            "{{Mansodar de manixu kone Ana, ji mansodar de Johan le invita manixu.}}",
            "{{Bete de Johan kone Ana, ji mansodar de manixu xwexi basa in eskol.}}"
          ],
          "correct": 3,
          "explanation": "Each {{dasu}} attaches to the noun immediately before {{hu}}: {{manixu hu dasu mansodar kone Ana}} means the man's brother knows Ana, and {{mansodar de Johan, hu dasu bete xwexi ...}} means Johan's brother (whose child attends the small school) invited the man to dinner.",
          "passage": "Johan le randevu manixu hu dasu mansodar kone Ana fe lunadin. Mansodar de Johan, hu dasu bete xwexi basa in lil eskol, le invita manixu cel yam."
        },
        {
          "id": "rel-possessive-2",
          "type": "mcq",
          "prompt": "Which reply from Oliver matches the woman Nini wants to thank?",
          "options": [
            "{{Sati, femixu hu dasu manbete xwexi basa ton mi ogar ner fe kitabudom.}}",
            "{{No, manbete hu dasu matre le ewreka yusu yawxe no ogar hinloka.}}",
            "{{Sati, femixu hu da le ewreka yusu yawxe sen jara de misu patre.}}",
            "{{Sati, manixu hu dasu fembete le wanji yusu yawxe ergo in dukan.}}",
            "{{No, bete hu dasu matre le kari neo yawxe nun idi cel bazar.}}"
          ],
          "correct": 0,
          "explanation": "Nini wants to thank {{femixu hu dasu bete le ewreka misu yawxe}} — the mother (possessor), NOT the child who found the key. Oliver's matching reply identifies that woman with {{dasu manbete}} (her son). Distractors treat the finder as the woman herself or switch to a man whose daughter lost the key.",
          "passage": "Nini: \"Oliver, kam yu kone femixu hu dasu bete le ewreka misu yawxe in parke? Mi vole na xukra te.\" — Oliver: \"___\""
        },
        {
          "id": "rel-possessive-3",
          "type": "mcq",
          "prompt": "Which statement is true about the people Bela and Tom saw?",
          "options": [
            "{{Manixu lala daymo meli fe xanidin, ji gami de Bela ergo in restoran.}}",
            "{{Femixu ergo kom kokiyen in restoran, ji gami de manixu le visita Tom.}}",
            "{{Gami de manixu lala meli, ji gami de femixu sen kokiyen in restoran.}}",
            "{{Gami de manixu ergo in restoran, ji gami de femixu lala daymo meli.}}",
            "{{Bela le ore femixu na lala meli, ji Tom le randevu manixu in restoran.}}"
          ],
          "correct": 2,
          "explanation": "In {{manixu hu dasu gami lala daymo meli}}, {{dasu gami}} is the man's spouse who sings beautifully. In {{femixu hu dasu gami ergo kom kokiyen}}, {{dasu gami}} is the woman's spouse who works as a cook. Distractors swap the spouses' activities or drop the possessor link.",
          "passage": "Bela le ore manixu hu dasu gami lala daymo meli fe xanidin. Mas Tom le visita femixu hu dasu gami ergo kom kokiyen in restoran."
        },
        {
          "id": "rel-possessive-4",
          "type": "mcq",
          "prompt": "Who owns the bicycle that Sam fixed yesterday?",
          "options": [
            "{{Duacalun sen to de femsodar de Sam, ji bwaw le bujo jara in parke.}}",
            "{{Duacalun sen to de bwaw, mas femsodar de jara le xuli to tas Sam.}}",
            "{{Duacalun sen to de femsodar de jara, ji Sam le bujo bimar bwaw.}}",
            "{{Duacalun sen to de Sam, mas jara le xuli duacalun jaledin.}}",
            "{{Duacalun sen to de jara, ji femsodar de jara le bujo bimar bwaw.}}"
          ],
          "correct": 4,
          "explanation": "{{Duacalun de jara hu dasu femsodar le bujo bimar bwaw}} uses {{dasu}} to refer back to the neighbor ({{jara}}): the neighbor owns the bicycle, and the neighbor's sister caught the sick dog. Distractors shift ownership to Sam's sister, the neighbor's sister, or Sam himself.",
          "passage": "Sam le xuli duacalun de jara hu dasu femsodar le bujo bimar bwaw. Femsodar de Sam le xukra jara koski te le sahay bwaw."
        },
        {
          "id": "rel-possessive-5",
          "type": "mcq",
          "prompt": "What will Tim most likely ask after hearing Omar's message about the doctor?",
          "options": [
            "{{Tim xa swal tas Omar ku kam medisyen le doxo kitabu de Tim jaledin.}}",
            "{{Tim xa swal tas Omar ku medisyen xa preata cel baytu fe ke satu.}}",
            "{{Tim xa swal tas Omar ku Omar le maydo kitabu de medisyen keseba.}}",
            "{{Tim xa loga tas Omar ki te no kone medisyen hu dasu baytu sen ner.}}",
            "{{Tim xa irsal kitabu de Omar tas dukan lefe ki medisyen xa preata.}}"
          ],
          "correct": 1,
          "explanation": "{{Medisyen hu yu le doxo dasu kitabu}} places {{dasu kitabu}} in its normal object position inside the relative clause (with no extra {{da}}): the doctor whose book Tim read is coming to their house this evening. Because Tim is happy about the visit, asking what time the doctor will arrive ({{ku ... fe ke satu}}) is the natural follow-up.",
          "passage": "Omar: \"Tim, medisyen hu yu le doxo dasu kitabu jaledin xa ata cel imisu baytu fe axam.\" Tim le sen daymo hox fe hin mesaje."
        },
        {
          "id": "rel-possessive-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He is the man whose brother knows me.",
          "answer": "Te sen manixu hu dasu sodar kone mi.",
          "accept": [
            "Te sen manixu hu dasu mansodar kone mi."
          ],
          "explanation": "{{Dasu sodar}} is 'whose brother'; {{kone mi}} is the relative clause."
        },
        {
          "id": "rel-possessive-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The woman whose child is my friend lives in the city.",
          "answer": "Femixu hu dasu bete sen misu doste ogar in xaher.",
          "accept": [],
          "explanation": "The relative clause ends with {{sen misu doste}}; {{ogar in xaher}} is the main predicate."
        },
        {
          "id": "rel-possessive-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi kone manixu hu dasu gami lala meli}}.",
          "answer": "I know a man whose spouse sings beautifully.",
          "accept": [],
          "explanation": "{{Dasu gami}} = whose spouse; {{lala meli}} = sings beautifully."
        },
        {
          "id": "rel-possessive-9",
          "type": "fill",
          "prompt": "Te sen manixu hu ___ sodar kone mi.",
          "blanks": [
            {
              "answer": "dasu",
              "accept": []
            }
          ],
          "explanation": "The relative possessive {{dasu}} is required.",
          "gloss": "He is the man whose brother knows me."
        },
        {
          "id": "rel-possessive-10",
          "type": "fill",
          "prompt": "Femixu hu ___ bete sen misu doste ogar in xaher.",
          "blanks": [
            {
              "answer": "dasu",
              "accept": []
            }
          ],
          "explanation": "{{Dasu bete}} means 'whose child'.",
          "gloss": "The woman whose child is my friend lives in the city."
        }
      ]
    },
    {
      "id": "rel-adjunct",
      "area": "relatives",
      "title": "Adverbial relatives",
      "blurb": "Place, time, manner, and reason relatives use resumptive correlative adverbs such as {{denloka}} and {{denwatu}}.",
      "refs": [
        "Grammar pp. 69–70",
        "Lesson 20"
      ],
      "notes": [
        "Pattern: noun + {{hu}} + clause + {{denloka/denwatu/denmaner/denseba}}.",
        "The correlative adverb may follow the clause or be fronted: {{hu denloka mi ergo}}.",
        "A prepositional alternative uses {{da}}: {{hu mi ergo in da}}.",
        "Use {{denloka}} for place, {{denwatu}} for time, {{denmaner}} for manner, {{denseba}} for reason."
      ],
      "examples": [
        [
          "Kitabudom hu mi ergo denloka sen day.",
          "The library where I work is big."
        ],
        [
          "Din hu mi xa preata denwatu sen lunadin.",
          "The day when I will arrive is Monday."
        ],
        [
          "Mi no suki to hu yu ergo denmaner.",
          "I don't like the way you work."
        ]
      ],
      "exercises": [
        {
          "id": "rel-adjunct-1",
          "type": "mcq",
          "prompt": "Which reply from Ana offers a useful alternative to Sam's closed study place?",
          "options": [
            "{{Denloka hu yu xwexi basa, nil kafedom buka lefe satu des fe soba.}}",
            "{{Kitabudom hu yu le maydo da jaledin sen teli fe imisu xaher.}}",
            "{{Restoran hu denloka mi le yam xa sen klosido fe xanidin.}}",
            "{{Kitabudom hu denloka mi ergo xa sen klosido fe muxtaridin fe soba.}}",
            "{{Fe fato, imi abil na xwexi basa in kafedom hu denloka mi ergo fe muxtaridin.}}"
          ],
          "correct": 4,
          "explanation": "Sam's {{kitabudom hu denloka mi pimpan xwexi basa}} uses {{hu denloka}} to refer back to the library where he studies. Ana responds pragmatically by offering an alternative place where they can study on Thursday ({{kafedom hu denloka mi ergo}}). Other options talk about buying a library, the wrong building, or another closed library.",
          "passage": "Sam: \"Ana, kitabudom hu denloka mi pimpan xwexi basa xa sen klosido fe muxtaridin.\" — Ana: \"___\""
        },
        {
          "id": "rel-adjunct-2",
          "type": "mcq",
          "prompt": "Which statement correctly distinguishes where Beni lives from where people dance?",
          "options": [
            "{{Beni ogar in parke ner fe nahir, ji ren danse in baytu de Beni.}}",
            "{{Multi parke loka teli fe xaher, ji Beni danse in kitabudom.}}",
            "{{Beni ogar in xaher har multi parke, ji ren danse in parke ner fe nahir.}}",
            "{{Ren danse in moy xaher fe xanidin, mas Beni no ogar ner fe nahir.}}",
            "{{Parke ner fe nahir sen loka hu denloka Beni le kostrui sesu baytu.}}"
          ],
          "correct": 2,
          "explanation": "{{Xaher hu denloka Beni ogar}} marks the city as the place where Beni lives, while {{parke hu ren danse in da}} uses the prepositional alternative {{hu ... in da}} to mark the park where people dance on Saturdays. Distractors put Beni living inside the park or invert the locations.",
          "passage": "In xaher hu denloka Beni ogar, hay multi parke. Mas parke hu ren danse in da fe xanidin sen ner fe nahir."
        },
        {
          "id": "rel-adjunct-3",
          "type": "mcq",
          "prompt": "Which next sentence fits Tom's plan for the day his brother arrives?",
          "options": [
            "{{Fe folo, Tom xa idi cel trendom fe lunadin cel na intizar mansodar.}}",
            "{{Fe bududin, Tom xa koki bon yam lefe ki mansodar xa preata cel baytu.}}",
            "{{Mansodar de Tom le uje awidi ex baytu fe bududin fe soba.}}",
            "{{Tom xa no visita trendom fe bududin, koski te le wanji din.}}",
            "{{Mansodar de Tom xa preata fe soladin, fe folo Tom xa koki roti.}}"
          ],
          "correct": 1,
          "explanation": "{{Din hu denwatu mansodar de Tom xa preata sen bududin}} specifies Wednesday as the arrival day with resumptive {{denwatu}}. Buying fresh bread and chocolate cake in advance fits cooking a good meal on Wednesday before his brother arrives ({{lefe ki}}).",
          "passage": "Din hu denwatu mansodar de Tom xa preata sen bududin. Tom jale kari taze roti ji cokolate keke cel den din."
        },
        {
          "id": "rel-adjunct-4",
          "type": "mcq",
          "prompt": "Which statement correctly reflects Oliver's two sentences about places?",
          "options": [
            "{{Ren lala in dukan, ji Bela ogar in dinidom ner fe bazar.}}",
            "{{Bela ogar in multi dinidom, ji ren lala sol in xosu dukan.}}",
            "{{Hay multi dukan in dinidom, ji nilte lala denloka hu Bela ogar.}}",
            "{{Ren lala in dinidom, ji Bela ogar in loka har xosu dukan.}}",
            "{{Multi dinidom loka teli fe Bela, mas ren lala in baytu de Oliver.}}"
          ],
          "correct": 3,
          "explanation": "{{Dinidom hu denloka ren lala}} is a relative clause (churches inside which people sing), whereas {{dukan denloka hu Bela ogar}} is a subordinate clause (few shops in the place where Bela lives). Distractors swap the antecedent so Bela seems to live in churches or people sing in shops.",
          "passage": "Oliver le loga: \"Hay multi dinidom hu denloka ren lala. Mas hay xosu dukan denloka hu Bela ogar.\""
        },
        {
          "id": "rel-adjunct-5",
          "type": "mcq",
          "prompt": "What explains why Nini did not like Johan's work yesterday?",
          "options": [
            "{{Johan le xuli mesa godomo velosi, ji Nini le no suki den maner.}}",
            "{{Johan le xuli mesa godomo hanman, fe folo Nini le sen gadibu.}}",
            "{{Nini le fale ergo de Johan godomo velosi, ji Johan no suki to.}}",
            "{{Johan le no xuli mesa jaledin, koski te le sen daymo pilodo.}}",
            "{{Nini le suki velosi ergo de Johan, mas te le no suki neo mesa.}}"
          ],
          "correct": 0,
          "explanation": "{{Seba hu denseba ...}} gives the reason (Johan did it too quickly), and {{maner hu denmaner ...}} gives the manner (the way Johan fixed the table). Distractors flip the speed ({{hanman}}), reverse who did the work, or flip Nini's dislike into approval.",
          "passage": "Seba hu denseba Nini le no suki ergo de Johan sen ki Johan le fale to godomo velosi. Nini no suki maner hu denmaner Johan xuli mesa."
        },
        {
          "id": "rel-adjunct-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The library where I study is big.",
          "answer": "Kitabudom hu mi xwexi denloka sen day.",
          "accept": [
            "Kitabudom hu denloka mi xwexi sen day.",
            "Kitabudom hu mi xwexi in da sen day.",
            "Kitabudom hu in da mi xwexi sen day."
          ],
          "explanation": "{{Denloka}} is the resumptive place adverb; {{sen day}} is the main predicate."
        },
        {
          "id": "rel-adjunct-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The day when I will arrive is Monday.",
          "answer": "Din hu mi xa preata denwatu sen lunadin.",
          "accept": [
            "Din hu denwatu mi xa preata sen lunadin.",
            "Din hu mi xa preata fe da sen lunadin.",
            "Din hu fe da mi xa preata sen lunadin."
          ],
          "explanation": "{{Xa}} marks future; {{denwatu}} resumes the time noun {{din}}."
        },
        {
          "id": "rel-adjunct-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi no suki to hu yu ergo denmaner}}.",
          "answer": "I don't like the way you work.",
          "accept": [
            "I do not like the way you work."
          ],
          "explanation": "To is the non-specific antecedent; {{denmaner}} resumes the manner."
        },
        {
          "id": "rel-adjunct-9",
          "type": "fill",
          "prompt": "Kitabudom hu mi xwexi ___ sen day.",
          "blanks": [
            {
              "answer": "denloka",
              "accept": []
            }
          ],
          "explanation": "{{Denloka}} marks the place inside the relative clause.",
          "gloss": "The library where I study is big."
        },
        {
          "id": "rel-adjunct-10",
          "type": "fill",
          "prompt": "Din hu mi xa preata ___ sen lunadin.",
          "blanks": [
            {
              "answer": "denwatu",
              "accept": []
            }
          ],
          "explanation": "{{Denwatu}} marks the time inside the relative clause.",
          "gloss": "The day when I will arrive is Monday."
        }
      ]
    },
    {
      "id": "rel-feki",
      "area": "relatives",
      "title": "Non-specific and feki clauses",
      "blurb": "{{To}}/{{te}} + {{hu}} handles non-specific antecedents; {{feki}} replaces {{hu}} plus a resumptive adverb in shorter clauses.",
      "refs": [
        "Grammar pp. 70–72",
        "Lesson 20"
      ],
      "notes": [
        "Non-specific noun phrases use {{to}} or {{te}} as a placeholder: {{to hu mi vole da}} = what I want.",
        "{{Feki}} introduces a noun-modifying clause without a resumptive element.",
        "{{Feki}} can replace {{hu}} + {{denloka/denwatu/denmaner/denseba}}: {{restoran feki imi le yam}}.",
        "Do not confuse {{feki}} (noun-modifying 'that') with {{ki}} (clause complement 'that')."
      ],
      "examples": [
        [
          "Mi no suki restoran feki imi le yam.",
          "I don't like the restaurant where we ate."
        ],
        [
          "Am gibe tas mi to hu mi vole da.",
          "Give me what I want."
        ],
        [
          "Mi suki maner feki yu broxa misu tofa.",
          "I like the way you brush my hair."
        ]
      ],
      "exercises": [
        {
          "id": "rel-feki-1",
          "type": "mcq",
          "prompt": "Which statement matches what Ana told Tom about the restaurant?",
          "options": [
            "{{Ana no suki restoran de randevu, mas kokiyen le sen lutufpul.}}",
            "{{Ana le suki restoran feki imi le yam, mas kokiyen le sen gadibu.}}",
            "{{Tom le no randevu Ana fe xanidin, koski restoran le sen klosido.}}",
            "{{Yam in restoran le sen termopul, fe folo Ana xa ruata denloka.}}",
            "{{Kokiyen le no salom Ana, mas yam le sen daymo taze ji bon.}}"
          ],
          "correct": 0,
          "explanation": "Both {{restoran feki mi le randevu yu}} (the restaurant where I met up with you) and {{maner feki kokiyen le salom imi}} (the way the cook greeted us) use {{feki}} without a resumptive adverb. Ana disliked the restaurant because the food was cold, yet found the cook's greeting kind.",
          "passage": "Ana: \"Tom, mi no suki restoran feki mi le randevu yu fe xanidin. Yam le sen bardipul, mas maner feki kokiyen le salom imi le sen lutufpul.\""
        },
        {
          "id": "rel-feki-2",
          "type": "mcq",
          "prompt": "Which reply from Oliver gives Lena what she asked for?",
          "options": [
            "{{Hinto sen kitabu hu yu le maydo da jaledin in dukan.}}",
            "{{Mi le nota nilto fe soba, fe folo yu xa doxo misu poema.}}",
            "{{Am intizar in kafedom; mi xa irsal hadya tas yusu mansodar.}}",
            "{{Dento sen karta hu alimyen le gibe da tas Bela fe lunadin.}}",
            "{{Hinto sen paper hu mi le eskri misu nota per da fe soba.}}"
          ],
          "correct": 4,
          "explanation": "{{To hu yu le nota da}} uses non-specific {{to + hu ... da}} to mean 'what you wrote down'. Only handing over the paper on which Oliver wrote his morning notes fulfills Lena's request; the distractors offer unrelated items or say he wrote nothing.",
          "passage": "Lena: \"Oliver, mi haja na doxo to hu yu le nota da fe soba. Am gibe tas mi to hu mi haja da nun.\""
        },
        {
          "id": "rel-feki-3",
          "type": "mcq",
          "prompt": "What will Beni most likely do next after watching Johan cook?",
          "options": [
            "{{Beni xa no yam supa de Johan, koski te no suki maner de Johan.}}",
            "{{Johan xa wanji supa in kokikamer fe folo te xa idi cel bazar.}}",
            "{{Beni xa idi cel kokikamer cel na oko ku Johan koki supa kemaner.}}",
            "{{Beni xa maydo supa in dukan lefe ki Johan xa xwexi neo maner.}}",
            "{{Johan xa xwexi maner feki Beni koki supa in kokikamer.}}"
          ],
          "correct": 2,
          "explanation": "{{Maner feki Johan koki supa}} means 'the way Johan cooks soup', and {{to hu Johan fale da}} means 'what Johan does'. Because Beni wants to learn Johan's method, going to the kitchen to watch how Johan cooks ({{ku ... kemaner}}) is the logical next step — not reversing teacher and learner.",
          "passage": "Beni multi suki maner feki Johan koki supa fe soladin. Beni le loga ki te vole na xwexi to hu Johan fale da in kokikamer."
        },
        {
          "id": "rel-feki-4",
          "type": "mcq",
          "prompt": "Why did Tim miss the Globasa lesson according to Musa?",
          "options": [
            "{{Tim le abyasa basa moy din, fe folo te le no haja na ata cel darsu.}}",
            "{{Tim le no abyasa basa, mas xwexiyen hu da le abyasa basa le bon jawabu.}}",
            "{{Musa le no abyasa basa jaledin, fe folo alimyen le no invita Musa.}}",
            "{{Darsu le sen klosido jaledin, fe folo nil xwexiyen le bon jawabu.}}",
            "{{Tim le bon jawabu moy swal in darsu, mas Musa le no ata denloka.}}"
          ],
          "correct": 1,
          "explanation": "{{Seba feki Tim le no ata}} states the reason with {{feki}} (Tim did not practice yesterday). By contrast, {{te hu da le abyasa basa moy din}} uses non-specific {{te + hu da}} for 'the one who practiced every day' — who answered every question well. Distractors blur Tim with that diligent learner.",
          "passage": "Musa: \"Seba feki Tim le no ata cel darsu sen ki te le no abyasa basa jaledin. Mas te hu da le abyasa basa moy din le bon jawabu moy swal.\""
        },
        {
          "id": "rel-feki-5",
          "type": "mcq",
          "prompt": "Who will receive Bela's gift according to what Nini explained?",
          "options": [
            "{{Bela xa gibe neo kitabu tas Nini, koski Nini le xuli duacalun.}}",
            "{{Sam xa gibe neo kitabu tas Bela, koski Bela le sahay Nini.}}",
            "{{Nini xa gibe neo kitabu tas te hu da le kari duacalun fe marihidin.}}",
            "{{Bela xa gibe neo kitabu tas Sam, koski Sam le sahay Nini.}}",
            "{{Bela xa gibe duacalun tas Sam, mas te xa no gibe neo kitabu.}}"
          ],
          "correct": 3,
          "explanation": "{{Te hu da le sahay Nini}} uses non-specific animate {{te + hu da}} for 'the person who helped Nini'. Nini identifies that person as Sam (who fixed her bicycle on Tuesday). Therefore Bela will give the new book to Sam — not to Nini, and not Sam to Bela.",
          "passage": "Bela: \"Mi vole na gibe neo kitabu tas te hu da le sahay Nini fe marihidin.\" — Nini: \"Dente sen Sam; te le xuli misu duacalun fe marihidin.\""
        },
        {
          "id": "rel-feki-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I don't like the restaurant where we met.",
          "answer": "Mi no suki restoran feki imi le randevu.",
          "accept": [],
          "explanation": "{{Feki}} expresses the place where the meeting happened."
        },
        {
          "id": "rel-feki-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Give me what I want.",
          "answer": "Am gibe tas mi to hu mi vole da.",
          "accept": [],
          "explanation": "{{Am}} marks the command; {{to hu mi vole da}} is the non-specific object."
        },
        {
          "id": "rel-feki-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi suki maner feki yu broxa misu tofa}}.",
          "answer": "I like the way you brush my hair.",
          "accept": [],
          "explanation": "{{Maner}} is the noun modified by {{feki}}; {{broxa}} is the verb 'brush'."
        },
        {
          "id": "rel-feki-9",
          "type": "fill",
          "prompt": "Mi no suki restoran ___ imi le randevu.",
          "blanks": [
            {
              "answer": "feki",
              "accept": []
            }
          ],
          "explanation": "{{Feki}} is the compact relative marker for the place where we met.",
          "gloss": "I don't like the restaurant where we met."
        },
        {
          "id": "rel-feki-10",
          "type": "fill",
          "prompt": "Am gibe tas mi to hu mi ___ da.",
          "blanks": [
            {
              "answer": "vole",
              "accept": []
            }
          ],
          "explanation": "{{Vole}} is the verb 'want' inside the relative clause.",
          "gloss": "Give me what I want."
        }
      ]
    },
    {
      "id": "chal-relatives",
      "area": "relatives",
      "title": "Challenge",
      "blurb": "Fe hin darsu, yu xa doxo jumle de Globasa hu da hare multi mon, ji yu xa jawabu swal tem person, xey, watu ji loka.",
      "refs": [
        "Grammar pp. 68–69",
        "Lesson 20"
      ],
      "notes": [
        "Subject relatives put resumptive {{da}} directly after {{hu}} ({{femixu hu da lubi mi}}); object relatives keep SVO order and place {{da}} after the verb ({{femixu hu mi lubi da}}).",
        "Possession inside a relative clause uses {{dasu}} ({{manixu hu dasu sodar kone mi}}), never {{tesu}}; {{sesu}} stays outside relatives for the subject's own possession.",
        "{{Hu denloka}} modifies the noun in front of it ({{kafedom hu denloka Sam ergo}}), while {{denloka hu}} opens a movable adverbial clause ({{Denloka hu Sam ergo, hay kafedom}}). Short place clauses can also use {{feki}} ({{kafedom feki Sam ergo}})."
      ],
      "examples": [
        [
          "Kafedom hu denloka imi le randevu jaledin nun sen klosido.",
          "The café where we met yesterday is now closed."
        ],
        [
          "Misu sodar, hu da nun ogar in alo xaher, xerca neo ergo.",
          "My sibling, who now lives in another city, is looking for a new job."
        ]
      ],
      "exercises": [
        {
          "id": "chal-relatives-1",
          "type": "mcq",
          "passage": "Sam ergo in kafedom hu denloka ren abil na ewreka multi tipo fe kafe. Denloka hu te ergo, hay day parke ji lil hosu. Moy soba, te pawbu cel ergo pas parke, ji te pimpan preata dyer.",
          "prompt": "Sam fale keto denwatu hu te idi cel ergo moy soba?",
          "options": [
            "{{Te pawbu in parke xafe ki te fini ergo, lefe ki te idi cel baytu.}}",
            "{{Kafedom de Sam hare min tipo fe kafe kom alo kafedom, ji te pimpan preata fori.}}",
            "{{Te pawbu pas day parke cel kafedom hu denloka te ergo.}}",
            "{{Day parke ji lil hosu sen in kafedom hu denloka Sam ergo.}}",
            "{{Denloka hu Sam ergo, nil hosu hay, ji te pimpan preata fori.}}"
          ],
          "correct": 2,
          "explanation": "The passage states {{Moy soba, te pawbu cel ergo pas parke}}. The {{denloka hu}} clause only says that a park and a lake are in the place where he works; the distractor with {{in kafedom hu denloka Sam ergo}} wrongly puts the park inside the café, and the {{min tipo fe kafe}} / {{fori}} options invert the passage facts."
        },
        {
          "id": "chal-relatives-2",
          "type": "mcq",
          "passage": "Ana le xa idi cel kitabudom jaledin, mas te le no awidi ex baytu koski te le nun xerca harita hu da le sen in kaxa. Denwatu hu te le fini na xerca, kitabudom le le klosi. Fe folo, te le resta in ogar ji te le doxo kitabu hu te le kari da lefe to.",
          "prompt": "Keseba Ana le resta in ogar jaledin?",
          "options": [
            "{{Kitabudom le le klosi lefe ki te le fini na xerca, denseba te le resta in ogar.}}",
            "{{Te le awidi ex baytu ji te le preata cel kitabudom fe soba.}}",
            "{{Kitabudom le klosi lefe ki te le xoru na xerca harita, fe folo te le no hare watu.}}",
            "{{Te le ewreka harita fori, fe folo te le hare watu na idi cel kitabudom.}}",
            "{{Harita hu te le xerca da le sen in kitabudom, fe folo te le musi na idi denloka.}}"
          ],
          "correct": 0,
          "explanation": "{{Le xa idi}} marks an unfulfilled plan, and {{mas}} plus {{koski}} explain why it failed: she was searching ({{le nun xerca}}) for a map that was in a box, so she never left the house. By the time she finished, {{kitabudom le le klosi}} (past perfect), so she stayed home and read. The {{lefe ki}} option reverses that order, and {{harita hu te le xerca da}} is wrongly placed in the library."
        },
        {
          "id": "chal-relatives-3",
          "type": "mcq",
          "passage": "Bela, hu dasu bete xwexi in misu klase, le visita imi jaledin. Bela ergo in day medisdom, ji te le loga tem neo medis hu da abil na sahay bimaryen velosi. Estudiyen hu da le resta finfe fini le diskusi hin xey dur lungo watu.",
          "prompt": "Keto sen sati tem Bela ji neo medis in hin texto?",
          "options": [
            "{{Bela ergo in misu klase, ji tesu bete xwexi in day medisdom.}}",
            "{{Bela le loga ki neo medis no abil na sahay bimaryen.}}",
            "{{Estudiyen le awidi lefe ki to le fini, fe folo ete le no diskusi neo medis.}}",
            "{{Bela no ergo in misu klase, mas tesu bete xwexi denloka.}}",
            "{{Bela le visita imi koski tesu bete le no xwexi in misu klase.}}"
          ],
          "correct": 3,
          "explanation": "{{Hu dasu bete xwexi in misu klase}} is a non-restrictive possessive relative: {{dasu}} resumes Bela as possessor inside the clause, and the main clause then places her in a clinic, so she does not work at the school. The option's {{tesu bete}} is correct because the possessive sits in a clause whose subject is the child; {{sesu}} there would point back to the child itself."
        },
        {
          "id": "chal-relatives-4",
          "type": "mcq",
          "passage": "Tim le xoru na ergo in neo dukan lefe dua safta. Te pimpan preata fori, ji te nun le xwexi name de moy kliente. Mas nundin, te le ewreka ki dukan hu denloka te ergo xa klosi xafe un mesi.",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem Tim?",
          "options": [
            "{{Te xa resta in hin dukan dur multi nyan koski te le xwexi name de kliente.}}",
            "{{Nun te musi na xerca alo ergo lefe ki dukan xa klosi.}}",
            "{{Te le karar na klosi dukan koski te le sen pilodo dur lungo watu.}}",
            "{{Dukan le klosi lefe ki Tim le xoru na ergo denloka.}}",
            "{{Tim le no xwexi he name, mas te pimpan preata dyer.}}"
          ],
          "correct": 1,
          "explanation": "{{Xa klosi xafe un mesi}} means the shop will close in one month, so a new job must be found before that date; {{nun le xwexi}} and {{pimpan preata fori}} show Tim doing well there. The {{lefe ki Tim le xoru}} option reverses the sequence, and the {{karar na klosi dukan}} option invents a decision that the passage never reports."
        },
        {
          "id": "chal-relatives-5",
          "type": "mcq",
          "passage": "Ana le ewreka ki tesu kitabu no sen in kaxa. Ana: \"Kam yu kone manixu hu dasu bete le cudu misu kitabu jaledin?\" — Beni: \"Mi no kone te, mas misu sodar le loga ki bete hu da le cudu to xwexi in sama eskol kom misu bete.\"",
          "prompt": "Ke jawabu de Ana sen maxim bon duregi hin intrepala tem kitabu?",
          "options": [
            "{{Fe folo, mi xa swal tas manixu hu dasu bete le cudu misu kitabu, koski Beni kone te.}}",
            "{{Mi no haja na xerca kitabu, koski misu bete le cudu to jaledin.}}",
            "{{Beni le cudu misu kitabu, fe folo mi musi na swal tas te.}}",
            "{{Fe folo, mi xa irsal mesaje tas matre de bete hu da le cudu misu kitabu.}}",
            "{{Fe folo, mi xa idi cel eskol cel na swal tem bete hu da le cudu misu kitabu.}}"
          ],
          "correct": 4,
          "explanation": "Beni says {{Mi no kone te}}, so Ana cannot question the man and does not yet know whose mother to contact; the only step her information supports is going to the school, because {{bete hu da le cudu to xwexi}} there. The {{koski Beni kone te}} option contradicts {{Mi no kone te}}."
        },
        {
          "id": "chal-relatives-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The café where my brother works has a big table near the window.",
          "answer": "Kafedom hu denloka misu sodar ergo hare day mesa ner fe janela.",
          "accept": [
            "Kafedom hu misu sodar ergo denloka hare day mesa ner fe janela.",
            "Kafedom hu denloka misu mansodar ergo hare day mesa ner fe janela.",
            "Kafedom hu misu mansodar ergo denloka hare day mesa ner fe janela.",
            "Kafedom feki misu sodar ergo hare day mesa ner fe janela.",
            "Kafedom feki misu mansodar ergo hare day mesa ner fe janela."
          ],
          "explanation": "{{Hu denloka}} modifies {{kafedom}} because the clause describes the café itself; {{ner fe janela}} places the table, and {{hare}} takes {{day mesa}} as a direct object without a preposition."
        },
        {
          "id": "chal-relatives-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Bela, whose child studies in my class, told me that the shop where she works will close in June.",
          "answer": "Bela, hu dasu bete xwexi in misu klase, le loga tas mi ki dukan hu denloka te ergo xa klosi fe mesi sisa.",
          "accept": [
            "Bela, hu dasu bete xwexi in misu klase, le loga tas mi ki dukan hu denloka te ergo xa klosi fe mesi 6.",
            "Bela, hu dasu bete xwexi in misu klase, le loga tas mi ki dukan hu te ergo denloka xa klosi fe mesi sisa.",
            "Bela, hu dasu bete xwexi in misu klase, le loga tas mi ki dukan hu te ergo denloka xa klosi fe mesi 6."
          ],
          "explanation": "The non-restrictive relative takes {{hu dasu bete}}, because {{dasu}} resumes Bela as possessor inside the clause; the complement clause uses {{ki}}, and {{hu denloka}} keeps the shop as the modified noun."
        },
        {
          "id": "chal-relatives-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Femixu hu mi le gibe harita tas da, hu da ergo in kitabudom hu denloka misu sodar xwexi, le loga ki te xa visita imi fe mesi sisa}}.",
          "answer": "The woman I gave the map to, who works in the library where my brother studies, said that she will visit us in June.",
          "accept": [
            "The woman to whom I gave the map, who works in the library where my brother studies, said that she will visit us in June.",
            "The woman whom I gave the map to, who works in the library where my brother studies, said she will visit us in June."
          ],
          "explanation": "{{Hu mi le gibe harita tas da}} is an oblique relative with {{tas da}} resuming {{femixu}}; the second {{hu da}} clause is non-restrictive and adds her workplace, while {{hu denloka}} locates the library."
        },
        {
          "id": "chal-relatives-9",
          "type": "fill",
          "prompt": "Manixu hu ___ sodar xwexi in misu eskol le gibe tas mi harita hu da le resta in ___ kaxa.",
          "blanks": [
            {
              "answer": "dasu",
              "accept": []
            },
            {
              "answer": "tesu",
              "accept": []
            }
          ],
          "explanation": "{{Dasu}} resumes the antecedent {{manixu}} as possessor inside the relative clause, while {{tesu}} marks the box of the man in the following relative clause; {{sesu}} would wrongly make the box belong to the map.",
          "gloss": "The man whose brother studies at my school gave me the map that had stayed in his box."
        },
        {
          "id": "chal-relatives-10",
          "type": "fill",
          "prompt": "Ana pimpan yam in restoran ___ imi le randevu, mas te no suki kafedom hu ___ te ergo.",
          "blanks": [
            {
              "answer": "feki",
              "accept": []
            },
            {
              "answer": "denloka",
              "accept": []
            }
          ],
          "explanation": "{{Feki}} introduces the compact place clause after {{restoran}}, and {{hu denloka}} is the full relative form used after {{kafedom}}.",
          "gloss": "Ana usually eats in the restaurant where we met, but she does not like the café where she works."
        }
      ]
    },
    {
      "id": "cor-ke",
      "area": "correlatives",
      "title": "Interrogative correlatives",
      "blurb": "The {{ke-}} row asks questions: what, who, whose, what kind, how much, how many, where, when, why, how.",
      "refs": [
        "Grammar pp. 42–50",
        "Lessons 10–14"
      ],
      "notes": [
        "{{Ke}} is a determiner and must precede a noun: {{ke kitabu}} = which book.",
        "{{Keto, kete, keoto}}, and {{keete}} are pronouns and stand alone.",
        "{{Kesu}} precedes a noun (whose book); {{kepul}} and {{kemo}} ask about kind and degree.",
        "{{Kekwanti}} asks 'how much'; {{kenumer}} asks 'how many' before a noun."
      ],
      "examples": [
        [
          "Yu ogar keloka?",
          "Where do you live?"
        ],
        [
          "Yu hare kenumer kitabu?",
          "How many books do you have?"
        ],
        [
          "Yu xa idi cel xaher kewatu?",
          "When will you go to the city?"
        ]
      ],
      "exercises": [
        {
          "id": "cor-ke-1",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Ana's question about his family?",
          "options": [
            "{{Ete xa ruata of xaher fe axam, koski etesu bus le preata dyer.}}",
            "{{Ete ogar ton misu femsodar, hu da ergo in day hospital.}}",
            "{{Ete le idi cel neo baytu koski lama baytu le sen godomo lil.}}",
            "{{Ete ogar in lil xaher ner fe nahir, teli fe day bazar.}}",
            "{{Ete le idi cel den xaher yon duacalun, no yon mobil.}}"
          ],
          "correct": 3,
          "explanation": "{{Keloka}} asks 'where'. Only {{Ete ogar in lil xaher ner fe nahir, teli fe day bazar}} supplies a location. The other replies answer when ({{fe axam}}), with whom, why ({{koski}}), or how ({{yon duacalun}}).",
          "passage": "Ana: \"Beni, yusu famil ogar keloka hinwatu? Mi vole na visita ete dur jaxali mesi.\" — Beni: \"___\""
        },
        {
          "id": "cor-ke-2",
          "type": "mcq",
          "prompt": "Which question means 'How many tickets do you have?'",
          "options": [
            "{{Yu hare kenumer tiketo?}}",
            "{{Yu hare kekwanti tiketo?}}",
            "{{Yu hare kepul tiketo?}}",
            "{{Yu hare kemo tiketo?}}",
            "{{Yu hare tiketo keloka?}}"
          ],
          "correct": 0,
          "explanation": "{{Kenumer}} asks 'how many' and precedes the counted noun.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which question means '{term}'",
            "pool": [
              [
                "How many tickets do you have?",
                "Yu hare kenumer tiketo?",
                "{{Kenumer}} asks 'how many' and precedes the counted noun."
              ],
              [
                null,
                "Yu hare kekwanti tiketo?",
                null
              ],
              [
                "What kind of ticket do you have?",
                "Yu hare kepul tiketo?",
                "{{Kepul}} asks for a kind."
              ],
              [
                null,
                "Yu hare kemo tiketo?",
                null
              ],
              [
                "Where do you have the ticket?",
                "Yu hare tiketo keloka?",
                "{{Keloka}} asks for a place."
              ],
              [
                "When do you have the ticket?",
                "Yu hare tiketo kewatu?",
                "{{Kewatu}} asks for a time."
              ]
            ]
          }
        },
        {
          "id": "cor-ke-3",
          "type": "mcq",
          "prompt": "Which answer from Omar fits Lena's question about water?",
          "options": [
            "{{Am gibe tas mi bankwanti sui; mi no sen daymo suikal.}}",
            "{{Am gibe tas mi kopa de sui xafe satu dua fe dyernuru.}}",
            "{{Am gibe tas mi tiga neo botela, koski mi le wanji misu to.}}",
            "{{Am gibe tas mi bardipul sui, no termopul sui.}}",
            "{{Am gibe tas mi sui koski mi le velosi pawbu in parke.}}"
          ],
          "correct": 0,
          "explanation": "{{Kekwanti}} asks 'how much' (quantity/amount). {{Bankwanti sui}} ('some amount of water') directly answers the quantity question, unlike the time, count, kind, or reason replies.",
          "passage": "Lena: \"Omar, yu vole kekwanti sui in yusu kopa? Mi jaxa gibe to tas yu.\" — Omar: \"___\""
        },
        {
          "id": "cor-ke-4",
          "type": "mcq",
          "prompt": "Which reply from Sam answers both of Tim's questions about singing?",
          "options": [
            "{{Mi le xwexi na lala in eskol, ji mi le abyasa to fe axam.}}",
            "{{Mi le xwexi na lala koski mi lubi musika, ji mi le abyasa to moy din.}}",
            "{{Mi le abyasa to lima satu moy safta ton misu alimyen in ofisi.}}",
            "{{Mi le xwexi na lala ton misu femsodar, ji te le gibe tas mi kitabu.}}",
            "{{Mi lala kufimo bon hinwatu, ji mi le abyasa to ton koro moy din.}}"
          ],
          "correct": 4,
          "explanation": "{{Kemo}} asks about degree ('how well') and {{kemaner}} asks about manner ('in what way'). Sam's reply gives both degree ({{kufimo bon}}) and method ({{ton koro}}), whereas the distractors answer place, time, reason, count, or companion.",
          "passage": "Tim: \"Sam, yu le xwexi na lala kemo bon, ji yu le abyasa kemaner?\" — Sam: \"___\""
        },
        {
          "id": "cor-ke-5",
          "type": "mcq",
          "prompt": "Which reply from Bela answers Musa's question about the bottle?",
          "options": [
            "{{To le sen per mesa fe soba, mas nilte le oko to fe dyernuru.}}",
            "{{To sen botela de Oliver; te le wanji to hinloka jaledin.}}",
            "{{To sen kancali blue botela, no roso botela.}}",
            "{{Hay dua botela in kokikamer, mas oto sen kal.}}",
            "{{Oliver le preporta botela koski te le sen suikal.}}"
          ],
          "correct": 1,
          "explanation": "{{Kesu}} asks 'whose' (possession). Only {{To sen botela de Oliver}} identifies the owner; the other replies give time, appearance, count, or reason.",
          "passage": "Musa: \"Bela, hin botela per mesa sen kesu to? Mi le ewreka to in kitabudom fe soba.\" — Bela: \"___\""
        },
        {
          "id": "cor-ke-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Where do you live?",
          "answer": "Yu ogar keloka?",
          "accept": [],
          "explanation": "{{Keloka}} is the interrogative place adverb."
        },
        {
          "id": "cor-ke-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Why did the child cry?",
          "answer": "Nini le wawa keseba?",
          "accept": [],
          "explanation": "{{Keseba}} asks for a reason; {{wawa}} is the echo-object verb 'cry'."
        },
        {
          "id": "cor-ke-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Yu xa idi cel xaher kewatu}}?",
          "answer": "When will you go to the city?",
          "accept": [],
          "explanation": "{{Kewatu}} asks for the time; {{xa}} marks future."
        },
        {
          "id": "cor-ke-9",
          "type": "fill",
          "prompt": "Yu ogar ___?",
          "blanks": [
            {
              "answer": "keloka",
              "accept": []
            }
          ],
          "explanation": "{{Keloka}} is the place question word.",
          "gloss": "Where do you live?"
        },
        {
          "id": "cor-ke-10",
          "type": "fill",
          "prompt": "Yu hare ___ tiketo?",
          "blanks": [
            {
              "answer": "kenumer",
              "accept": []
            }
          ],
          "explanation": "{{Kenumer}} before a noun asks 'how many'.",
          "gloss": "How many tickets do you have?"
        }
      ]
    },
    {
      "id": "cor-hin-den",
      "area": "correlatives",
      "title": "Demonstrative correlatives",
      "blurb": "{{Hin-}} points to what is near; {{den-}} points to what is farther away, in space, time, or discourse.",
      "refs": [
        "Grammar pp. 42–50",
        "Lessons 4–6"
      ],
      "notes": [
        "{{Hin/den}} are determiners and need a noun: {{hin kitabu, den kitabu}}.",
        "{{Hinto/dento}} are pronouns: {{Hinto sen kitabu}}.",
        "{{Hinte/dente}} refer to animate beings; {{hinete/denete}} are plural.",
        "{{Hinloka}} = here; {{denloka}} = there; {{hinwatu}} = now; {{denwatu}} = then."
      ],
      "examples": [
        [
          "Hin kitabu sen neo, ji den kitabu sen lama.",
          "This book is new, and that book is old."
        ],
        [
          "Hinto sen kitabu, ji dente sen misu doste.",
          "This is a book, and that is my friend."
        ],
        [
          "Mi ergo hinloka.",
          "I work here."
        ]
      ],
      "exercises": [
        {
          "id": "cor-hin-den-1",
          "type": "mcq",
          "prompt": "What is true about the two cards Johan noticed?",
          "options": [
            "{{Karta ner fe janela sen neo, mas karta ner fe Johan sen kotor.}}",
            "{{Moy dua karta per mesa sen lama ji kotor fe soba.}}",
            "{{Johan oko safe karta ner fe te, mas lama karta loka ner fe janela.}}",
            "{{Karta ner fe Johan sen lama, mas karta ner fe janela sen safe.}}",
            "{{Nil karta sen kotor, koski Johan le safegi moy dua karta.}}"
          ],
          "correct": 2,
          "explanation": "{{Hin karta}} refers to the closer card near Johan ({{neo ji safe}}), and {{den karta}} refers to the farther card near the window ({{lama ji kotor}}).",
          "passage": "Johan le oko dua karta per mesa. Hin karta ner fe te sen neo ji safe, mas den karta ner fe janela sen lama ji kotor."
        },
        {
          "id": "cor-hin-den-2",
          "type": "mcq",
          "prompt": "Which reply from Tom fits Ana's question about what he is holding?",
          "options": [
            "{{Hinto sen basketo de taze pingo cel imisu famil.}}",
            "{{Hinte sen misu neo doste, hu da ergo in bazar.}}",
            "{{Dente le ata fe soba, mas te jale awidi cel baytu.}}",
            "{{Hinloka hay day drevo, mas to no hare pingo hinwatu.}}",
            "{{Hinwatu mi no hare pesa cel na kari neo topi in bazar.}}"
          ],
          "correct": 0,
          "explanation": "Ana asks about an object far from her using {{dento}} ('that thing'). Holding it close, Tom answers with the inanimate near pronoun {{hinto}} ('this thing') followed by {{sen basketo}}. {{Hinte}}/{{dente}} refer to animate beings, not a basket.",
          "passage": "Ana: \"Tom, dento in yusu hanta sen keto? Mi no abil na bon oko to of hinloka.\" — Tom: \"___\""
        },
        {
          "id": "cor-hin-den-3",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Bela's baskets?",
          "options": [
            "{{Den lama oto loka ner fe dwer, ji Bela le plasi hin neo oto in jarden.}}",
            "{{Nil basketo sen ner fe dwer, koski Bela le maydo moyoto jaledin.}}",
            "{{Hin neo oto sen kotor, mas den lama oto in jarden sen safe ji meli.}}",
            "{{Fe axam, Bela xa yongu hin neo oto cel roti ji pingo in kokikamer.}}",
            "{{Bela le kari nil basketo nundin, mas te le ewreka dua denoto.}}"
          ],
          "correct": 3,
          "explanation": "{{Hinoto}} points to the near plural inanimate items (the three new baskets by the door), while {{denoto}} points to the distant old baskets moved to the garden. Using the new {{hinoto}} for bread and apples is the only logical continuation.",
          "passage": "Bela le kari tiga neo basketo in bazar. Te le plasi hinoto ner fe dwer, ji te le porta den lama oto cel jarden."
        },
        {
          "id": "cor-hin-den-4",
          "type": "mcq",
          "prompt": "What is true about what Sam pointed out to Omar in the park?",
          "options": [
            "{{Bao de Musa estay ner fe drevo, mas Musa side bax kursi.}}",
            "{{Musa sen doste de Omar, ji dento bax kursi sen bao de Sam.}}",
            "{{Dente ner fe drevo sen bwaw de Musa, mas dento sen tesu topi.}}",
            "{{Nil person estay ner fe drevo, ji kursi in parke sen kal.}}",
            "{{Musa sen person ner fe drevo, ji tesu bao loka bax kursi.}}"
          ],
          "correct": 4,
          "explanation": "{{Dente}} refers to an animate being (Sam's friend Musa standing near the tree), whereas {{dento}} refers to an inanimate object (Musa's bag under the chair). Remember pronoun possessors take {{-su}} ({{tesu bao}}).",
          "passage": "Sam ji Omar sampo in parke. Sam ixara drevo ji loga: \"Dente ner fe drevo sen misu doste Musa, ji dento bax kursi sen tesu bao.\""
        },
        {
          "id": "cor-hin-den-5",
          "type": "mcq",
          "prompt": "Which word means 'in this way'?",
          "options": [
            "{{hinmaner}}",
            "{{hinloka}}",
            "{{hinwatu}}",
            "{{hinseba}}",
            "{{hinkwanti}}"
          ],
          "correct": 0,
          "explanation": "{{Hinmaner}} is manner; {{hinloka}} is place, {{hinwatu}} time, {{hinseba}} reason, and {{hinkwanti}} amount.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'in this way'",
                "hinmaner",
                "{{Hinmaner}} is manner; {{hinloka}} is place, {{hinwatu}} time, {{hinseba}} reason, and {{hinkwanti}} amount."
              ],
              [
                "'here'",
                "hinloka",
                "{{Hin-}} + {{loka}} (place)."
              ],
              [
                "'now, at this time'",
                "hinwatu",
                "{{Hin-}} + {{watu}} (time)."
              ],
              [
                "'for this reason'",
                "hinseba",
                "{{Hin-}} + {{seba}} (reason)."
              ],
              [
                "'this much'",
                "hinkwanti",
                "{{Hin-}} + {{kwanti}} (amount)."
              ]
            ]
          }
        },
        {
          "id": "cor-hin-den-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: This is a card, and that is my friend.",
          "answer": "Hinto sen karta, ji dente sen misu doste.",
          "accept": [],
          "explanation": "Use pronoun forms {{hinto}} and {{dente}} when no noun follows."
        },
        {
          "id": "cor-hin-den-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I work here.",
          "answer": "Mi ergo hinloka.",
          "accept": [],
          "explanation": "{{Hinloka}} is the place correlative 'here'."
        },
        {
          "id": "cor-hin-den-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Denwatu hu mi le sen juni, mi le ogar in deha}}.",
          "answer": "When I was young, I lived in a village.",
          "accept": [],
          "explanation": "{{Denwatu hu}} introduces the time clause; {{le}} marks past."
        },
        {
          "id": "cor-hin-den-9",
          "type": "fill",
          "prompt": "___ basketo sen neo.",
          "blanks": [
            {
              "answer": "Hin",
              "accept": []
            }
          ],
          "explanation": "{{Hin}} is the near demonstrative determiner before {{basketo}}.",
          "gloss": "This basket is new."
        },
        {
          "id": "cor-hin-den-10",
          "type": "fill",
          "prompt": "Hinto sen karta, ji ___ sen misu doste.",
          "blanks": [
            {
              "answer": "dente",
              "accept": []
            }
          ],
          "explanation": "{{Dente}} is the animate demonstrative pronoun.",
          "gloss": "This is a card, and that is my friend."
        }
      ]
    },
    {
      "id": "cor-ban-moy-nil",
      "area": "correlatives",
      "title": "Indefinite, universal, negative",
      "blurb": "{{Ban-}} means some/certain, {{moy-}} means every/all, and {{nil-}} means no/none.",
      "refs": [
        "Grammar pp. 42–50",
        "Lesson 9"
      ],
      "notes": [
        "Determiners {{ban, moy}}, and {{nil}} require a following noun: {{ban nini, moy nini, nil nini}}.",
        "Pronouns end in -to (thing) or {{-te}} (animate): {{banto, bante}}; {{nilto, nilte}}.",
        "{{Moyun}} is a determiner meaning 'each' (followed by a noun or {{te}}/{{to}}), distinct from {{moy}} 'every/all'.",
        "{{Nil-}} also combines with time, place, manner, and reason: {{nilwatu, nilloka, nilmaner, nilseba}}."
      ],
      "examples": [
        [
          "Bante le ata, mas nilte le gibe sahay.",
          "Somebody came, but nobody gave help."
        ],
        [
          "Moyte doxo in kitabudom.",
          "Everybody reads in the library."
        ],
        [
          "Nilto sen asan.",
          "Nothing is easy."
        ]
      ],
      "exercises": [
        {
          "id": "cor-ban-moy-nil-1",
          "type": "mcq",
          "prompt": "What happened outside Lena's house in the morning?",
          "options": [
            "{{Nilte le ata cel patyo, mas Lena le safegi moyto velosi.}}",
            "{{Un person le ata na oko sanduku, mas nil person le sahay Lena.}}",
            "{{Moyte in dolo le ata na sahay Lena ton wazenpul sanduku.}}",
            "{{Bante le porta sanduku cel kokikamer, mas Lena le no oko te.}}",
            "{{Oliver le sokutugi sanduku, mas te le velosi gibe sahay tas Lena.}}"
          ],
          "correct": 1,
          "explanation": "{{Bante}} means 'somebody' (a person came to look), while {{nilte}} means 'nobody' (zero people gave help). Therefore one person appeared, but no one helped Lena.",
          "passage": "Fe soba, wazenpul sanduku le sokutu of mesa in patyo de Lena. Bante le ata na oko to, mas nilte le gibe sahay tas Lena."
        },
        {
          "id": "cor-ban-moy-nil-2",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about the park when the rain started?",
          "options": [
            "{{Fe folo, moyte le resta in patyo na oko solapul asman.}}",
            "{{Nilte le awidi ex parke, koski barix le sen daymo sotilil.}}",
            "{{Fe folo, tesu jaketa le sencu gile, ji te le idi cel kafedom.}}",
            "{{Musa le gibe sesu xansia tas moyte in parke dur barix.}}",
            "{{Barix le fini fe soba, fe folo parke le haji sen pul.}}"
          ],
          "correct": 2,
          "explanation": "{{Moyte}} means 'everyone' fled for shelter, while Musa had no umbrella ({{no hare xansia}}). His jacket getting wet and his heading into a café follows naturally from that situation.",
          "passage": "Fe dyernuru, barix le xoru in parke. Moyte le velosi pawbu bax sakfu or cel baytu, mas Musa le no hare xansia."
        },
        {
          "id": "cor-ban-moy-nil-3",
          "type": "mcq",
          "prompt": "Why could Ana not leave in her car in the morning?",
          "options": [
            "{{Te le ewreka yawxe per mesa, mas mobil le no hare pesa.}}",
            "{{Bante le cudu mobil de Ana jaledin fe axam of dolo.}}",
            "{{Ana le no vole na idi cel ofisi koski te le sen bimar.}}",
            "{{Te le no ewreka he un xey in baytu, fe folo yawxe haji sen poshayne.}}",
            "{{Yawxe le sen in bao de Johan, mas Johan le idi cel hospital.}}"
          ],
          "correct": 3,
          "explanation": "{{Moyloka}} means 'everywhere' and {{nilto}} means 'nothing'. After searching everywhere in the house, Ana found nothing, so her keys remained missing.",
          "passage": "Ana le xerca sesu yawxe moyloka in baytu fe soba. Te le xerca to per mesa, bax kursi, ji in bao, mas te le ewreka nilto."
        },
        {
          "id": "cor-ban-moy-nil-4",
          "type": "mcq",
          "prompt": "Which reply from Sam corrects Bela's assumption about the children?",
          "options": [
            "{{No, sol ban nini yuxi esportu denloka; banete doxo in kitabudom.}}",
            "{{Si, nil nini yuxi esportu in parke, koski moyte sen in eskol.}}",
            "{{Si, moyte yuxi esportu in parke, ji nilte doxo in kitabudom.}}",
            "{{Si, moy nini le awidi ex parke jaledin fe axam.}}",
            "{{No, ban nini no abil na yuxi esportu koski parke sen klosido.}}"
          ],
          "correct": 0,
          "explanation": "Bela hears laughter and asks if {{moy nini}} ('every child') is playing. Sam's correction uses {{ban nini}} ('some children') contrasted with {{banete}} ('some others') reading in the library.",
          "passage": "Bela: \"Kam moy nini yuxi esportu in parke nundin? Mi ore hox soti.\" — Sam: \"___\""
        },
        {
          "id": "cor-ban-moy-nil-5",
          "type": "mcq",
          "prompt": "How did Tom distribute the new books to his students?",
          "options": [
            "{{Nil xwexiyen le taslum kitabu of Tom dur darsu.}}",
            "{{Sol un xwexiyen le taslum kitabu, ji banete le no hare to.}}",
            "{{Moy xwexiyen le yongu sol un lama kitabu in darsu.}}",
            "{{Tom le kari dua kitabu, mas te le maydo moyoto.}}",
            "{{Moyun xwexiyen le taslum sesu neo kitabu of Tom.}}"
          ],
          "correct": 4,
          "explanation": "{{Moyun}} ('each one') emphasizes individual recipients, distinct from {{moy}} ('all' collectively). Tom gave one book to each student individually rather than one shared copy for the whole class.",
          "passage": "Alimyen Tom le gibe un neo kitabu tas moyun xwexiyen in darsu. Te le no gibe un kitabu tas moy xwexiyen fe samawatu."
        },
        {
          "id": "cor-ban-moy-nil-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Somebody is waiting for you.",
          "answer": "Bante intizar yu.",
          "accept": [],
          "explanation": "{{Bante}} is the animate indefinite pronoun; {{intizar}} takes {{yu}} as object."
        },
        {
          "id": "cor-ban-moy-nil-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Nobody knows the answer.",
          "answer": "Nilte jixi jawabu.",
          "accept": [],
          "explanation": "{{Nilte}} is 'nobody'; {{jixi}} is transitive 'know'."
        },
        {
          "id": "cor-ban-moy-nil-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Moywatu mi le vole na xwexi Globasa}}.",
          "answer": "I always wanted to learn Globasa.",
          "accept": [],
          "explanation": "{{Moywatu}} = always; {{na xwexi}} is the infinitive complement."
        },
        {
          "id": "cor-ban-moy-nil-9",
          "type": "fill",
          "prompt": "___ nini yuxi in parke.",
          "blanks": [
            {
              "answer": "Ban",
              "accept": []
            }
          ],
          "explanation": "{{Ban}} means 'some' before a noun.",
          "gloss": "Some children play in the park."
        },
        {
          "id": "cor-ban-moy-nil-10",
          "type": "fill",
          "prompt": "___te jixi jawabu.",
          "blanks": [
            {
              "answer": "Nil",
              "accept": []
            }
          ],
          "explanation": "{{Nilte}} is the negative animate pronoun 'nobody'.",
          "gloss": "Nobody knows the answer."
        }
      ]
    },
    {
      "id": "cor-alo-sama",
      "area": "correlatives",
      "title": "Alternative and identical",
      "blurb": "{{Alo-}} means other/another/different; {{sama-}} means same.",
      "refs": [
        "Grammar pp. 42–50",
        "Lesson 17"
      ],
      "notes": [
        "{{Alo}} and {{sama}} are determiners and need a noun: {{alo kitabu, sama kitabu}}.",
        "{{Alote}} means 'somebody else' or 'the other one'; {{samato}} means 'the same thing'.",
        "Manner, place, time, and reason forms: {{alomaner/samamaner, aloloka/samaloka, alowatu/samawatu, aloseba/samaseba}}.",
        "{{Sama kom}} introduces comparison: {{sama kom mi}} = the same as me."
      ],
      "examples": [
        [
          "Mi le kari alo kitabu, no sama kitabu.",
          "I bought another book, not the same book."
        ],
        [
          "Alote le gibe tas mi sama kitabu.",
          "Someone else gave me the same book."
        ],
        [
          "Imi sen samaloka.",
          "We are in the same place."
        ]
      ],
      "exercises": [
        {
          "id": "cor-alo-sama-1",
          "type": "mcq",
          "prompt": "What is true about the shirt Omar bought today?",
          "options": [
            "{{Kamisa hu Omar le kari da nundin sen sama kamisa de jaledin.}}",
            "{{Omar le maydo sesu blue kamisa, ji te le no kari he ban kamisa.}}",
            "{{Kamisa de nundin sen alopul kom blue kamisa de jaledin.}}",
            "{{Jaledin Omar le kari dua roso kamisa in sama bazar.}}",
            "{{Omar le no kari alo kamisa koski bazar le sen klosido.}}"
          ],
          "correct": 2,
          "explanation": "{{Alo}} means 'other / a different' and {{sama}} means 'the same'. Saying {{alo kamisa; ... no sama kamisa}} contrasts today's different shirt with yesterday's blue shirt.",
          "passage": "Jaledin, Omar le kari blue kamisa in bazar. Nundin, te le kari alo kamisa; te le no kari sama kamisa."
        },
        {
          "id": "cor-alo-sama-2",
          "type": "mcq",
          "prompt": "Which reply from Beni fits Ana's question about the photo?",
          "options": [
            "{{Yu le gibe tas mi sama foto in kokikamer fe soba; yu le no irsal to.}}",
            "{{Alote le gibe tas mi sama foto ner fe bazar fe soba.}}",
            "{{Mi le irsal alo foto tas Oliver of misu ofisi.}}",
            "{{Den foto le sokutu in sui, fe folo to sen kotor.}}",
            "{{Mi le kari samapul foto tas yu in neo kitabudom.}}"
          ],
          "correct": 1,
          "explanation": "{{Alote}} means 'somebody else' and {{sama foto}} means 'the same photo'. Ana rules herself out and asks {{kete}} ('who') gave Beni the photo; only Beni's answer naming {{alote}} directly fits.",
          "passage": "Ana: \"Beni, mi le no irsal den meli foto tas yu fe soba. Kete le gibe to tas yu?\" — Beni: \"___\""
        },
        {
          "id": "cor-alo-sama-3",
          "type": "mcq",
          "prompt": "Which word means 'in a different way'?",
          "options": [
            "{{alomaner}}",
            "{{aloloka}}",
            "{{alowatu}}",
            "{{aloseba}}",
            "{{alokwanti}}"
          ],
          "correct": 0,
          "explanation": "{{Alomaner}} is manner; the others are place, time, reason, and amount.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'in a different way'",
                "alomaner",
                "{{Alomaner}} is manner; the others are place, time, reason, and amount."
              ],
              [
                "'elsewhere'",
                "aloloka",
                "{{Alo-}} + {{loka}} (place)."
              ],
              [
                "'at another time'",
                "alowatu",
                "{{Alo-}} + {{watu}} (time)."
              ],
              [
                "'for another reason'",
                "aloseba",
                "{{Alo-}} + {{seba}} (reason)."
              ],
              [
                "'another amount'",
                "alokwanti",
                "{{Alo-}} + {{kwanti}} (amount)."
              ]
            ]
          }
        },
        {
          "id": "cor-alo-sama-4",
          "type": "mcq",
          "prompt": "Which word means 'at the same time'?",
          "options": [
            "{{samawatu}}",
            "{{samaloka}}",
            "{{samamaner}}",
            "{{samaseba}}",
            "{{samato}}"
          ],
          "correct": 0,
          "explanation": "{{Samawatu}} combines {{sama}} with {{watu}} 'time'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'at the same time'",
                "samawatu",
                "{{Samawatu}} combines {{sama}} with {{watu}} 'time'."
              ],
              [
                "'in the same place'",
                "samaloka",
                "Sama + loka."
              ],
              [
                "'in the same way'",
                "samamaner",
                "Sama + maner."
              ],
              [
                "'for the same reason'",
                "samaseba",
                "Sama + seba."
              ],
              [
                "'the same thing'",
                "samato",
                "{{Sama}} + {{to}}: the same inanimate thing."
              ]
            ]
          }
        },
        {
          "id": "cor-alo-sama-5",
          "type": "mcq",
          "prompt": "Which phrase means 'the same thing'?",
          "options": [
            "{{samato}}",
            "{{sama}}",
            "{{samate}}",
            "{{samaloka}}",
            "{{samapul}}"
          ],
          "correct": 0,
          "explanation": "{{Samato}} is the inanimate identical pronoun 'the same thing'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which phrase means {term}?",
            "pool": [
              [
                "'the same thing'",
                "samato",
                "{{Samato}} is the inanimate identical pronoun 'the same thing'."
              ],
              [
                "'same' as an adjective",
                "sama",
                "{{Sama}} is the bare determiner/adjective."
              ],
              [
                "'the same person'",
                "samate",
                "{{Samate}} is the animate identical pronoun."
              ],
              [
                "'the same place'",
                "samaloka",
                "Sama + loka."
              ],
              [
                "'of the same kind'",
                "samapul",
                "{{-pul}} marks 'full of the same quality'."
              ]
            ]
          }
        },
        {
          "id": "cor-alo-sama-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I want another photo.",
          "answer": "Mi vole alo foto.",
          "accept": [],
          "explanation": "{{Alo}} is a determiner before {{foto}}."
        },
        {
          "id": "cor-alo-sama-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We are in the same place.",
          "answer": "Imi sen samaloka.",
          "accept": [
            "Imi sen in sama loka."
          ],
          "explanation": "{{Samaloka}} is the place correlative 'in the same place'; {{sen}} links {{imi}} to it."
        },
        {
          "id": "cor-alo-sama-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Alote le gibe tas mi sama foto}}.",
          "answer": "Someone else gave me the same photo.",
          "accept": [],
          "explanation": "{{Alote}} is animate 'someone else'; {{sama foto}} is 'the same photo'."
        },
        {
          "id": "cor-alo-sama-9",
          "type": "fill",
          "prompt": "Mi vole ___ foto.",
          "blanks": [
            {
              "answer": "alo",
              "accept": []
            }
          ],
          "explanation": "{{Alo}} means 'another/different' before a noun.",
          "gloss": "I want another photo."
        },
        {
          "id": "cor-alo-sama-10",
          "type": "fill",
          "prompt": "Imi sen ___loka.",
          "blanks": [
            {
              "answer": "sama",
              "accept": []
            }
          ],
          "explanation": "{{Samaloka}} means 'in the same place'.",
          "gloss": "We are in the same place."
        }
      ]
    },
    {
      "id": "cor-table",
      "area": "correlatives",
      "title": "Full correlative table",
      "blurb": "Rote recall of all eight columns across thing, being, possession, kind, degree, quantity, number, place, time, reason, and manner.",
      "refs": [
        "Grammar pp. 42–50"
      ],
      "notes": [
        "Columns: {{ke-}} (which), {{hin-}} (this), {{den-}} (that), {{ban-}} (some), {{moy-}} (every), {{nil-}} (no), {{alo-}} (other), {{sama-}} (same).",
        "Rows add -to (thing), {{-te}} (animate), {{-su}} (possessive), {{-pul}} (kind), {{-mo}} (degree), {{-kwanti}} (amount), {{-numer}} (number), {{-loka}} (place), {{-watu}} (time), {{-seba}} (reason), {{-maner}} (manner).",
        "Plural pronouns add {{-oto or -ete}}: {{hinoto, denete}}.",
        "Learn the pattern, not isolated words: the stem gives the column and the suffix gives the row."
      ],
      "examples": [
        [
          "moyto, moyte, moyloka, moywatu",
          "everything, everyone, everywhere, always"
        ],
        [
          "nilto, nilte, nilloka, nilwatu",
          "nothing, nobody, nowhere, never"
        ],
        [
          "aloto, alote, aloloka, alowatu",
          "something else, somebody else, elsewhere, at other times"
        ]
      ],
      "exercises": [
        {
          "id": "cor-table-1",
          "type": "mcq",
          "prompt": "Which statement accurately summarizes the festival Oliver visited?",
          "options": [
            "{{Banloka hay flura, mas musika le soti sol fe dyernuru.}}",
            "{{Moyte le sen hazuni, koski nilto le sen safe in xaher.}}",
            "{{Nilte le ata cel festival, ji musika le nilwatu soti.}}",
            "{{Moy xey le sen safe, moy person le sen hox, ji musika le no fini.}}",
            "{{Sol ban person le sen hox, mas le hay flura in moy bage.}}"
          ],
          "correct": 3,
          "explanation": "The passage uses four {{moy-}} correlatives: {{moyto}} (everything), {{moyte}} (everyone), {{moyloka}} (everywhere), and {{moywatu}} (always). Only the summary with all items clean, everyone happy, and continuous music matches every claim.",
          "passage": "Dur festival in xaher, moyto le sen safe ji moyte le sen hox. Le hay meli flura moyloka, ji musika le soti moywatu."
        },
        {
          "id": "cor-table-2",
          "type": "mcq",
          "prompt": "Which word means 'everywhere'?",
          "options": [
            "{{moyloka}}",
            "{{moywatu}}",
            "{{moyto}}",
            "{{moymaner}}",
            "{{moyseba}}"
          ],
          "correct": 0,
          "explanation": "{{Moyloka}} combines {{moy-}} with {{loka}} 'place'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'everywhere'",
                "moyloka",
                "{{Moyloka}} combines {{moy-}} with {{loka}} 'place'."
              ],
              [
                "'always'",
                "moywatu",
                "{{Moy-}} + {{watu}} 'time'."
              ],
              [
                "'everything'",
                "moyto",
                "{{Moy-}} + {{to}} 'thing'."
              ],
              [
                "'in every way'",
                "moymaner",
                "{{Moy-}} + {{maner}} 'manner'."
              ],
              [
                "'for every reason'",
                "moyseba",
                "{{Moy-}} + {{seba}} 'reason'."
              ],
              [
                "'everyone'",
                "moyte",
                "{{Moy-}} + {{te}} 'person'."
              ]
            ]
          }
        },
        {
          "id": "cor-table-3",
          "type": "mcq",
          "prompt": "Which word means 'never'?",
          "options": [
            "{{nilwatu}}",
            "{{nilloka}}",
            "{{nilto}}",
            "{{nilmaner}}",
            "{{nilkwanti}}"
          ],
          "correct": 0,
          "explanation": "{{Nilwatu}} combines {{nil-}} with {{watu}} 'time'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'never'",
                "nilwatu",
                "{{Nilwatu}} combines {{nil-}} with {{watu}} 'time'."
              ],
              [
                "'nowhere'",
                "nilloka",
                "Nil- + loka."
              ],
              [
                "'nothing'",
                "nilto",
                "Nil- + to."
              ],
              [
                "'in no way'",
                "nilmaner",
                "Nil- + maner."
              ],
              [
                "'no amount (of)'",
                "nilkwanti",
                "{{Nil-}} + {{kwanti}} 'amount'."
              ],
              [
                "'nobody'",
                "nilte",
                "Nil- + te."
              ]
            ]
          }
        },
        {
          "id": "cor-table-4",
          "type": "mcq",
          "prompt": "Which word means 'some amount'?",
          "options": [
            "{{bankwanti}}",
            "{{bannumer}}",
            "{{banpul}}",
            "{{banmo}}",
            "{{banloka}}"
          ],
          "correct": 0,
          "explanation": "{{Bankwanti}} uses {{kwanti}} 'quantity/amount'.",
          "passage": null,
          "dyn": {
            "kind": "definition",
            "prompt": "Which word means {term}?",
            "pool": [
              [
                "'some amount'",
                "bankwanti",
                "{{Bankwanti}} uses {{kwanti}} 'quantity/amount'."
              ],
              [
                "'some number (of)'",
                "bannumer",
                "Ban- + numer."
              ],
              [
                "'of some kind'",
                "banpul",
                "{{Ban-}} + the suffix {{-pul}}."
              ],
              [
                "'to a certain degree'",
                "banmo",
                "{{Ban-}} + {{-mo}} 'degree'."
              ],
              [
                "'somewhere'",
                "banloka",
                "Ban- + loka."
              ],
              [
                "'sometimes'",
                "banwatu",
                "Ban- + watu."
              ]
            ]
          }
        },
        {
          "id": "cor-table-5",
          "type": "mcq",
          "prompt": "What did Musa observe about apples and flowers during his walk?",
          "options": [
            "{{Roso pingo le loka sol in ban bage, mas flura le loka in moy bage.}}",
            "{{Moyloka le hay roso pingo, mas flura le loka sol in ban bage.}}",
            "{{Musa le ewreka nil pingo in parke, mas te le oko multi drevo.}}",
            "{{Flura le loka nilloka in parke, koski barix le sen godomo bardipul.}}",
            "{{Banloka Musa le oko flura, mas te le no ewreka pingo.}}"
          ],
          "correct": 0,
          "explanation": "{{Banloka}} means 'somewhere / in some places', whereas {{moyloka}} means 'everywhere'. Musa spotted red apples only in some parts of the park, but saw flowers throughout the park.",
          "passage": "Musa le sampo in parke fe soba. Banloka te le ewreka roso pingo, mas moyloka te le oko meli flura."
        },
        {
          "id": "cor-table-6",
          "type": "mcq",
          "prompt": "What is true about the old house Johan visited?",
          "options": [
            "{{Bante ogar in lama baytu, mas Johan xa ruata jaxali safta.}}",
            "{{Multi xey le loka per mesa, mas nilte le buka dwer.}}",
            "{{Johan xa moywatu visita den baytu, koski to sen daymo meli.}}",
            "{{Te le ewreka yawxe banloka, mas te le oko nil person.}}",
            "{{Nil person ogar denloka, nil xey loka in baytu, ji te xa no ruata.}}"
          ],
          "correct": 4,
          "explanation": "The passage stacks four {{nil-}} correlatives: {{nilte}} (nobody), {{nilto}} (nothing), {{nilloka}} (nowhere), and {{nilwatu}} (never). Every negative holds simultaneously: no resident, nothing inside, and no future return.",
          "passage": "Johan le visita lama baytu in teli jabal. Nilte ogar denloka, te le ewreka nilto, nilloka hay yam, ji te xa nilwatu ruata cel den baytu."
        },
        {
          "id": "cor-table-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I did it for the same reason.",
          "answer": "Mi le fale to samaseba.",
          "accept": [
            "Mi le fale to kos sama seba."
          ],
          "explanation": "{{Sama-}} + {{seba}} gives {{samaseba}}, \"for the same reason\"."
        },
        {
          "id": "cor-table-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: How many books did you buy?",
          "answer": "Yu le kari kenumer kitabu?",
          "accept": [],
          "explanation": "{{Kenumer}} asks \"how many\" before the counted noun {{kitabu}}."
        },
        {
          "id": "cor-table-9",
          "type": "fill",
          "prompt": "Te ergo ___.",
          "blanks": [
            {
              "answer": "moyloka",
              "accept": []
            }
          ],
          "explanation": "{{Moyloka}} means \"everywhere\"; it is the {{moy-}} form of {{loka}} \"place\".",
          "gloss": "He works everywhere."
        },
        {
          "id": "cor-table-10",
          "type": "fill",
          "prompt": "Mi le ___ idi cel xaher.",
          "blanks": [
            {
              "answer": "nilwatu",
              "accept": []
            }
          ],
          "explanation": "{{Nilwatu}} means \"never\"; the tense marker {{le}} precedes it.",
          "gloss": "I never went to the city."
        }
      ]
    },
    {
      "id": "cor-usage",
      "area": "correlatives",
      "title": "Correlative usage rules",
      "blurb": "Determiners must modify a noun; comparative correlatives use {{kom}}; {{daydenpul}} and {{daydenmo}} add exclamation.",
      "refs": [
        "Grammar pp. 48–50"
      ],
      "notes": [
        "{{Ke, hin, den, ban, moy, nil, alo}}, and {{sama}} must always be followed by a noun; use {{-to}}/{{-te}} pronouns when standing alone.",
        "Comparisons with {{-pul, -mo, -kwanti}}, and {{-numer}} use {{kom}}: {{denpul kom mi, denmo day kom misu to}}.",
        "{{Daydenpul}} introduces exclamations: {{Daydenpul din}}! = What a day!",
        "{{Moyun}} (followed by a noun or {{te}}/{{to}}) distinguishes 'each' from {{moy}} 'every/all'."
      ],
      "examples": [
        [
          "Hin kitabu sen neo, ji den kitabu sen lama.",
          "This book is new, and that book is old."
        ],
        [
          "Hin baytu sen denmo day kom misu to.",
          "This house is as big as mine."
        ],
        [
          "Daydenpul din!",
          "What a day!"
        ]
      ],
      "exercises": [
        {
          "id": "cor-usage-1",
          "type": "mcq",
          "prompt": "What does Nini want to know from Tom?",
          "options": [
            "{{Nini swal ku kam Tom le uje doxo neo mesaje de nundin.}}",
            "{{Nini swal ku kam Tom le uje doxo lama mesaje de jaledin.}}",
            "{{Nini swal ku kete le irsal neo mesaje tas Tom fe soba.}}",
            "{{Nini loga ki Tom no haja na doxo moy dua mesaje.}}",
            "{{Nini swal ku Tom le plasi sesu lama mesaje keloka.}}"
          ],
          "correct": 1,
          "explanation": "{{Den mesaje}} uses the determiner {{den}} before the noun {{mesaje}}. Nini then replaces that phrase with the standalone pronoun {{dento}} ('that one'), asking whether Tom has already read the older message.",
          "passage": "Tom: \"Hin mesaje sen neo, mas den mesaje sen lama.\" — Nini: \"Aham! Kam yu le uje doxo dento?\""
        },
        {
          "id": "cor-usage-2",
          "type": "mcq",
          "prompt": "Which reply from Omar gives Ana useful advice about the jackets?",
          "options": [
            "{{Misu jaketa sen syahe, ji mi le kari to in alo xaher.}}",
            "{{Nilte in bazar suki jaketa, koski din sen daytermopul.}}",
            "{{Den blue jaketa okocu lil, mas hinto xa bon nasibu yu.}}",
            "{{Roso jaketa sen kimapul, fe folo am no kari he jaketa.}}",
            "{{Imi xa idi cel restoran fe axam, no cel bazar.}}"
          ],
          "correct": 2,
          "explanation": "Omar contrasts the determiner phrase {{den blue jaketa}} ('that blue jacket') with the standalone near pronoun {{hinto}} ('this one', the red jacket Ana likes) to give practical fitting advice.",
          "passage": "Ana: \"Mi suki hin roso jaketa, mas mi no jixi ku kam den blue jaketa sen kufimo day.\" — Omar: \"___\""
        },
        {
          "id": "cor-usage-3",
          "type": "mcq",
          "prompt": "What is true about Tim's cooking compared with Bela's?",
          "options": [
            "{{Tim koki yam alopul kom Bela, fe folo nilte suki tesu yam.}}",
            "{{Tim nilwatu koki yam, koski Bela moywatu koki yam tas famil.}}",
            "{{Bela koki yam sol fe soba, mas Tim koki yam sol fe axam.}}",
            "{{Tim koki yam sim kom Bela, ji total famil suki etesu yam.}}",
            "{{Yam de Tim sen daymo kotor, mas yam de Bela sen safe.}}"
          ],
          "correct": 3,
          "explanation": "{{Denpul kom Bela}} means 'in the same kind of way as Bela', synonymous with {{sim kom Bela}}. Both siblings cook well and their whole family enjoys their food.",
          "passage": "Bela koki taze yam moy axam. Tesu sodar Tim koki yam denpul kom Bela, ji moyte in famil suki etesu yam."
        },
        {
          "id": "cor-usage-4",
          "type": "mcq",
          "prompt": "How do Lena's house and garden compare with Oliver's?",
          "options": [
            "{{Baytu de Lena ji baytu de Oliver sen samamo day, mas jarden de Lena sen minmo day.}}",
            "{{Baytu de Lena sen maxmo day kom baytu de Oliver, ji jarden pia sen maxmo day.}}",
            "{{Baytu de Lena sen minmo day kom baytu de Oliver, mas jarden sen samamo day.}}",
            "{{Jarden de Lena sen maxmo day kom jarden de Oliver, mas baytu sen minmo day.}}",
            "{{Baytu de Oliver sen maxmo lil kom baytu de Lena, ji moy dua jarden sen kal.}}"
          ],
          "correct": 0,
          "explanation": "{{Denmo day kom yusu to}} means 'as big as yours' (equal size, {{samamo day}}). {{Maxmo lil kom yusu to}} means Lena's garden is smaller ({{minmo day}}) than Oliver's.",
          "passage": "Lena: \"Oliver, misu neo baytu sen denmo day kom yusu to, mas misu jarden sen maxmo lil kom yusu to.\""
        },
        {
          "id": "cor-usage-5",
          "type": "mcq",
          "prompt": "Which reply from Sam matches Musa's exclamation about the weather?",
          "options": [
            "{{Sati, din sen godomo bardipul, ji barix jaxa xoru velosi!}}",
            "{{No, mi sen daymo pilodo, fe folo am klosi janela!}}",
            "{{Asman sen kotor ji syahe; mi no vole na sampo nundin.}}",
            "{{Am preporta xansia, koski nilte abil na idi ex baytu!}}",
            "{{Sati! Din sen daydenmo termopul ji meli nundin!}}"
          ],
          "correct": 4,
          "explanation": "{{Daydenpul din!}} is an exclamation meaning 'What a day!'. Sam agrees naturally with {{daydenmo}} ('so / how'): {{daydenmo termopul ji meli}} ('so warm and beautiful').",
          "passage": "Xafe lungo safta de barix, Sola brila in blue asman. Musa oko asman ji daypala: \"Daydenpul din!\" — Sam: \"___\""
        },
        {
          "id": "cor-usage-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: This house is as big as mine.",
          "answer": "Hin baytu sen denmo day kom misu to.",
          "accept": [],
          "explanation": "{{Denmo}} modifies {{day}}; {{kom}} introduces the standard of comparison."
        },
        {
          "id": "cor-usage-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Some people like coffee, others like tea.",
          "answer": "Ban yen suki kafe, alo yen suki cay.",
          "accept": [
            "Ban insan suki kafe, aloete suki cay.",
            "Ban insan suki kafe, alo insan suki cay.",
            "Banete suki kafe, aloete suki cay."
          ],
          "explanation": "{{Ban yen}} and {{alo yen}} are determiner + noun phrases."
        },
        {
          "id": "cor-usage-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Moyte hu da le ata le gibe hadya tas imi}}.",
          "answer": "Everyone who came gave a gift to us.",
          "accept": [],
          "explanation": "{{Moyte}} is the universal animate pronoun; {{hu da le ata}} is a subject relative clause."
        },
        {
          "id": "cor-usage-9",
          "type": "fill",
          "prompt": "Hin baytu sen denmo day ___ misu to.",
          "blanks": [
            {
              "answer": "kom",
              "accept": []
            }
          ],
          "explanation": "{{Kom}} introduces the standard in a comparative correlative.",
          "gloss": "This house is as big as mine."
        },
        {
          "id": "cor-usage-10",
          "type": "fill",
          "prompt": "___ nini suki yuxi.",
          "blanks": [
            {
              "answer": "Moy",
              "accept": []
            }
          ],
          "explanation": "{{Moy}} is a determiner meaning 'every/all' before {{nini}}.",
          "gloss": "Every child likes playing."
        }
      ]
    },
    {
      "id": "chal-correlatives",
      "area": "correlatives",
      "title": "Challenge",
      "blurb": "Fe diskusi, keto, kete, keloka, kewatu, ji keseba sahay imi na aham moy jumle.",
      "refs": [
        "Grammar pp. 42–50",
        "Lesson 17"
      ],
      "notes": [
        "The stems {{ke, hin, den, ban, moy, nil, alo, sama}} carry the reference and the suffix picks the row: {{-to}} thing, {{-te}} person, {{-su}} possession, {{-loka}} place, {{-watu}} time, {{-seba}} reason, {{-maner}} manner, {{-kwanti}} amount, {{-numer}} count.",
        "Determiners keep their noun ({{den mesa}}, {{moy nini}}), while pronoun forms stand alone ({{dento}}, {{moyte}}). {{Hin-}} points to what is near the speaker or writer, while {{den-}} points to what is farther away in space, in time, or in the text just read.",
        "Inside a longer text, {{ku}} opens a reported content question ({{Mi le swal ku te le idi keloka.}}) and {{ku kam}} (or {{kama}}) opens a reported yes/no question ({{Te le swal ku kam dukan xa buka.}}); {{denseba}}, {{denwatu}}, and {{samawatu}} tie a new sentence to the one before it without repeating the whole event."
      ],
      "examples": [
        [
          "Mi le swal ku Beni le kari keto in bazar, mas te le jawabu sol ki te le kari banto.",
          "I asked what Beni bought at the market, but he answered only that he bought something."
        ],
        [
          "Denwatu hu imi le preata, nilte le sen denloka, denseba imi le resta in kafedom ner fe trendom.",
          "When we arrived, nobody was there, so we stayed in the café near the station."
        ]
      ],
      "exercises": [
        {
          "id": "chal-correlatives-1",
          "type": "mcq",
          "passage": "Ana ji Beni le plani na randevu in parke fe satu nue. Denwatu hu Ana le preata, nilte le sen in parke. Te le intizar dur un satu, xafe to te le irsal mesaje tas Beni ji le swal ku te sen keloka. Beni le jawabu ki tesu matre le haja sahay, denseba te le musi na idi cel baytu de sesu matre.",
          "prompt": "Keseba randevu de Ana ji Beni le no okur in parke?",
          "options": [
            "{{Ana le intizar Beni dur dua satu, mas te le no irsal he ban mesaje.}}",
            "{{Beni le irsal mesaje tas Ana lefe ki te le xoru na intizar in parke.}}",
            "{{Beni le no abil na preata koski te le musi na sahay sesu matre.}}",
            "{{Ana le preata cel parke fe satu oco ji te le intizar Beni dur un satu.}}",
            "{{Beni le no haja na idi cel baytu de sesu matre koski te le sen in parke.}}"
          ],
          "correct": 2,
          "explanation": "Beni answers with {{tesu matre le haja sahay}} and {{te le musi na idi cel baytu de sesu matre}}; {{denseba}} marks that consequence, and only that reason cancels the meeting. The distractor's {{satu oco}} contradicts the agreed {{satu nue}}, and Ana waited {{dur un satu}}, not two hours."
        },
        {
          "id": "chal-correlatives-2",
          "type": "mcq",
          "passage": "In bazar fe soba, Sam le swal tas maydoyen: 'Kete le krea hin basketo?' Maydoyen le jawabu ki femyen of deha krea oto, ji ki moyun to sen alopul. Sam le kari dua basketo ji le swal ku otosu kima sen kekwanti. Maydoyen le loga: 'Un basketo kima lima pesa, mas aloto kima oco, koski to sen maxmo day.'",
          "prompt": "Keseba maydoyen le loga ki aloto kima max pesa?",
          "options": [
            "{{Koski aloto sen maxmo day, denseba kima de to sen max pesa.}}",
            "{{Koski aloto le sen lama, denseba maydoyen le vole max pesa tas to.}}",
            "{{Koski Sam le preata cel bazar fe soba, denseba kima de basketo le sen max pesa.}}",
            "{{Koski femyen of deha le krea aloto yon maxmo meli materyal, denseba to kima max pesa.}}",
            "{{Koski Sam le swal tem kima, denseba maydoyen le loga ki aloto kima max pesa.}}"
          ],
          "correct": 0,
          "explanation": "The seller gives the reason directly: {{koski to sen maxmo day}}, so the bigger basket ({{aloto}}) costs {{oco}} instead of {{lima pesa}}. {{Moyun to sen alopul}} says only that the baskets differ in kind, never that one is old or made of finer material, and neither Sam's morning arrival nor his question about the price ({{swal tem kima}}) causes the difference."
        },
        {
          "id": "chal-correlatives-3",
          "type": "mcq",
          "passage": "Bela ergo in lil kitabudom ner fe centro. Moy soba, te buka dwer fe satu sabe ji te ordenu neo kitabu per den mesa ner fe janela. Fe dyernuru, multi estudiyen ata denloka cel na doxo, ji kamer sen pimpan pul. Bela loga ki te suki hin loka koski hinloka te abil na sahay multi insan.",
          "prompt": "Ke jumle sen sati tem kitabudom de Bela?",
          "options": [
            "{{Bela buka dwer fe satu sabe ji te klosi to fe dyernuru, koski te vole na resta solo.}}",
            "{{Bela ordenu neo kitabu per mesa ner fe dwer, lefe ki te buka kitabudom fe soba.}}",
            "{{Bela no suki hin loka koski estudiyen pimpan ata denloka cel na diskusi ton te.}}",
            "{{Fe dyernuru, kitabudom sen pul fe estudiyen hu da preata denloka cel na doxo.}}",
            "{{Kitabudom sen day ji to sen ner fe day bazar, denloka hu multi insan ergo.}}"
          ],
          "correct": 3,
          "explanation": "{{Denloka}} (there) points back to the library, and {{fe dyernuru}} fixes the hour when {{multi estudiyen ata denloka cel na doxo}} and {{kamer sen pimpan pul}}. {{Hinloka}} gives Bela's own reason, {{te abil na sahay multi insan}}, so neither the students' conversation nor the library's size or location explains her reason."
        },
        {
          "id": "chal-correlatives-4",
          "type": "mcq",
          "passage": "Johan ji Tim le idi yon sama tren cel bahari, mas ete le esto in aloloka trendom. Johan le nilwatu oko bahari, denseba te le resta denloka dur lungo watu denwatu hu te le oko sui. Tim pimpan idi cel bahari moy nyan, ji te kone hin loka maxmo bon kom Johan.",
          "prompt": "Ke jumle hare sama mena kom hin texto tem Johan ji Tim?",
          "options": [
            "{{Johan le idi yon un tren ji Tim yon alo tren, mas ete le esto in sama trendom.}}",
            "{{Johan le nilwatu idi yon tren cel bahari, fe hataya ki Tim le idi cel denloka moy nyan.}}",
            "{{Tim le oko bahari lefe Johan, denseba te le resta denloka dur lungo watu.}}",
            "{{Johan le preata cel bahari moy nyan, mas Tim le nilwatu oko sui de bahari.}}",
            "{{Ete le sen in sama tren, mas ete le exidi in aloloka trendom.}}"
          ],
          "correct": 4,
          "explanation": "Both men used the same train ({{sama tren}}) yet got off at {{aloloka}} stations, so the option with {{sama tren}} and {{aloloka trendom}} keeps both facts without copying the passage. The distractors that give them separate trains or reverse who watched the water are false, and {{moy nyan}} belongs to Tim, not to Johan."
        },
        {
          "id": "chal-correlatives-5",
          "type": "mcq",
          "passage": "Nini le xwexi dur total din lefe eksame. Fe din de eksame, te le preata fori ji le doxo moy swal dua mara. Fe hataya ki te le fale hinto, te le no abil na jawabu multi swal. Xafe ki te le fini eksame, te le loga tas sesu doste: 'Mi le jixi nilto tem swal hu da le sen fe fini.'",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem Nini?",
          "options": [
            "{{Fe folo, te le karar na no haji doxo koski kitabu le no sahay te.}}",
            "{{Denseba, te le karar na xwexi maxmo multi lefe alo eksame.}}",
            "{{Denseba, te le gibe tas alimyen total kitabu hu te le doxo da.}}",
            "{{Fe folo, te le loga ki eksame le sen asan ji ki te le jixi moyto.}}",
            "{{Denwatu, te le xerca neo doste in kamer de eksame lefe ki te le idi cel baytu.}}"
          ],
          "correct": 1,
          "explanation": "She studied all day before the exam and still {{te le no abil na jawabu multi swal}}, and her own words are {{Mi le jixi nilto}}. {{Fe hataya ki}} concedes the effort but not the result, so the only coherent next sentence is a decision about {{alo eksame}}, while the other options contradict her effort or her admission."
        },
        {
          "id": "chal-correlatives-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Ana asked me when the shop would close and how much the price of the blue basket is.",
          "answer": "Ana le swal tas mi ku dukan xa klosi kewatu ji ku kima de blue basketo sen kekwanti.",
          "accept": [],
          "explanation": "Reported content questions take {{ku}} and keep the correlative where it belongs: {{kewatu}} after {{klosi}} and {{kekwanti}} after {{sen}}. {{Kam}} would be wrong because both questions ask for information, and {{xa}} carries the future into the reported clause."
        },
        {
          "id": "chal-correlatives-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Everyone who came to the discussion said that nobody knew the reason.",
          "answer": "Moyte hu da le ata cel diskusi le loga ki nilte le jixi tosu seba.",
          "accept": [
            "Moyte hu da le ata cel diskusi le loga ki nilte le jixi seba.",
            "Moyte hu da le ata cel diskusi le loga ki nilte le jixi seba fe to."
          ],
          "explanation": "{{Moyte}} is the universal pronoun and keeps resumptive {{da}} as subject of {{le ata}}. The reported statement uses {{ki}} with {{nilte}} as its own subject, and {{tosu seba}} (or bare {{seba}}) expresses 'its reason / the reason'."
        },
        {
          "id": "chal-correlatives-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le swal ku Beni xa preata kewatu, ji te le jawabu ki te xa ata cel denloka samawatu kom mi.}}",
          "answer": "I asked when Beni would arrive, and he answered that he would come there at the same time as me.",
          "accept": [],
          "explanation": "{{Ku ... kewatu}} reports the content question about time, {{denloka}} points back to the meeting place already known to both speakers, and {{samawatu kom mi}} adds the comparison 'at the same time as me'."
        },
        {
          "id": "chal-correlatives-9",
          "type": "fill",
          "prompt": "Imi le no jixi ku imi xa randevu ___, ji imi le no jixi ku imi xa preata ___.",
          "blanks": [
            {
              "answer": "keloka",
              "accept": []
            },
            {
              "answer": "kewatu",
              "accept": []
            }
          ],
          "gloss": "We did not know where we would meet, and we did not know when we would arrive.",
          "explanation": "{{Keloka}} fills the {{-loka}} row and {{kewatu}} the {{-watu}} row of the {{ke-}} stem. Reported content questions keep the correlative in place at the end of the clause after {{ku}}."
        },
        {
          "id": "chal-correlatives-10",
          "type": "fill",
          "prompt": "Ana le kari ___ kitabu in dukan fe soba, no ___ kitabu hu Beni le rekomenda da, koski te le vole na gibe to tas sesu sodar.",
          "blanks": [
            {
              "answer": "alo",
              "accept": []
            },
            {
              "answer": "sama",
              "accept": []
            }
          ],
          "gloss": "Ana bought another book in the shop in the morning, not the same book that Beni recommended, because she wanted to give it to her sibling.",
          "explanation": "{{Alo}} marks a different item and {{sama}} the identical one, and both are determiners that keep their noun {{kitabu}}. In the object relative, {{da}} resumes the book as the object of {{rekomenda}}."
        }
      ]
    },
    {
      "id": "vocab-actions",
      "area": "vocabulary",
      "title": "Everyday actions",
      "blurb": "Use common verbs such as {{eskri, koki, glu, oko, ore}}, and {{diskusi}} in full sentences.",
      "refs": [
        "Top 500 word list",
        "Grammar pp. 73–81"
      ],
      "notes": [
        "Many everyday verbs are transitive when they take a direct object: {{eskri mesaje, koki supa, diskusi plani}}.",
        "Use {{tas}} for the recipient of {{gibe}} and {{irsal}}: {{gibe karta tas doste}}.",
        "Time and place phrases usually follow the object: {{Mi eskri mesaje in kamer}}."
      ],
      "examples": [
        [
          "Mi eskri mesaje tas misu doste.",
          "I write a message to my friend."
        ],
        [
          "Imi koki supa in kokikamer.",
          "We cook soup in the kitchen."
        ],
        [
          "Te ore musika fe noce.",
          "He or she listens to music at night."
        ]
      ],
      "exercises": [
        {
          "id": "vocab-actions-1",
          "type": "mcq",
          "prompt": "What will Lena do after reading Omar's message?",
          "options": [
            "{{Lena le irsal jawabu tas Omar fe soba lefe ki Omar le eskri mesaje.}}",
            "{{Omar xa jawabu tas Lena fe satu lima xafe ki te xa fini sesu ergo.}}",
            "{{Lena xa irsal jawabu tas Omar xafe ki te xa fini sesu ergo.}}",
            "{{Lena le no doxo mesaje de Omar koski te le wanji to in ofisikamer.}}",
            "{{Omar ji Lena le diskusi etesu total plani fe midinuru in kafedom.}}"
          ],
          "correct": 2,
          "explanation": "Omar sent the message ({{eskri mesaje tas Lena}}); Lena read it at midday ({{doxo mesaje fe midinuru}}) and postponed replying because she was working. She will send her reply ({{jawabu}}) after finishing work at five.",
          "passage": "Fe soba, Omar le eskri mesaje tas Lena tem etesu plani cel axam. Lena le doxo mesaje fe midinuru, mas te le no jawabu to fori koski te le nun ergo. Te xa jawabu to xafe ki te xa fini ergo fe satu lima."
        },
        {
          "id": "vocab-actions-2",
          "type": "mcq",
          "prompt": "Which reply from Musa fits Bela's question in the kitchen?",
          "options": [
            "{{Si, ovo nun bekoki tas imi, ji taze salada sen per mesa.}}",
            "{{No, mi le kari taze roti in bazar jaledin, mas dukan sen klosido.}}",
            "{{Si, mi nun glu jusu, mas nilte le koki ovo in kokikamer nundin.}}",
            "{{No, mi nun ore musika in somnokamer, mas mi le no oko ovo.}}",
            "{{Si, ovo sen in kaxa ner fe dwer, mas mi no vole na koki to.}}"
          ],
          "correct": 0,
          "explanation": "Bela asks whether Musa is cooking eggs right now ({{nun koki ovo}}). Only the confirming reply about cooking eggs and preparing fresh salad matches both {{si}} and the ongoing action.",
          "passage": "Bela: \"Musa, mi le oko ovo in kokikamer fe soba. Kam yu nun koki ovo cel imisu midiyam?\" — Musa: \"___\""
        },
        {
          "id": "vocab-actions-3",
          "type": "mcq",
          "prompt": "What happened during the meeting in the office?",
          "options": [
            "{{Oliver ji Sam le no pala tem plani koski kwanliyen le sen bimar.}}",
            "{{Kwanliyen le no suki neo plani, fe folo ete le fini to fori.}}",
            "{{Sam le gibe karta tas Oliver, mas ete le no diskusi he ban plani.}}",
            "{{Ete le pala tem neo plani ji le karar na xoru to jaxadin.}}",
            "{{Ete le idi cel restoran fe satu dua cel na yam midiyam ton famil.}}"
          ],
          "correct": 3,
          "explanation": "{{Diskusi neo plani}} means discussing the new plan together, and {{le karar na xoru plani jaxadin}} means they decided to start it tomorrow. Distractors negate the discussion or outcome.",
          "passage": "Fe satu dua, Oliver ji Sam le diskusi neo plani in ofisikamer. Ete le eskri dua nota per karta, ji kwanliyen le ore etesu idey ton day interes. Fe satu tiga, ete le karar na xoru plani jaxadin."
        },
        {
          "id": "vocab-actions-4",
          "type": "mcq",
          "prompt": "What is true about Nini's evening routine?",
          "options": [
            "{{Nini koki supa fe noce ji te ore musika in kokikamer moy soba.}}",
            "{{Fe noce, Nini ore musika lefe somno cel na rahatu.}}",
            "{{Nini nilwatu ore musika fe noce koski to sen godomo sotipul.}}",
            "{{Fe soba, Nini glu cay in parke ji te doxo kitabu dur dua satu.}}",
            "{{Nini no suki supa or musika, fe folo te idi cel restoran moy din.}}"
          ],
          "correct": 1,
          "explanation": "{{Ore sotilil musika}} means listening to quiet music, which Nini does at night ({{fe noce}}) before sleeping in order to relax.",
          "passage": "Moy axam, Nini koki termopul supa in kokikamer ji te glu cay xafe midiyam. Fe noce, te ore sotilil musika in kamer lefe ki te somno, koski to sahay te na rahatu."
        },
        {
          "id": "vocab-actions-5",
          "type": "mcq",
          "prompt": "What are Johan and his sister doing together at home?",
          "options": [
            "{{Johan nun glu jusu in parke, mas Ana nun koki supa in kokikamer.}}",
            "{{Iji Johan ji Ana nun ergo in ofisikamer cel na fini projeto jaxadin.}}",
            "{{Johan ji Ana le kari roti in dukan, mas ete le no ata cel baytu.}}",
            "{{Johan nun ore musika in somnokamer, mas Ana nun doxo neo kitabu.}}",
            "{{Johan nun koki yam, ji Ana nun glu jusu ji ore musika in baytu.}}"
          ],
          "correct": 4,
          "explanation": "The passage distinguishes Johan's action ({{koki supa ji taze roti}}) from Ana's actions ({{glu jusu}} and {{ore musika}}). Distractors swap the siblings or move them out of the house.",
          "passage": "Johan ji tesu femsodar, Ana, sen in baytu nundin fe axam. Johan nun koki supa ji taze roti, ji Ana nun glu jusu durki te ore musika ner fe mesa."
        },
        {
          "id": "vocab-actions-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I am writing a message to my friend.",
          "answer": "Mi eskri mesaje tas misu doste.",
          "accept": [],
          "explanation": "{{Eskri}} takes {{mesaje}} as its object; {{tas}} introduces the recipient."
        },
        {
          "id": "vocab-actions-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We buy bread and eggs at the store.",
          "answer": "Imi kari roti ji ovo in dukan.",
          "accept": [],
          "explanation": "{{Kari}} takes {{roti ji ovo}} as its object; {{in dukan}} is the location."
        },
        {
          "id": "vocab-actions-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te xa foto drevo in parke}}.",
          "answer": "He will photograph a tree in the park.",
          "accept": [
            "She will photograph a tree in the park.",
            "They will photograph a tree in the park."
          ],
          "explanation": "{{Foto}} means photograph; {{xa}} marks the future; {{in parke}} is the location."
        },
        {
          "id": "vocab-actions-9",
          "type": "fill",
          "prompt": "Complete with the verb for {v:label}: {{Mi}} ___ {{mesaje tas misu doste}}.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "{{Eskri}} means write; {{mesaje}} is the object.",
          "gloss": "I {v:e} a message to my friend.",
          "dyn": {
            "slots": {
              "v": [
                {
                  "label": "writing",
                  "e": "write",
                  "g": "eskri"
                },
                {
                  "label": "reading",
                  "e": "read",
                  "g": "doxo"
                },
                {
                  "label": "sending",
                  "e": "send",
                  "g": "irsal"
                }
              ]
            }
          }
        },
        {
          "id": "vocab-actions-10",
          "type": "fill",
          "prompt": "Complete with the verb for {v:label}: {{Imi}} ___ {{supa in kokikamer}}.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "{{Koki}} means cook; {{supa}} is the object.",
          "gloss": "We {v:e} soup in the kitchen.",
          "dyn": {
            "slots": {
              "v": [
                {
                  "label": "cooking",
                  "e": "cook",
                  "g": "koki"
                },
                {
                  "label": "eating",
                  "e": "eat",
                  "g": "yam"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "vocab-objects",
      "area": "vocabulary",
      "title": "Everyday objects",
      "blurb": "Practise concrete objects and useful location phrases: {{karta, botela, basketo, kaxa, tiketo}}, and more.",
      "refs": [
        "Top 500 word list",
        "Grammar pp. 73–81"
      ],
      "notes": [
        "Everyday objects are often n/v words: {{karta, botela, basketo, kaxa}}.",
        "Location phrases follow the object: {{Harita sen per mesa}}.",
        "{{Xerca}} means look for; {{ewreka}} means find."
      ],
      "examples": [
        [
          "Misu karta sen in kaxa.",
          "My card is in the box."
        ],
        [
          "Mi le kari botela de jusu.",
          "I bought a bottle of juice."
        ],
        [
          "Te xerca sesu tiketo.",
          "He or she is looking for his or her ticket."
        ]
      ],
      "exercises": [
        {
          "id": "vocab-objects-1",
          "type": "mcq",
          "prompt": "What did Tim lose at the train station?",
          "options": [
            "{{Tim le sonxi sesu tiketo, mas kwanliyen le ewreka to bax kursi.}}",
            "{{Tim le ewreka sesu tiketo in basketo, mas te le sonxi sesu bao.}}",
            "{{Kwanliyen le sonxi harita de xaher, mas Tim le gibe to tas te.}}",
            "{{Tim le no vole na xerca tiketo, fe folo te le idi cel baytu.}}",
            "{{Tim le kari neo tiketo in dukan koski nilte le ewreka lama to.}}"
          ],
          "correct": 0,
          "explanation": "{{Xerca}} means to look for, and {{ewreka}} means to find. Tim looked for his ticket ({{tiketo}}) without finding it, and the manager eventually found it under the chair.",
          "passage": "Tim le xerca sesu tiketo in basketo ji in bao, mas te le no ewreka to. Fe folo, Tim le swal tas kwanliyen in trendom, ji kwanliyen le ewreka tiketo bax kursi ner fe dwer."
        },
        {
          "id": "vocab-objects-2",
          "type": "mcq",
          "prompt": "Which reply from Bela helps Sam find the map?",
          "options": [
            "{{Harita sen in sama kaxa, fe folo am xerca to in kaxa fe rimara.}}",
            "{{Si, harita sen per mesa in kokikamer, ner fe botela de jusu.}}",
            "{{No, mi le kari taze roti in bazar, mas mi no hare yusu tiketo.}}",
            "{{Misu jaketa sen per kursi, mas mi le no oko yusu foto nundin.}}",
            "{{No, bazar sen klosido fe axam, fe folo imi xa idi denloka jaxadin.}}"
          ],
          "correct": 1,
          "explanation": "Sam already ruled out {{in kaxa}}. Bela gives the new location using {{per mesa}} (on the table) next to the bottle of juice.",
          "passage": "Sam: \"Bela, mi le xerca harita de xaher in kaxa, mas to no sen denloka. Kam yu jixi ku to sen keloka?\" — Bela: \"___\""
        },
        {
          "id": "vocab-objects-3",
          "type": "mcq",
          "prompt": "What happened with the bottle of juice Omar bought?",
          "options": [
            "{{Omar le glu total jusu in dukan lefe ki te le idi cel baytu.}}",
            "{{Omar le kari botela de jusu, mas te le no plasi to in basketo.}}",
            "{{Omar le gibe botela de jusu tas kwanliyen in dukan ner fe parke.}}",
            "{{Botela de jusu le no sen in basketo denwatu hu Omar le preata.}}",
            "{{Omar le ewreka dua botela de jusu bax mesa in kokikamer fe soba.}}"
          ],
          "correct": 3,
          "explanation": "Omar bought a large bottle of juice ({{botela de jusu}}) and put it in the basket, but when he arrived home it was no longer there ({{le no sen denloka}}).",
          "passage": "Fe soba, Omar le kari day botela de jusu in dukan ner fe parke. Te le plasi botela in basketo, mas denwatu hu te le preata cel baytu, te le ewreka ki botela le no sen denloka."
        },
        {
          "id": "vocab-objects-4",
          "type": "mcq",
          "prompt": "What did Lena find when she opened the small box?",
          "options": [
            "{{Lena le ewreka sol dua foto de famil in kaxa, mas nil karta.}}",
            "{{Lena le oko neo karta in kaxa, mas Nini le porta foto ex baytu.}}",
            "{{Kaxa le sen daymo kotor ji nil foto le sen in to fe axam.}}",
            "{{Lena le plasi botela de jusu in kaxa, mas te le no buka to.}}",
            "{{Iji dua foto ji neo karta le resta in kaxa xafe satu sabe.}}"
          ],
          "correct": 0,
          "explanation": "Although Nini put both {{neo karta}} and {{dua foto}} into the box ({{kaxa}}), when Lena opened it she saw only the family photos and no new card.",
          "passage": "Nini le plasi neo karta ji dua foto in lil kaxa per mesa. Xafe ki Lena le buka kaxa fe axam, te le oko foto de famil, mas te le no oko neo karta."
        },
        {
          "id": "vocab-objects-5",
          "type": "mcq",
          "prompt": "What is true about the items Musa's mother bought for dinner?",
          "options": [
            "{{Matre de Musa le kari lama basketo ji harita de xaher in dukan.}}",
            "{{Famil xa yam supa fe soba, mas ete le no kari he ban jusu.}}",
            "{{Matre de Musa le no idi cel bazar koski to le sen klosido.}}",
            "{{Te le kari jusu ji neo dyex, ji famil xa yongu dyex fe noce.}}",
            "{{Musa le kari neo dyex in restoran, mas te le wanji jusu.}}"
          ],
          "correct": 3,
          "explanation": "Musa's mother bought a new plate/dish ({{neo dyex}}) for soup and a bottle of juice ({{botela de jusu}}); the family will use the new dish for soup at night.",
          "passage": "Matre de Musa le idi cel bazar fe xafesoba. Te le kari neo dyex cel supa ji botela de jusu. Fe noce, famil xa yam termopul supa in neo dyex."
        },
        {
          "id": "vocab-objects-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I keep the map in the box.",
          "answer": "Mi hifazi harita in kaxa.",
          "accept": [],
          "explanation": "{{Hifazi}} means keep or store; {{harita}} is the object and {{in kaxa}} is the location."
        },
        {
          "id": "vocab-objects-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She is looking for her ticket.",
          "answer": "Te xerca sesu tiketo.",
          "accept": [],
          "explanation": "{{Xerca}} means look for; {{sesu}} means her own."
        },
        {
          "id": "vocab-objects-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu foto sen per mesa}}.",
          "answer": "My photo is on the table.",
          "accept": [],
          "explanation": "{{Per}} means on; {{foto}} is the subject."
        },
        {
          "id": "vocab-objects-9",
          "type": "fill",
          "prompt": "Complete with the object '{obj:one}': {{Mi le kari dua}} ___.",
          "blanks": [
            {
              "answer": "{obj:g}",
              "accept": []
            }
          ],
          "explanation": "{{Dua tiketo}} means two tickets; Globasa does not add a plural ending.",
          "gloss": "I bought two {obj:e}.",
          "dyn": {
            "slots": {
              "obj": [
                {
                  "one": "ticket",
                  "e": "tickets",
                  "g": "tiketo"
                },
                {
                  "one": "card",
                  "e": "cards",
                  "g": "karta"
                },
                {
                  "one": "bottle",
                  "e": "bottles",
                  "g": "botela"
                },
                {
                  "one": "book",
                  "e": "books",
                  "g": "kitabu"
                }
              ]
            }
          }
        },
        {
          "id": "vocab-objects-10",
          "type": "fill",
          "prompt": "Complete with the object '{obj:one}': {{Mi xerca misu}} ___ {{in kaxa}}.",
          "blanks": [
            {
              "answer": "{obj:g}",
              "accept": []
            }
          ],
          "explanation": "{{Karta}} is the object being looked for; {{in kaxa}} is the location.",
          "gloss": "I am looking for my {obj:e} in the box.",
          "dyn": {
            "slots": {
              "obj": [
                {
                  "one": "card",
                  "e": "card",
                  "g": "karta"
                },
                {
                  "one": "photo",
                  "e": "photo",
                  "g": "foto"
                },
                {
                  "one": "book",
                  "e": "book",
                  "g": "kitabu"
                },
                {
                  "one": "ticket",
                  "e": "ticket",
                  "g": "tiketo"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "vocab-routines",
      "area": "vocabulary",
      "title": "Plans & daily life",
      "blurb": "Talk about routines, meetings, visits, and messages with common everyday verbs.",
      "refs": [
        "Top 500 word list",
        "Grammar pp. 73–81"
      ],
      "notes": [
        "Use {{xoru}} and {{fini}} with an object to start or finish something: {{xoru ergo, fini supa}}.",
        "{{Plani na}} + verb expresses a plan; {{visita, invita}}, and {{randevu}} are already verbs.",
        "Time phrases such as {{fe soba}} and {{jaxadin}} can open or close the sentence."
      ],
      "examples": [
        [
          "Mi xoru ergo fe soba.",
          "I start work in the morning."
        ],
        [
          "Imi xa randevu in kafedom fe axam.",
          "We will meet at the cafe in the evening."
        ],
        [
          "Te plani na visita sesu famil jaxadin.",
          "He or she plans to visit his or her family tomorrow."
        ]
      ],
      "exercises": [
        {
          "id": "vocab-routines-1",
          "type": "mcq",
          "prompt": "What is Tom's schedule between today and tomorrow?",
          "options": [
            "{{Tom xa fini ergo fe satu sabe jaxadin ji te xa visita dukan.}}",
            "{{Tom ergo nundin of soba cel axam, ji te xa visita matre jaxadin.}}",
            "{{Tom le visita matre jaledin, fe folo te no ergo dur hin safta.}}",
            "{{Tom xa xoru neo ergo fe axam nundin ji te xa no rahatu.}}",
            "{{Matre de Tom xa ata cel baytu de Tom nundin fe satu lima.}}"
          ],
          "correct": 1,
          "explanation": "{{Xoru ergo fe satu sabe}} and {{fini to fe satu lima}} cover today's workday; tomorrow morning Tom plans to visit ({{plani na visita}}) his mother in another city.",
          "passage": "Nundin, Tom xoru ergo fe satu sabe ji te fini to fe satu lima. Fe axam, te xa rahatu in baytu. Jaxadin fe soba, te plani na visita matre in alo xaher."
        },
        {
          "id": "vocab-routines-2",
          "type": "mcq",
          "prompt": "Where and when will Ana and Johan meet?",
          "options": [
            "{{Ete xa randevu in kitabudom fe soba, lefe ki darsu de Johan xa xoru.}}",
            "{{Johan le no abil na randevu Ana koski te hare darsu fe axam.}}",
            "{{Ana xa intizar Johan in baytu fe satu care, no in kafedom.}}",
            "{{Ana le no irsal he ban mesaje, fe folo Johan le idi cel parke.}}",
            "{{Ete xa randevu in kafedom fe satu care xafe darsu de Johan.}}"
          ],
          "correct": 4,
          "explanation": "{{Randevu}} means 'to meet up'. Johan agrees to meet Ana at the café near the library ({{kafedom ner fe kitabudom}}) at four o'clock after his lesson ends.",
          "passage": "Ana le irsal mesaje tas Johan: \"Kam imi xa randevu in kafedom ner fe kitabudom fe satu care?\" Johan le jawabu: \"Si, mi xa preata denloka xafe ki mi xa fini darsu.\""
        },
        {
          "id": "vocab-routines-3",
          "type": "mcq",
          "prompt": "Which reply from Omar fits Bela's invitation?",
          "options": [
            "{{Xukra! Imi xa ata cel yusu baytu fe satu sisa ton botela de jusu.}}",
            "{{No, mi le no invita yu cel restoran jaledin, mas supa le sen bon.}}",
            "{{Xukra, mas Lena le no jixi ku yusu baytu loka keloka in dukan.}}",
            "{{Si, mi xa xoru misu ergo fe soba, fe folo mi xa no visita yu.}}",
            "{{Bela, am plasi tiketo per mesa, koski bus xa ata fe satu lima.}}"
          ],
          "correct": 0,
          "explanation": "Bela invites Omar and Lena ({{invita yu ji Lena}}) to her house this evening for soup and cake. Omar accepts warmly with {{xukra}} and gives their arrival time with a bottle of juice.",
          "passage": "Bela: \"Omar, mi invita yu ji Lena cel misu baytu fe axam. Imi xa koki taze supa ji yam keke!\" — Omar: \"___\""
        },
        {
          "id": "vocab-routines-4",
          "type": "mcq",
          "prompt": "Why is Lena going to the shop this evening?",
          "options": [
            "{{Lena idi cel dukan cel na maydo neo supa ji taze roti tas jara.}}",
            "{{Famil de Lena le kari dua neo botela in bazar fe soba jaledin.}}",
            "{{Lena haja neo botela koski tesu botela le kasiru in baytu.}}",
            "{{Lena no vole na idi cel dukan koski te le no fini sesu ergo.}}",
            "{{Lama botela de Lena resta safe in kokikamer, fe folo te no haja neo to.}}"
          ],
          "correct": 2,
          "explanation": "{{Haja na ... kari neo botela}} states what Lena needs to do because her old bottle broke ({{le kasiru}}) in the kitchen.",
          "passage": "Lena le koki supa tas famil jaledin, mas tesu lama botela le kasiru in kokikamer. Fe folo, nundin fe axam te haja na idi cel dukan cel na kari neo botela."
        },
        {
          "id": "vocab-routines-5",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Sam and Musa waiting for the bus?",
          "options": [
            "{{Fe folo, ete karar na side in parke cel na ore musika dur dua satu.}}",
            "{{Fe folo, ete karar na idi cel ner kafedom cel na glu termopul cay.}}",
            "{{Ete le kari neo jaketa in parke, fe folo ete no hisi bardipul.}}",
            "{{Bus le preata lefe duades minuto, fe folo ete nun sen in baytu.}}",
            "{{Sola brila termopul in blue asman, fe folo ete le buka janela.}}"
          ],
          "correct": 1,
          "explanation": "Waiting twenty minutes ({{intizar bus}}) under a dark sky in cold wind without jackets makes going into a nearby café for hot tea ({{glu termopul cay}}) the only logical continuation.",
          "passage": "Sam ji Musa intizar bus ner fe parke dur duades minuto. Asman sen syahe ji bardipul vento xoru. Ete no hare jaketa."
        },
        {
          "id": "vocab-routines-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I start work in the morning.",
          "answer": "Mi xoru ergo fe soba.",
          "accept": [],
          "explanation": "{{Xoru}} means start; {{ergo}} is the object and {{fe soba}} is the time phrase."
        },
        {
          "id": "vocab-routines-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: We plan to visit our family tomorrow.",
          "answer": "Imi plani na visita imisu famil jaxadin.",
          "accept": [],
          "explanation": "{{Plani na visita}} expresses the plan; {{imisu}} means our."
        },
        {
          "id": "vocab-routines-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Misu doste xa irsal karta tas mi}}.",
          "answer": "My friend will send a card to me.",
          "accept": [],
          "explanation": "{{Irsal}} means send; {{tas mi}} marks the recipient."
        },
        {
          "id": "vocab-routines-9",
          "type": "fill",
          "prompt": "Complete with the verb for {v:label}: {{Imi xa}} ___ {{in kafedom fe axam}}.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "{{Randevu}} means meet; {{xa}} marks the future.",
          "gloss": "We will {v:e} at the cafe in the evening.",
          "dyn": {
            "slots": {
              "v": [
                {
                  "label": "meeting",
                  "e": "meet",
                  "g": "randevu"
                },
                {
                  "label": "visiting",
                  "e": "visit",
                  "g": "visita"
                },
                {
                  "label": "inviting",
                  "e": "invite",
                  "g": "invita"
                }
              ]
            }
          }
        },
        {
          "id": "vocab-routines-10",
          "type": "fill",
          "prompt": "Complete with the verb for {v:label}: {{Te plani na}} ___ {{sesu matre jaxadin}}.",
          "blanks": [
            {
              "answer": "{v:g}",
              "accept": []
            }
          ],
          "explanation": "After {{na}}, use the dictionary verb {{visita}}.",
          "gloss": "She plans to {v:e} her mother tomorrow.",
          "dyn": {
            "slots": {
              "v": [
                {
                  "label": "visiting",
                  "e": "visit",
                  "g": "visita"
                },
                {
                  "label": "inviting",
                  "e": "invite",
                  "g": "invita"
                },
                {
                  "label": "meeting",
                  "e": "meet",
                  "g": "randevu"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "chal-vocabulary",
      "area": "vocabulary",
      "title": "Challenge",
      "blurb": "Fe hin darsu, imi xerca tiketo in dukan, ji hifazi pasadoku in jebu, ji imi ruata cel ogar xafe lungo daoxey.",
      "refs": [
        "Top 500 word list",
        "Grammar pp. 73–81"
      ],
      "notes": [
        "{{Xerca}} means 'look for' and {{ewreka}} means 'find'; a search can fail: {{Mi le xerca tiketo dur dua satu, mas mi le no ewreka to}}.",
        "{{Hifazi}} means 'keep, hold on to' and takes an object, while {{resta}} means 'stay, remain' in a place: {{Te le hifazi tiketo in kaxa, mas te le no resta in trendom}}.",
        "{{Wanji}} is 'forget' (a fact or place), {{sonxi}} is 'lose or misplace' an object, and the travel trio is {{preata}} 'arrive', {{awidi}} 'leave', {{ruata}} 'come back': {{Te le wanji ki te le sonxi tiketo ji le ruata cel trendom}}."
      ],
      "examples": [
        [
          "Fe hataya ki Ana le hifazi tiketo in jebu, te le wanji ku te le plasi to keloka.",
          "Although Ana kept the ticket in her pocket, she forgot where she had put it."
        ],
        [
          "Xafe ki te le ruata ex daoxey, Tim le ewreka ki te le sonxi pasadoku in hotel.",
          "After returning from the trip, Tim discovered that he had lost his passport in the hotel."
        ]
      ],
      "exercises": [
        {
          "id": "chal-vocabulary-1",
          "type": "mcq",
          "passage": "Lefe ki tren le awidi, Ana le xerca sesu tiketo in total dudaokaxa, mas te le no ewreka to. Te le karar ki te le le sonxi to in hotel, fe folo te le kari neo tiketo in dukan ner fe trendom. Xafe to, te le resta in trendom dur dua satu ji le ruata cel ogar yon alo tren.",
          "prompt": "Keseba Ana le kari neo tiketo lefe ki te le ruata cel ogar yon alo tren?",
          "options": [
            "{{Te le ewreka to in hotel, mas te le kari alo tiketo koski te le vole na hare neo to.}}",
            "{{Tren le awidi lefe ki Ana le preata cel trendom, fe folo te le kari tiketo in hotel.}}",
            "{{Te le xerca to in total dudaokaxa wal na ewreka to, fe folo te le kari alo tiketo in dukan.}}",
            "{{Te le no ewreka sesu tiketo koski te le resta in dukan dur total dua satu.}}",
            "{{Te le hifazi sesu tiketo in dudaokaxa, fe hataya ki te le kari alo tiketo in trendom.}}"
          ],
          "correct": 2,
          "explanation": "The passage says Ana searched ({{xerca}}) the whole suitcase but {{le no ewreka to}}, then decided she had lost it ({{sonxi}}) in the hotel and bought ({{kari}}) a new ticket at the shop near the station ({{dukan ner fe trendom}}). Any option claiming she found the ticket ({{ewreka}}) reverses a fact, and the distractor blaming {{resta in dukan dur total dua satu}} inverts cause and effect."
        },
        {
          "id": "chal-vocabulary-2",
          "type": "mcq",
          "passage": "Sam le hifazi moy mesaje de sesu matre in un kaxa de metal, fe hataya ki te le idi na ogar in alo xaher. Jaledin, tesu doste le swal kama te abil na resta dur dua din in xaher, mas Sam le loga ki te musi na ruata cel ergo fe soba.",
          "prompt": "Keto sen sati tem Sam ji mesaje de tesu matre?",
          "options": [
            "{{Te le resta in xaher dur dua din koski te le hifazi mesaje de matre.}}",
            "{{Te le sonxi mesaje de matre denwatu hu te le idi na ogar in alo xaher.}}",
            "{{Te le irsal mesaje de matre tas sesu doste lefe ki te le ruata cel ergo.}}",
            "{{Te le swal tas sesu doste kama te abil na hifazi mesaje in kaxa de metal.}}",
            "{{Te le hifazi mesaje de matre in kaxa, mas te le no resta in xaher dur dua din.}}"
          ],
          "correct": 4,
          "explanation": "{{Hifazi}} means 'keep, hold on to' and takes an object ({{mesaje}}); {{resta}} means 'stay, remain' in a place. Sam kept ({{le hifazi}}) every message from his mother in a metal box, but when his friend asked whether he could stay ({{kama te abil na resta}}), he said he had to go back to work ({{musi na ruata cel ergo}}). The distractors turn staying ({{resta}}) into the result of keeping ({{hifazi}}), replace keeping with losing ({{sonxi}}), or invent sending the messages ({{irsal}}) to his friend."
        },
        {
          "id": "chal-vocabulary-3",
          "type": "mcq",
          "passage": "Un turiyen le loga tas Beni ki te vole na oko harita de xaher. Beni le wanji ki te le plasi sesu harita in sanduku de dudaokaxa, fe folo te le xerca to in total kamer mas le no ewreka to. Te le karar ki te le le sonxi to fe dolo, mas xafe dua satu te le ewreka to in sanduku ji le gibe to tas turiyen.",
          "prompt": "Keto le okur ton harita de xaher hu turiyen le vole na oko da?",
          "options": [
            "{{Beni le no memori ku te le plasi to keloka, mas te le ewreka to denloka xafe dua satu.}}",
            "{{Beni le sonxi to fe dolo, fe folo te le kari neo harita tas turiyen.}}",
            "{{Beni le hifazi to in sanduku, mas te le no abil na gibe to tas turiyen.}}",
            "{{Turiyen le ewreka to in kamer de Beni ji le ruata cel dolo ton to.}}",
            "{{Beni le xerca to in total kamer, mas te le ewreka to in dukan ner fe trendom.}}"
          ],
          "correct": 0,
          "explanation": "{{Wanji}} means 'forget' (a fact or a place) and {{sonxi}} means 'lose or misplace' an object. Beni had not lost the map: {{te le wanji ki te le plasi sesu harita in sanduku}} (he forgot that he had put it in the suitcase), and he did find it there ({{xafe dua satu te le ewreka to in sanduku}}). The distractor with {{sonxi to fe dolo}} takes his passing guess ({{te le karar ki te le le sonxi to}}) as the truth."
        },
        {
          "id": "chal-vocabulary-4",
          "type": "mcq",
          "passage": "Bela: \"Mi le xerca tiketo de tren cel xaher de matre in total dukan, mas nilte le hare to. Kam yu jixi ku mi abil na ewreka to keloka?\" — Tim: \"___\"",
          "prompt": "Ke jawabu de Tim sen maxim bon in hin diskusi tem tiketo de tren?",
          "options": [
            "{{Mi le kari tiketo jaledin in hotel, mas mi no haji hifazi to.}}",
            "{{Trendom hare kaxa de tiketo hu da resta bukado finfe satu 8 fe axam.}}",
            "{{Tren cel xaher de matre le awidi fe soba, fe folo yu no abil na preata.}}",
            "{{Dukan de karta le klosi, mas yu abil na kari karta denloka.}}",
            "{{Mi no jixi ku yu suki na fley, mas tren sen maxmo velosi kom bus.}}"
          ],
          "correct": 1,
          "explanation": "Bela asks for a place ({{denloka hu mi abil na ewreka to}}), so the useful reply names one and gives a time: the ticket box at the station that stays open ({{resta bukado}}) until eight. The distractors answer an unasked question about departure ({{le awidi}}), talk about hotels or cards ({{hotel}}, {{karta}}) rather than train tickets, or drift to planes ({{fley}})."
        },
        {
          "id": "chal-vocabulary-5",
          "type": "mcq",
          "passage": "Dur total safta, Tim le xerca neo ergo in teli xaher. Fe axam fe jaledin, te le preata cel un ofisikamer ji le pala ton kwanliyen dur dua satu. Kwanliyen le loga ki te xa jawabu xafe un safta.",
          "prompt": "Ke jumle maxim bon duregi hin hikaye tem Tim ji tesu ergo in ofisikamer?",
          "options": [
            "{{Fe folo, Tim le karar na resta in ofisikamer dur total nyan.}}",
            "{{Fe folo, Tim xa xerca alo ofisikamer koski te le no preata cel hinto.}}",
            "{{Fe folo, Tim le sonxi adresu de ofisikamer ji le ruata cel ogar.}}",
            "{{Fe folo, Tim musi na intizar jawabu de kwanliyen lefe ki te xa xoru ergo.}}",
            "{{Fe folo, Tim le wanji ki te le pala ton kwanliyen dur dua satu.}}"
          ],
          "correct": 3,
          "explanation": "The manager promised an answer after a week ({{xa jawabu xafe un safta}}), so the only coherent next step is to wait for that answer ({{intizar jawabu}}) before starting the job. The distractors claiming he did not arrive ({{no preata}}) or forgot the two-hour talk ({{le wanji}}) contradict the passage, and the one with {{dur total nyan}} turns a single visit into a whole year."
        },
        {
          "id": "chal-vocabulary-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Although Sam kept the map in his bag, he forgot where he had put it, so he bought another one at the station.",
          "answer": "Fe hataya ki Sam le hifazi harita in sesu bao, te le wanji ku te le plasi to keloka, fe folo te le kari alo harita in trendom.",
          "accept": [],
          "explanation": "{{Hifazi}} 'keep' contrasts with {{wanji}} 'forget', and the indirect question {{ku ... keloka}} supplies 'where'; {{fe hataya ki}} introduces the concession."
        },
        {
          "id": "chal-vocabulary-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Nini searched for her passport for half an hour, but since she did not find it, she left home without it.",
          "answer": "Nini le xerca sesu pasadoku dur ofdua satu, mas koski te le no ewreka to, te le awidi ex ogar wal to.",
          "accept": [
            "Nini le xerca sesu pasadoku dur un ofdua fe satu, mas koski te le no ewreka to, te le awidi ex ogar wal to."
          ],
          "explanation": "{{Xerca}} is the search and {{ewreka}} the result; the negation follows the tense ({{le no ewreka}}), and {{wal to}} means 'without it'."
        },
        {
          "id": "chal-vocabulary-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Xafe ki Tim le ruata ex lungo daoxey, te le ewreka ki te le sonxi pasadoku in hotel, fe folo te le musi na resta in xaher dur dua din.}}",
          "answer": "After Tim returned from a long trip, he discovered that he had lost his passport in the hotel, so he had to stay in the city for two days.",
          "accept": [
            "After Tim came back from a long trip, he found that he had lost his passport in the hotel, so he had to remain in the city for two days."
          ],
          "explanation": "{{Ruata}} is 'come back', {{sonxi}} here means 'lose' rather than 'forget', and {{musi na resta}} renders the obligation to stay."
        },
        {
          "id": "chal-vocabulary-9",
          "type": "fill",
          "prompt": "Ana le ___ sesu tiketo in total kamer, mas te le no ___ to lefe ki tren le awidi.",
          "gloss": "Ana searched for her ticket in the whole room, but she did not find it before the train left.",
          "blanks": [
            {
              "answer": "xerca",
              "accept": []
            },
            {
              "answer": "ewreka",
              "accept": []
            }
          ],
          "explanation": "{{Xerca}} is only 'look for'; the result verb is {{ewreka}}, and the negated tense {{le no ewreka}} shows the search failed."
        },
        {
          "id": "chal-vocabulary-10",
          "type": "fill",
          "prompt": "Bela le ___ in trendom dur dua satu koski te le vole na ___ tiketo cel tren de axam.",
          "gloss": "Bela stayed in the train station for two hours because she wanted to buy a ticket for the evening train.",
          "blanks": [
            {
              "answer": "resta",
              "accept": []
            },
            {
              "answer": "kari",
              "accept": []
            }
          ],
          "explanation": "{{Resta}} 'stay, remain' is intransitive and takes no object here, whereas {{hifazi}} would need something kept; {{kari}} is the buying verb that takes {{tiketo}} as its direct object."
        }
      ]
    },
    {
      "id": "nuance-ing",
      "area": "nuances",
      "title": "-ing forms: gerunds, adjectives, participles",
      "blurb": "English piles four jobs onto -ing; Globasa splits them across {{du-, na, -ne}}, and compounds.",
      "refs": [
        "Author notes: Translating -ing words",
        "Grammar pp. 82–94"
      ],
      "notes": [
        "{{du-}} plus a root makes a gerund noun: {{Dudanse ji dulala sen amusane}}. When the action is a count noun, the bare root can stand alone: {{Doxo sen interesne}}.",
        "Only the infinitive works when the -ing word keeps a direct object: {{Na lala meli lala sen amusane}}, never {{Dulala meli lala}}.",
        "{{-ne}} makes an active adjective ({{dansene femwangu}}), while a compound or {{-li}} makes a 'for doing X' adjective: {{somnobao}} or {{somnoli bao}}, glusui or {{gluli sui}}.",
        "An -ing phrase attached to the main verb uses {{fe na}} plus a predicate, and {{fe na le}} for a completed action: {{Te le sungay janu fe na danse}}."
      ],
      "examples": [
        [
          "Dudanse ji dulala sen amusane.",
          "Dancing and singing are fun."
        ],
        [
          "Na lala meli lala sen amusane.",
          "Singing beautiful songs is fun."
        ],
        [
          "Te le sungay janu fe na danse.",
          "She hurt her knee dancing."
        ],
        [
          "Te sen yampul fe na le yam total pitza.",
          "She is full, having eaten a whole pizza."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-ing-1",
          "type": "mcq",
          "prompt": "What is true about Ana and Omar's reading activities?",
          "options": [
            "{{Ana no suki na doxo kitabu in kitabudom, mas Omar day suki to.}}",
            "{{Doxo de Omar le sen daymo lungo ji to le xoru fe satu sabe.}}",
            "{{Ana lubi na doxo in kitabudom, ji Omar le gibe kurto interesne doxo.}}",
            "{{Ana le no idi cel kitabudom jaledin koski Omar le sen bimar.}}",
            "{{Omar le no loga hikaye dur doxo, fe folo Ana le ruidi cel baytu jaldi.}}"
          ],
          "correct": 2,
          "explanation": "{{dudoxo}} names the general act of reading, while the bare root {{doxo}} names a single countable reading event. Ana loves reading in the library, and Omar gave a short, interesting reading ({{kurto interesne doxo}}) yesterday.",
          "passage": "Ana day suki dudoxo in kitabudom. Fe jaledin, te le idi cel doxo de Omar fe satu lima. Doxo le sen kurto, mas to le sen daymo interesne."
        },
        {
          "id": "nuance-ing-2",
          "type": "mcq",
          "prompt": "When did Bela's injury happen compared with when Musa ate the pizza?",
          "options": [
            "{{Bela le sungay janu dur na danse, ji Musa le yam pitza lefe na side.}}",
            "{{Musa le yam total pitza dur na danse, ji Bela le side per sofa.}}",
            "{{Bela le sungay janu xafe na fini danse, ji Musa le haji yam pitza.}}",
            "{{Bela le no danse in parti, mas Musa le sungay janu fe na yam.}}",
            "{{Musa le sen yamkal per sofa koski te le no yam pitza jaledin.}}"
          ],
          "correct": 0,
          "explanation": "{{fe na danse}} marks an action happening at the same time as the injury ({{dur na danse}}), whereas {{fe na le yam}} marks an action completed earlier, so Musa ate the whole pizza before sitting on the sofa ({{lefe na side}}).",
          "passage": "Bela le sungay sesu janu fe na danse in parti. Musa le side per sofa, yampul fe na le yam total pitza. Fe axam, moyte le idi cel baytu."
        },
        {
          "id": "nuance-ing-3",
          "type": "mcq",
          "prompt": "What is true about the items Lena packed and the cat nearby?",
          "options": [
            "{{Lena le plasi somnone myaw in bao ton jujwegomi cel na kampi.}}",
            "{{Tom le jujwe gomi of somnobao koski myaw le somno per mesa.}}",
            "{{Myaw le sen jage ner fe kursi, ji bao le sen kal in kokikamer.}}",
            "{{Lena le no sen jumbi cel jabal, mas te le kari neo termokumax.}}",
            "{{Bao hare gomi cel na jujwe ji bao cel na somno, ji myaw somno.}}"
          ],
          "correct": 4,
          "explanation": "Compounds {{jujwegomi}} and {{somnobao}} name purpose ('gum for chewing' and 'bag for sleeping'), while {{-ne}} in {{somnone myaw}} describes an active state: a cat that is currently sleeping ({{myaw nun somno}}) near their chair.",
          "passage": "Tom ji Lena sen jumbi cel na kampi in jabal. Lena le plasi jujwegomi ji somnobao in bao. Ner fe etesu kursi, somnone myaw le loka per termokumax."
        },
        {
          "id": "nuance-ing-4",
          "type": "mcq",
          "prompt": "Which reply from Nini naturally answers Sam's question about her evening hobby?",
          "options": [
            "{{Mi le no idi cel parke jaledin koski barix le sen daymo bala.}}",
            "{{Mi suki na lala meli lala ton misu femsodar in imisu baytu.}}",
            "{{Misu femsodar le kari neo kamisa in bazar lefe satu tiga.}}",
            "{{Kitabudom sen klosido fe axam, mas mi le ewreka yusu bao.}}",
            "{{Mi no jixi ku Sam xa ata cel kafedom ton misu patre.}}"
          ],
          "correct": 1,
          "explanation": "Sam uses {{dudanse}} for dancing in general with no object. Nini answers with {{na lala meli lala}}, using the infinitive {{na}} because 'beautiful songs' ({{meli lala}}) is a direct object.",
          "passage": "Sam: \"Nini, yu suki na fale keto fe axam? Mi multi suki dudanse in parke.\" — Nini: \"___\""
        },
        {
          "id": "nuance-ing-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Dancing and singing are fun.",
          "answer": "Dudanse ji dulala sen amusane.",
          "accept": [
            "Na danse ji na lala sen amusane."
          ],
          "explanation": "A gerund used as a subject takes {{du-}}, and the two gerunds are joined with {{ji}}."
        },
        {
          "id": "nuance-ing-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te le sungay janu fe na danse}}.",
          "answer": "She hurt her knee dancing.",
          "accept": [
            "She hurt her knee while dancing."
          ],
          "explanation": "{{fe na}} plus a predicate expresses the -ing clause attached to the main verb."
        },
        {
          "id": "nuance-ing-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Singing beautiful songs is fun.",
          "answer": "Na lala meli lala sen amusane.",
          "accept": [],
          "explanation": "Because {{meli lala}} is a direct object, the idiomatic form is the infinitive {{na lala}}, not {{dulala}}."
        },
        {
          "id": "nuance-ing-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te sen yampul fe na le yam total pitza}}.",
          "answer": "She is full, having eaten a whole pizza.",
          "accept": [
            "She is full because she ate a whole pizza."
          ],
          "explanation": "{{fe na le}} marks a perfect participial clause: the eating happened before the state of being full."
        },
        {
          "id": "nuance-ing-9",
          "type": "fill",
          "prompt": "Add the prefix that turns the verb into a gerund noun: ___{{lala sen amusane}}.",
          "blanks": [
            {
              "answer": "du",
              "accept": []
            }
          ],
          "explanation": "{{Dulala}} (singing) is the gerund noun formed with {{du-}}.",
          "gloss": "Singing is fun."
        },
        {
          "id": "nuance-ing-10",
          "type": "fill",
          "prompt": "Complete the participial clause: {{Te le yao labya fe}} ___ {{yam pitza}}.",
          "blanks": [
            {
              "answer": "na",
              "accept": []
            }
          ],
          "explanation": "The present participial clause is {{fe na}} plus the predicate, so the missing word is {{na}}.",
          "gloss": "She bit her lip eating pizza."
        }
      ]
    },
    {
      "id": "nuance-number",
      "area": "nuances",
      "title": "One, some, or just the root",
      "blurb": "Globasa does not mark plural; {{plu, un}}, and {{ban}} appear only when the number really carries meaning.",
      "refs": [
        "Author notes: Singularity vs plurality",
        "Grammar pp. 12–19"
      ],
      "notes": [
        "The bare root is the default. On first mention it reads as singular; afterwards it may be singular or plural, decided by context: {{Plu prince pala in kastilo}}. {{Prince no ogar in kastilo}}.",
        "{{plu}} means multiple and appears only when plurality matters. {{ban}} is number-neutral, and {{ban plu}} makes the plural explicit: {{Ban insan abil na bon fale hinto, banete no abil}}.",
        "{{un}} means 'one, a certain one' rather than an obligatory indefinite article: {{Un din, mi le loga tas te satiya}}.",
        "For a general collective English uses the plural and Globasa keeps the bare root: {{Mi suki historili novela}}, but {{Mi le kari plu historili novela}}."
      ],
      "examples": [
        [
          "Plu prince pala in kastilo.",
          "Some princes were speaking in a castle."
        ],
        [
          "Prince no ogar in kastilo.",
          "The princes did not live in the castle."
        ],
        [
          "Mi suki historili novela.",
          "I like historical novels."
        ],
        [
          "Mi le kari plu historili novela.",
          "I bought some historical novels."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-number-1",
          "type": "mcq",
          "prompt": "What is true about the passengers Johan saw at the market?",
          "options": [
            "{{Moy musafer le kari yam fe soba, mas nilte le ruidi cel hotel.}}",
            "{{Un musafer le kari yam cel moyte, ji nil musafer le glu cay.}}",
            "{{Sol un musafer le ruidi cel hotel, mas alote le side in bazar.}}",
            "{{Nilte le kari yam; un musafer le kari cay, ji banete le ruidi.}}",
            "{{Moy musafer le kari cay in hotel, ji nilte le visita bazar.}}"
          ],
          "correct": 3,
          "explanation": "After introducing {{plu musafer}}, bare {{musafer}} refers to all of them (none bought food). Then {{un musafer}} singles out just one who bought tea, and repeating {{plu musafer}} narrows the group to some of them who returned to the hotel.",
          "passage": "Fe soba, Johan le oko plu musafer in bazar. Musafer le no kari yam. Xafe dento, un musafer le kari cay, mas plu musafer le ruidi cel hotel."
        },
        {
          "id": "nuance-number-2",
          "type": "mcq",
          "prompt": "What is true about Beni and Oliver's interest in historical novels?",
          "options": [
            "{{Beni suki moy historili novela, ji Oliver le kari bannumer novela.}}",
            "{{Beni le kari moy historili novela jaledin, mas Oliver nefra oto.}}",
            "{{Oliver xa gibe moy novela tas Beni koski te no suki na doxo.}}",
            "{{Beni suki sol un historili novela, ji Oliver le kari nilto.}}",
            "{{Oliver le no idi cel bazar jaledin, mas Beni le kari plu kitabu.}}"
          ],
          "correct": 0,
          "explanation": "Bare {{historili novela}} names the whole genre in general, whereas {{plu historili novela}} marks several specific books Oliver bought ({{bannumer novela}}). {{un novela}} singles out one of them as a gift for Beni.",
          "passage": "Beni multi suki historili novela, mas te no kari kitabu pimpan. Jaledin, Oliver le kari plu historili novela in bazar. Te xa gibe un novela tas Beni."
        },
        {
          "id": "nuance-number-3",
          "type": "mcq",
          "prompt": "Which reply from Tim matches Ana's question about his mornings?",
          "options": [
            "{{Ban insan abil na bon koki, mas banete no abil na koki roti.}}",
            "{{Jaledin fe axam, mi le kari taze fruta in lil dukan ner fe parke.}}",
            "{{Mi xa idi cel hospital jaxadin koski misu mansodar sen bimar.}}",
            "{{Nilte in misu famil suki kafe, fe folo imi moywatu glu cay.}}",
            "{{Ban din mi jagecu dyer, mas un din mi le jagecu fe satu care!}}"
          ],
          "correct": 4,
          "explanation": "With present tense, {{ban din}} expresses a recurring habit ('some days'), while {{un din}} paired with past {{le}} highlights one specific day ('one day I woke up at four!').",
          "passage": "Ana: \"Tim, yu pimpan jagecu dyer fe soba, kam si?\" — Tim: \"___\""
        },
        {
          "id": "nuance-number-4",
          "type": "mcq",
          "prompt": "Which sentence most naturally continues what Bela did with the books?",
          "options": [
            "{{Bela le oko nil kitabu koski oto le sen godomo kotor.}}",
            "{{Musa le porta moy kitabu cel kitabudom lefe ki Bela le oko oto.}}",
            "{{Te le plasi alo kitabu per mesa cel na doxo oto xafe dento.}}",
            "{{Bela le sonxi moy kitabu in bazar lefe ki te le ruata cel baytu.}}",
            "{{Nilte le preporta kitabu cel kamer de Bela fe sama din.}}"
          ],
          "correct": 2,
          "explanation": "Because Bela began reading only one of the books ({{un kitabu}}), the most natural continuation is placing the other books ({{alo kitabu}}) on the table to read afterward.",
          "passage": "Musa le preporta plu kitabu cel kamer de Bela. Kitabu le sen lama, mas oto le sen interesne. Bela le xoru na doxo un kitabu fori."
        },
        {
          "id": "nuance-number-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Some days I wake up late.",
          "answer": "Ban din, mi jagecu dyer.",
          "accept": [
            "Plu din, mi jagecu dyer."
          ],
          "explanation": "An habitual plural needs no {{plu}}: the present verb already shows that the situation repeats."
        },
        {
          "id": "nuance-number-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Prince no ogar in kastilo}}.",
          "answer": "The princes did not live in the castle.",
          "accept": [
            "The prince did not live in the castle."
          ],
          "explanation": "With no number word the root refers back to the princes already mentioned; the context decides."
        },
        {
          "id": "nuance-number-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I like historical novels.",
          "answer": "Mi suki historili novela.",
          "accept": [],
          "explanation": "A general collective takes the bare root, with no {{plu}}."
        },
        {
          "id": "nuance-number-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le kari plu historili novela}}.",
          "answer": "I bought some historical novels.",
          "accept": [
            "I bought several historical novels."
          ],
          "explanation": "Here {{plu}} is meaningful: specific multiple copies were bought."
        },
        {
          "id": "nuance-number-9",
          "type": "fill",
          "prompt": "Complete with the word that marks a real plural on first mention: ___ {{kargux ogar in hin jarden}}.",
          "blanks": [
            {
              "answer": "Plu",
              "accept": []
            }
          ],
          "explanation": "A first mention of several rabbits needs {{plu}} because the number matters.",
          "gloss": "Several rabbits live in this garden."
        },
        {
          "id": "nuance-number-10",
          "type": "fill",
          "prompt": "Complete with the number that means 'a certain one': ___ {{din, mi xa loga tas te satiya}}.",
          "blanks": [
            {
              "answer": "Un",
              "accept": []
            }
          ],
          "explanation": "{{un din}} means 'one day, a certain day' without adding an extra word.",
          "gloss": "One day, I will tell him the truth."
        }
      ]
    },
    {
      "id": "nuance-state",
      "area": "nuances",
      "title": "States, results, and passives",
      "blurb": "{{sen}} X-do describes a state; be-X describes an event. {{-pul}} and {{-do}} split inherent states from caused ones.",
      "refs": [
        "Author notes: Stative vs passive",
        "Grammar pp. 16–19"
      ],
      "notes": [
        "{{sen}} plus X-do is a state, be-X is the passive event: {{Dwer le sen klosido fe satu 7}} means it was in a closed state, while {{Dwer le beklosi fe satu 7}} means somebody closed it.",
        "Two English tests find the passive: if 'got' fits or an English 'by…' agent can be added, use {{be-}} (whose agent in Globasa follows directly with no preposition: {{Dwer le beklosi kwanliyen}}).",
        "X-do means 'which has been X-ed' ({{yongudo mobil}}); be-X-ne means 'which is being X-ed' ({{mobil beyongune fal misu gami}}).",
        "Verbs of state behave like verbs of feeling: {{Mi pilo}} equals {{Mi sen pilopul}}, and {{To xorbardi}} equals {{To sencu bardipul}}. {{-pul}} is a state with no stated cause, {{-do}} a state caused by something."
      ],
      "examples": [
        [
          "Dwer le sen klosido fe satu 7.",
          "The door was closed at 7 o'clock. (state)"
        ],
        [
          "Dwer le beklosi fe satu 7.",
          "The door was closed at 7 o'clock. (passive)"
        ],
        [
          "Mi le kari yongudo mobil.",
          "I bought a used car."
        ],
        [
          "To xorbardi.",
          "It gets cold."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-state-1",
          "type": "mcq",
          "prompt": "What happened at the shop around six and seven o'clock?",
          "options": [
            "{{Omar le klosi dwer fe satu sabe, denwatu hu Lena le sen in dukan.}}",
            "{{Omar le klosi dwer fe satu sisa, ji to le sen klosido fe satu sabe.}}",
            "{{Dwer le sen bukado fe satu sabe, fe folo Lena le visita dukan.}}",
            "{{Lena le klosi dwer fe satu sisa koski Omar le no preata.}}",
            "{{Dwer le beklosi kwanliyen fe satu sabe xafe ki Lena le ruata.}}"
          ],
          "correct": 1,
          "explanation": "{{le beklosi Omar fe satu sisa}} describes the passive closing event at six o'clock (in Globasa, the agent of a {{be-}} passive takes no preposition), whereas {{le sen klosido}} describes the resulting closed state when Lena arrived at seven o'clock.",
          "passage": "Fe satu sabe, Lena le preata cel dukan, ji dwer le sen klosido. Kwanliyen le loga tas te ki dwer le beklosi Omar fe satu sisa. Fe folo, Lena le intizar Omar ex dukan."
        },
        {
          "id": "nuance-state-2",
          "type": "mcq",
          "prompt": "What is the difference between Sam's tiredness and Nini's?",
          "options": [
            "{{Nini sen pilopul koski te le ergo daymo lungo in hospital.}}",
            "{{Sam le no ergo nundin, mas te no jixi seba de sesu pilo.}}",
            "{{Iji Sam ji Nini le ergo in hospital, fe folo ete sen pilodo.}}",
            "{{Sam hare mingu seba cel sesu pilo, mas Nini no jixi ku keseba.}}",
            "{{Nini le ergo maxmo lungo kom Sam, fe folo te sen maxmo pilodo.}}"
          ],
          "correct": 3,
          "explanation": "{{pilodo}} signals a state with an identifiable cause (Sam's long shift at the hospital), while {{pilopul}} describes feeling tired with no stated or known reason ({{no jixi ku keseba}}).",
          "passage": "Sam loga: \"Mi sen pilodo xafe lungo ergo in hospital.\" Nini jawabu: \"Mi sen pilopul hinwatu, mas mi no jixi ku keseba. Mi le no ergo nundin.\""
        },
        {
          "id": "nuance-state-3",
          "type": "mcq",
          "prompt": "What is true about the two cars mentioned?",
          "options": [
            "{{Kwanliyen nun yongu neo mobil, ji Johan le kari yongudo mobil.}}",
            "{{Mobil de Johan sen lama, ji to loka ner fe dwer de dukan.}}",
            "{{Mobil in dukan le uje beyongu, mas mobil de Johan sen neo.}}",
            "{{Oliver le kari neo mobil de Johan of kwanliyen fe nundin.}}",
            "{{Nil mobil in dukan sen yongudo, mas Johan yongu lama mobil.}}"
          ],
          "correct": 2,
          "explanation": "{{yongudo mobil}} means a car that has already been used ({{le uje beyongu}}), whereas {{mobil beyongune fal Johan}} describes the car currently being used by Johan, which is new.",
          "passage": "Oliver le visita dukan cel na kari mobil. Kwanliyen le onexa yongudo mobil ner fe dwer. Mas mobil beyongune fal Johan sen neo ji to loka in parke."
        },
        {
          "id": "nuance-state-4",
          "type": "mcq",
          "prompt": "What is the most natural next sentence about Beni's tea?",
          "options": [
            "{{Fe folo, Beni le bardi cay in kokikamer koski to le sen godomo termopul.}}",
            "{{Beni le no klosi janela koski cay le haji sen godomo termopul.}}",
            "{{Tom le glu bardipul cay jaldi koski te le suki termopul glu.}}",
            "{{Vento le no ata in kamer koski janela le sen klosido.}}",
            "{{Fe folo, Beni le klosi janela ji te le termo cay in kokikamer.}}"
          ],
          "correct": 4,
          "explanation": "{{termopul}} and {{bardipul}} describe states, while {{xorbardi}} marks the change into a cold state. Since the tea became cold, closing the window and warming it up ({{termo cay}}) is the logical next step.",
          "passage": "Beni le plasi termopul cay per mesa ner fe bukado janela. Vento of exya le sen daymo bardipul. Xafe kurto watu, cay in fenjan le xorbardi."
        },
        {
          "id": "nuance-state-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The door was closed at 7 o'clock (passive).",
          "answer": "Dwer le beklosi fe satu 7.",
          "accept": [],
          "explanation": "English 'got closed' or 'by someone' fits here, so Globasa uses the passive event form {{beklosi}} rather than stative {{sen klosido}}."
        },
        {
          "id": "nuance-state-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mobil beyongune fal misu gami sen neo}}.",
          "answer": "The car used by my wife is new.",
          "accept": [
            "The car being used by my wife is new."
          ],
          "explanation": "{{beyongune}} is 'which is used or being used', with {{fal}} introducing the agent."
        },
        {
          "id": "nuance-state-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: It gets cold.",
          "answer": "To xorbardi.",
          "accept": [
            "To sencu bardipul.",
            "To xorsen bardipul.",
            "To bardicu.",
            "To bardipulcu."
          ],
          "explanation": "Becoming cold is {{xor-}} (or {{-cu}}) on the state verb or {{sencu}} plus the state adjective; bare {{bardi}} alone means 'is cold'."
        },
        {
          "id": "nuance-state-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te cinon}}.",
          "answer": "He is intelligent.",
          "accept": [
            "She is intelligent.",
            "They are intelligent.",
            "He has intelligence."
          ],
          "explanation": "Verbs of state work like verbs of feeling: {{Te cinon}} equals {{Te sen cinonpul}}."
        },
        {
          "id": "nuance-state-9",
          "type": "fill",
          "prompt": "Complete the result adjective: {{Mi le kari}} ___do {{mobil}}.",
          "blanks": [
            {
              "answer": "yongu",
              "accept": []
            }
          ],
          "explanation": "{{yongudo}} means 'which has been used'.",
          "gloss": "I bought a used car."
        },
        {
          "id": "nuance-state-10",
          "type": "fill",
          "prompt": "Complete with the adjective meaning 'which is being used': {{Mobil}} ___ {{fal misu gami sen neo}}.",
          "blanks": [
            {
              "answer": "beyongune",
              "accept": []
            }
          ],
          "explanation": "The {{be-}} + root + {{-ne}} circumfix marks something still undergoing the action.",
          "gloss": "The car used by my wife is new."
        }
      ]
    },
    {
      "id": "nuance-derivation",
      "area": "nuances",
      "title": "Causatives, -gi, -cu, and echo verbs",
      "blurb": "How {{-gi}} and {{-cu}} change who acts, and why {{lilhaha}} still counts as transitive.",
      "refs": [
        "Author notes: -gi and -cu with ambitransitive verbs",
        "Grammar pp. 82–94"
      ],
      "notes": [
        "With non-agentive and motion verbs, {{-gi}} makes the meaning causative: {{kasiru}} (to break) versus {{kasirugi}} (to cause to break).",
        "Noun-only roots need {{-gi}} and {{-cu}} for 'turn into X' and 'become X': {{teogi}} and {{teocu}}, {{fosilgi}} and {{fosilcu}}.",
        "Placement keeps the preposition and adds {{-gi or -cu}}: {{inbotelagi}} (to bottle), {{inlabascu}} (to get dressed), {{pergeocu}} (to land), {{exdexagi}} (to exile).",
        "Echo-object verbs repeat a qualifying noun or root in the object slot and stay transitive: {{na lala lala, daypawbu}} (sprint), {{lilhaha}} (giggle), {{innafasu}} (inhale). Prefixes of direction such as {{fron-}} and {{xor-}} make the verb intransitive instead: {{fronkadam, xorfley}}."
      ],
      "examples": [
        [
          "Mi le inbotelagi sui.",
          "I bottled the water."
        ],
        [
          "Te le inlabascu.",
          "He got dressed."
        ],
        [
          "Te le lilhaha.",
          "She giggled."
        ],
        [
          "Te le kasirugi janela.",
          "He caused the window to break."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-derivation-1",
          "type": "mcq",
          "prompt": "How did Tom and Ana break the box and the glass?",
          "options": [
            "{{Tom le vole na kasiru sanduku, mas Ana le kasirugi glasu fe xigo.}}",
            "{{Ana le vole na kasiru glasu, mas Tom le harka mesa fe xigo.}}",
            "{{Iji Tom ji Ana le kasiru glasu fe xigo dur na harka mesa.}}",
            "{{Glasu le no kasiru fe xigo, mas sanduku le sen xulido fal Ana.}}",
            "{{Ana le kasiru lama sanduku de Tom cel na ewreka glasu de sui.}}"
          ],
          "correct": 0,
          "explanation": "Tom broke the old box directly to take out a book ({{kasiru}}), whereas Ana accidentally bumped the table and caused the glass to break ({{kasirugi glasu fe xigo}}).",
          "passage": "Tom le kasiru lama sanduku cel na exsandukugi kitabu. Fe sama din, Ana le harka mesa fe xigo, ji te le kasirugi glasu de sui."
        },
        {
          "id": "nuance-derivation-2",
          "type": "mcq",
          "prompt": "What happened to Musa before and after he went to work?",
          "options": [
            "{{Kwanliyen le inergogi Musa, ji Musa le glu moy jusu in baytu.}}",
            "{{Musa le exergogi kwanliyen, ji Lena le inlabasgi Musa fe soba.}}",
            "{{Musa le inbotelagi cay cel se, ji kwanliyen le gibe neo ergo.}}",
            "{{Musa le pergi labas, plasi jusu in botela, ji xorwala sesu ergo.}}",
            "{{Lena le plasi jusu in sanduku, ji Musa le no idi cel ergo.}}"
          ],
          "correct": 3,
          "explanation": "{{inlabascu}} means to get dressed ({{pergi labas}}), {{inbotelagi}} means to put into bottles ({{plasi jusu in botela}}), and {{exergogi}} means to fire from a job (so Musa lost his job, {{xorwala sesu ergo}}).",
          "passage": "Fe soba, Musa le inlabascu jaldi ji te le inbotelagi taze jusu cel Lena. Xafe dento, te le idi cel ergo, mas kwanliyen le exergogi te."
        },
        {
          "id": "nuance-derivation-3",
          "type": "mcq",
          "prompt": "Which reply from Omar fits Bela's question about the park entertainer?",
          "options": [
            "{{No, mi le no jagecu fe satu sisa koski mi le sen daymo pilodo.}}",
            "{{Si! Te le loga humorpul hikaye, ji amusayen le dayhaha!}}",
            "{{Mi le kari taze roti in bazar, mas dukan le no sen bukado.}}",
            "{{Bela, yusu somnobao loka per kursi ner fe dwer de somnokamer.}}",
            "{{Kwanliyen le klosi kitabudom fe satu lima koski barix le xoru.}}"
          ],
          "correct": 1,
          "explanation": "{{amusagiyen}} is the entertainer who causes fun, and {{hahagi}} means making people laugh. Omar replies that the entertainer told funny stories and the amused spectators ({{amusayen}}) laughed out loud ({{dayhaha}}).",
          "passage": "Bela: \"Omar, kam yu le oko neo amusagiyen in parke jaledin? Te le day hahagi moyte!\" — Omar: \"___\""
        },
        {
          "id": "nuance-derivation-4",
          "type": "mcq",
          "prompt": "What did Nini, Sam, and the bird each do?",
          "options": [
            "{{Nini le somno lungo, Sam le hanman anda, ji piu le finfley per xube.}}",
            "{{Sam le lilsomno in parke, ji Nini le daypawbu cel drevo.}}",
            "{{Piu le awpawbu bax drevo, ji Sam le lilsomno koski te le sen dyer.}}",
            "{{Nini le xorfley of xube, ji Sam le intizar Nini in baytu.}}",
            "{{Nini le kurto somno, Sam le velosi pawbu, ji piu le xoru na fley.}}"
          ],
          "correct": 4,
          "explanation": "Echo-object verbs {{lilsomno}} ('take a nap') and {{daypawbu}} ('sprint') describe kinds of sleeping and running ({{kurto somno}}, {{velosi pawbu}}), while directional {{xorfley}} means taking off into flight ({{xoru na fley}}).",
          "passage": "Nini le lilsomno bax drevo dur kurto watu. Sam le daypawbu cel parke koski te le sen dyer. Fe sama watu, lil piu le xorfley of xube."
        },
        {
          "id": "nuance-derivation-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I bottled the water.",
          "answer": "Mi le inbotelagi sui.",
          "accept": [],
          "explanation": "Placement of a substance needs {{in-}} plus the container plus {{-gi}}: {{inbotelagi}}."
        },
        {
          "id": "nuance-derivation-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te le inlabascu}}.",
          "answer": "He got dressed.",
          "accept": [
            "He dressed himself.",
            "She got dressed.",
            "They got dressed."
          ],
          "explanation": "The {{-cu}} form marks 'get into' clothing, the intransitive side of the placement verb."
        },
        {
          "id": "nuance-derivation-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She giggled.",
          "answer": "Te le lilhaha.",
          "accept": [],
          "explanation": "{{lilhaha}} is a derived echo-object verb: a type of laugh."
        },
        {
          "id": "nuance-derivation-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te le kasirugi janela}}.",
          "answer": "He caused the window to break.",
          "accept": [
            "He made the window break.",
            "She caused the window to break.",
            "They caused the window to break."
          ],
          "explanation": "{{kasirugi}} is the causative derivation of {{kasiru}}."
        },
        {
          "id": "nuance-derivation-9",
          "type": "fill",
          "prompt": "Add the causative suffix that means 'to cause to break': {{kasiru}}___.",
          "blanks": [
            {
              "answer": "gi",
              "accept": []
            }
          ],
          "explanation": "{{kasirugi}} means to cause to break; the {{-gi}} suffix marks the causative.",
          "gloss": "To cause to break."
        },
        {
          "id": "nuance-derivation-10",
          "type": "fill",
          "prompt": "Complete with the verb for 'to land': {{Te le}} ___.",
          "blanks": [
            {
              "answer": "pergeocu",
              "accept": []
            }
          ],
          "explanation": "{{pergeocu}} is the {{-cu}} placement verb meaning to land, parallel to {{ofgeocu}} (to take off).",
          "gloss": "It landed."
        }
      ]
    },
    {
      "id": "nuance-that",
      "area": "nuances",
      "title": "That-clauses: ki, feki, hu",
      "blurb": "English 'that' splits into four Globasa words, and choosing the wrong one changes the sentence.",
      "refs": [
        "Author notes: (fe)ki and (fe folo) ki",
        "Grammar pp. 68–72"
      ],
      "notes": [
        "{{ki}} introduces complement clauses: {{Mi jixi ki yu nilwatu bimarcu}}. It can also front as a subject: {{Ki yu nilwatu bimarcu sen imanunenible}}.",
        "{{hu}} belongs to relative clauses only, where it describes a noun: {{Te sen nini hu da nilwatu bimarcu}}.",
        "{{feki}} marks appositive clauses and can always be simplified to {{ki}}: {{Mi no suki idey feki mi finikal ergo}}.",
        "The resultative conjunction is ({{fe folo}}) {{ki}}, usually after {{daydenmo}}: {{Te sen daydenmo bala}} ({{fe folo}}) {{ki te abil na lifti mobil}}. {{fe folo ki}} on its own means 'as a consequence of' and points at the cause."
      ],
      "examples": [
        [
          "Mi jixi ki yu nilwatu bimarcu.",
          "I know that you never get sick."
        ],
        [
          "Te sen nini hu da nilwatu bimarcu.",
          "He's the boy who never gets sick."
        ],
        [
          "Mi no suki idey feki mi finikal ergo.",
          "I don't like the idea that I work endlessly."
        ],
        [
          "Te sen daydenmo bala fe folo ki te abil na lifti mobil.",
          "He's so strong that he can lift a car."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-that-1",
          "type": "mcq",
          "prompt": "What is true about Johan and Beni?",
          "options": [
            "{{Beni jixi ki Johan nilwatu bimarcu ji Johan daypawbu moy soba.}}",
            "{{Johan sen estudiyen hu da daypawbu in parke, mas Beni sen bimar.}}",
            "{{Johan aham ki Beni nilwatu sencu bimar, ji Beni velosi pawbu moy soba.}}",
            "{{Alimyen no suki Beni koski te pimpan bimarcu in darsukamer.}}",
            "{{Iji Johan ji Beni nilwatu pawbu in parke dur soba de moy din.}}"
          ],
          "correct": 2,
          "explanation": "{{ki}} introduces the fact Johan knows (that Beni never gets sick, {{nilwatu sencu bimar}}), while relative {{hu}} with resumptive {{da}} identifies Beni as the student who sprints every morning.",
          "passage": "Johan jixi ki Beni nilwatu bimarcu. Beni sen estudiyen hu da daypawbu moy soba in parke. Etesu alimyen multi suki Beni."
        },
        {
          "id": "nuance-that-2",
          "type": "mcq",
          "prompt": "What caused Lena and Tim to miss school and reading?",
          "options": [
            "{{Lena le no idi cel eskol kos bimarya, ji Tim le no doxo kos pilo.}}",
            "{{Lena le bimarcu koski te le no idi cel eskol fe sama din.}}",
            "{{Tim le sencu pilodo koski te le no abil na doxo neo kitabu.}}",
            "{{Lena le no abil na doxo in baytu, ji Tim le sen bimar.}}",
            "{{Lena ji Tim le idi cel eskol, mas etesu alimyen le sen bimar.}}"
          ],
          "correct": 0,
          "explanation": "{{fe folo ki}} introduces the cause (Lena's illness made her miss school), whereas {{daydenmo ... ki, fe folo,}} introduces the result (Tim's fatigue left him unable to read).",
          "passage": "Fe folo ki Lena le sen daymo bimar, te le no idi cel eskol. Fe sama din, Tim le sen daydenmo pilodo ki, fe folo, te le no abil na doxo."
        },
        {
          "id": "nuance-that-3",
          "type": "mcq",
          "prompt": "What news did Ana hear, and how did Oliver feel about walking home?",
          "options": [
            "{{Kitabudom xa buka jaldi nundin, ji Oliver suki na anda in barix.}}",
            "{{Oliver le ore haberi feki bus xa no ata cel parke nundin.}}",
            "{{Ana no suki idey feki ete xa yongu bus cel baytu in barix.}}",
            "{{Kitabudom xa klosi jaldi, ji Oliver nefra na anda in barix.}}",
            "{{Ete le karar na resta in baytu koski barix le uje fini in parke.}}"
          ],
          "correct": 3,
          "explanation": "Appositive {{feki}} spells out the content of both nouns: {{haberi feki}} states that the library will close early, and {{idey feki}} states the plan Oliver dislikes (walking home in the rain).",
          "passage": "Ana le ore haberi feki kitabudom xa klosi jaldi nundin. Oliver no suki idey feki ete xa anda cel baytu in barix. Fe folo, ete le idi cel bus."
        },
        {
          "id": "nuance-that-4",
          "type": "mcq",
          "prompt": "Which sentence most naturally follows what the teacher said about Musa?",
          "options": [
            "{{Fe folo, Musa jixi nilto fe Globasa, ji Bela sen gadibu.}}",
            "{{Fe folo, Bela aham ku Musa moywatu memori moy neo lexi keseba.}}",
            "{{Bela no imanu ki Musa xwexi Globasa, fe folo te le klosi kitabudom.}}",
            "{{Musa le karar na no xwexi Globasa dur hin nyan.}}",
            "{{Alimyen le loga ki Bela nilwatu ata cel darsukamer.}}"
          ],
          "correct": 1,
          "explanation": "The fronted subject clause {{Ki Musa nilwatu wanji darsu}} tells what amazed Bela. Hearing that Musa studies every evening lets Bela understand why ({{aham ku ... keseba}}) he always remembers every new word.",
          "passage": "Ki Musa nilwatu wanji darsu sen imanunenible tas Bela. Etesu alimyen loga ki Musa xwexi Globasa moy axam in baytu."
        },
        {
          "id": "nuance-that-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I know that you never get sick.",
          "answer": "Mi jixi ki yu nilwatu bimarcu.",
          "accept": [],
          "explanation": "The clause after a verb of knowing is a complement, so it takes {{ki}}."
        },
        {
          "id": "nuance-that-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te sen nini hu da nilwatu bimarcu}}.",
          "answer": "He's the boy who never gets sick.",
          "accept": [
            "He is the boy who never gets sick.",
            "He's the boy that never gets sick.",
            "He is the child who never gets sick.",
            "She is the child who never gets sick."
          ],
          "explanation": "{{hu}} plus resumptive {{da}} marks the relative clause describing {{nini}}."
        },
        {
          "id": "nuance-that-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: That you never get sick is incredible.",
          "answer": "Ki yu nilwatu bimarcu sen imanunenible.",
          "accept": [
            "To sen imanunenible ki yu nilwatu bimarcu."
          ],
          "explanation": "The ki-clause can be the subject, or move to the end with the placeholder to."
        },
        {
          "id": "nuance-that-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te sen daydenmo bala fe folo ki te abil na lifti mobil}}.",
          "answer": "He's so strong that he can lift a car.",
          "accept": [
            "He is so strong that he can lift a car."
          ],
          "explanation": "{{daydenmo}} pairs with the resultative ({{fe folo}}) {{ki}}."
        },
        {
          "id": "nuance-that-9",
          "type": "fill",
          "prompt": "Complete with the conjunction for a complement clause: {{Mi jixi}} ___ {{yu nilwatu bimarcu}}.",
          "blanks": [
            {
              "answer": "ki",
              "accept": []
            }
          ],
          "explanation": "{{jixi}} takes a ki-clause as its object.",
          "gloss": "I know that you never get sick."
        },
        {
          "id": "nuance-that-10",
          "type": "fill",
          "prompt": "Complete with the appositive marker: {{Mi no suki idey}} ___ {{mi finikal ergo}}.",
          "blanks": [
            {
              "answer": "feki",
              "accept": [
                "ki"
              ]
            }
          ],
          "explanation": "{{feki}} spells out the content of {{idey}}; the simpler {{ki}} is also allowed.",
          "gloss": "I don't like the idea that I work endlessly."
        }
      ]
    },
    {
      "id": "nuance-where",
      "area": "nuances",
      "title": "Where: hu denloka vs denloka hu",
      "blurb": "The same two words in the other order decide whether you live in churches or in a town.",
      "refs": [
        "Author notes: denloka hu vs hu denloka",
        "Grammar pp. 68–72"
      ],
      "notes": [
        "{{hu denloka}} (or {{hu in da}}) is a relative clause that describes the noun just before it: {{Hay multi dinidom hu denloka ren lala ji danse}}.",
        "{{denloka hu}} is a subordinate clause and does not modify the preceding noun: {{Hay multi dinidom denloka hu mi ogar}}.",
        "Only the subordinate clause can move to the front: {{Denloka hu mi ogar, hay multi dinidom}}.",
        "Swapping the two changes the claim: {{Hay multi dinidom hu denloka mi ogar}} says that you live in churches."
      ],
      "examples": [
        [
          "Hay multi dinidom hu denloka ren lala ji danse.",
          "There are many churches where people sing and dance."
        ],
        [
          "Hay multi dinidom denloka hu mi ogar.",
          "There are many churches where I live."
        ],
        [
          "Denloka hu mi ogar, hay multi dinidom.",
          "Where I live, there are many churches."
        ],
        [
          "Denloka hu ren lala ji danse, hay multi dinidom.",
          "Where people sing and dance, there are many churches."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-where-1",
          "type": "mcq",
          "prompt": "What is true about the churches in Omar's and Lena's towns?",
          "options": [
            "{{Nil dinidom loka in xaher de Lena, mas multi dinidom loka in xaher de Omar.}}",
            "{{Insan lala in dinidom in xaher de Lena, mas no in xaher de Omar.}}",
            "{{Insan lala in dinidom in xaher de Omar, mas no in xaher de Lena.}}",
            "{{Lena ogar fe inya de dinidom in xaher de Omar, mas Omar ogar in baytu.}}",
            "{{Nilte lala or danse in dinidom in moydua xaher de Omar ji Lena.}}"
          ],
          "correct": 2,
          "explanation": "{{dinidom hu denloka}} modifies the churches themselves, saying people sing and dance inside them in Omar's town. {{Denloka hu Lena ogar}} describes the town where Lena lives, where there are many churches but nobody sings inside them.",
          "passage": "In xaher de Omar, hay multi dinidom hu denloka insan lala ji danse moy soladin. Mas Lena ogar in alo xaher; denloka hu Lena ogar, hay multi dinidom mas nilte lala in den dinidom."
        },
        {
          "id": "nuance-where-2",
          "type": "mcq",
          "prompt": "Which reply from Sam shows he understood Bela's correction about Oliver?",
          "options": [
            "{{Aham, Oliver somno in kafedom moy noce koski te no hare baytu.}}",
            "{{Aham, kafedom de Oliver loka in alo xaher, teli fe misu baytu.}}",
            "{{Aham, Oliver no suki kafedom, fe folo nil kafedom sen in tesu xaher.}}",
            "{{Aham, hay sol un kafedom in xaher de Oliver, ner fe tesu baytu.}}",
            "{{Aham, xaher de Oliver hare multi kafedom, mas te ogar in baytu.}}"
          ],
          "correct": 4,
          "explanation": "{{denloka hu Oliver ogar}} means 'in the place where Oliver lives', not 'in which Oliver lives' ({{hu denloka}}). So there are many cafés in Oliver's town, and he lives in a house rather than inside a café.",
          "passage": "Sam: \"Bela, kam yu le loga ki Oliver ogar in kafedom?\" — Bela: \"No! Mi le loga: 'Hay multi kafedom denloka hu Oliver ogar.' Mi le no loga 'hu denloka'!\" — Sam: \"___\""
        },
        {
          "id": "nuance-where-3",
          "type": "mcq",
          "prompt": "Why does Ana enjoy visiting Musa?",
          "options": [
            "{{Xaher de Musa hare kitabudom ji parke, ji piu lala in parke.}}",
            "{{Musa ogar in day kitabudom ner fe parke, ji Ana ergo denloka.}}",
            "{{Piu lala in kitabudom de Ana, fe folo Musa idi cel tesu baytu.}}",
            "{{Parke in xaher de Ana hare multi kitabudom, mas nil piu lala denloka.}}",
            "{{Xaher de Musa no hare parke, fe folo Ana somno in kitabudom.}}"
          ],
          "correct": 0,
          "explanation": "The fronted subordinate clause {{Denloka hu Musa ogar}} describes Musa's town (which has a great park and many libraries), while the relative clause {{parke hu denloka piu lala}} specifies the park in which birds sing in the morning.",
          "passage": "Denloka hu Musa ogar, hay daymo bon parke ji multi kitabudom. Fe folo, Ana pimpan visita Musa in tesu xaher. Ana pia suki parke hu denloka piu lala fe soba."
        },
        {
          "id": "nuance-where-4",
          "type": "mcq",
          "prompt": "What is the most logical next decision for Tom?",
          "options": [
            "{{Tom xa koki axamyam in bahari koski hotel no hare kokikamer.}}",
            "{{Tom xa xerca alo hotel koski insan in kamer soti dur moy noce.}}",
            "{{Tom xa karar na ogar in parke koski hotel no sen ner fe bahari.}}",
            "{{Tom xa jixi ki hotel sen sotikal, mas te xa porta jaketa kos vento.}}",
            "{{Tom xa idi cel bahari fe noce koski nil vento ata cel den loka.}}"
          ],
          "correct": 3,
          "explanation": "{{hotel hu denloka insan no soti}} asks for a hotel inside which guests are quiet; {{denloka hu hotel loka}} describes the surrounding area where there is bad wind. So the hotel meets Tom's quietness need, and he should bring a jacket because of the wind.",
          "passage": "Tom le xerca hotel hu denloka insan no soti fe noce. Beni le loga ki hotel ner fe bahari sen daymo sotikal, mas denloka hu hotel loka, hay bur vento."
        },
        {
          "id": "nuance-where-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: There are many churches where I live.",
          "answer": "Hay multi dinidom denloka hu mi ogar.",
          "accept": [
            "Denloka hu mi ogar, hay multi dinidom."
          ],
          "explanation": "'Where I live' describes the town, not the churches, so the subordinate {{denloka hu}} is required."
        },
        {
          "id": "nuance-where-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hay multi dinidom hu denloka ren lala ji danse}}.",
          "answer": "There are many churches where people sing and dance.",
          "accept": [
            "There are many churches in which people sing and dance."
          ],
          "explanation": "{{hu denloka}} makes the clause relative: the singing and dancing happen in the churches."
        },
        {
          "id": "nuance-where-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Where I live, there are many churches.",
          "answer": "Denloka hu mi ogar, hay multi dinidom.",
          "accept": [],
          "explanation": "A subordinate clause may be moved to the front of the sentence."
        },
        {
          "id": "nuance-where-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Denloka hu ren lala ji danse, hay multi dinidom}}.",
          "answer": "Where people sing and dance, there are many churches.",
          "accept": [
            "In places where people sing and dance, there are many churches."
          ],
          "explanation": "The fronted subordinate clause sets the scene; the churches are simply located there."
        },
        {
          "id": "nuance-where-9",
          "type": "fill",
          "prompt": "Complete the relative clause: {{Hay multi dinidom hu}} ___ {{ren lala ji danse}}.",
          "blanks": [
            {
              "answer": "denloka",
              "accept": []
            }
          ],
          "explanation": "{{hu denloka}} is the relative 'where', equivalent to {{hu in da}}.",
          "gloss": "There are many churches where people sing and dance."
        },
        {
          "id": "nuance-where-10",
          "type": "fill",
          "prompt": "Complete the fronted subordinate clause: ___ {{hu mi ogar, hay multi dinidom}}.",
          "blanks": [
            {
              "answer": "Denloka",
              "accept": []
            }
          ],
          "explanation": "{{denloka hu mi ogar}} is the subordinate clause, and it may open the sentence.",
          "gloss": "Where I live, there are many churches."
        }
      ]
    },
    {
      "id": "nuance-ji",
      "area": "nuances",
      "title": "Parsing long sentences with ji",
      "blurb": "Hearing where a noun phrase ends and a verb phrase begins.",
      "refs": [
        "Author notes: Disambiguating complex sentences with ji",
        "Grammar pp. 30–35"
      ],
      "notes": [
        "After {{ji}} the reader expects a phrase of the same kind. When a noun phrase precedes {{ji}} and a verb follows, mark the new clause.",
        "Adding the subject pronoun is the simplest marker: {{Mama lala meli lala ji te danse}}.",
        "Repeating the verb particle works too, and it signals the switch on its own: {{Mama le lala meli lala ji le danse}}.",
        "Before a brand-new subject, put a comma after {{ji}}, and repeat the preposition when {{ji}} joins two prepositional phrases: {{in bujotul ji in alo loka}}."
      ],
      "examples": [
        [
          "Mama lala meli lala ji te danse.",
          "Mom sings beautiful songs and she dances."
        ],
        [
          "Mama le lala meli lala ji le danse.",
          "Mom sang beautiful songs and danced."
        ],
        [
          "Te lala ji danse.",
          "She sings and dances."
        ],
        [
          "Mi le kari kitabu ji mi le doxo to.",
          "I bought a book and I read it."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-ji-1",
          "type": "mcq",
          "prompt": "What did Lena and Bela actually do in the evening?",
          "options": [
            "{{Lena le pentu imaje de danse; Bela le koki kitabu in supa.}}",
            "{{Lena le fale pentu ji le danse; Bela le koki supa ji le doxo kitabu.}}",
            "{{Lena le doxo kitabu in kamer; Bela le pentu imaje ji danse.}}",
            "{{Lena le danse ner fe janela; Bela le no koki he supa fe axam.}}",
            "{{Lena le pentu ji koki supa; Bela le doxo imaje ji danse.}}"
          ],
          "correct": 1,
          "explanation": "After the noun phrases {{day imaje}} and {{taze supa}}, {{te le}} and repeated {{le}} clearly mark {{danse}} and {{doxo}} as new verb phrases. So Lena both painted and danced, while Bela both cooked soup and read a book.",
          "passage": "Fe axam, Lena le pentu day imaje ji te le danse in kamer. Bela le koki taze supa ji le doxo neo kitabu ner fe janela."
        },
        {
          "id": "nuance-ji-2",
          "type": "mcq",
          "prompt": "Which reply from Johan matches what Tim said about yesterday?",
          "options": [
            "{{Aham, yu le kari yam in bazar, mas yu le no idi cel kitabudom.}}",
            "{{Aham, yu le idi cel bazar ji yu le doxo kitabu in kitabudom.}}",
            "{{Aham, yu le visita kitabudom unyum, mas bazar le sen klosido.}}",
            "{{Aham, yu le no kari supa, mas yu le kari roti in kitabudom.}}",
            "{{Aham, yu le visita moydua loka, mas yu le wanji na kari roti.}}"
          ],
          "correct": 0,
          "explanation": "Tim uses {{ji mi le}} to shift from the destination {{cel bazar}} to buying food ({{kari supa ji roti}}), and {{mas mi le no}} to deny visiting the library.",
          "passage": "Johan: \"Tim, kam yu le idi cel bazar ji cel kitabudom jaledin?\" — Tim: \"No. Mi le idi cel bazar, ji mi le kari supa ji roti; mas mi le no visita kitabudom.\" — Johan: \"___\""
        },
        {
          "id": "nuance-ji-3",
          "type": "mcq",
          "prompt": "Who carried the box, and where did people buy the fruit?",
          "options": [
            "{{Musa le porta sanduku, ji insan le kari fruta sol in bazar.}}",
            "{{Omar le plasi fruta in sanduku, mas nilte le kari to in kafedom.}}",
            "{{Musa le kari fruta in kafedom, ji Omar le plasi sanduku in baytu.}}",
            "{{Kokiyen le porta sanduku cel kafedom, ji Musa le kari to in bazar.}}",
            "{{Omar le porta sanduku, ji insan le kari fruta in bazar ji in kafedom.}}"
          ],
          "correct": 4,
          "explanation": "The comma plus new subject {{ji Omar le porta}} clearly separates Musa's packing from Omar's carrying, and repeating the preposition in {{In bazar ji in kafedom}} shows people bought fruit in both places.",
          "passage": "Fe soba, Musa le plasi taze fruta in sanduku, ji Omar le porta dento cel bazar. In bazar ji in kafedom, insan le kari multi fruta of ete."
        },
        {
          "id": "nuance-ji-4",
          "type": "mcq",
          "prompt": "Where should Sam go next after reading Ana's message?",
          "options": [
            "{{Sam musi na duregi na xerca Ana in kitabudom dur dua satu.}}",
            "{{Sam musi na ruata cel parke koski Ana nun intizar te denloka.}}",
            "{{Sam musi na idi cel kafedom ner fe pole cel na oko Ana.}}",
            "{{Sam musi na intizar Ana in baytu koski Ana xa ata fe axam.}}",
            "{{Sam musi na idi cel bazar koski Ana vole na kari kafe denloka.}}"
          ],
          "correct": 2,
          "explanation": "{{ji te le loga ki te nun side ...}} clearly links Ana's message to her current location: the café near the bridge ({{kafedom ner fe pole}}), so Sam should go there to see her.",
          "passage": "Sam le xerca Ana in parke ji in kitabudom, mas Sam le no ewreka te. Xafe dua satu, Ana le irsal mesaje tas Sam, ji te le loga ki te nun side in kafedom ner fe pole."
        },
        {
          "id": "nuance-ji-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Mom sings beautiful songs and she dances.",
          "answer": "Mama lala meli lala ji te danse.",
          "accept": [],
          "explanation": "The pronoun after {{ji}} marks the new verb phrase."
        },
        {
          "id": "nuance-ji-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mama le lala meli lala ji le danse}}.",
          "answer": "Mom sang beautiful songs and danced.",
          "accept": [
            "Mom sang beautiful songs and she danced."
          ],
          "explanation": "The repeated past particle {{le}} carries the switch from noun phrase to verb phrase."
        },
        {
          "id": "nuance-ji-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She sings and dances.",
          "answer": "Te lala ji danse.",
          "accept": [],
          "explanation": "Both sides are verb phrases, so no marker is needed after {{ji}}."
        },
        {
          "id": "nuance-ji-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi le kari kitabu ji mi le doxo to}}.",
          "answer": "I bought a book and I read it.",
          "accept": [
            "I bought a book and read it."
          ],
          "explanation": "{{kitabu}} is a direct object, so the second clause repeats the subject and particle to stay clear."
        },
        {
          "id": "nuance-ji-9",
          "type": "fill",
          "prompt": "Add the marker that shows a new verb phrase: {{Mama lala meli lala ji}} ___ {{danse}}.",
          "blanks": [
            {
              "answer": "te",
              "accept": []
            }
          ],
          "explanation": "The subject pronoun {{te}} marks {{danse}} as the start of a new clause.",
          "gloss": "Mom sings beautiful songs and she dances."
        },
        {
          "id": "nuance-ji-10",
          "type": "fill",
          "prompt": "Add the marker that shows a new verb phrase: {{Mama le lala meli lala ji}} ___ {{danse}}.",
          "blanks": [
            {
              "answer": "le",
              "accept": [
                "te le"
              ]
            }
          ],
          "explanation": "Repeating the past particle {{le}} is enough to signal the verb phrase.",
          "gloss": "Mom sang beautiful songs and danced."
        }
      ]
    },
    {
      "id": "nuance-space",
      "area": "nuances",
      "title": "Where things are: position and sides",
      "blurb": "{{supra, infra, ner, tras}}, and the places built on {{inya, fronta}}, and {{comen}}.",
      "refs": [
        "Author notes: 150 canonical sentences",
        "Grammar pp. 30–35"
      ],
      "notes": [
        "Position words follow the noun and introduce the reference point: {{Kapi sen supra alo mon de jismu}}. {{Peda sen infra alo mon de jismu}}.",
        "{{teli}} and {{ner}} take {{fe}} when they measure distance: {{Baytu sen ner fe nahir}}. {{Kam to sen teli fe hinloka}}?",
        "{{inya, fronta}}, and {{comen}} are nouns of place, so they need {{fe}}: {{Hay koncun fe inya de hin pingo}}. {{Ban insan le sen fe fronta de baytu}}.",
        "Sides use {{comen}} with a possessive: Mary {{le estay fe misu kanan comen}}. {{hinloka, denloka}}, and {{aloloka}} mean here, there, and elsewhere."
      ],
      "examples": [
        [
          "Baytu sen ner fe nahir.",
          "The house is near the river."
        ],
        [
          "Hay koncun fe inya de hin pingo.",
          "There is an insect inside this apple."
        ],
        [
          "Ete ogar tras nahir.",
          "They live across the river."
        ],
        [
          "To le okur aloloka.",
          "It happened somewhere else."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-space-1",
          "type": "mcq",
          "prompt": "Which description matches the positions around the river and Bela's house?",
          "options": [
            "{{Dukan de Tom sen ner fe baytu de Bela, fe sama comen de nahir.}}",
            "{{Day kijawi drevo loka tras nahir, teli fe dukan de Tom.}}",
            "{{Koncun loka per sakfu de baytu, no fe inya de kijawi drevo.}}",
            "{{Dukan sen fe alo comen de nahir, ji drevo sen fe fronta de baytu.}}",
            "{{Baytu de Bela sen daymo teli fe nahir, ji no hay drevo denloka.}}"
          ],
          "correct": 3,
          "explanation": "{{tras nahir}} means on the other side of the river from Bela's house, and {{fe fronta de baytu}} places the large green tree in front of the house, with an insect inside it ({{fe inya de to}}).",
          "passage": "Baytu de Bela sen ner fe nahir, mas dukan de Tom loka tras nahir. Fe fronta de baytu, hay day kijawi drevo, ji koncun loka fe inya de to."
        },
        {
          "id": "nuance-space-2",
          "type": "mcq",
          "prompt": "Which response from Lena accurately confirms the positions in Musa's photo?",
          "options": [
            "{{Aham, moydua Johan ji Beni le estay fe yusu kanan comen.}}",
            "{{Aham, Johan le sen fe kanan comen, ji Beni le sen fe suo comen.}}",
            "{{Aham, Beni le estay fe yusu kanan comen, ner fe dwer de kamer.}}",
            "{{Aham, Beni le estay fe yusu kanan comen, mas Johan no sen in foto.}}",
            "{{Aham, nilte le estay fe yusu suo comen in den foto de saftafini.}}"
          ],
          "correct": 1,
          "explanation": "{{kanan comen}} is the right-hand side and {{suo comen}} is the left-hand side. Musa corrects Lena: Johan was on his right, and Beni was on his left.",
          "passage": "Lena: \"Musa, fe foto de saftafini, kam Beni le estay fe yusu kanan comen?\" — Musa: \"No! Beni le estay fe misu suo comen; Johan le sen fe misu kanan comen.\" — Lena: \"___\""
        },
        {
          "id": "nuance-space-3",
          "type": "mcq",
          "prompt": "Where should Oliver look to find the blue picture?",
          "options": [
            "{{Oliver musi na xerca imaje per divar supra mesa in somnokamer.}}",
            "{{Oliver musi na oko to bax mesa in kokikamer, teli fe dwer.}}",
            "{{Oliver musi na xerca imaje per dixan infra janela in somnokamer.}}",
            "{{Oliver musi na idi aloloka koski imaje no sen in somnokamer.}}",
            "{{Oliver musi na buka sanduku ner fe dwer cel na ewreka imaje.}}"
          ],
          "correct": 4,
          "explanation": "Ana rules out above the table ({{supra mesa}}) and below the window ({{infra janela}}), and directs Oliver to the inside of the box near the door ({{fe inya de sanduku ner fe dwer}}).",
          "passage": "Oliver le xerca blue imaje in somnokamer. Ana le loga: \"To no sen supra mesa, ji to no sen infra janela; am oko to fe inya de sanduku ner fe dwer.\""
        },
        {
          "id": "nuance-space-4",
          "type": "mcq",
          "prompt": "What is the most natural next thing for Sam to do?",
          "options": [
            "{{Sam xa idi cel inya de museum cel na oko Omar ner fe roso pentu.}}",
            "{{Sam xa intizar Omar fe fronta de museum koski te nun estay denloka.}}",
            "{{Sam xa idi aloloka tras nahir koski museum sen klosido nundin.}}",
            "{{Sam xa xerca Omar bax bus fe moydua comen de day dolo.}}",
            "{{Sam xa ruata cel baytu koski nil roso pentu sen in museum.}}"
          ],
          "correct": 0,
          "explanation": "Sam looked in front of the museum ({{fe fronta de museum}}), where people were standing and buses lined both sides ({{moydua comen}}), while Omar was inside ({{fe inya de museum}}) near the red painting. Going inside is the natural next step.",
          "passage": "Ban insan le estay fe fronta de museum, ji moydua comen de dolo le hare multi bus. Sam le no ewreka Omar denloka, koski Omar le sen fe inya de museum, ner fe roso pentu."
        },
        {
          "id": "nuance-space-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The house is near the river.",
          "answer": "Baytu sen ner fe nahir.",
          "accept": [],
          "explanation": "{{ner}} takes {{fe}} before the reference point."
        },
        {
          "id": "nuance-space-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hay koncun fe inya de hin pingo}}.",
          "answer": "There is an insect inside this apple.",
          "accept": [
            "There's an insect inside this apple."
          ],
          "explanation": "{{fe inya de}} marks the interior of the apple."
        },
        {
          "id": "nuance-space-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: It didn't happen here. It happened somewhere else.",
          "answer": "To le no okur hinloka. To le okur aloloka.",
          "accept": [],
          "explanation": "{{hinloka, denloka}}, and {{aloloka}} are ready-made place words, so no preposition is needed."
        },
        {
          "id": "nuance-space-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ete ogar tras nahir}}.",
          "answer": "They live across the river.",
          "accept": [
            "They live on the other side of the river."
          ],
          "explanation": "{{tras}} marks the far side of the reference point."
        },
        {
          "id": "nuance-space-9",
          "type": "fill",
          "prompt": "Complete with the position word for 'below': {{Peda sen}} ___ {{alo mon de jismu}}.",
          "blanks": [
            {
              "answer": "infra",
              "accept": []
            }
          ],
          "explanation": "{{infra}} is the opposite of {{supra}}.",
          "gloss": "The feet are below other parts of the body."
        },
        {
          "id": "nuance-space-10",
          "type": "fill",
          "prompt": "Complete with the position word for 'above': {{To sen teli}} ___ {{geo}}.",
          "blanks": [
            {
              "answer": "supra",
              "accept": []
            }
          ],
          "explanation": "{{supra}} gives the position and {{teli}} measures how far.",
          "gloss": "It is far above the ground."
        }
      ]
    },
    {
      "id": "nuance-time",
      "area": "nuances",
      "title": "Before, after, and when-clauses",
      "blurb": "{{lefe}} and {{xafe}} anchor one event to another; {{denwatu hu}} opens the clause that frames it.",
      "refs": [
        "Author notes: 150 canonical sentences",
        "Grammar pp. 55–63"
      ],
      "notes": [
        "{{lefe}} points to a time before the reference point and {{xafe}} to a time after it: {{To le okur lefe dento}}. {{To le okur xafe dento}}.",
        "{{denwatu hu}} opens a when-clause, while {{denwatu}} alone means 'at that time': {{Denwatu hu moyte somno, mi le fale to}}.",
        "{{dur}} plus a quantity marks duration: {{Te le fikir tem to dur lungo watu}}. {{Kacupa jiwa dur lungo watu}}.",
        "Time adverbs such as {{jaledin, jaxadin, telileli}}, and {{jaleli}} need no preposition: {{Te le awidi jaledin}}."
      ],
      "examples": [
        [
          "To le okur lefe dento.",
          "It happened beforehand."
        ],
        [
          "Denwatu hu moyte somno, mi le fale to.",
          "I did it when everyone was asleep."
        ],
        [
          "Te le fikir tem to dur lungo watu.",
          "She thought about it for a long time."
        ],
        [
          "Te le awidi jaledin.",
          "She left yesterday."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-time-1",
          "type": "mcq",
          "prompt": "What is true about the order of Tim's and Bela's arrivals?",
          "options": [
            "{{Tim le xorata lefe Bela, fe folo Tim le koki supa tas Bela.}}",
            "{{Tim ji Bela le xorata samawatu, mas nilte le koki supa.}}",
            "{{Bela le xorata unyum, ji te le uje koki supa leki Tim le xorata.}}",
            "{{Bela le xorata xafe Tim, denwatu hu Tim le somno in kamer.}}",
            "{{Tim xa xorata jaxadin, ji Bela le awidi leki supa le sen jumbi.}}"
          ],
          "correct": 2,
          "explanation": "{{lefe dento}} places Bela's arrival before Tim's arrival yesterday, and {{denwatu hu Tim le buka dwer}} shows that by the time Tim arrived, Bela had already cooked soup ({{le uje koki}}).",
          "passage": "Tim le xorata cel xaher jaledin, mas Bela le xorata lefe dento. Denwatu hu Tim le buka dwer de baytu, Bela le uje koki taze supa in kokikamer."
        },
        {
          "id": "nuance-time-2",
          "type": "mcq",
          "prompt": "Which reply from Johan accurately reflects what Lena felt and did?",
          "options": [
            "{{Yu le ganjon nilto denwatu, fe folo yu le no somno fe noce.}}",
            "{{Yu le oko estare fe soba, xaki yu le fini yusu sobayam.}}",
            "{{Yu le ganjon fobi dur lungo watu, fe folo yu le wawa.}}",
            "{{Yu no haji suki estare, fe folo yu xa no oko to jaxadin.}}",
            "{{Dento sen bon! Yu le hox oko estare leki yu le somno.}}"
          ],
          "correct": 4,
          "explanation": "{{denwatu hu}} sets the time when Lena watched the stars, and standalone {{Denwatu}} refers back to that moment when she felt very happy before falling asleep after a short time ({{xafe kurto watu}}).",
          "passage": "Johan: \"Lena, yu le ganjon keto denwatu hu yu le oko estare fe noce?\" — Lena: \"Denwatu, mi le ganjon daymo hox, mas mi le somno xafe kurto watu.\" — Johan: \"___\""
        },
        {
          "id": "nuance-time-3",
          "type": "mcq",
          "prompt": "When did Ana write the reply to Musa?",
          "options": [
            "{{Te le eskri to lefe na fikir tem problema, fe soba ton Musa.}}",
            "{{Te le eskri to xafe lungo fikir, dur somno de moy insan.}}",
            "{{Te le eskri to telileli, denwatu hu te le sen lil nini.}}",
            "{{Te le eskri to samawatu, denwatu hu moyte le yam axamyam.}}",
            "{{Te xa eskri to jaxadin, koski te le no hare watu nundin.}}"
          ],
          "correct": 1,
          "explanation": "{{dur lungo watu}} measures how long Ana thought about her problem, and {{denwatu hu moyte in baytu le somno}} places her writing after that long period, while everyone else in the house was asleep.",
          "passage": "Ana le fikir tem sesu problema dur lungo watu. Fe fini, denwatu hu moyte in baytu le somno, te le eskri jawabu tas sesu doste Musa."
        },
        {
          "id": "nuance-time-4",
          "type": "mcq",
          "prompt": "What is true about where Tom lives now compared with long ago?",
          "options": [
            "{{Tom haji ogar ton sesu matre in lil baytu ner fe hosu.}}",
            "{{Tom xa awidi cel day xaher xafe un nyan, fe folo te sen hinloka.}}",
            "{{Beni le ogar in day xaher telileli, mas Tom le no visita to.}}",
            "{{Tom ogar in day xaher nunli, mas te le ogar ner fe hosu telileli.}}",
            "{{Tom le awidi of hosu jaledin, fe folo te no kone day xaher.}}"
          ],
          "correct": 3,
          "explanation": "{{Telileli}} means long ago, {{no haji}} means no longer, and {{fe jaleli nyan}} means last year. So Tom used to live near the lake, but now lives in a big city.",
          "passage": "Telileli, Tom le ogar ton sesu matre in lil baytu ner fe hosu. Fe nunya, te no haji ogar denloka; Beni le jixi ki Tom le awidi fe jaleli nyan cel day xaher."
        },
        {
          "id": "nuance-time-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She left yesterday.",
          "answer": "Te le awidi jaledin.",
          "accept": [],
          "explanation": "{{jaledin}} is a time adverb, so it needs no preposition."
        },
        {
          "id": "nuance-time-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te le fikir tem to dur lungo watu}}.",
          "answer": "She thought about it for a long time.",
          "accept": [
            "He thought about it for a long time.",
            "They thought about it for a long time."
          ],
          "explanation": "{{dur}} marks how long the state or action lasted."
        },
        {
          "id": "nuance-time-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: It happened some time ago.",
          "answer": "To le okur lefe bankwanti watu.",
          "accept": [],
          "explanation": "{{lefe}} plus {{bankwanti watu}} places the event before a vague past point."
        },
        {
          "id": "nuance-time-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Denwatu, mi le ganjon nilto}}.",
          "answer": "At that time, I felt nothing.",
          "accept": [
            "At that time, I didn't feel anything."
          ],
          "explanation": "{{denwatu}} alone is the adverb 'at that time'; {{nilto}} is 'nothing'."
        },
        {
          "id": "nuance-time-9",
          "type": "fill",
          "prompt": "Complete with the word for 'before' a reference point: {{To le okur}} ___ {{dento}}.",
          "blanks": [
            {
              "answer": "lefe",
              "accept": []
            }
          ],
          "explanation": "{{lefe dento}} means before that; {{xafe dento}} would mean after it.",
          "gloss": "It happened beforehand."
        },
        {
          "id": "nuance-time-10",
          "type": "fill",
          "prompt": "Complete with the time adverb for 'yesterday': {{Te le awidi}} ___.",
          "blanks": [
            {
              "answer": "jaledin",
              "accept": []
            }
          ],
          "explanation": "{{jaledin}} already carries the past reference, so only the verb particle {{le}} is needed.",
          "gloss": "She left yesterday."
        }
      ]
    },
    {
      "id": "nuance-manner",
      "area": "nuances",
      "title": "Like this: manner, similarity, degree",
      "blurb": "{{denpul kom, sim kom, hinmaner}}, and the degree words that stack.",
      "refs": [
        "Author notes: 150 canonical sentences",
        "Grammar pp. 42–50"
      ],
      "notes": [
        "{{denpul kom}} compares kinds, while {{sim kom}} compares appearance: {{Te okocu denpul kom sama tipo}}. {{Hinto sen sim kom limon mas to no sen limon}}.",
        "{{hinmaner}} and {{denmaner}} describe the manner of an action: {{Te le danse hinmaner}}.",
        "{{daymo}} intensifies and can be repeated for emphasis: {{To sen daymo daymo teli}}.",
        "{{max, haji}}, and {{ible}} carry 'more', 'still, anymore', and 'maybe' without any extra grammar: {{Mi vole na jixi max}}. {{Te no haji ogar hinloka}}. {{Ible, te xa ata jaxadin}}."
      ],
      "examples": [
        [
          "Te okocu denpul kom sama tipo.",
          "It looks like the same kind."
        ],
        [
          "Hinto sen sim kom limon mas to no sen limon.",
          "This is like a lemon but it is not a lemon."
        ],
        [
          "Estare sen daymo daymo teli.",
          "The stars are very very far."
        ],
        [
          "Mi vole na jixi max.",
          "I want to know more."
        ]
      ],
      "exercises": [
        {
          "id": "nuance-manner-1",
          "type": "mcq",
          "prompt": "What did Bela explain about the yellow fruit Omar saw?",
          "options": [
            "{{Fruta okocu sim kom limon, mas to sen tami, no sati limon.}}",
            "{{Fruta sen sati limon, mas to sen godomo fasidu cel na yam to.}}",
            "{{Omar le oko jalo limon hu da sen daymo acidipul ji daymo lil.}}",
            "{{Bela le kari dua limon koski Omar suki acidipul fruta in salada.}}",
            "{{Fruta no okocu sim kom limon, mas to sen acidipul kom limon.}}"
          ],
          "correct": 0,
          "explanation": "{{okocu sim kom limon}} compares appearance only; Bela clarifies that the fruit is sweet rather than sour like a lemon, and is not actually a lemon.",
          "passage": "In bazar, Omar le oko jalo fruta hu da okocu sim kom limon. Mas Bela le loga: \"Hinto no sen limon! To sen tami fruta, no acidipul kom limon.\""
        },
        {
          "id": "nuance-manner-2",
          "type": "mcq",
          "prompt": "What did Lena want Tim to understand from the photo?",
          "options": [
            "{{Estare loka ner fe geo, sim kom megu supra jabal.}}",
            "{{Estare sen lil xey in baytu de Lena, no in noce.}}",
            "{{Estare loka daymo teli fe geo, no ner kom megu or piu.}}",
            "{{Tim abil na idi cel estare yon bus xafe kurto watu.}}",
            "{{Lena no suki na oko estare fe noce koski to sen bur.}}"
          ],
          "correct": 2,
          "explanation": "Repeating {{daymo}} in {{daymo daymo teli}} strongly emphasizes extreme distance from the earth, far beyond nearby things like clouds or birds.",
          "passage": "Estare in noce sen daymo daymo teli fe hin geo. Tim le no aham to unyum, fe folo Lena le onexa foto ji te le loga: \"Am oko! Dento sen daymo daymo teli!\""
        },
        {
          "id": "nuance-manner-3",
          "type": "mcq",
          "prompt": "Which reply from Sam fits Oliver's offer?",
          "options": [
            "{{No xukra, mi uje jixi moyto tem yuxi ji mi no haji vole to.}}",
            "{{Aham, yu no abil na yuxi to hinmaner, fe folo am no onexa to.}}",
            "{{Am fini yuxi nunli! Mi no vole na oko to he un max mara.}}",
            "{{Mi le wanji yuxi in bazar, fe folo mi no abil na jixi max.}}",
            "{{Xukra! Mi daymo multi vole na xwexi to hinmaner, ji mi xa jui to.}}"
          ],
          "correct": 4,
          "explanation": "Sam wants to learn more ({{na jixi max}}), and Oliver offers to demonstrate the way to play ({{hinmaner}}) so Sam can try one more time ({{un max mara}}). Sam's grateful agreement matches that offer.",
          "passage": "Sam: \"Oliver, mi no jixi multi tem hin neo yuxi; mi vole na jixi max.\" — Oliver: \"Bon! Am oko mi! Mi xa yuxi to hinmaner, ji xafe dento yu xa yuxi to un max mara.\" — Sam: \"___\""
        },
        {
          "id": "nuance-manner-4",
          "type": "mcq",
          "prompt": "What is true about whether Johan will get more tea?",
          "options": [
            "{{Musa jixi ki nil cay sen in kokikamer, fe folo Johan xa glu sui.}}",
            "{{Musa no jixi ku kam hay max cay; te musi na oko to unyum.}}",
            "{{Johan no haji vole cay, fe folo Musa xa no idi cel kokikamer.}}",
            "{{Musa le uje gibe tiga max fenjan de cay tas Johan nundin.}}",
            "{{Johan le loga ki cay sen godomo amaro, fe folo te no vole max.}}"
          ],
          "correct": 1,
          "explanation": "{{Ible}} means 'maybe/perhaps', showing Musa is not yet sure whether there is more tea ({{max cay}}) until checking the kitchen beforehand.",
          "passage": "Johan le glu un fenjan de tami cay, mas te le vole un max fenjan. Te le swal tas Musa: \"Kam hay max cay?\" — Musa le jawabu: \"Ible, mas mi musi na oko to in kokikamer unyum.\""
        },
        {
          "id": "nuance-manner-5",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: This child is not like other children.",
          "answer": "Hin nini no sen denpul kom alo nini.",
          "accept": [],
          "explanation": "{{denpul kom}} compares kinds, here negated."
        },
        {
          "id": "nuance-manner-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ible, te xa ata jaxadin}}.",
          "answer": "Maybe he will come tomorrow.",
          "accept": [
            "Perhaps he will come tomorrow."
          ],
          "explanation": "{{ible}} is the adverb 'maybe, perhaps', and {{xa}} marks the future."
        },
        {
          "id": "nuance-manner-7",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: I can't do it now, but I can do it later.",
          "answer": "Mi no abil na fale to nunli, mas mi abil na fale to xali.",
          "accept": [],
          "explanation": "{{nunli}} is 'now, currently' and {{xali}} 'later, afterwards'."
        },
        {
          "id": "nuance-manner-8",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mi daymo multi vole na fale hinto}}.",
          "answer": "I very much want to do this.",
          "accept": [
            "I really want to do this."
          ],
          "explanation": "{{daymo}} multiplies the degree before {{multi}}, giving 'very much'."
        },
        {
          "id": "nuance-manner-9",
          "type": "fill",
          "prompt": "Complete the comparison: {{Hin nini no sen}} ___ {{kom alo nini}}.",
          "blanks": [
            {
              "answer": "denpul",
              "accept": []
            }
          ],
          "explanation": "{{denpul kom}} means 'like, of that kind'.",
          "gloss": "This child is not like other children."
        },
        {
          "id": "nuance-manner-10",
          "type": "fill",
          "prompt": "Complete with the word for 'anymore': {{Te no}} ___ {{ogar hinloka}}.",
          "blanks": [
            {
              "answer": "haji",
              "accept": []
            }
          ],
          "explanation": "{{no haji}} means 'not anymore'.",
          "gloss": "She doesn't live here anymore."
        }
      ]
    },
    {
      "id": "chal-nuances",
      "area": "nuances",
      "title": "Challenge",
      "blurb": "Plu lil lexi fale day problema denwatu hu ren xerca na aham ku jumle mena keto.",
      "refs": [
        "Author notes: Translating -ing words",
        "Author notes: Stative vs passive"
      ],
      "notes": [
        "English -ing hides four different jobs, and Globasa gives each one its own shape: a gerund noun takes du- ({{Dudanse sen amusane}}), a verb phrase that keeps a direct object takes the infinitive ({{Na lala meli lala sen amusane}}), a describing adjective takes the suffix -ne ({{dansene femwangu}}), and an action attached to another verb takes {{fe na}} or, when it is already finished, {{fe na le}} ({{Te le sungay janu fe na danse}}; {{Fe na le yam total pitza, te le sencu yampul}}).",
        "Number is never marked on the noun itself. {{plu prince}} means 'some princes', {{un prince}} means 'one, a certain prince', and the bare {{prince}} can be singular or plural once the discourse has established it ({{Prince no ogar in kastilo}}). {{ban}} stays number-neutral, and {{ban plu}} makes plurality explicit only when it matters.",
        "State, event, and process are three different sentences: {{Dwer le sen klosido}} (state), {{Dwer le beklosi}} (event), {{mobil beyongune}} (process). The suffix -do names a caused result while -pul names an inherent quality ({{pilodo}} vs. {{pilopul}}), and -gi / -cu move a verb between causing and becoming ({{kasiru}} vs. {{kasirugi}}, {{termo}} vs. {{termocu}}). Clause links matter too: {{ki}} for content, {{hu}} plus resumptive {{da}} for relatives, {{hu denloka}} for a place that describes the noun before it, {{denloka hu}} for a place clause that can front. Possession follows the subject with {{sesu}} and points elsewhere with {{tesu}}, and after {{ji}} a repeated subject or tense keeps a noun phrase from swallowing the next verb ({{Mama lala meli lala ji te danse}})."
      ],
      "examples": [
        [
          "Janela le sen bukado denwatu hu imi le preata, mas to le beklosi vento xafe un minuto.",
          "The window was open when we arrived, but it was closed by the wind a minute later."
        ],
        [
          "Fe na le fini reporti, Sam le sen daydenmo pilodo ki te le no abil na ore sesu sodar hu da le lala in ner kamer.",
          "Having finished the report, Sam was so tired that he could not listen to his sister, who was singing in the next room."
        ]
      ],
      "exercises": [
        {
          "id": "chal-nuances-1",
          "type": "mcq",
          "passage": "Ana le preata cel darsukamer fe soba. Janela le sen klosido, ji kamer le sen godomo termopul. Te le buka janela, mas to le beklosi vento xafe un minuto, fe folo kamer le no bardicu.",
          "prompt": "Ke fale le okur tas janela xafe ki Ana le buka to?",
          "options": [
            "{{Janela le sen klosido denwatu hu Ana le preata, ji to le beklosi vento xafe ki te le buka to.}}",
            "{{Janela le beklosi Ana lefe ki te le preata cel darsukamer fe soba.}}",
            "{{Janela le sen bukado dur total soba, fe hataya ki kamer le sen termopul.}}",
            "{{Vento le buka janela, fe folo kamer le termocu maxmo velosi xafe un minuto.}}",
            "{{Ana le ewreka ki janela sen bukado, mas te le klosi to koski vento le sen bardipul.}}"
          ],
          "correct": 0,
          "explanation": "The passage separates three shapes. {{Janela le sen klosido}} is a state: on arrival the window was in a closed state. {{To le beklosi vento}} is a passive event with {{to}} (the window) as patient subject and {{vento}} as agent object (no preposition), so the wind did the closing. Ana's own act is {{te le buka}}, in that order. The distractor with {{beklosi Ana}} makes Ana the agent of the passive, the one with {{Vento le buka}} lets the wind open the window, and {{sen bukado}} would mean the window was standing open, which contradicts {{kamer le sen godomo termopul}}. Note also {{bardicu}} and {{termocu}}: the -cu forms name a change (become cold, become hot), not a state."
        },
        {
          "id": "chal-nuances-2",
          "type": "mcq",
          "passage": "Beni preferi dudanse solo, mas jaledin in parti te le danse ton plu doste dur dua satu. Te pimpan danse fe na lala. Fe na le danse dur dua satu, te le hare day haja na rahatu, fe folo te le awidi ex parti.",
          "prompt": "Ke jumle hare sama mena kom hin texto tem Beni?",
          "options": [
            "{{Beni le no danse in parti jaledin, koski te preferi na lala solo in kamer.}}",
            "{{Beni le lala in parti lefe ki te le danse, ji te le awidi ex parti koski te le no suki na danse.}}",
            "{{Beni preferi na danse solo, mas jaledin te le danse ton multi doste dur dua satu.}}",
            "{{Beni le awidi ex parti lefe ki te le danse dur dua satu, koski te le no abil na lala.}}",
            "{{Beni le danse solo dur dua satu in parti, ji xafe to te le lala ton plu doste.}}"
          ],
          "correct": 2,
          "explanation": "{{Dudanse}} is the gerund noun used as the object of {{preferi}}, so it names the activity, not a single dance. {{Fe na lala}} is the simultaneous -ing clause ('while singing'), and {{pimpan}} makes it a habit. {{Fe na le danse}} marks the finished action that explains why he needed rest ({{le hare day haja na rahatu}}). The key keeps the preference for dancing alone and the actual dancing with friends; it does not claim that he sang at the party. The distractors deny the dancing ({{le no danse}}), reverse the order of singing and dancing ({{lefe ki te le danse}}), or move the party dancing into solitude ({{danse solo dur dua satu in parti}})."
        },
        {
          "id": "chal-nuances-3",
          "type": "mcq",
          "passage": "Nini le irsal mesaje tas Tim: «Mi le ewreka kitabu hu yu le wanji da jaledin.» Tim le jawabu ki te le no wanji he ban kitabu jaledin, mas ki tesu sodar le wanji kitabu. Nini le loga ki te le no jixi ku kete le wanji to, mas te le jixi ki to le no sen sesu to.",
          "prompt": "Kete le wanji kitabu hu Nini le ewreka da?",
          "options": [
            "{{Tim le wanji kitabu denwatu hu Nini le ewreka to jaledin.}}",
            "{{Sodar de Tim le wanji kitabu hu Nini le ewreka da, no Tim.}}",
            "{{Nini le wanji kitabu hu Tim le ewreka da, ji te le irsal to tas tesu sodar.}}",
            "{{Nini le jixi ku kete le wanji kitabu, fe folo te le irsal to tas Tim.}}",
            "{{Nini le wanji kitabu in baytu de sodar de Tim jaledin, fe folo Tim le ewreka to.}}"
          ],
          "correct": 1,
          "explanation": "In {{kitabu hu yu le wanji da}} the resumptive {{da}} fills the object slot, so Tim is only the forgetter whom Nini assumed. Tim's {{ki}}-clause cancels that assumption and names {{tesu sodar}} as the forgetter. {{Tesu}} points to Tim, who is outside that clause, while {{sesu}} in the last sentence points back to Nini herself. Options that make Tim the forgetter, make Nini the forgetter, or credit Nini with knowing the forgetter all misread the dialogue."
        },
        {
          "id": "chal-nuances-4",
          "type": "mcq",
          "passage": "Johan le ergo dur total din cel na fini reporti hu da le sen muhim tas sesu grupo. Denwatu hu te le fini to, te le sencu daymo pilodo. Te le loga ki te xa somno lefe sesu pimpan satu.",
          "prompt": "Keto xa okur xafe hin hikaye tem Johan?",
          "options": [
            "{{Fe folo, te xa xoru neo reporti fori koski te le no fini to.}}",
            "{{Johan le no fini reporti, fe hataya ki te le ergo dur total din.}}",
            "{{Johan le finigi reporti lefe ki te le somno, fe folo te le musi na xoru to moy din.}}",
            "{{Johan le sen pilopul dur total din, fe folo te le no haja na somno.}}",
            "{{Fe folo, te xa somno fori koski te le sencu daymo pilodo.}}"
          ],
          "correct": 4,
          "explanation": "{{Te le sencu daymo pilodo}} reports a result state produced by the long day, so sleeping earlier than usual is the coherent next step. {{Pilopul}} would describe an inherent quality without a stated cause, so the option that says he was {{pilopul}} all day misstates the result. The option with {{finigi}} puts the finishing before the sleep and then invents a daily restart, which contradicts the passage. The distractors claiming {{le no fini to}} or {{le no fini reporti}} deny the finished report outright. The subject relative {{reporti hu da le sen muhim}} keeps {{da}} in the subject slot."
        },
        {
          "id": "chal-nuances-5",
          "type": "mcq",
          "passage": "Denloka hu Bela ogar, hay multi dukan hu denloka ren kari kafe. Hin din fe soba te le preata cel dukan hu denloka te pimpan kari kafe, mas te le ewreka ki to le sen klosido. Fe folo te le idi cel alo dukan ner fe parke ji te le kari kafe denloka.",
          "prompt": "Keto le okur denwatu hu Bela le xerca kafe hin din fe soba?",
          "options": [
            "{{Te le intizar fe dwer finfe ki dukan le buka, ji xafe to te le kari kafe.}}",
            "{{Te le no kari kafe hin din, koski moy dukan in xaher le sen klosido.}}",
            "{{Te le ewreka ki dukan hu te pimpan yongu da le sen klosido, denseba te le kari kafe in alo dukan.}}",
            "{{Te le kari kafe in dukan hu denloka te pimpan kari kafe, fe hataya ki to le sen klosido.}}",
            "{{Te le no abil na kari kafe, koski dukan ner fe parke le sen klosido.}}"
          ],
          "correct": 2,
          "explanation": "{{Denloka hu Bela ogar}} is a fronted place clause ('where Bela lives'), while {{dukan hu denloka ren kari kafe}} is a relative clause modifying {{dukan}}. The shop she habitually uses {{le sen klosido}}, so she went to {{alo dukan}} near the park. The distractors invent waiting at the door ({{intizar fe dwer}}), a closure of every shop ({{moy dukan}}), buying coffee inside the closed shop, or a closure of the shop near the park."
        },
        {
          "id": "chal-nuances-6",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Having finished the report, Sam was so tired that he could not listen to his sister, who was singing in the next room.",
          "answer": "Fe na le fini reporti, Sam le sen daydenmo pilodo ki te le no abil na ore sesu sodar hu da le lala in ner kamer.",
          "accept": [],
          "explanation": "{{Fe na le}} opens a perfect participial clause, so the finishing happens before the tiredness. {{daydenmo ... ki}} carries the degree-result link, and the subject relative needs the resumptive {{da}}: {{sodar hu da le lala}}. Negation follows the tense: {{le no abil}}."
        },
        {
          "id": "chal-nuances-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Dwer le sen bukado denwatu hu imi le preata, mas to le beklosi vento xafe un minuto}}.",
          "answer": "The door was open when we arrived, but it was closed by the wind a minute later.",
          "accept": [
            "The door was open when we arrived, but the wind closed it a minute later.",
            "The door had been open when we arrived, but it was closed by the wind a minute later.",
            "The door had been open when we arrived, but the wind blew it shut a minute later."
          ],
          "explanation": "{{le sen bukado}} is a stative predicate describing the door's state at arrival, whereas {{to le beklosi vento}} is a passive event with {{to}} (the door) as subject and {{vento}} as its direct-object agent ('was closed by the wind')."
        },
        {
          "id": "chal-nuances-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The three students said that they had read the book the teacher gave them, but nobody could explain what it meant.",
          "answer": "Tiga estudiyen le loga ki ete le doxo kitabu hu alimyen le gibe da tas ete, mas nilte le abil na loga ku to mena keto.",
          "accept": [
            "Tiga estudiyen le loga ki ete le le doxo kitabu hu alimyen le gibe da tas ete, mas nilte le abil na loga ku to mena keto.",
            "Tiga estudiyen le loga ki ete le doxo kitabu hu alimyen le gibe da tas ete, mas nilte le abil na xomin ku to mena keto.",
            "Tiga estudiyen le loga ki ete le le doxo kitabu hu alimyen le gibe da tas ete, mas nilte le abil na xomin ku to mena keto."
          ],
          "explanation": "{{ki}} introduces the content clause, {{hu ... da}} keeps the resumptive pronoun in the object slot after {{gibe}}, and the content question stays inside a {{ku}} clause: {{ku to mena keto}}. {{Tiga estudiyen}} needs no plural marker, and {{nilte}} supplies 'nobody'."
        },
        {
          "id": "chal-nuances-9",
          "type": "fill",
          "prompt": "Janela le ___ bukado denwatu hu imi le preata, mas to le ___ vento xafe un minuto.",
          "gloss": "The window was open when we arrived, but it was closed by the wind a minute later.",
          "blanks": [
            {
              "answer": "sen",
              "accept": []
            },
            {
              "answer": "beklosi",
              "accept": []
            }
          ],
          "explanation": "The first blank needs the copula {{sen}} because {{sen bukado}} reports a state. The second blank needs the passive {{beklosi}} because {{to}} (the window) is the patient subject and {{vento}} is the agent object."
        },
        {
          "id": "chal-nuances-10",
          "type": "fill",
          "prompt": "Mi suki ___ ton misu doste, mas mi preferi na ___ meli lala solo in kamer.",
          "gloss": "I like dancing with my friend, but I prefer to sing beautiful songs alone in my room.",
          "blanks": [
            {
              "answer": "dudanse",
              "accept": []
            },
            {
              "answer": "lala",
              "accept": []
            }
          ],
          "explanation": "The first blank is a gerund noun with no direct object, so the prefix du- applies: {{dudanse}}. The second blank keeps the direct object {{meli lala}}, and an -ing form with an object can only be the infinitive: {{na lala meli lala}}."
        }
      ]
    },
    {
      "id": "read-s01-balutajozi",
      "area": "reading",
      "title": "Balutajozi — Acorn",
      "blurb": "A tiny squirrel loses his winter store of acorns, searches the forest with his friends, and learns that kindness and teamwork can solve a hard problem.",
      "refs": [
        "Thirty Short Stories — Story 1",
        "Reading practice"
      ],
      "notes": [
        "The narration is mostly in the present, with {{le}} marking the completed loss of the acorns: {{moy tesu balutajozi le awcu}}.",
        "{{-pul}} turns feelings and qualities into adjectives: {{xukrapul}} 'grateful', {{lutufpul}} 'kind'."
      ],
      "examples": [
        [
          "In xantipul drevogeo, daylil sinjabu namedo Espayk ogar.",
          "In a quiet forest, there was a tiny squirrel named Espayk."
        ],
        [
          "Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.",
          "The badger shared the acorns with Espayk and his friends."
        ]
      ],
      "story": [
        "In xantipul drevogeo, daylil sinjabu namedo Espayk ogar.",
        "Espayk hare day brilapul oko ji belonarem koda.",
        "Te multi suki na toncudu balutajozi.",
        "Un soba, Espayk jagecu ji xorjui ki moy tesu balutajozi le awcu.",
        "Te oko fe jowey, mas oto sen okoible nilloka.",
        "Espayk yolyu.",
        "Bardimosem nun ata ji te haja yam.",
        "Espayk karar na xerca balutajozi.",
        "Te pawbu pas drevogeo, te oko bax ganmoku ji in drevo.",
        "Te peti sesu dostetim na sahay.",
        "Moy piu, kargux ji hirxa toncu ton te in xerca.",
        "Ete xerca dur total nuru.",
        "Preciso denwatu hu sola infracu, ete ewreka sangudo estoka fe balutajozi.",
        "Lutufpul lao borsuke le dupul hifazi oto.",
        "Borsuke oko yolyu de Espayk, ji te karar na sahay.",
        "Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.",
        "Espayk sen daymo xukrapul.",
        "Te ji tesu doste pulgi sesu goyuogar yon balutajozi.",
        "Ete sen jumbi cel bardimosem.",
        "Espayk xukra borsuke ji moy sesu doste.",
        "Te xoraham ki tonaksyon ji lutuf abil na hala he ban problema.",
        "Den bardimosem, Espayk ji tesu doste resta termopul ji hox, fe na tongo befuraha balutajozi."
      ],
      "exercises": [
        {
          "id": "read-s01-balutajozi-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Espayk's home and appearance in {{Balutajozi}}?",
          "passage": "In xantipul drevogeo, daylil sinjabu namedo Espayk ogar. Espayk hare day brilapul oko ji belonarem koda.",
          "options": [
            "In a quiet forest, there was a tiny squirrel named Espayk.",
            "One morning, Espayk woke up to find that all his acorns were gone.",
            "Espayk decided to search for acorns.",
            "Just as the sun was setting, they found a hidden stash of acorns.",
            "That winter, Espayk and his friends stayed warm and happy, enjoying their acorns together."
          ],
          "correct": 0,
          "explanation": "The passage says {{In xantipul drevogeo, daylil sinjabu namedo Espayk ogar.}} — 'In a quiet forest, there was a tiny squirrel named Espayk.'"
        },
        {
          "id": "read-s01-balutajozi-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about why Espayk is worried in {{Balutajozi}}?",
          "passage": "Un soba, Espayk jagecu ji xorjui ki moy tesu balutajozi le awcu. Te oko fe jowey, mas oto sen okoible nilloka. Espayk yolyu.",
          "options": [
            "One morning, Espayk woke up to find that all his acorns were gone.",
            "Winter was coming, and he needed food.",
            "He asked his friends for help.",
            "The badger shared the acorns with Espayk and his friends.",
            "He realized that teamwork and kindness could solve any problem."
          ],
          "correct": 0,
          "explanation": "The passage says {{Un soba, Espayk jagecu ji xorjui ki moy tesu balutajozi le awcu.}} — 'One morning, Espayk woke up to find that all his acorns were gone.'"
        },
        {
          "id": "read-s01-balutajozi-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the search for acorns in {{Balutajozi}}?",
          "passage": "Moy piu, kargux ji hirxa toncu ton te in xerca. Ete xerca dur total nuru. Preciso denwatu hu sola infracu, ete ewreka sangudo estoka fe balutajozi.",
          "options": [
            "Just as the sun was setting, they found a hidden stash of acorns.",
            "He loved to collect acorns.",
            "The badger saw Espayk's worry and decided to help.",
            "He and his friends filled their burrows with acorns.",
            "That winter, Espayk and his friends stayed warm and happy, enjoying their acorns together."
          ],
          "correct": 0,
          "explanation": "The passage says {{Preciso denwatu hu sola infracu, ete ewreka sangudo estoka fe balutajozi.}} — 'Just as the sun was setting, they found a hidden stash of acorns.'"
        },
        {
          "id": "read-s01-balutajozi-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the badger's help in {{Balutajozi}}?",
          "passage": "Lutufpul lao borsuke le dupul hifazi oto. Borsuke oko yolyu de Espayk, ji te karar na sahay. Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.",
          "options": [
            "The badger shared the acorns with Espayk and his friends.",
            "Winter was coming, and he needed food.",
            "He ran through the forest, looking under bushes and in trees.",
            "They searched all day.",
            "They were ready for winter."
          ],
          "correct": 0,
          "explanation": "The passage says {{Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.}} — 'The badger shared the acorns with Espayk and his friends.'"
        },
        {
          "id": "read-s01-balutajozi-5",
          "type": "mcq",
          "prompt": "In {{Balutajozi}}, what does {{ewreka}} mean?",
          "options": [
            "to find",
            "to lose",
            "to hide",
            "to eat",
            "to share"
          ],
          "correct": 0,
          "explanation": "{{ewreka}} means 'to find'. The story says {{Preciso denwatu hu sola infracu, ete ewreka sangudo estoka fe balutajozi.}} — 'Just as the sun was setting, they found a hidden stash of acorns.'",
          "passage": null
        },
        {
          "id": "read-s01-balutajozi-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te peti sesu dostetim na sahay.}}",
          "answer": "He asked his friends for help.",
          "accept": [],
          "explanation": "The sentence reads {{Te peti sesu dostetim na sahay.}} — 'He asked his friends for help.' {{peti}} means 'ask', and {{sahay}} is the noun 'help'."
        },
        {
          "id": "read-s01-balutajozi-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.}}",
          "answer": "The badger shared the acorns with Espayk and his friends.",
          "accept": [],
          "explanation": "The sentence reads {{Borsuke dishadya balutajozi tas Espayk ji tesu dostetim.}} — 'The badger shared the acorns with Espayk and his friends.' {{dishadya}} is 'share'; {{tas}} marks the recipient."
        },
        {
          "id": "read-s01-balutajozi-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Winter was coming, and he needed food.",
          "answer": "Bardimosem nun ata ji te haja yam.",
          "accept": [],
          "explanation": "The sentence reads {{Bardimosem nun ata ji te haja yam.}} — 'Winter was coming, and he needed food.' {{nun}} marks the immediate present, and {{haja}} means 'need'."
        },
        {
          "id": "read-s01-balutajozi-9",
          "type": "fill",
          "prompt": "Un soba, Espayk jagecu ji xorjui ki moy tesu balutajozi ___ awcu.",
          "gloss": "One morning, Espayk woke up to find that all his acorns were gone.",
          "blanks": [
            {
              "answer": "le",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{le}}. {{le}} marks past tense before {{awcu}}."
        },
        {
          "id": "read-s01-balutajozi-10",
          "type": "fill",
          "prompt": "Te ji tesu doste ___ sesu goyuogar ___ balutajozi.",
          "gloss": "He and his friends filled their burrows with acorns.",
          "blanks": [
            {
              "answer": "pulgi",
              "accept": []
            },
            {
              "answer": "yon",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{pulgi}}, {{yon}}. {{pulgi}} is 'fill', and {{yon}} marks the instrument."
        }
      ]
    },
    {
      "id": "read-s03-sofipul-lao-huhu",
      "area": "reading",
      "title": "Sofipul Lao Huhu — The Wise Old Owl",
      "blurb": "A lost mouse asks a wise old owl for help, follows a guiding star home, and discovers that a friend can make the dark forest feel safe.",
      "refs": [
        "Thirty Short Stories — Story 3",
        "Reading practice"
      ],
      "notes": [
        "Direct speech is set off with quotation marks; the reporting verb stays outside the quote: {{te loga}}, {{te swal}}.",
        "The star is described with {{denpul kom}} 'like, of that kind', and {{-pul}} builds adjectives such as {{sofipul}} 'wise'."
      ],
      "examples": [
        [
          "In amiku luminkal drevogeo, hay sofipul lao huhu namedo Oliver.",
          "In a deep, dark forest, there was a wise old owl named Oliver."
        ],
        [
          "Estare sen denpul kom doste, to lumin tesu dao.",
          "The star was like a friend, shining its light on her path."
        ]
      ],
      "story": [
        "In amiku luminkal drevogeo, hay sofipul lao huhu namedo Oliver.",
        "Oliver ogar in maxim gao drevo ji te jawgu drevogeo.",
        "Un bardipul axam, lil maux namedo Mili sonxicu.",
        "Te ganjon fobido ji bardipul.",
        "Te no jixi ku te xa ewreka sesu ogar kemaner.",
        "Mili oko drevo de Oliver, ji te karar na peti sahay.",
        "Te supraidi drevo, fe na lil treme.",
        "\"Senyor Huhu, kam yu am sahay mi cel na ewreka misu ogar?\" te swal adebupul.",
        "Oliver infraoko hoy lil maux.",
        "Te ganjon lutuf ji te vole na sahay.",
        "\"Am folo utara-estare,\" te loga, fe na ixara hoy brilapul estare yon sesu fleytul.",
        "\"To xa gida yu cel ogar.\"",
        "Mili supraoko hoy estare.",
        "To sen kostantemo brilapul.",
        "Te xukra Oliver ji te xoru sesu dao cel ogar, yon na folo estare.",
        "Folki te anda, drevogeo sencu minmo fobine.",
        "Estare sen denpul kom doste, to lumin tesu dao.",
        "Nerxali, Mili ewreka sesu dao cel sesu konfortane kyota.",
        "Mili sen xukrapul kos sahay de Oliver.",
        "Te jixi ki te hare doste in sofipul lao huhu.",
        "Xorfe den noce, te nilwatu befobi na sonxicu.",
        "Drevogeo ganjon ogarsim, ji estare moywatu gida te."
      ],
      "exercises": [
        {
          "id": "read-s03-sofipul-lao-huhu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Oliver and his forest in {{Sofipul Lao Huhu}}?",
          "passage": "In amiku luminkal drevogeo, hay sofipul lao huhu namedo Oliver. Oliver ogar in maxim gao drevo ji te jawgu drevogeo.",
          "options": [
            "In a deep, dark forest, there was a wise old owl named Oliver.",
            "She didn't know how to find her home.",
            "Soon, Mili found her way back to her cozy nest.",
            "Mili was grateful for Oliver's help.",
            "From that night, she was never afraid of getting lost."
          ],
          "correct": 0,
          "explanation": "The passage says {{In amiku luminkal drevogeo, hay sofipul lao huhu namedo Oliver.}} — 'In a deep, dark forest, there was a wise old owl named Oliver.'"
        },
        {
          "id": "read-s03-sofipul-lao-huhu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Mili's problem in {{Sofipul Lao Huhu}}?",
          "passage": "Un bardipul axam, lil maux namedo Mili sonxicu. Te ganjon fobido ji bardipul. Te no jixi ku te xa ewreka sesu ogar kemaner.",
          "options": [
            "She didn't know how to find her home.",
            "She climbed up the tree, trembling a little.",
            "He felt kind and wanted to help.",
            "She thanked Oliver and started her journey back home, following the star.",
            "Mili was grateful for Oliver's help."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te no jixi ku te xa ewreka sesu ogar kemaner.}} — 'She didn't know how to find her home.'"
        },
        {
          "id": "read-s03-sofipul-lao-huhu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Oliver's reaction to Mili in {{Sofipul Lao Huhu}}?",
          "passage": "Oliver infraoko hoy lil maux. Te ganjon lutuf ji te vole na sahay.",
          "options": [
            "He felt kind and wanted to help.",
            "One chilly evening, a small mouse named Mili lost her way.",
            "Mili looked up at the star.",
            "The star was like a friend, shining its light on her path.",
            "She knew she had a friend in the wise old owl."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te ganjon lutuf ji te vole na sahay.}} — 'He felt kind and wanted to help.'"
        },
        {
          "id": "read-s03-sofipul-lao-huhu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the star guiding Mili home in {{Sofipul Lao Huhu}}?",
          "passage": "Folki te anda, drevogeo sencu minmo fobine. Estare sen denpul kom doste, to lumin tesu dao. Nerxali, Mili ewreka sesu dao cel sesu konfortane kyota.",
          "options": [
            "Soon, Mili found her way back to her cozy nest.",
            "It was bright and steady.",
            "Mili was grateful for Oliver's help.",
            "From that night, she was never afraid of getting lost.",
            "The forest felt like home, and the stars always guided her."
          ],
          "correct": 0,
          "explanation": "The passage says {{Nerxali, Mili ewreka sesu dao cel sesu konfortane kyota.}} — 'Soon, Mili found her way back to her cozy nest.'"
        },
        {
          "id": "read-s03-sofipul-lao-huhu-5",
          "type": "mcq",
          "prompt": "In {{Sofipul Lao Huhu}}, what does {{fobido}} mean?",
          "options": [
            "scared",
            "angry",
            "tired",
            "hungry",
            "happy"
          ],
          "correct": 0,
          "explanation": "{{fobido}} means 'scared'. The story says {{Te ganjon fobido ji bardipul.}} — 'She felt scared and cold.'",
          "passage": null
        },
        {
          "id": "read-s03-sofipul-lao-huhu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mili oko drevo de Oliver, ji te karar na peti sahay.}}",
          "answer": "Mili saw Oliver's tree and decided to ask for help.",
          "accept": [],
          "explanation": "The sentence reads {{Mili oko drevo de Oliver, ji te karar na peti sahay.}} — 'Mili saw Oliver's tree and decided to ask for help.' {{peti sahay}} is 'ask for help'; {{karar na}} introduces the decision."
        },
        {
          "id": "read-s03-sofipul-lao-huhu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te xukra Oliver ji te xoru sesu dao cel ogar, yon na folo estare.}}",
          "answer": "She thanked Oliver and started her journey back home, following the star.",
          "accept": [],
          "explanation": "The sentence reads {{Te xukra Oliver ji te xoru sesu dao cel ogar, yon na folo estare.}} — 'She thanked Oliver and started her journey back home, following the star.' {{xoru}} means 'begin, start'; {{yon na folo}} gives the means."
        },
        {
          "id": "read-s03-sofipul-lao-huhu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The star was like a friend, shining its light on her path.",
          "answer": "Estare sen denpul kom doste, to lumin tesu dao.",
          "accept": [],
          "explanation": "The sentence reads {{Estare sen denpul kom doste, to lumin tesu dao.}} — 'The star was like a friend, shining its light on her path.' {{denpul kom}} compares the star to a friend; {{lumin}} is 'shine on'."
        },
        {
          "id": "read-s03-sofipul-lao-huhu-9",
          "type": "fill",
          "prompt": "Te no jixi ku te xa ewreka sesu ogar ___.",
          "gloss": "She didn't know how to find her home.",
          "blanks": [
            {
              "answer": "kemaner",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{kemaner}}. {{kemaner}} means 'how, in what way'."
        },
        {
          "id": "read-s03-sofipul-lao-huhu-10",
          "type": "fill",
          "prompt": "Xorfe den noce, te ___ ___ na sonxicu.",
          "gloss": "From that night, she was never afraid of getting lost.",
          "blanks": [
            {
              "answer": "nilwatu",
              "accept": []
            },
            {
              "answer": "befobi",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{nilwatu}}, {{befobi}}. {{nilwatu}} is 'never', and {{befobi}} is 'be afraid'."
        }
      ]
    },
    {
      "id": "read-s22-okonenabil-piu",
      "area": "reading",
      "title": "Okonenabil piu ji hufax — The Blind Bird and the Bats",
      "blurb": "A blind bird alone in a dark forest learns echolocation from a group of bats and finds friendship, safety, and a new way to see the world.",
      "refs": [
        "Thirty Short Stories — Story 22",
        "Reading practice"
      ],
      "notes": [
        "{{no abil na}} + verb expresses inability: {{te no abil na oko}} 'she cannot see'.",
        "The story names the means with {{yon}} and the purpose with {{cel na}}: {{yongu soti cel na oko}} 'use sound to see'."
      ],
      "examples": [
        [
          "Te no abil na oko, fe folo, to sen katina na fley ji na ewreka yam.",
          "She cannot see, so she finds it hard to fly and find food."
        ],
        [
          "Te jixi ki te no haji sen solo.",
          "She knows she is no longer alone."
        ]
      ],
      "story": [
        "In luminkal drevogeo, okonenabil piu namedo Wilo jiwa solo.",
        "Te no abil na oko, fe folo, to sen katina na fley ji na ewreka yam.",
        "Un noce, hufaxlari ore lil wawa de Wilo.",
        "Hufax yongu rusoti cel na navi in luminkalya.",
        "Lideyen de hufaxlari, namedo Eko, nercu cel Wilo.",
        "\"Imi abil na sahay yu,\" Eko loga.",
        "Wilo ganjon fobipul mas onxalapul.",
        "Te le nilwatu hare doste fe leya.",
        "Hufax alim Wilo na juiore rusoti.",
        "Ete onexa tas te na yongu soti cel na aham sesu jowey.",
        "Wilo juiore dayjuipul.",
        "Te xwexi na ore soti de dahun ji soti de koncun.",
        "Plu din pasa, ji Wilo sencu maxmo bon fe na yongu soti.",
        "Te fley ton hufax fe noce, fe na lilpiusa cel na krea rusoti.",
        "Te ganjon anjen ji hox ton sesu neo dostetim.",
        "Ete gida te cel yam ji sui.",
        "Wilo ganjon kwas te deya famil.",
        "Un axam, Eko loga, \"Fe nunya, yu sen un te of imi.\"",
        "Wilo ganjon termo lumin in se.",
        "Te jixi ki te no haji sen solo.",
        "Drevogeo sen luminkal, mas Wilo no sen fobipul.",
        "Te fley ton hufax, tesu neo famil.",
        "Ete tongo navi fe noce, ete yongu soti cel na oko dunya.",
        "Wilo sen okonenabil piu, mas ton hufax, te ganjon huru.",
        "Fe nunya, luminkal drevolari sen loka fe dosteya ji aventur tas Wilo.",
        "Te jixi ki te sen in ogar."
      ],
      "exercises": [
        {
          "id": "read-s22-okonenabil-piu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Wilo's life in the dark forest in {{Okonenabil piu ji hufax}}?",
          "passage": "In luminkal drevogeo, okonenabil piu namedo Wilo jiwa solo. Te no abil na oko, fe folo, to sen katina na fley ji na ewreka yam.",
          "options": [
            "She cannot see, so she finds it hard to fly and find food.",
            "Wilo feels scared but hopeful.",
            "Wilo listens carefully.",
            "They guide her to food and water.",
            "The forest is dark, but Wilo is not afraid."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te no abil na oko, fe folo, to sen katina na fley ji na ewreka yam.}} — 'She cannot see, so she finds it hard to fly and find food.'"
        },
        {
          "id": "read-s22-okonenabil-piu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Eko approaching Wilo in {{Okonenabil piu ji hufax}}?",
          "passage": "Hufax yongu rusoti cel na navi in luminkalya. Lideyen de hufaxlari, namedo Eko, nercu cel Wilo.",
          "options": [
            "The leader of the bats, named Eko, approaches Wilo.",
            "She has never had friends before.",
            "They show her how to use sound to understand her surroundings.",
            "She feels safe and happy with her new friends.",
            "She knows she is no longer alone."
          ],
          "correct": 0,
          "explanation": "The passage says {{Lideyen de hufaxlari, namedo Eko, nercu cel Wilo.}} — 'The leader of the bats, named Eko, approaches Wilo.'"
        },
        {
          "id": "read-s22-okonenabil-piu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what the bats teach Wilo in {{Okonenabil piu ji hufax}}?",
          "passage": "Hufax alim Wilo na juiore rusoti. Ete onexa tas te na yongu soti cel na aham sesu jowey.",
          "options": [
            "They show her how to use sound to understand her surroundings.",
            "One night, a group of bats hears Wilo's soft cries.",
            "She feels safe and happy with her new friends.",
            "Wilo feels like she belongs.",
            "She flies with the bats, her new family."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete onexa tas te na yongu soti cel na aham sesu jowey.}} — 'They show her how to use sound to understand her surroundings.'"
        },
        {
          "id": "read-s22-okonenabil-piu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Wilo's new sense of belonging in {{Okonenabil piu ji hufax}}?",
          "passage": "Wilo ganjon termo lumin in se. Te jixi ki te no haji sen solo. Drevogeo sen luminkal, mas Wilo no sen fobipul.",
          "options": [
            "She knows she is no longer alone.",
            "Days pass, and Wilo becomes better at using sound.",
            "They guide her to food and water.",
            "She flies with the bats, her new family.",
            "Together, they navigate the night, using sound to see the world."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te jixi ki te no haji sen solo.}} — 'She knows she is no longer alone.'"
        },
        {
          "id": "read-s22-okonenabil-piu-5",
          "type": "mcq",
          "prompt": "In {{Okonenabil piu ji hufax}}, what does {{ore}} mean?",
          "options": [
            "to hear",
            "to see",
            "to fly",
            "to speak",
            "to help"
          ],
          "correct": 0,
          "explanation": "{{ore}} means 'to hear'. The story says {{Un noce, hufaxlari ore lil wawa de Wilo.}} — 'One night, a group of bats hears Wilo's soft cries.'",
          "passage": null
        },
        {
          "id": "read-s22-okonenabil-piu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hufax alim Wilo na juiore rusoti.}}",
          "answer": "The bats teach Wilo how to listen for echoes.",
          "accept": [],
          "explanation": "The sentence reads {{Hufax alim Wilo na juiore rusoti.}} — 'The bats teach Wilo how to listen for echoes.' {{alim}} is 'teach'; {{na juiore}} is 'to listen'."
        },
        {
          "id": "read-s22-okonenabil-piu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te ganjon anjen ji hox ton sesu neo dostetim.}}",
          "answer": "She feels safe and happy with her new friends.",
          "accept": [],
          "explanation": "The sentence reads {{Te ganjon anjen ji hox ton sesu neo dostetim.}} — 'She feels safe and happy with her new friends.' {{anjen}} means 'safe', and {{ton}} marks accompaniment."
        },
        {
          "id": "read-s22-okonenabil-piu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Wilo feels like she belongs.",
          "answer": "Wilo ganjon kwas te deya famil.",
          "accept": [],
          "explanation": "The sentence reads {{Wilo ganjon kwas te deya famil.}} — 'Wilo feels like she belongs.' {{ganjon kwas}} is 'feel as if'; {{deya famil}} is 'belong'."
        },
        {
          "id": "read-s22-okonenabil-piu-9",
          "type": "fill",
          "prompt": "Un noce, hufaxlari ___ lil wawa de Wilo.",
          "gloss": "One night, a group of bats hears Wilo's soft cries.",
          "blanks": [
            {
              "answer": "ore",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{ore}}. {{ore}} means 'hear, listen to'."
        },
        {
          "id": "read-s22-okonenabil-piu-10",
          "type": "fill",
          "prompt": "Te fley ton hufax fe noce, fe na ___ cel na ___ rusoti.",
          "gloss": "She flies with the bats at night, chirping softly to create echoes.",
          "blanks": [
            {
              "answer": "lilpiusa",
              "accept": []
            },
            {
              "answer": "krea",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{lilpiusa}}, {{krea}}. {{lilpiusa}} is 'chirp softly'; {{krea}} is 'create'."
        }
      ]
    },
    {
      "id": "read-s02-bursolo-lil-megu",
      "area": "reading",
      "title": "Bursolo lil megu — The Lonely Little Cloud",
      "blurb": "A small lonely cloud drifts over a city, delights children with his shapes, and discovers that his presence brings happiness to others.",
      "refs": [
        "Thirty Short Stories — Story 2",
        "Reading practice"
      ],
      "notes": [
        "The comparative uses {{maxmo … kom}}: {{maxmo lil kom alo megu}} 'smaller than the other clouds'.",
        "Relative clauses with {{hu da}} identify people and things: {{insan hu da ajela}} 'people who rush about'."
      ],
      "examples": [
        [
          "Ban mara, gao in asman, hay bursolo lil megu har name Flafi.",
          "Once, high in the sky, there was a lonely little cloud named Flafi."
        ],
        [
          "Te aham ki tesu presen in asman pregi hoxya tas alo ete.",
          "He understood that his presence in the sky brought happiness to others."
        ]
      ],
      "story": [
        "Ban mara, gao in asman, hay bursolo lil megu har name Flafi.",
        "Flafi sen maxmo lil kom alo megu ji te le moywatu levita solo.",
        "Un solapul din, Flafi levita supra ixgalupul xaher.",
        "Of super, te oko insan hu da ajela fe jowey.",
        "Ete kwasisen ixgalupul ji hox.",
        "Flafi xiwon ki te abil na sen mon de joxune banto.",
        "Durki Flafi levita, te oko grupo fe nini hu da yuxi in parke.",
        "Ete supraoko ji ixara hoy asman.",
        "Flafi levita maxmo ner.",
        "Nini sen joxudo kos na oko megu hu da hare figura fe kargux.",
        "Flafi xoraham ki ete ixara hoy te!",
        "Te ganjon hox kos na pregi joxu tas nini.",
        "Har ganjon fe ilhamu, Flafi karar na levita supra maxpul loka.",
        "Te flota supra sahel, drevogeo, ji hata jabal.",
        "He moyloka hu cel da te idi, insan tabasum ji ixara hoy tesu plu solunpul figura.",
        "Flafi no haji ganjon bursolo.",
        "Te aham ki tesu presen in asman pregi hoxya tas alo ete.",
        "Te le ewreka sesu cele.",
        "Xorfe den din, Flafi nilwatu sen realmo solo.",
        "Te hare total dunya cel na diskonegi sesu figura, ji te daysuki na tabasumgi insan."
      ],
      "exercises": [
        {
          "id": "read-s02-bursolo-lil-megu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Flafi the little cloud in {{Bursolo lil megu}}?",
          "passage": "Ban mara, gao in asman, hay bursolo lil megu har name Flafi. Flafi sen maxmo lil kom alo megu ji te le moywatu levita solo.",
          "options": [
            "Flafi was smaller than the other clouds and always drifted alone.",
            "Flafi wished he could be part of something exciting.",
            "The children were excited to see a cloud shaped like a bunny.",
            "Everywhere he went, people smiled and pointed at his unique shapes.",
            "He had found his purpose."
          ],
          "correct": 0,
          "explanation": "The passage says {{Flafi sen maxmo lil kom alo megu ji te le moywatu levita solo.}} — 'Flafi was smaller than the other clouds and always drifted alone.'"
        },
        {
          "id": "read-s02-bursolo-lil-megu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Flafi sees above the city in {{Bursolo lil megu}}?",
          "passage": "Un solapul din, Flafi levita supra ixgalupul xaher. Of super, te oko insan hu da ajela fe jowey. Ete kwasisen ixgalupul ji hox.",
          "options": [
            "From above, he watched people rushing around.",
            "As Flafi drifted, he saw a group of children playing in a park.",
            "Flafi realized they were pointing at him!",
            "He floated over a beach, a forest, and even a mountain.",
            "From that day, Flafi was never really alone."
          ],
          "correct": 0,
          "explanation": "The passage says {{Of super, te oko insan hu da ajela fe jowey.}} — 'From above, he watched people rushing around.'"
        },
        {
          "id": "read-s02-bursolo-lil-megu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the children in the park in {{Bursolo lil megu}}?",
          "passage": "Ete supraoko ji ixara hoy asman. Flafi levita maxmo ner. Nini sen joxudo kos na oko megu hu da hare figura fe kargux.",
          "options": [
            "The children were excited to see a cloud shaped like a bunny.",
            "They seemed busy and happy.",
            "He felt happy to bring excitement to the children.",
            "Flafi no longer felt lonely.",
            "He understood that his presence in the sky brought happiness to others."
          ],
          "correct": 0,
          "explanation": "The passage says {{Nini sen joxudo kos na oko megu hu da hare figura fe kargux.}} — 'The children were excited to see a cloud shaped like a bunny.'"
        },
        {
          "id": "read-s02-bursolo-lil-megu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Flafi changes in {{Bursolo lil megu}}?",
          "passage": "Flafi no haji ganjon bursolo. Te aham ki tesu presen in asman pregi hoxya tas alo ete. Te le ewreka sesu cele.",
          "options": [
            "He understood that his presence in the sky brought happiness to others.",
            "Flafi floated closer.",
            "Feeling inspired, Flafi decided to drift over more places.",
            "Everywhere he went, people smiled and pointed at his unique shapes.",
            "He had the whole world to share his shapes with, and he loved making people smile."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te aham ki tesu presen in asman pregi hoxya tas alo ete.}} — 'He understood that his presence in the sky brought happiness to others.'"
        },
        {
          "id": "read-s02-bursolo-lil-megu-5",
          "type": "mcq",
          "prompt": "In {{Bursolo lil megu}}, what does {{levita}} mean?",
          "options": [
            "to float",
            "to fall",
            "to run",
            "to shine",
            "to hide"
          ],
          "correct": 0,
          "explanation": "{{levita}} means 'to float'. The story says {{Flafi sen maxmo lil kom alo megu ji te le moywatu levita solo.}} — 'Flafi was smaller than the other clouds and always drifted alone.'",
          "passage": null
        },
        {
          "id": "read-s02-bursolo-lil-megu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Flafi xiwon ki te abil na sen mon de joxune banto.}}",
          "answer": "Flafi wished he could be part of something exciting.",
          "accept": [],
          "explanation": "The sentence reads {{Flafi xiwon ki te abil na sen mon de joxune banto.}} — 'Flafi wished he could be part of something exciting.' {{xiwon ki}} introduces a wish; {{mon de}} is 'part of'."
        },
        {
          "id": "read-s02-bursolo-lil-megu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Har ganjon fe ilhamu, Flafi karar na levita supra maxpul loka.}}",
          "answer": "Feeling inspired, Flafi decided to drift over more places.",
          "accept": [],
          "explanation": "The sentence reads {{Har ganjon fe ilhamu, Flafi karar na levita supra maxpul loka.}} — 'Feeling inspired, Flafi decided to drift over more places.' {{har ganjon fe ilhamu}} literally means 'with a feeling of inspiration' ('feeling inspired')."
        },
        {
          "id": "read-s02-bursolo-lil-megu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He understood that his presence in the sky brought happiness to others.",
          "answer": "Te aham ki tesu presen in asman pregi hoxya tas alo ete.",
          "accept": [],
          "explanation": "The sentence reads {{Te aham ki tesu presen in asman pregi hoxya tas alo ete.}} — 'He understood that his presence in the sky brought happiness to others.' {{aham ki}} introduces the understood clause; {{presen}} is 'presence'."
        },
        {
          "id": "read-s02-bursolo-lil-megu-9",
          "type": "fill",
          "prompt": "Flafi sen ___ lil ___ alo megu ji te le moywatu levita solo.",
          "gloss": "Flafi was smaller than the other clouds and always drifted alone.",
          "blanks": [
            {
              "answer": "maxmo",
              "accept": []
            },
            {
              "answer": "kom",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{maxmo}}, {{kom}}. {{maxmo … kom}} forms the comparative."
        },
        {
          "id": "read-s02-bursolo-lil-megu-10",
          "type": "fill",
          "prompt": "Te le ewreka sesu ___.",
          "gloss": "He had found his purpose.",
          "blanks": [
            {
              "answer": "cele",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{cele}}. {{cele}} means 'goal, purpose'."
        }
      ]
    },
    {
      "id": "read-s26-xansebon-orenenabil-maymun",
      "area": "reading",
      "title": "Xansebon orenenabil maymun — The Lucky Deaf Monkey",
      "blurb": "A deaf monkey enjoys a peaceful inner world while the other monkeys suffer the jungle's noise, and they begin to see that his difference is a kind of luck.",
      "refs": [
        "Thirty Short Stories — Story 26",
        "Reading practice"
      ],
      "notes": [
        "{{no abil na ore}} states the monkey's deafness without a special adjective; ability is expressed with {{abil na}}.",
        "{{walaganjon}} means 'miss something one no longer has', and {{nilwatu}} 'never' pairs with it in the lesson."
      ],
      "examples": [
        [
          "Te no abil na ore.",
          "He cannot hear."
        ],
        [
          "Hoxya precu of inya, ji ren no abil na walaganjon banto hu ren le nilwatu hare da.",
          "Happiness comes from within, and you cannot miss what you never had."
        ]
      ],
      "story": [
        "In centro de jungla, espesyal maymun namedo Ap ogar.",
        "Ap sen alopul fe alo maymun.",
        "Te no abil na ore.",
        "Alo maymun simpati Ap.",
        "Ete fikir ki te yakin sen hazuni koski te no abil na ore soti de jungla.",
        "Mas Ap total no sen hazuni.",
        "Ap befuraha sesu jiwa.",
        "Te urjuha of drevo cel drevo har day hoxya.",
        "Te lubi na yuxi ji na yam jusupul fruta hu da xunjan in gao xube.",
        "Ap moywatu sen hox ji energipul.",
        "Te no walaganjon banto hu te le nilwatu hare da.",
        "Jungla sen daymo sotibur.",
        "Piu piusa, koncun koncunsa, ji alo hewan dayhewansa dur total nuru ji noce.",
        "Bursoti dumarali lawfen alo maymun.",
        "Ete koberi sesu ore ji ete xidu na ewreka sotikal loka cel na rahatu.",
        "Mas Ap no hare hin problema.",
        "Te ogar in globa fe xanti ji sotikalya.",
        "Te bon somno ji te nilwatu belawfen.",
        "Alo maymun oko Ap ji ete jixivole ku te sen daydenmo hox kemaner.",
        "Ete oko ki te tabasum ji yuxi, moywatu yolyukal.",
        "Bannumer maymun xoru na aham ki Ap fatoli sen xansebon.",
        "Te no ore kostante bursoti de jungla.",
        "Te oko sol meliya de sesu jowey.",
        "Ap alim muhim darsu tas alo maymun.",
        "Hoxya precu of inya, ji ren no abil na walaganjon banto hu ren le nilwatu hare da.",
        "Jungla sen sotibur, mas globa de Ap sen trankwilo ji hoxyapul.",
        "Ji dento sengi te maxim xansebon maymun of moyte."
      ],
      "exercises": [
        {
          "id": "read-s26-xansebon-orenenabil-maymun-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Ap and the other monkeys in {{Xansebon orenenabil maymun}}?",
          "passage": "In centro de jungla, espesyal maymun namedo Ap ogar. Ap sen alopul fe alo maymun. Te no abil na ore.",
          "options": [
            "He cannot hear.",
            "Ap enjoys his life.",
            "He loves to play and eat the juicy fruits that grow high up in the branches.",
            "Ap is always happy and full of energy.",
            "But Ap does not have this problem."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te no abil na ore.}} — 'He cannot hear.'"
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the noisy jungle in {{Xansebon orenenabil maymun}}?",
          "passage": "Te no walaganjon banto hu te le nilwatu hare da. Jungla sen daymo sotibur. Piu piusa, koncun koncunsa, ji alo hewan dayhewansa dur total nuru ji noce.",
          "options": [
            "Birds chirp, insects buzz, and other animals roar and howl all day and night.",
            "But Ap is not sad at all.",
            "Ap is always happy and full of energy.",
            "They cover their ears and try to find quiet spots to rest.",
            "Some monkeys begin to understand that Ap is actually lucky."
          ],
          "correct": 0,
          "explanation": "The passage says {{Piu piusa, koncun koncunsa, ji alo hewan dayhewansa dur total nuru ji noce.}} — 'Birds chirp, insects buzz, and other animals roar and howl all day and night.'"
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how the other monkeys react to noise in {{Xansebon orenenabil maymun}}?",
          "passage": "Bursoti dumarali lawfen alo maymun. Ete koberi sesu ore ji ete xidu na ewreka sotikal loka cel na rahatu. Mas Ap no hare hin problema.",
          "options": [
            "They cover their ears and try to find quiet spots to rest.",
            "The other monkeys feel sorry for Ap.",
            "The jungle is very noisy.",
            "He sleeps soundly and is never disturbed.",
            "He only sees the beauty around him."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete koberi sesu ore ji ete xidu na ewreka sotikal loka cel na rahatu.}} — 'They cover their ears and try to find quiet spots to rest.'"
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the lesson of the story in {{Xansebon orenenabil maymun}}?",
          "passage": "Hoxya precu of inya, ji ren no abil na walaganjon banto hu ren le nilwatu hare da. Jungla sen sotibur, mas globa de Ap sen trankwilo ji hoxyapul. Ji dento sengi te maxim xansebon maymun of moyte.",
          "options": [
            "Happiness comes from within, and you cannot miss what you never had.",
            "He swings from tree to tree with great joy.",
            "The other monkeys watch Ap and wonder how he can be so happy.",
            "He only sees the beauty around him.",
            "Ap teaches the other monkeys an important lesson."
          ],
          "correct": 0,
          "explanation": "The passage says {{Hoxya precu of inya, ji ren no abil na walaganjon banto hu ren le nilwatu hare da.}} — 'Happiness comes from within, and you cannot miss what you never had.'"
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-5",
          "type": "mcq",
          "prompt": "In {{Xansebon orenenabil maymun}}, what does {{hazuni}} mean?",
          "options": [
            "sad",
            "happy",
            "lucky",
            "quiet",
            "deaf"
          ],
          "correct": 0,
          "explanation": "{{hazuni}} means 'sad'. The story says {{Ete fikir ki te yakin sen hazuni koski te no abil na ore soti de jungla.}} — 'They think he must be sad because he cannot hear the sounds of the jungle.'",
          "passage": null
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te urjuha of drevo cel drevo har day hoxya.}}",
          "answer": "He swings from tree to tree with great joy.",
          "accept": [],
          "explanation": "The sentence reads {{Te urjuha of drevo cel drevo har day hoxya.}} — 'He swings from tree to tree with great joy.' {{urjuha}} is 'swing'; {{har day hoxya}} is 'with great joy'."
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te ogar in globa fe xanti ji sotikalya.}}",
          "answer": "He lives in a world of peace and quiet.",
          "accept": [],
          "explanation": "The sentence reads {{Te ogar in globa fe xanti ji sotikalya.}} — 'He lives in a world of peace and quiet.' {{globa}} is 'world', and {{xanti}} means 'peace'."
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The other monkeys watch Ap and wonder how he can be so happy.",
          "answer": "Alo maymun oko Ap ji ete jixivole ku te sen daydenmo hox kemaner.",
          "accept": [],
          "explanation": "The sentence reads {{Alo maymun oko Ap ji ete jixivole ku te sen daydenmo hox kemaner.}} — 'The other monkeys watch Ap and wonder how he can be so happy.' {{jixivole}} is 'wonder'; {{kemaner}} is 'how'."
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-9",
          "type": "fill",
          "prompt": "Te no ___ banto hu te le nilwatu hare da.",
          "gloss": "He does not miss what he never had.",
          "blanks": [
            {
              "answer": "walaganjon",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{walaganjon}}. {{walaganjon}} means 'miss (something lost)'."
        },
        {
          "id": "read-s26-xansebon-orenenabil-maymun-10",
          "type": "fill",
          "prompt": "Mas Ap no hare hin ___.",
          "gloss": "But Ap does not have this problem.",
          "blanks": [
            {
              "answer": "problema",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{problema}}. {{hin}} is 'this'; {{problema}} is the noun 'problem'."
        }
      ]
    },
    {
      "id": "read-s23-kroa-in-nederili-deha",
      "area": "reading",
      "title": "Kroa in Nederili deha — The Frog in the Dutch Village",
      "blurb": "A frog moves to a small Dutch village, tours it with a kind duck, and finds windmills, tulips, canals, and a new home.",
      "refs": [
        "Thirty Short Stories — Story 23",
        "Reading practice"
      ],
      "notes": [
        "The tour is sequenced with {{unyum}}, {{jaxali}}, {{xali}}, and {{finili}}; notice how each one opens a new stop.",
        "{{trasogar cel}} means 'move to a place', while {{visita}} is a temporary visit."
      ],
      "examples": [
        [
          "Kroa namedo Fredi trasogar cel lil Nederili deha.",
          "A frog named Fredi moves to a small Dutch village."
        ],
        [
          "Fredi ganjon hox ji konfortapul.",
          "Fredi feels happy and at home."
        ]
      ],
      "story": [
        "Kroa namedo Fredi trasogar cel lil Nederili deha.",
        "Te sen joxupul ji jixifil.",
        "Fredi tyao of tren ji te oko fe jowey.",
        "Deha sen xantipul ji meli.",
        "Lutufpul kwake namedo Deyzi bonatagi Fredi.",
        "Te teyan na gibe tas te turi fe deha.",
        "Fredi dongwi ji ete xoru sesu turi.",
        "Unyum, Deyzi gida Fredi cel vento-muledom.",
        "Vento-muledom sen gao ji bala.",
        "To hanman rota in vento.",
        "Fredi bewao tosu dayje ji meliya.",
        "Deyzi xomin ki vento-muledom sahay na mule danyam cel farina.",
        "Jaxali, ete visita tulipageo.",
        "Geo sen pul fe kolorpul flura.",
        "Fredi lubi brilapulmo roso, jalo, ji pinku tulipa.",
        "Te amiku nafasu ji te befuraha yukwe nasacu.",
        "Deyzi loga tas Fredi ki tulipa sen simbolo de Nederi.",
        "Xali, ete anda cel canal.",
        "Sui sen mingu ji trankwilo.",
        "Navi hanman flota per sui.",
        "Fredi ji Deyzi sidecu ner fe canal ji ete oko navi hu da pasa.",
        "Xanxwi sen xantipul ji laxogine.",
        "Finili, Deyzi gida Fredi cel dehagwancan.",
        "Gwancan sen pul fe insan ji dukan.",
        "Hay rotidukan, kafedom, ji yuxituldukan.",
        "Fredi ganjon hox ji konfortapul.",
        "Fredi xukra Deyzi kos waone turi.",
        "Te sen hox na trasogar cel kaway deha.",
        "Fredi joxugitay multi hox din in sesu neo ogar."
      ],
      "exercises": [
        {
          "id": "read-s23-kroa-in-nederili-deha-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Fredi arriving in the village in {{Kroa in Nederili deha}}?",
          "passage": "Kroa namedo Fredi trasogar cel lil Nederili deha. Te sen joxupul ji jixifil. Fredi tyao of tren ji te oko fe jowey.",
          "options": [
            "Fredi hops off the train and looks around.",
            "Fredi agrees and they start their journey.",
            "It spins slowly in the wind.",
            "The fields are full of colorful flowers.",
            "Fredi and Daisy sit by the canal and watch the boats pass by."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fredi tyao of tren ji te oko fe jowey.}} — 'Fredi hops off the train and looks around.'"
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Daisy welcoming Fredi in {{Kroa in Nederili deha}}?",
          "passage": "Lutufpul kwake namedo Deyzi bonatagi Fredi. Te teyan na gibe tas te turi fe deha. Fredi dongwi ji ete xoru sesu turi.",
          "options": [
            "She offers to give him a tour of the village.",
            "The windmill is tall and strong.",
            "Daisy explains how the windmill helps grind grain into flour.",
            "Fredi loves the bright red, yellow, and pink tulips.",
            "The water is clear and calm."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te teyan na gibe tas te turi fe deha.}} — 'She offers to give him a tour of the village.'"
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the tulip fields in {{Kroa in Nederili deha}}?",
          "passage": "Jaxali, ete visita tulipageo. Geo sen pul fe kolorpul flura. Fredi lubi brilapulmo roso, jalo, ji pinku tulipa.",
          "options": [
            "Fredi loves the bright red, yellow, and pink tulips.",
            "First, Daisy takes Fredi to the windmill.",
            "Daisy tells Fredi that tulips are a symbol of the Netherlands.",
            "Boats float gently on the water.",
            "There is a bakery, a café, and a toy store."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fredi lubi brilapulmo roso, jalo, ji pinku tulipa.}} — 'Fredi loves the bright red, yellow, and pink tulips.'"
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the village square in {{Kroa in Nederili deha}}?",
          "passage": "Gwancan sen pul fe insan ji dukan. Hay rotidukan, kafedom, ji yuxituldukan. Fredi ganjon hox ji konfortapul.",
          "options": [
            "The square is full of people and shops.",
            "The village is peaceful and pretty.",
            "Fredi is amazed by its size and beauty.",
            "The view is peaceful and relaxing.",
            "He is glad to move to such a lovely village."
          ],
          "correct": 0,
          "explanation": "The passage says {{Gwancan sen pul fe insan ji dukan.}} — 'The square is full of people and shops.'"
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-5",
          "type": "mcq",
          "prompt": "In {{Kroa in Nederili deha}}, what does {{trasogar}} mean?",
          "options": [
            "to move house",
            "to visit",
            "to leave",
            "to return",
            "to travel"
          ],
          "correct": 0,
          "explanation": "{{trasogar}} means 'to move house'. The story says {{Kroa namedo Fredi trasogar cel lil Nederili deha.}} — 'A frog named Fredi moves to a small Dutch village.'",
          "passage": null
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te teyan na gibe tas te turi fe deha.}}",
          "answer": "She offers to give him a tour of the village.",
          "accept": [],
          "explanation": "The sentence reads {{Te teyan na gibe tas te turi fe deha.}} — 'She offers to give him a tour of the village.' {{teyan na gibe}} is 'offer to give'; {{turi}} is 'tour'."
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Deyzi xomin ki vento-muledom sahay na mule danyam cel farina.}}",
          "answer": "Daisy explains how the windmill helps grind grain into flour.",
          "accept": [],
          "explanation": "The sentence reads {{Deyzi xomin ki vento-muledom sahay na mule danyam cel farina.}} — 'Daisy explains how the windmill helps grind grain into flour.' {{xomin}} is 'explain'; {{sahay na mule}} is 'help grind'."
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Fredi feels happy and at home.",
          "answer": "Fredi ganjon hox ji konfortapul.",
          "accept": [],
          "explanation": "The sentence reads {{Fredi ganjon hox ji konfortapul.}} — 'Fredi feels happy and at home.' {{konfortapul}} means 'comfortable, at home'."
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-9",
          "type": "fill",
          "prompt": "Fredi ___ ___ tren ji te oko fe jowey.",
          "gloss": "Fredi hops off the train and looks around.",
          "blanks": [
            {
              "answer": "tyao",
              "accept": []
            },
            {
              "answer": "of",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{tyao}}, {{of}}. {{tyao}} is 'hop'; {{of}} marks the source."
        },
        {
          "id": "read-s23-kroa-in-nederili-deha-10",
          "type": "fill",
          "prompt": "Fredi ganjon ___ ji ___.",
          "gloss": "Fredi feels happy and at home.",
          "blanks": [
            {
              "answer": "hox",
              "accept": []
            },
            {
              "answer": "konfortapul",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{hox}}, {{konfortapul}}. {{hox}} is 'happy', and {{konfortapul}} is 'comfortable'."
        }
      ]
    },
    {
      "id": "read-s04-kitabudom-de-oliver",
      "area": "reading",
      "title": "Kitabudom de Oliver — Oliver's Library",
      "blurb": "A curious rabbit finds a hidden library inside an oak tree, befriends a wise owl, and brings the stories home to his friends.",
      "refs": [
        "Thirty Short Stories — Story 4",
        "Reading practice"
      ],
      "notes": [
        "{{xor-}} verbs describe a change of state or a new discovery: {{xorjui}} 'notice', {{xorewreka}} 'stumble upon', {{xorhare}} 'make (a friend)'.",
        "The library is described with {{-pul}} and {{-fil}} words: {{jixifil}} 'curious', {{sofipul}} 'wise', {{dostefil}} 'friendly'."
      ],
      "examples": [
        [
          "Banwatu, in bio-ativo drevogeo, jixifil juni kargux har name Beni ogar.",
          "Once upon a time, in a vibrant forest, there lived a curious young rabbit named Beni."
        ],
        [
          "Te sencu maxmo sofipul yon moyun hikaye ji te xorhare bala linku ton lutufpul lao huhu.",
          "He grew wiser with each story and formed a deep bond with the kind old owl."
        ]
      ],
      "story": [
        "Banwatu, in bio-ativo drevogeo, jixifil juni kargux har name Beni ogar.",
        "Beni daysuki na kentan drevogeo ji na xorhare neo doste fe durya.",
        "Un solapul din, dur na tyao in drevogeo, Beni xorewreka sangudo drevolari.",
        "In centro de drevolari, wangusim baluta estay, har sesu xube daygao hoy asman.",
        "Beni nercu cel baluta, fe na daykefuku tesu meliya ji dayje.",
        "Folki te max nercu, te xorjui lil dwer fe peda de drevo.",
        "Jixivole de Beni sen godomo bala, ji te narem toka dwer.",
        "Fe tesu surprisa, dwer hanman buka, fe na onexa konfortane inya.",
        "Fe inya, Beni ewreka sofipul lao huhu Oliver, hu da beweygi kitabu ji papergulun.",
        "Oliver bonatagi Beni dostefil ji te invita te na kentan tesu kitabudom.",
        "Beni multi joxu kos invita ji te swikara volepul.",
        "Durki Beni paskentan kitabulari, Oliver konegi hikaye tem histori de drevogeo ji de tosu duogartim.",
        "Beni ore juipul, carmedo fal hikaye fe yunki, dosteya, ji aventur.",
        "Multi satu pasa, ji Beni xorjui ki to nun sen watu na xoridi cel ogar.",
        "Te xukra Oliver kos tesu mehmangi ji kos furahaday hikaye.",
        "Oliver tabasum ji loga tas Beni ki te moywatu bebonatagi na visita.",
        "Xorfe den din, Beni regulapul visita kitabudom de Oliver.",
        "Te sencu maxmo sofipul yon moyun hikaye ji te xorhare bala linku ton lutufpul lao huhu.",
        "Beni diskonegi sesu neo jixi ton sesu dostetim in drevogeo.",
        "Tongo, ete xoru plu aventur, yon gida de sofi xorharedo of hikaye de Oliver.",
        "Denmaner, warisa de sofipul lao huhu durepul jiwa yon aventur de Beni ji de tesu dostetim."
      ],
      "exercises": [
        {
          "id": "read-s04-kitabudom-de-oliver-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Beni in the forest in {{Kitabudom de Oliver}}?",
          "passage": "Banwatu, in bio-ativo drevogeo, jixifil juni kargux har name Beni ogar. Beni daysuki na kentan drevogeo ji na xorhare neo doste fe durya.",
          "options": [
            "Once upon a time, in a vibrant forest, there lived a curious young rabbit named Beni.",
            "As he got closer, he noticed a small door at the base of the tree.",
            "Beni was thrilled by the invitation and eagerly accepted.",
            "He thanked Oliver for his hospitality and the wonderful stories.",
            "Together, they embarked on adventures, guided by the wisdom gained from Oliver's stories."
          ],
          "correct": 0,
          "explanation": "The passage says {{Banwatu, in bio-ativo drevogeo, jixifil juni kargux har name Beni ogar.}} — 'Once upon a time, in a vibrant forest, there lived a curious young rabbit named Beni.'"
        },
        {
          "id": "read-s04-kitabudom-de-oliver-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the hidden grove and the oak in {{Kitabudom de Oliver}}?",
          "passage": "Un solapul din, dur na tyao in drevogeo, Beni xorewreka sangudo drevolari. In centro de drevolari, wangusim baluta estay, har sesu xube daygao hoy asman. Beni nercu cel baluta, fe na daykefuku tesu meliya ji dayje.",
          "options": [
            "In the center of the grove stood a majestic oak tree, its branches reaching high into the sky.",
            "To his surprise, the door slowly creaked open, revealing a cozy interior.",
            "As Beni browsed through the books, Oliver shared stories of the forest's history and its inhabitants.",
            "Oliver smiled and told Beni that he was always welcome to visit.",
            "Beni shared his newfound knowledge with his friends in the forest."
          ],
          "correct": 0,
          "explanation": "The passage says {{In centro de drevolari, wangusim baluta estay, har sesu xube daygao hoy asman.}} — 'In the center of the grove stood a majestic oak tree, its branches reaching high into the sky.'"
        },
        {
          "id": "read-s04-kitabudom-de-oliver-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Oliver and his library in {{Kitabudom de Oliver}}?",
          "passage": "Fe inya, Beni ewreka sofipul lao huhu Oliver, hu da beweygi kitabu ji papergulun. Oliver bonatagi Beni dostefil ji te invita te na kentan tesu kitabudom.",
          "options": [
            "Inside, Beni found a wise old owl named Oliver, surrounded by books and scrolls.",
            "Beni loved exploring the forest and making new friends along the way.",
            "Curiosity got the better of him, and he gently knocked on the door.",
            "Beni listened intently, fascinated by the tales of bravery, friendship, and adventure.",
            "He grew wiser with each story and formed a deep bond with the kind old owl."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe inya, Beni ewreka sofipul lao huhu Oliver, hu da beweygi kitabu ji papergulun.}} — 'Inside, Beni found a wise old owl named Oliver, surrounded by books and scrolls.'"
        },
        {
          "id": "read-s04-kitabudom-de-oliver-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Beni gains from the library in {{Kitabudom de Oliver}}?",
          "passage": "Xorfe den din, Beni regulapul visita kitabudom de Oliver. Te sencu maxmo sofipul yon moyun hikaye ji te xorhare bala linku ton lutufpul lao huhu. Beni diskonegi sesu neo jixi ton sesu dostetim in drevogeo.",
          "options": [
            "He grew wiser with each story and formed a deep bond with the kind old owl.",
            "Beni approached the tree, marveling at its beauty and size.",
            "Oliver greeted Beni warmly and invited him to explore his library.",
            "Hours passed, and Beni realized it was time to head home.",
            "And so, the legacy of the wise old owl lived on through the adventures of Beni and his friends."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te sencu maxmo sofipul yon moyun hikaye ji te xorhare bala linku ton lutufpul lao huhu.}} — 'He grew wiser with each story and formed a deep bond with the kind old owl.'"
        },
        {
          "id": "read-s04-kitabudom-de-oliver-5",
          "type": "mcq",
          "prompt": "In {{Kitabudom de Oliver}}, what does {{jixifil}} mean?",
          "options": [
            "curious",
            "afraid",
            "wise",
            "kind",
            "tired"
          ],
          "correct": 0,
          "explanation": "{{jixifil}} means 'curious'. The story says {{Banwatu, in bio-ativo drevogeo, jixifil juni kargux har name Beni ogar.}} — 'Once upon a time, in a vibrant forest, there lived a curious young rabbit named Beni.'",
          "passage": null
        },
        {
          "id": "read-s04-kitabudom-de-oliver-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Oliver bonatagi Beni dostefil ji te invita te na kentan tesu kitabudom.}}",
          "answer": "Oliver greeted Beni warmly and invited him to explore his library.",
          "accept": [],
          "explanation": "The sentence reads {{Oliver bonatagi Beni dostefil ji te invita te na kentan tesu kitabudom.}} — 'Oliver greeted Beni warmly and invited him to explore his library.' {{bonatagi}} is 'greet'; {{invita}} is 'invite'."
        },
        {
          "id": "read-s04-kitabudom-de-oliver-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Beni ore juipul, carmedo fal hikaye fe yunki, dosteya, ji aventur.}}",
          "answer": "Beni listened intently, fascinated by the tales of bravery, friendship, and adventure.",
          "accept": [],
          "explanation": "The sentence reads {{Beni ore juipul, carmedo fal hikaye fe yunki, dosteya, ji aventur.}} — 'Beni listened intently, fascinated by the tales of bravery, friendship, and adventure.' {{carmedo}} is 'fascinated'; {{fal}} marks the cause."
        },
        {
          "id": "read-s04-kitabudom-de-oliver-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Beni shared his newfound knowledge with his friends in the forest.",
          "answer": "Beni diskonegi sesu neo jixi ton sesu dostetim in drevogeo.",
          "accept": [],
          "explanation": "The sentence reads {{Beni diskonegi sesu neo jixi ton sesu dostetim in drevogeo.}} — 'Beni shared his newfound knowledge with his friends in the forest.' {{diskonegi}} is 'share'; {{neo jixi}} is 'new knowledge'."
        },
        {
          "id": "read-s04-kitabudom-de-oliver-9",
          "type": "fill",
          "prompt": "Folki te max nercu, te ___ lil dwer fe peda de drevo.",
          "gloss": "As he got closer, he noticed a small door at the base of the tree.",
          "blanks": [
            {
              "answer": "xorjui",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{xorjui}}. {{xorjui}} means 'notice'."
        },
        {
          "id": "read-s04-kitabudom-de-oliver-10",
          "type": "fill",
          "prompt": "Multi satu pasa, ji Beni xorjui ki to ___ sen watu na ___ cel ogar.",
          "gloss": "Hours passed, and Beni realized it was time to head home.",
          "blanks": [
            {
              "answer": "nun",
              "accept": []
            },
            {
              "answer": "xoridi",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{nun}}, {{xoridi}}. {{nun}} marks the present ('now'); {{xoridi}} means 'set off, head out'."
        }
      ]
    },
    {
      "id": "read-s12-sofipul-seleti",
      "area": "reading",
      "title": "Sofipul Seleti — A Wise Choice",
      "blurb": "A young squirrel refuses to join a raid on a pigeon's nest, warns the birds, and learns that good company matters more than fitting in.",
      "refs": [
        "Thirty Short Stories — Story 12",
        "Reading practice"
      ],
      "notes": [
        "{{ganjon}} introduces feelings, and {{nentrankwilo}} 'uneasy' negates {{trankwilo}} 'calm'.",
        "The story contrasts two choices with {{maxmo bon … kom}}: {{maxmo bon na sen solo kom na sen ton bur grupo}}."
      ],
      "examples": [
        [
          "Ete pimpan cudu yam of maxmo lil piu, ji ete haha tem to.",
          "They often take food from smaller birds and laugh about it."
        ],
        [
          "Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.",
          "He learns that it's better to be alone than with the wrong crowd."
        ]
      ],
      "story": [
        "In ixgalupul xaherparke, juni sinjabu har name Sami tyao of drevo cel drevo.",
        "Te sen energipul ji jixifil, fe na moywatu xerca doste cel na tonyuxi.",
        "Mas dostetim de Sami, grupo fe xaherli sinjabu, no sen daymo lutufpul.",
        "Ete pimpan cudu yam of maxmo lil piu, ji ete haha tem to.",
        "Un solapul xafesoba, Roki, lideyen in sinjabutim, plani na ganima kyota de kabutar.",
        "\"Am ata ton imi, Sami,\" te joxupul loga. \"To xa sen amusane!\"",
        "Sami ganjon nentrankwilo.",
        "Te oko matrekabutar hu da gardi sesu kyota.",
        "Lil voka in te loga tas te ki hinto sen bur.",
        "Te kapi-noya. \"No, mi no fikir ki dento sen bon idey,\" te loga.",
        "Roki coxo te, ji grupo velosi xoridi, fe na restagi Sami solo per tesu xube.",
        "Te hazuni oko durki ete sangudo celidi kyota.",
        "Preciso denwatu, te xorhare idey.",
        "Sami velosi celidi insanli piknikuzona ji te xoru na sotipul pala, fe na tyao per plu mesa.",
        "Insan jwan sesu kapi har surprisa kos sotipul sinjabu.",
        "Tesu ajabuxey juinegi kabutar, ji sinjabutim musi na esto sesu ganima.",
        "Matrekabutar xukrapul kapi-siya hoy Sami, hu da ganjon termopul brila in se.",
        "Xorfe den din, Sami karar na solo kentan parke.",
        "Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.",
        "Ji denmaner, Sami befuraha sesu din, yon na ewreka hoxya in sahi tipo fe tonya, hata eger to mena na dumarali sen solo."
      ],
      "exercises": [
        {
          "id": "read-s12-sofipul-seleti-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Sami in the city park in {{Sofipul Seleti}}?",
          "passage": "In ixgalupul xaherparke, juni sinjabu har name Sami tyao of drevo cel drevo. Te sen energipul ji jixifil, fe na moywatu xerca doste cel na tonyuxi.",
          "options": [
            "He's energetic and curious, always looking for friends to play with.",
            "One sunny afternoon, the leader of the squirrel gang, Roki, plans to raid a pigeon's nest.",
            "A tiny voice inside tells him that this is wrong.",
            "He watches sadly as the others sneak towards the nest.",
            "From that day, Sami decides to explore the park on his own."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te sen energipul ji jixifil, fe na moywatu xerca doste cel na tonyuxi.}} — 'He's energetic and curious, always looking for friends to play with.'"
        },
        {
          "id": "read-s12-sofipul-seleti-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the city squirrels' behavior in {{Sofipul Seleti}}?",
          "passage": "Mas dostetim de Sami, grupo fe xaherli sinjabu, no sen daymo lutufpul. Ete pimpan cudu yam of maxmo lil piu, ji ete haha tem to.",
          "options": [
            "They often take food from smaller birds and laugh about it.",
            "Sami feels uneasy.",
            "He watches sadly as the others sneak towards the nest.",
            "Sami darts towards the human picnic area and starts chattering loudly, jumping on the tables.",
            "He learns that it's better to be alone than with the wrong crowd."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete pimpan cudu yam of maxmo lil piu, ji ete haha tem to.}} — 'They often take food from smaller birds and laugh about it.'"
        },
        {
          "id": "read-s12-sofipul-seleti-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Sami's inner conflict in {{Sofipul Seleti}}?",
          "passage": "Sami ganjon nentrankwilo. Te oko matrekabutar hu da gardi sesu kyota. Lil voka in te loga tas te ki hinto sen bur.",
          "options": [
            "A tiny voice inside tells him that this is wrong.",
            "But Sami's friends, a group of city squirrels, are not very kind.",
            "Roki scoffs and the gang scampers off, leaving Sami alone on his branch.",
            "People turn their heads, surprised by the noisy squirrel.",
            "The mother pigeon nods gratefully at Sami, who feels a warm glow inside."
          ],
          "correct": 0,
          "explanation": "The passage says {{Lil voka in te loga tas te ki hinto sen bur.}} — 'A tiny voice inside tells him that this is wrong.'"
        },
        {
          "id": "read-s12-sofipul-seleti-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Sami learns in {{Sofipul Seleti}}?",
          "passage": "Matrekabutar xukrapul kapi-siya hoy Sami, hu da ganjon termopul brila in se. Xorfe den din, Sami karar na solo kentan parke. Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.",
          "options": [
            "He learns that it's better to be alone than with the wrong crowd.",
            "Just then, he has an idea.",
            "People turn their heads, surprised by the noisy squirrel.",
            "His antics make the pigeons alert, and the squirrels are forced to cancel their raid.",
            "And so, Sami enjoys his days, finding joy in the right kind of company, even if it means sometimes being by himself."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.}} — 'He learns that it's better to be alone than with the wrong crowd.'"
        },
        {
          "id": "read-s12-sofipul-seleti-5",
          "type": "mcq",
          "prompt": "In {{Sofipul Seleti}}, what does {{nentrankwilo}} mean?",
          "options": [
            "uneasy",
            "excited",
            "angry",
            "grateful",
            "proud"
          ],
          "correct": 0,
          "explanation": "{{nentrankwilo}} means 'uneasy'. The story says {{Sami ganjon nentrankwilo.}} — 'Sami feels uneasy.'",
          "passage": null
        },
        {
          "id": "read-s12-sofipul-seleti-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Roki coxo te, ji grupo velosi xoridi, fe na restagi Sami solo per tesu xube.}}",
          "answer": "Roki scoffs and the gang scampers off, leaving Sami alone on his branch.",
          "accept": [],
          "explanation": "The sentence reads {{Roki coxo te, ji grupo velosi xoridi, fe na restagi Sami solo per tesu xube.}} — 'Roki scoffs and the gang scampers off, leaving Sami alone on his branch.' {{coxo}} is 'scoff'; {{restagi}} is 'leave behind'."
        },
        {
          "id": "read-s12-sofipul-seleti-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Tesu ajabuxey juinegi kabutar, ji sinjabutim musi na esto sesu ganima.}}",
          "answer": "His antics make the pigeons alert, and the squirrels are forced to cancel their raid.",
          "accept": [],
          "explanation": "The sentence reads {{Tesu ajabuxey juinegi kabutar, ji sinjabutim musi na esto sesu ganima.}} — 'His antics make the pigeons alert, and the squirrels are forced to cancel their raid.' {{ajabuxey}} is 'antics'; {{esto}} is 'stop'."
        },
        {
          "id": "read-s12-sofipul-seleti-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He learns that it's better to be alone than with the wrong crowd.",
          "answer": "Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.",
          "accept": [],
          "explanation": "The sentence reads {{Te xwexi ki to sen maxmo bon na sen solo kom na sen ton bur grupo.}} — 'He learns that it's better to be alone than with the wrong crowd.' {{maxmo bon … kom}} forms the comparative; {{bur grupo}} is 'bad crowd'."
        },
        {
          "id": "read-s12-sofipul-seleti-9",
          "type": "fill",
          "prompt": "Sami ganjon ___.",
          "gloss": "Sami feels uneasy.",
          "blanks": [
            {
              "answer": "nentrankwilo",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{nentrankwilo}}. {{nentrankwilo}} is 'uneasy'."
        },
        {
          "id": "read-s12-sofipul-seleti-10",
          "type": "fill",
          "prompt": "Tesu ajabuxey ___ kabutar, ji sinjabutim musi na ___ sesu ganima.",
          "gloss": "His antics make the pigeons alert, and the squirrels are forced to cancel their raid.",
          "blanks": [
            {
              "answer": "juinegi",
              "accept": []
            },
            {
              "answer": "esto",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{juinegi}}, {{esto}}. {{juinegi}} is 'make alert'; {{esto}} is 'stop'."
        }
      ]
    },
    {
      "id": "read-s27-balena-ji-tesu-lilsoxo",
      "area": "reading",
      "title": "Balena ji tesu lilsoxo — The Whale and Her Figurines",
      "blurb": "A whale chases an ever-growing collection of figurines across distant conventions until she realizes the collection is a trap.",
      "refs": [
        "Thirty Short Stories — Story 27",
        "Reading practice"
      ],
      "notes": [
        "{{kompletogi}} means 'complete (a collection)'; {{-gi}} adds a causative sense to {{kompleto}}.",
        "The story uses {{le}} for completed past events and {{fe nunya}} ('now') for the present situation: {{Walis le sencu pesakal}}."
      ],
      "examples": [
        [
          "Tesu maxim day roya sen na kompletogi lari.",
          "Her biggest dream is to complete the entire collection."
        ],
        [
          "Walis le sen fahuri fe sesu day lari, mas fe nunya, te ganjon bujodo denpul kom burdavayen.",
          "Walis was proud of her large collection, but now she feels trapped like an addict."
        ]
      ],
      "story": [
        "Balena Walis daysuki na lari lilsoxo.",
        "Moy din, te xerca neo oto.",
        "Te suyon cel multi dukan ji te kari to hu te vole da.",
        "Tesu lari duregi na xunjan.",
        "Tesu maxim day roya sen na kompletogi lari.",
        "Un din, Walis ewreka nadir lilsoxo hu da bemaydo sol in teli konferensi.",
        "Te suyon dur multi din cel na xorata denloka.",
        "Denwatu hu te preata, te kari nadir lilsoxo, ji te ganjon daymo fahuri.",
        "Mas jaleli, firma xupan neo, maxmo espesyal ji kimapul lilsoxo.",
        "Walis jixi ki te haja to cel na kompletogi sesu lari.",
        "Te hifazi sesu pesa ji te suyon cel alo teli konferensi.",
        "Dao sen lungo ji pilone, mas Walis sen kararpul.",
        "Preciso denwatu hu Walis jaxa kari neo lilsoxo, firma gongaw maxpul watulimitedo lilsoxo.",
        "Hinto sen maxim nadir to finfe nunya.",
        "Walis xorjui ki te no hare kufi pesa cel na kari to or cel na dao cel konferensi.",
        "Walis le sencu pesakal.",
        "Te le dayergo cel na lari moy lilsoxo, mas tesu pesa le awcu, ji tesu lari sen haji nenkompleto.",
        "Te ganjon cipendo koski firma duregi na krea neo lilsoxo cel na cudu max pesa of te.",
        "Walis le sen fahuri fe sesu day lari, mas fe nunya, te ganjon bujodo denpul kom burdavayen.",
        "Te haji vole na kompletogi lari, mas te le xorwala vole na duregi xidu."
      ],
      "exercises": [
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Walis and her collection in {{Balena ji tesu lilsoxo}}?",
          "passage": "Balena Walis daysuki na lari lilsoxo. Moy din, te xerca neo oto.",
          "options": [
            "Every day, she searches for new ones.",
            "Her collection keeps growing.",
            "She swims for many days to get there.",
            "Walis knows she needs it to complete her collection.",
            "Walis realizes she doesn't have enough money to buy it or travel to the convention."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy din, te xerca neo oto.}} — 'Every day, she searches for new ones.'"
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the rare figurine at the convention in {{Balena ji tesu lilsoxo}}?",
          "passage": "Un din, Walis ewreka nadir lilsoxo hu da bemaydo sol in teli konferensi. Te suyon dur multi din cel na xorata denloka. Denwatu hu te preata, te kari nadir lilsoxo, ji te ganjon daymo fahuri.",
          "options": [
            "One day, Walis finds a rare figurine that is only sold at a faraway convention.",
            "She swims to many stores and buys the ones she wants.",
            "But just before, the company releases a new, more exclusive, and expensive figurine.",
            "The journey is long and tiring, but Walis is determined.",
            "She worked hard to collect all the figurines, but her money is gone, and her collection is still incomplete."
          ],
          "correct": 0,
          "explanation": "The passage says {{Un din, Walis ewreka nadir lilsoxo hu da bemaydo sol in teli konferensi.}} — 'One day, Walis finds a rare figurine that is only sold at a faraway convention.'"
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the limited-edition figurine in {{Balena ji tesu lilsoxo}}?",
          "passage": "Preciso denwatu hu Walis jaxa kari neo lilsoxo, firma gongaw maxpul watulimitedo lilsoxo. Hinto sen maxim nadir to finfe nunya. Walis xorjui ki te no hare kufi pesa cel na kari to or cel na dao cel konferensi.",
          "options": [
            "This one is the most exclusive yet.",
            "Her biggest dream is to complete the entire collection.",
            "She saves her money and swims to another distant convention.",
            "Walis became poor.",
            "Walis was proud of her large collection, but now she feels trapped like an addict."
          ],
          "correct": 0,
          "explanation": "The passage says {{Hinto sen maxim nadir to finfe nunya.}} — 'This one is the most exclusive yet.'"
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Walis feels at the end in {{Balena ji tesu lilsoxo}}?",
          "passage": "Te ganjon cipendo koski firma duregi na krea neo lilsoxo cel na cudu max pesa of te. Walis le sen fahuri fe sesu day lari, mas fe nunya, te ganjon bujodo denpul kom burdavayen.",
          "options": [
            "Walis was proud of her large collection, but now she feels trapped like an addict.",
            "When she arrives, she buys the rare figurine and feels very proud.",
            "Just as Walis is about to buy the new figurine, the company announces another limited edition.",
            "Walis became poor.",
            "She still wants to complete the collection, but she has lost the will to keep trying."
          ],
          "correct": 0,
          "explanation": "The passage says {{Walis le sen fahuri fe sesu day lari, mas fe nunya, te ganjon bujodo denpul kom burdavayen.}} — 'Walis was proud of her large collection, but now she feels trapped like an addict.'"
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-5",
          "type": "mcq",
          "prompt": "In {{Balena ji tesu lilsoxo}}, what does {{kompletogi}} mean?",
          "options": [
            "to complete",
            "to sell",
            "to collect",
            "to buy",
            "to lose"
          ],
          "correct": 0,
          "explanation": "{{kompletogi}} means 'to complete'. The story says {{Tesu maxim day roya sen na kompletogi lari.}} — 'Her biggest dream is to complete the entire collection.'",
          "passage": null
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Denwatu hu te preata, te kari nadir lilsoxo, ji te ganjon daymo fahuri.}}",
          "answer": "When she arrives, she buys the rare figurine and feels very proud.",
          "accept": [],
          "explanation": "The sentence reads {{Denwatu hu te preata, te kari nadir lilsoxo, ji te ganjon daymo fahuri.}} — 'When she arrives, she buys the rare figurine and feels very proud.' {{preata}} is 'arrive'; {{fahuri}} is 'proud'."
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te le dayergo cel na lari moy lilsoxo, mas tesu pesa le awcu, ji tesu lari sen haji nenkompleto.}}",
          "answer": "She worked hard to collect all the figurines, but her money is gone, and her collection is still incomplete.",
          "accept": [],
          "explanation": "The sentence reads {{Te le dayergo cel na lari moy lilsoxo, mas tesu pesa le awcu, ji tesu lari sen haji nenkompleto.}} — 'She worked hard to collect all the figurines, but her money is gone, and her collection is still incomplete.' {{dayergo}} is 'work hard'; {{nenkompleto}} is 'incomplete'."
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Walis realizes she doesn't have enough money to buy it or travel to the convention.",
          "answer": "Walis xorjui ki te no hare kufi pesa cel na kari to or cel na dao cel konferensi.",
          "accept": [],
          "explanation": "The sentence reads {{Walis xorjui ki te no hare kufi pesa cel na kari to or cel na dao cel konferensi.}} — 'Walis realizes she doesn't have enough money to buy it or travel to the convention.' {{kufi}} means 'enough'; {{or}} joins the two alternatives."
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-9",
          "type": "fill",
          "prompt": "Te suyon cel multi dukan ji te ___ to hu te vole da.",
          "gloss": "She swims to many stores and buys the ones she wants.",
          "blanks": [
            {
              "answer": "kari",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{kari}}. {{kari}} means 'buy'."
        },
        {
          "id": "read-s27-balena-ji-tesu-lilsoxo-10",
          "type": "fill",
          "prompt": "Te le dayergo cel na lari moy lilsoxo, mas tesu pesa le ___, ji tesu lari sen ___ nenkompleto.",
          "gloss": "She worked hard to collect all the figurines, but her money is gone, and her collection is still incomplete.",
          "blanks": [
            {
              "answer": "awcu",
              "accept": []
            },
            {
              "answer": "haji",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{awcu}}, {{haji}}. {{awcu}} is 'gone'; {{haji}} is 'still'."
        }
      ]
    },
    {
      "id": "read-s25-folsomnoli-huhu",
      "area": "reading",
      "title": "Folsomnoli huhu — Sleepwise Owls",
      "blurb": "A father owl who sleeps on a strict schedule learns from his daughter that rest works best when the body asks for it.",
      "refs": [
        "Thirty Short Stories — Story 25",
        "Reading practice"
      ],
      "notes": [
        "{{eger … xa}} forms a real condition: {{eger yu no somno fe noce, yu xa sen pilodo}}.",
        "{{denwatu hu}} introduces a time clause, and {{preciso kom}} means 'just like'."
      ],
      "examples": [
        [
          "Oliver loga, \"Luna, eger yu no somno fe noce, yu xa sen pilodo.\"",
          "\"Luna, if you do not sleep at night, you will be tired,\" Oliver says."
        ],
        [
          "Moydua ete le xwexi ki maxim bon satu cel na somno sen denwatu hu etesu jismu loga tas ete na fale to.",
          "They both learn that the best time to sleep is when their bodies tell them to."
        ]
      ],
      "story": [
        "In xantipul drevogeo, dua huhu ogar in day baluta.",
        "Name de huhupatre sen Oliver, ji name de tesu fembete sen Luna.",
        "Oliver suki na ergo fe noce ji na somno dur nuru.",
        "Mas Luna vole na resta jage dur total noce.",
        "Oliver loga, \"Luna, eger yu no somno fe noce, yu xa sen pilodo.\"",
        "Luna jawabu, \"Mas mi suki na ergo fe noce, Papa. Mi sen energipul.\"",
        "Oliver kapi-noya mas te karar na izin ki Luna awtonom seleti.",
        "Jaxali din, Oliver idi cel ergo kom fe xugwan.",
        "Te pasa total nuru fe na fley fe jowey, na bujo maux, ji na jawgu drevogeo.",
        "Xafe ergo, te ruata cel ogar. Te sen daypilodo.",
        "Denwatu hu Oliver finfley per drevoxube, te xoroko Luna.",
        "Te sen daymo jage ji energipul.",
        "Oliver swal, \"Luna, yu no sen pilodo keseba?\"",
        "Luna xomin, \"Mi somno dur nuru denwatu hu mi hisi haja, Papa.\"",
        "\"Mi rahatu denwatu hu misu jismu loga tas mi na fale to.\"",
        "Oliver fikir tem hinto.",
        "Te moywatu xorsomno fe sama satu fe moy din, mas Luna jui sesu jismu ji te somno denwatu hu te haja na fale to.",
        "Oliver loga har tabasum, \"Ible, maxim bon momento cel na somno sen denwatu hu yu haja to.\"",
        "Xorfe den din, Oliver xidu na rahatu denwatu hu te sen pilodo, preciso kom Luna.",
        "Moydua ete le xwexi ki maxim bon satu cel na somno sen denwatu hu etesu jismu loga tas ete na fale to.",
        "Tongo, ete ergo hox, fe nuru or noce, yon na ore sesu suli ritmo."
      ],
      "exercises": [
        {
          "id": "read-s25-folsomnoli-huhu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Oliver and Luna's habits in {{Folsomnoli huhu}}?",
          "passage": "In xantipul drevogeo, dua huhu ogar in day baluta. Name de huhupatre sen Oliver, ji name de tesu fembete sen Luna. Oliver suki na ergo fe noce ji na somno dur nuru.",
          "options": [
            "Oliver likes to work at night and sleep during the day.",
            "Luna, however, wants to stay awake all night.",
            "He spends the whole day flying around, catching mice, and watching over the forest.",
            "As Oliver lands on the tree branch, he sees Luna.",
            "Oliver thinks about this."
          ],
          "correct": 0,
          "explanation": "The passage says {{Oliver suki na ergo fe noce ji na somno dur nuru.}} — 'Oliver likes to work at night and sleep during the day.'"
        },
        {
          "id": "read-s25-folsomnoli-huhu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Oliver letting Luna choose in {{Folsomnoli huhu}}?",
          "passage": "Luna jawabu, \"Mas mi suki na ergo fe noce, Papa. Mi sen energipul.\" Oliver kapi-noya mas te karar na izin ki Luna awtonom seleti.",
          "options": [
            "Oliver shakes his head but decides to let Luna make her own choice.",
            "The father owl's name is Oliver, and his daughter's name is Luna.",
            "He spends the whole day flying around, catching mice, and watching over the forest.",
            "She is wide awake and full of energy.",
            "Oliver thinks about this."
          ],
          "correct": 0,
          "explanation": "The passage says {{Oliver kapi-noya mas te karar na izin ki Luna awtonom seleti.}} — 'Oliver shakes his head but decides to let Luna make her own choice.'"
        },
        {
          "id": "read-s25-folsomnoli-huhu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Luna after a full day in {{Folsomnoli huhu}}?",
          "passage": "Denwatu hu Oliver finfley per drevoxube, te xoroko Luna. Te sen daymo jage ji energipul. Oliver swal, \"Luna, yu no sen pilodo keseba?\"",
          "options": [
            "She is wide awake and full of energy.",
            "Oliver likes to work at night and sleep during the day.",
            "After work, he returns home, feeling very tired.",
            "He always sleeps at the same time every day, but Luna listens to her body and sleeps when she needs to.",
            "Together, they work happily, day or night, listening to their own rhythms."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te sen daymo jage ji energipul.}} — 'She is wide awake and full of energy.'"
        },
        {
          "id": "read-s25-folsomnoli-huhu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what the owls learn in {{Folsomnoli huhu}}?",
          "passage": "Xorfe den din, Oliver xidu na rahatu denwatu hu te sen pilodo, preciso kom Luna. Moydua ete le xwexi ki maxim bon satu cel na somno sen denwatu hu etesu jismu loga tas ete na fale to.",
          "options": [
            "They both learn that the best time to sleep is when their bodies tell them to.",
            "He spends the whole day flying around, catching mice, and watching over the forest.",
            "As Oliver lands on the tree branch, he sees Luna.",
            "He always sleeps at the same time every day, but Luna listens to her body and sleeps when she needs to.",
            "Together, they work happily, day or night, listening to their own rhythms."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moydua ete le xwexi ki maxim bon satu cel na somno sen denwatu hu etesu jismu loga tas ete na fale to.}} — 'They both learn that the best time to sleep is when their bodies tell them to.'"
        },
        {
          "id": "read-s25-folsomnoli-huhu-5",
          "type": "mcq",
          "prompt": "In {{Folsomnoli huhu}}, what does {{pilodo}} mean?",
          "options": [
            "tired",
            "awake",
            "happy",
            "hungry",
            "quiet"
          ],
          "correct": 0,
          "explanation": "{{pilodo}} means 'tired'. The story says {{Oliver loga, \"Luna, eger yu no somno fe noce, yu xa sen pilodo.\"}} — '\"Luna, if you do not sleep at night, you will be tired,\" Oliver says.'",
          "passage": null
        },
        {
          "id": "read-s25-folsomnoli-huhu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te pasa total nuru fe na fley fe jowey, na bujo maux, ji na jawgu drevogeo.}}",
          "answer": "He spends the whole day flying around, catching mice, and watching over the forest.",
          "accept": [],
          "explanation": "The sentence reads {{Te pasa total nuru fe na fley fe jowey, na bujo maux, ji na jawgu drevogeo.}} — 'He spends the whole day flying around, catching mice, and watching over the forest.' {{pasa}} is 'spend (time)'; {{jawgu}} is 'watch over'."
        },
        {
          "id": "read-s25-folsomnoli-huhu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Xorfe den din, Oliver xidu na rahatu denwatu hu te sen pilodo, preciso kom Luna.}}",
          "answer": "From that day on, Oliver tries to rest when he feels tired, just like Luna.",
          "accept": [],
          "explanation": "The sentence reads {{Xorfe den din, Oliver xidu na rahatu denwatu hu te sen pilodo, preciso kom Luna.}} — 'From that day on, Oliver tries to rest when he feels tired, just like Luna.' {{xidu na}} is 'try to'; {{preciso kom}} is 'just like'."
        },
        {
          "id": "read-s25-folsomnoli-huhu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Luna, however, wants to stay awake all night.",
          "answer": "Mas Luna vole na resta jage dur total noce.",
          "accept": [],
          "explanation": "The sentence reads {{Mas Luna vole na resta jage dur total noce.}} — 'Luna, however, wants to stay awake all night.' {{mas}} contrasts Luna with her father; {{resta jage}} is 'stay awake'."
        },
        {
          "id": "read-s25-folsomnoli-huhu-9",
          "type": "fill",
          "prompt": "Xafe ergo, te ruata cel ogar. Te sen ___.",
          "gloss": "After work, he returns home, feeling very tired.",
          "blanks": [
            {
              "answer": "daypilodo",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{daypilodo}}. {{day-}} intensifies the adjective {{pilodo}}."
        },
        {
          "id": "read-s25-folsomnoli-huhu-10",
          "type": "fill",
          "prompt": "Te ___ xorsomno fe sama satu fe moy din, mas Luna ___ sesu jismu ji te somno denwatu hu te haja na fale to.",
          "gloss": "He always sleeps at the same time every day, but Luna listens to her body and sleeps when she needs to.",
          "blanks": [
            {
              "answer": "moywatu",
              "accept": []
            },
            {
              "answer": "jui",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{moywatu}}, {{jui}}. {{moywatu}} is 'always'; {{jui}} means 'pay attention to' (rendered here as 'listen to')."
        }
      ]
    },
    {
      "id": "read-s06-nuru-in-xaher",
      "area": "reading",
      "title": "Nuru in xaher — A Day in the City",
      "blurb": "A girl loses her city map to the wind, borrows a pencil, and draws a new one that turns a day of sightseeing into a personal adventure.",
      "refs": [
        "Thirty Short Stories — Story 6",
        "Reading practice"
      ],
      "notes": [
        "The day is sequenced with {{unyum}}, {{xafe}}, and {{fe nurufini}}; each phrase anchors a new stage.",
        "{{abil na}} + verb expresses ability, and {{no abil na intizar}} is 'cannot wait'."
      ],
      "examples": [
        [
          "Ana exgi sesu harita cel na ewreka hosu, mas abruto lilvento fleygi harita of tesu hanta.",
          "Ana takes out her map to find the pond, but a sudden breeze sweeps the map out of her hands."
        ],
        [
          "Moyloka hu te visita, te maxusgi max detale tas sesu harita, fe na sengi to solunpul ji personli.",
          "Each place she visits, she adds more details to her map, making it unique and personal."
        ]
      ],
      "story": [
        "Ana jagecu joxudo.",
        "Nundin, te plani na kentan xaher.",
        "Xafe sobayam, te cudu sesu xaher-harita ji te anda cel bus-estodom.",
        "Bus sen daymo insanpul, mas te ewreka sidetul ner fe janela.",
        "Unyum, te visita parke.",
        "Parke sen day har multi dao.",
        "Ana exgi sesu harita cel na ewreka hosu, mas abruto lilvento fleygi harita of tesu hanta.",
        "Te takibu to, mas to fley cel in lilhosu.",
        "Fe nunya, Ana sen sonxido wal sesu harita.",
        "Te side per benki, ji te fikir.",
        "Denwatu, te oko nini hu da yuxi yuxi yon paper ji pensil.",
        "Ana hare idey.",
        "Te anda cel ete ji te swal kama te harizin na karducudu etesu pensil.",
        "Nini kapi-siya, jixipeldo.",
        "Ana ruidi cel benki ji te ciru sayfa of sesu daftari.",
        "Te xoru na rasamu parke ji dao hu te memori da.",
        "Durki te rasamu, lutufpul lao manixu xorjui ji nercu.",
        "Te bon kone parke ji te sahay Ana na maxusgi plu detale tas tesu harita.",
        "Yon sesu neo harita, Ana xorata cel kafedom hu te le doxo tem da.",
        "To sen lil, bonatagine dom.",
        "Te peti sandwici ji bortokal-jusu.",
        "Dur na yam, te maxusgi max to tas sesu harita, ji te plani sesu jaxali celedom.",
        "Xafe midiyam, Ana visita kitabudom ji museum yon sesu hantakreado harita hu da gida te.",
        "Moyloka hu te visita, te maxusgi max detale tas sesu harita, fe na sengi to solunpul ji personli.",
        "Fe nurufini, Ana yonidi bus cel ogar, har sesu neo harita pulgido yon memori ji hikaye.",
        "Te ganjon fahuri.",
        "Te kreaabil hala sesu problema ji te xwexi max tem xaher kom te ger jixi yon sesu lama harita.",
        "Te no abil na intizar na kentan neo loka har sesu harita in hanta."
      ],
      "exercises": [
        {
          "id": "read-s06-nuru-in-xaher-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Ana starting her city day in {{Nuru in xaher}}?",
          "passage": "Ana jagecu joxudo. Nundin, te plani na kentan xaher. Xafe sobayam, te cudu sesu xaher-harita ji te anda cel bus-estodom.",
          "options": [
            "Today, she plans to explore the city.",
            "The park is large with many paths.",
            "Now, Ana is lost without her map.",
            "She walks over and asks if she can borrow their pencil.",
            "With her new map, Ana finds her way to the café she read about."
          ],
          "correct": 0,
          "explanation": "The passage says {{Nundin, te plani na kentan xaher.}} — 'Today, she plans to explore the city.'"
        },
        {
          "id": "read-s06-nuru-in-xaher-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the crowded bus and the park in {{Nuru in xaher}}?",
          "passage": "Bus sen daymo insanpul, mas te ewreka sidetul ner fe janela. Unyum, te visita parke. Parke sen day har multi dao.",
          "options": [
            "The bus is crowded, but she finds a seat near the window.",
            "She chases it, but it flies into a pond.",
            "Then, she sees children playing a game with a paper and pencil.",
            "Ana returns to the bench and tears a piece of paper from her notebook.",
            "She orders a sandwich and orange juice."
          ],
          "correct": 0,
          "explanation": "The passage says {{Bus sen daymo insanpul, mas te ewreka sidetul ner fe janela.}} — 'The bus is crowded, but she finds a seat near the window.'"
        },
        {
          "id": "read-s06-nuru-in-xaher-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the map flying into the pond in {{Nuru in xaher}}?",
          "passage": "Ana exgi sesu harita cel na ewreka hosu, mas abruto lilvento fleygi harita of tesu hanta. Te takibu to, mas to fley cel in lilhosu. Fe nunya, Ana sen sonxido wal sesu harita.",
          "options": [
            "She chases it, but it flies into a pond.",
            "First, she visits the park.",
            "Ana has an idea.",
            "She starts drawing the park and the paths she remembers.",
            "While eating, she adds more to her map, planning her next stops."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te takibu to, mas to fley cel in lilhosu.}} — 'She chases it, but it flies into a pond.'"
        },
        {
          "id": "read-s06-nuru-in-xaher-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the café and the new map in {{Nuru in xaher}}?",
          "passage": "To sen lil, bonatagine dom. Te peti sandwici ji bortokal-jusu. Dur na yam, te maxusgi max to tas sesu harita, ji te plani sesu jaxali celedom.",
          "options": [
            "While eating, she adds more to her map, planning her next stops.",
            "She sits on a bench, thinking.",
            "As she sketches, a friendly old man notices and comes over.",
            "After lunch, Ana visits the library and the museum, using her handmade map to guide her.",
            "She solved her problem creatively and learned more about the city than she ever would have with her old map."
          ],
          "correct": 0,
          "explanation": "The passage says {{Dur na yam, te maxusgi max to tas sesu harita, ji te plani sesu jaxali celedom.}} — 'While eating, she adds more to her map, planning her next stops.'"
        },
        {
          "id": "read-s06-nuru-in-xaher-5",
          "type": "mcq",
          "prompt": "In {{Nuru in xaher}}, what does {{sonxido}} mean?",
          "options": [
            "lost",
            "crowded",
            "proud",
            "curious",
            "hungry"
          ],
          "correct": 0,
          "explanation": "{{sonxido}} means 'lost'. The story says {{Fe nunya, Ana sen sonxido wal sesu harita.}} — 'Now, Ana is lost without her map.'",
          "passage": null
        },
        {
          "id": "read-s06-nuru-in-xaher-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Fe nunya, Ana sen sonxido wal sesu harita.}}",
          "answer": "Now, Ana is lost without her map.",
          "accept": [],
          "explanation": "The sentence reads {{Fe nunya, Ana sen sonxido wal sesu harita.}} — 'Now, Ana is lost without her map.' {{wal}} means 'without'; {{sonxido}} is 'lost'."
        },
        {
          "id": "read-s06-nuru-in-xaher-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te bon kone parke ji te sahay Ana na maxusgi plu detale tas tesu harita.}}",
          "answer": "He knows the park well and helps her add details to her map.",
          "accept": [],
          "explanation": "The sentence reads {{Te bon kone parke ji te sahay Ana na maxusgi plu detale tas tesu harita.}} — 'He knows the park well and helps her add details to her map.' {{bon kone}} is 'know well'; {{maxusgi}} is 'add'."
        },
        {
          "id": "read-s06-nuru-in-xaher-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She feels proud.",
          "answer": "Te ganjon fahuri.",
          "accept": [],
          "explanation": "The sentence reads {{Te ganjon fahuri.}} — 'She feels proud.' {{fahuri}} means 'proud'."
        },
        {
          "id": "read-s06-nuru-in-xaher-9",
          "type": "fill",
          "prompt": "Ana ___ sesu harita cel na ewreka hosu, mas abruto lilvento fleygi harita ___ tesu hanta.",
          "gloss": "Ana takes out her map to find the pond, but a sudden breeze sweeps the map out of her hands.",
          "blanks": [
            {
              "answer": "exgi",
              "accept": []
            },
            {
              "answer": "of",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{exgi}}, {{of}}. {{exgi}} is 'take out'; {{of}} marks the source."
        },
        {
          "id": "read-s06-nuru-in-xaher-10",
          "type": "fill",
          "prompt": "Te ___ ___ sesu problema ji te xwexi max tem xaher kom te ger jixi yon sesu lama harita.",
          "gloss": "She solved her problem creatively and learned more about the city than she ever would have with her old map.",
          "blanks": [
            {
              "answer": "kreaabil",
              "accept": []
            },
            {
              "answer": "hala",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{kreaabil}}, {{hala}}. {{kreaabil}} means 'creatively'; {{hala}} is 'solve'."
        }
      ]
    },
    {
      "id": "read-s14-tyojan-de-bwaw",
      "area": "reading",
      "title": "Tyojan de bwaw — A Dog's Challenge",
      "blurb": "A small dog outwits a food-stealing cat by burying his bowl and leaving a decoy, then keeps his trick a happy secret.",
      "refs": [
        "Thirty Short Stories — Story 14",
        "Reading practice"
      ],
      "notes": [
        "{{denwatu hu}} introduces a time clause: {{denwatu hu Wiskers ata}} 'when Wiskers comes'.",
        "The story uses {{le}} for completed actions and {{xidu na}} for attempts: {{Maks xidu na gardi}}."
      ],
      "examples": [
        [
          "Wiskers sangu-inidi denwatu hu Maks no oko, ji yam moy tesu yam.",
          "She sneaks in when Maks is not looking and eats all his food."
        ],
        [
          "Te le hala sesu day tyojan yon aselpul metode.",
          "He has solved his big challenge in an original way."
        ]
      ],
      "story": [
        "Maks sen lil bruno bwaw.",
        "Te ogar ton lutufpul famil.",
        "Maks lubi sesu famil, ji ete lubi te.",
        "Mas na sen bwaw no moywatu sen asan.",
        "Moy din, Maks hare day tyojan.",
        "Myaw de jara, Wiskers, moywatu cori yam de Maks.",
        "Maks xidu na gardi sesu pyale, mas Wiskers sen godomo gomyo.",
        "Wiskers sangu-inidi denwatu hu Maks no oko, ji yam moy tesu yam.",
        "Maks ganjon hazuni ji yamkal.",
        "Un solapul soba, Maks xorhare idey.",
        "Te karar na goyu hongu in rukejarden.",
        "Te goyu amiku hongu, ji te inturangi sesu yampyale in to.",
        "Maks restagi sol xosu yam cel na cipen Wiskers.",
        "Denwatu hu Wiskers ata, te oko yam ji te xoryam.",
        "Mas nerxali, te xorjui ki no hay kufi yam.",
        "Te oko fe jowey, posahamdo.",
        "Maks oko of ruke de ganmoku, dur na harka koda.",
        "Wiskers posamusacu ji awidi.",
        "Maks denwatu exgoyu sesu yampyale.",
        "Te hox yam sesu yam.",
        "Hinto sencu neo teknika de Maks.",
        "Moy din, te inturangi sesu yam, ji te restagi xosu to tas Wiskers.",
        "Wiskers nilwatu ewreka inturangido pyale.",
        "Maks moywatu hare sesu yam.",
        "Famil de Maks xorjui ki Maks sen maxmo hox ji ki te no haji sen daydenmo yamkal.",
        "Ete nilwatu ewreka siri de Maks, mas ete sen hox ki te ganjon bon.",
        "Maks ganjon fahuri.",
        "Te le hala sesu day tyojan yon aselpul metode.",
        "Jiwa no sen moywatu asan fol bwaw, mas Maks jenmin ki yon xosu kreaabilya, he ban problema abil na behala."
      ],
      "exercises": [
        {
          "id": "read-s14-tyojan-de-bwaw-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Maks and his family in {{Tyojan de bwaw}}?",
          "passage": "Maks sen lil bruno bwaw. Te ogar ton lutufpul famil. Maks lubi sesu famil, ji ete lubi te.",
          "options": [
            "Maks loves his family, and they love him.",
            "The neighbor's cat, Wiskers, always steals Maks's food.",
            "One sunny morning, Maks has an idea.",
            "When Wiskers comes, she sees the food and starts eating.",
            "Maks then digs up his food bowl."
          ],
          "correct": 0,
          "explanation": "The passage says {{Maks lubi sesu famil, ji ete lubi te.}} — 'Maks loves his family, and they love him.'"
        },
        {
          "id": "read-s14-tyojan-de-bwaw-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Wiskers stealing Maks's food in {{Tyojan de bwaw}}?",
          "passage": "Myaw de jara, Wiskers, moywatu cori yam de Maks. Maks xidu na gardi sesu pyale, mas Wiskers sen godomo gomyo. Wiskers sangu-inidi denwatu hu Maks no oko, ji yam moy tesu yam.",
          "options": [
            "She sneaks in when Maks is not looking and eats all his food.",
            "Maks loves his family, and they love him.",
            "Maks feels sad and hungry.",
            "Maks leaves just a bit of food to trick Wiskers.",
            "Wiskers gets bored and leaves."
          ],
          "correct": 0,
          "explanation": "The passage says {{Wiskers sangu-inidi denwatu hu Maks no oko, ji yam moy tesu yam.}} — 'She sneaks in when Maks is not looking and eats all his food.'"
        },
        {
          "id": "read-s14-tyojan-de-bwaw-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Maks's plan in {{Tyojan de bwaw}}?",
          "passage": "Un solapul soba, Maks xorhare idey. Te karar na goyu hongu in rukejarden. Te goyu amiku hongu, ji te inturangi sesu yampyale in to.",
          "options": [
            "He digs a deep hole and buries his food bowl in it.",
            "Every day, Maks faces a big challenge.",
            "Maks leaves just a bit of food to trick Wiskers.",
            "But soon, she notices there is not enough food.",
            "Every day, he buries his food and leaves a bit out for Wiskers."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te goyu amiku hongu, ji te inturangi sesu yampyale in to.}} — 'He digs a deep hole and buries his food bowl in it.'"
        },
        {
          "id": "read-s14-tyojan-de-bwaw-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Maks's family sees him in {{Tyojan de bwaw}}?",
          "passage": "Famil de Maks xorjui ki Maks sen maxmo hox ji ki te no haji sen daydenmo yamkal. Ete nilwatu ewreka siri de Maks, mas ete sen hox ki te ganjon bon. Maks ganjon fahuri.",
          "options": [
            "Maks's family notices that Maks is happier and not as hungry anymore.",
            "Maks watches from behind a bush, wagging his tail.",
            "He eats his food happily.",
            "Maks always gets his meal.",
            "Life is not always easy for a dog, but Maks proves that with a little creativity, any problem can be solved."
          ],
          "correct": 0,
          "explanation": "The passage says {{Famil de Maks xorjui ki Maks sen maxmo hox ji ki te no haji sen daydenmo yamkal.}} — 'Maks's family notices that Maks is happier and not as hungry anymore.'"
        },
        {
          "id": "read-s14-tyojan-de-bwaw-5",
          "type": "mcq",
          "prompt": "In {{Tyojan de bwaw}}, what does {{goyu}} mean?",
          "options": [
            "to dig",
            "to steal",
            "to bury",
            "to eat",
            "to guard"
          ],
          "correct": 0,
          "explanation": "{{goyu}} means 'to dig'. The story says {{Te karar na goyu hongu in rukejarden.}} — 'He decides to dig a hole in the backyard.'",
          "passage": null
        },
        {
          "id": "read-s14-tyojan-de-bwaw-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te karar na goyu hongu in rukejarden.}}",
          "answer": "He decides to dig a hole in the backyard.",
          "accept": [],
          "explanation": "The sentence reads {{Te karar na goyu hongu in rukejarden.}} — 'He decides to dig a hole in the backyard.' {{goyu hongu}} is 'dig a hole'; {{rukejarden}} is 'backyard'."
        },
        {
          "id": "read-s14-tyojan-de-bwaw-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Wiskers posamusacu ji awidi.}}",
          "answer": "Wiskers gets bored and leaves.",
          "accept": [],
          "explanation": "The sentence reads {{Wiskers posamusacu ji awidi.}} — 'Wiskers gets bored and leaves.' {{posamusacu}} is 'get bored'; {{awidi}} is 'leave'."
        },
        {
          "id": "read-s14-tyojan-de-bwaw-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He has solved his big challenge in an original way.",
          "answer": "Te le hala sesu day tyojan yon aselpul metode.",
          "accept": [],
          "explanation": "The sentence reads {{Te le hala sesu day tyojan yon aselpul metode.}} — 'He has solved his big challenge in an original way.' {{aselpul}} means 'original'; {{metode}} is 'method'."
        },
        {
          "id": "read-s14-tyojan-de-bwaw-9",
          "type": "fill",
          "prompt": "Te goyu amiku hongu, ji te ___ sesu yampyale in to.",
          "gloss": "He digs a deep hole and buries his food bowl in it.",
          "blanks": [
            {
              "answer": "inturangi",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{inturangi}}. {{inturangi}} is 'bury'."
        },
        {
          "id": "read-s14-tyojan-de-bwaw-10",
          "type": "fill",
          "prompt": "Wiskers ___ ewreka ___ pyale.",
          "gloss": "Wiskers never finds the buried bowl.",
          "blanks": [
            {
              "answer": "nilwatu",
              "accept": []
            },
            {
              "answer": "inturangido",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{nilwatu}}, {{inturangido}}. {{nilwatu}} is 'never'; {{inturangido}} is the passive participle 'buried'."
        }
      ]
    },
    {
      "id": "read-s07-magikali-drevo",
      "area": "reading",
      "title": "Magikali drevo fe mosem — The Magic Tree of Seasons",
      "blurb": "When a magic tree stops changing and winter loses its snow, a girl paints one leaf white and starts a chain of small actions.",
      "refs": [
        "Thirty Short Stories — Story 7",
        "Reading practice"
      ],
      "notes": [
        "{{fe}} + season names time: {{fe bijamosem}} 'in spring', {{fe bardimosem}} 'in winter'.",
        "{{fol}} means 'with, according to': {{alocu fol mosem}} 'change with the seasons'."
      ],
      "examples": [
        [
          "In lil deha, hay magikali drevo.",
          "In a small village, there is a magic tree."
        ],
        [
          "Mia xwexi ki dumara, lil aksyon abil na fale day alogi.",
          "Mia learns that sometimes, a small action can make a big difference."
        ]
      ],
      "story": [
        "In lil deha, hay magikali drevo.",
        "Hin drevo alocu fol mosem.",
        "Fe bijamosem, to hare pinku flura.",
        "Fe termomosem, to hare kijawi dahun.",
        "Fe xuhamosem, to hare orange dahun.",
        "Fe bardimosem, to no hare dahun, sol taluji.",
        "Un nyan, drevo esto na alocu.",
        "To sen bardimosem, mas drevo haji hare orange dahun.",
        "Dehatim walaganjon taluji.",
        "Wal taluji, bardimosem sen godomo luminkal.",
        "Juni femyen, Mia, karar na sahay.",
        "Te lubi drevo ji te visita to fe moy din.",
        "Mia pala tas drevo.",
        "Te loga, \"Yu haji sen orange keseba? To sen bardimosem fe nunya. Imi haja yusu sefide taluji.\"",
        "Drevo no jawabu.",
        "Mia hare idey.",
        "Te preporta kolor of ogar.",
        "Te hare roso, kijawi, orange, ji sefide kolorente.",
        "Te kolor un solo dahun sefide.",
        "Jaxali din, Mia oko sefide dahun ji te tabasum.",
        "Hanman, drevo xoru na alocu.",
        "Unyum, un dahun, xali, max to alocu sefide.",
        "To sen mujeza!",
        "Taluji xoru na sokutu.",
        "Dehatim sen hox.",
        "Bardimosem ruata!",
        "Mia xwexi ki dumara, lil aksyon abil na fale day alogi.",
        "Dehatim xwexi ki ete moywatu abil na soho sahay se.",
        "Fe moy mosem, ete kolor un dahun de drevo.",
        "Ete memori darsu de Mia, ji ete jaxne magikali drevo tongo."
      ],
      "exercises": [
        {
          "id": "read-s07-magikali-drevo-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the magic tree in spring in {{Magikali drevo fe mosem}}?",
          "passage": "In lil deha, hay magikali drevo. Hin drevo alocu fol mosem. Fe bijamosem, to hare pinku flura.",
          "options": [
            "In spring, it has pink flowers.",
            "In winter, it has no leaves, only snow.",
            "The villagers miss the snow.",
            "Mia talks to the tree.",
            "She paints a single leaf white."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe bijamosem, to hare pinku flura.}} — 'In spring, it has pink flowers.'"
        },
        {
          "id": "read-s07-magikali-drevo-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the winter without snow in {{Magikali drevo fe mosem}}?",
          "passage": "Un nyan, drevo esto na alocu. To sen bardimosem, mas drevo haji hare orange dahun. Dehatim walaganjon taluji.",
          "options": [
            "The villagers miss the snow.",
            "In summer, it has green leaves.",
            "A young girl, Mia, decides to help.",
            "The tree does not answer.",
            "First one leaf, then more, turn white."
          ],
          "correct": 0,
          "explanation": "The passage says {{Dehatim walaganjon taluji.}} — 'The villagers miss the snow.'"
        },
        {
          "id": "read-s07-magikali-drevo-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Mia's plan to bring color in {{Magikali drevo fe mosem}}?",
          "passage": "Te preporta kolor of ogar. Te hare roso, kijawi, orange, ji sefide kolorente. Te kolor un solo dahun sefide.",
          "options": [
            "She paints a single leaf white.",
            "She loves the tree and visits it every day.",
            "The tree does not answer.",
            "Slowly, the tree starts to change.",
            "Snow begins to fall."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te kolor un solo dahun sefide.}} — 'She paints a single leaf white.'"
        },
        {
          "id": "read-s07-magikali-drevo-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Mia learns in {{Magikali drevo fe mosem}}?",
          "passage": "Dehatim sen hox. Bardimosem ruata! Mia xwexi ki dumara, lil aksyon abil na fale day alogi.",
          "options": [
            "Mia learns that sometimes, a small action can make a big difference.",
            "Slowly, the tree starts to change.",
            "It is a miracle!",
            "The villagers learn that they can always help each other.",
            "They remember Mia's lesson and celebrate the magic tree together."
          ],
          "correct": 0,
          "explanation": "The passage says {{Mia xwexi ki dumara, lil aksyon abil na fale day alogi.}} — 'Mia learns that sometimes, a small action can make a big difference.'"
        },
        {
          "id": "read-s07-magikali-drevo-5",
          "type": "mcq",
          "prompt": "In {{Magikali drevo fe mosem}}, what does {{mosem}} mean?",
          "options": [
            "season",
            "tree",
            "snow",
            "color",
            "village"
          ],
          "correct": 0,
          "explanation": "{{mosem}} means 'season'. The story says {{Hin drevo alocu fol mosem.}} — 'This tree changes with the seasons.'",
          "passage": null
        },
        {
          "id": "read-s07-magikali-drevo-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Juni femyen, Mia, karar na sahay.}}",
          "answer": "A young girl, Mia, decides to help.",
          "accept": [],
          "explanation": "The sentence reads {{Juni femyen, Mia, karar na sahay.}} — 'A young girl, Mia, decides to help.' {{karar na sahay}} is 'decide to help'."
        },
        {
          "id": "read-s07-magikali-drevo-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Unyum, un dahun, xali, max to alocu sefide.}}",
          "answer": "First one leaf, then more, turn white.",
          "accept": [],
          "explanation": "The sentence reads {{Unyum, un dahun, xali, max to alocu sefide.}} — 'First one leaf, then more, turn white.' {{unyum}}, {{xali}}, {{max to}} sequence the change."
        },
        {
          "id": "read-s07-magikali-drevo-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Mia learns that sometimes, a small action can make a big difference.",
          "answer": "Mia xwexi ki dumara, lil aksyon abil na fale day alogi.",
          "accept": [],
          "explanation": "The sentence reads {{Mia xwexi ki dumara, lil aksyon abil na fale day alogi.}} — 'Mia learns that sometimes, a small action can make a big difference.' {{dumara}} is 'sometimes'; {{alogi}} is 'difference'."
        },
        {
          "id": "read-s07-magikali-drevo-9",
          "type": "fill",
          "prompt": "Hin drevo ___ fol mosem.",
          "gloss": "This tree changes with the seasons.",
          "blanks": [
            {
              "answer": "alocu",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{alocu}}. {{fol}} means 'with, according to'."
        },
        {
          "id": "read-s07-magikali-drevo-10",
          "type": "fill",
          "prompt": "To sen ___!",
          "gloss": "It is a miracle!",
          "blanks": [
            {
              "answer": "mujeza",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{mujeza}}. {{mujeza}} means 'miracle'."
        }
      ]
    },
    {
      "id": "read-s10-bursolo-danseyen",
      "area": "reading",
      "title": "Bursolo danseyen — The Lonely Dancer",
      "blurb": "A boy hides his love of dancing after his friends laugh, then performs at a talent show and learns to dance for himself.",
      "refs": [
        "Thirty Short Stories — Story 10",
        "Reading practice"
      ],
      "notes": [
        "{{xoru na}} marks the start of an action: {{te xoru na dudanse}} 'he starts to dance'.",
        "{{denmaner hu}} introduces a manner clause: {{te danse denmaner hu te le nilwatu fale to}}."
      ],
      "examples": [
        [
          "Ete fikir ki to sen bobo ji nensuprem.",
          "They think it is silly and not cool."
        ],
        [
          "Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to.",
          "He realizes that what he loves is special because it is his, not because others like it."
        ]
      ],
      "story": [
        "In lil deha, hay nini har name Sam.",
        "Te lubi na danse.",
        "Moy din, xafe eskol, Sam danse in sesu kamer.",
        "Musika pulgi sesu tutum yon hoxya.",
        "Un din, Sam ore sesu dostetim fe na pala.",
        "Ete haha tem danse.",
        "Ete fikir ki to sen bobo ji nensuprem.",
        "Sam ganjon hazuni ji konhwokudo.",
        "Te xoru na jixivole kama te ingay na esto na dudanse.",
        "Jaxali din, Sam no danse.",
        "Tesu kamer sen sotikal.",
        "Tesu tutum ganjon wazenpul.",
        "Te walaganjon hoxya of danse, mas te memori haha de sesu doste.",
        "Fe xanidin, hay talentoxow in eskol.",
        "Sam idi cel na oko.",
        "Multi estudiyen onexa.",
        "Ete lala, ete soti musikatul, ji ete hata loga humorxey.",
        "Moyte nun diskonegi to hu ete lubi da.",
        "Durki te oko, Sam ganjon atexmon in se.",
        "Te vole na danse.",
        "Te vole na onexa tas moyte hoxya hu te ganjon da denwatu hu te harka fol musika.",
        "Te jixi ki tesu doste ible no aham, mas to no haji sen muhim.",
        "Sam idi cel ruke-sahnidom ji te baxeskri se kom finminutoli rolyen.",
        "Tesu name bevoka, ji te kadam cel sahnidom.",
        "Musika xoru, ji Sam danse.",
        "Te danse denmaner hu te le nilwatu fale to fe leya, yon sesu total tutum.",
        "Juitim hura sotiday.",
        "Ete lubi tesu onexa.",
        "Sam ganjon fahuri.",
        "Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to.",
        "Xorfe den din, Sam nilwatu esto na dudanse.",
        "Te danse no tas alo ete, mas tas se."
      ],
      "exercises": [
        {
          "id": "read-s10-bursolo-danseyen-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Sam and his dancing in {{Bursolo danseyen}}?",
          "passage": "In lil deha, hay nini har name Sam. Te lubi na danse. Moy din, xafe eskol, Sam danse in sesu kamer.",
          "options": [
            "Every day, after school, Sam dances in his room.",
            "They laugh about dancing.",
            "He starts to wonder if he should stop dancing.",
            "He misses the joy of dancing, but he remembers his friends' laughter.",
            "As he watches, Sam feels a spark inside him."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy din, xafe eskol, Sam danse in sesu kamer.}} — 'Every day, after school, Sam dances in his room.'"
        },
        {
          "id": "read-s10-bursolo-danseyen-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Sam's friends think in {{Bursolo danseyen}}?",
          "passage": "Un din, Sam ore sesu dostetim fe na pala. Ete haha tem danse. Ete fikir ki to sen bobo ji nensuprem.",
          "options": [
            "They think it is silly and not cool.",
            "Every day, after school, Sam dances in his room.",
            "The next day, Sam does not dance.",
            "On Saturday, there is a talent show at the school.",
            "He wants to dance."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete fikir ki to sen bobo ji nensuprem.}} — 'They think it is silly and not cool.'"
        },
        {
          "id": "read-s10-bursolo-danseyen-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the school talent show in {{Bursolo danseyen}}?",
          "passage": "Sam idi cel na oko. Multi estudiyen onexa. Ete lala, ete soti musikatul, ji ete hata loga humorxey.",
          "options": [
            "They sing, play instruments, and even tell jokes.",
            "His room is quiet.",
            "He misses the joy of dancing, but he remembers his friends' laughter.",
            "Everyone is sharing what they love.",
            "He knows his friends might not understand, but it does not matter anymore."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete lala, ete soti musikatul, ji ete hata loga humorxey.}} — 'They sing, play instruments, and even tell jokes.'"
        },
        {
          "id": "read-s10-bursolo-danseyen-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Sam changes in {{Bursolo danseyen}}?",
          "passage": "Sam ganjon fahuri. Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to. Xorfe den din, Sam nilwatu esto na dudanse.",
          "options": [
            "He realizes that what he loves is special because it is his, not because others like it.",
            "He wants to show everyone the joy he feels when he moves to the music.",
            "His name is called, and he steps onto the stage.",
            "He dances like never before, with all his heart.",
            "He dances not for others, but for himself."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to.}} — 'He realizes that what he loves is special because it is his, not because others like it.'"
        },
        {
          "id": "read-s10-bursolo-danseyen-5",
          "type": "mcq",
          "prompt": "In {{Bursolo danseyen}}, what does {{konhwokudo}} mean?",
          "options": [
            "confused",
            "proud",
            "excited",
            "heavy",
            "quiet"
          ],
          "correct": 0,
          "explanation": "{{konhwokudo}} means 'confused'. The story says {{Sam ganjon hazuni ji konhwokudo.}} — 'Sam feels sad and confused.'",
          "passage": null
        },
        {
          "id": "read-s10-bursolo-danseyen-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te xoru na jixivole kama te ingay na esto na dudanse.}}",
          "answer": "He starts to wonder if he should stop dancing.",
          "accept": [],
          "explanation": "The sentence reads {{Te xoru na jixivole kama te ingay na esto na dudanse.}} — 'He starts to wonder if he should stop dancing.' {{jixivole}} is 'wonder'; {{ingay na esto}} is 'should stop'."
        },
        {
          "id": "read-s10-bursolo-danseyen-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te danse denmaner hu te le nilwatu fale to fe leya, yon sesu total tutum.}}",
          "answer": "He dances like never before, with all his heart.",
          "accept": [],
          "explanation": "The sentence reads {{Te danse denmaner hu te le nilwatu fale to fe leya, yon sesu total tutum.}} — 'He dances like never before, with all his heart.' {{denmaner hu}} is 'in the way that'; {{yon total tutum}} is 'with all his heart'."
        },
        {
          "id": "read-s10-bursolo-danseyen-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He realizes that what he loves is special because it is his, not because others like it.",
          "answer": "Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to.",
          "accept": [],
          "explanation": "The sentence reads {{Te xoraham ki to hu te lubi da sen espesyal koski to sen tesu to, no koski alo ete suki to.}} — 'He realizes that what he loves is special because it is his, not because others like it.' {{espesyal}} means 'special'; {{koski}} is 'because'."
        },
        {
          "id": "read-s10-bursolo-danseyen-9",
          "type": "fill",
          "prompt": "Moy din, ___ eskol, Sam danse in sesu kamer.",
          "gloss": "Every day, after school, Sam dances in his room.",
          "blanks": [
            {
              "answer": "xafe",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{xafe}}. {{xafe}} means 'after'."
        },
        {
          "id": "read-s10-bursolo-danseyen-10",
          "type": "fill",
          "prompt": "Te jixi ki tesu doste ___ no aham, mas to no haji sen ___.",
          "gloss": "He knows his friends might not understand, but it does not matter anymore.",
          "blanks": [
            {
              "answer": "ible",
              "accept": []
            },
            {
              "answer": "muhim",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{ible}}, {{muhim}}. {{ible}} is 'maybe'; {{muhim}} is 'important'."
        }
      ]
    },
    {
      "id": "read-s05-baytu-fe-multi-kamer",
      "area": "reading",
      "title": "Baytu fe multi kamer — The House of Many Rooms",
      "blurb": "Every room in a little village house has its own magic, and the house waits to share its secrets with anyone who needs them.",
      "refs": [
        "Thirty Short Stories — Story 5",
        "Reading practice"
      ],
      "notes": [
        "Relative clauses with {{hu in da}} and {{hu da}} identify the rooms and the people: {{familkamer hu in da kusen …}}.",
        "{{eger …}} introduces a condition, and the main clause follows without a special marker: {{eger bante ganjon hazuni, kusen sencu blue}}."
      ],
      "examples": [
        [
          "Ban mara, in xantipul deha, hay lil baytu hu da sen alopul nenkom moy alo baytu.",
          "Once upon a time, in a quiet village, there stood a little house that was different from all the others."
        ],
        [
          "Moy kamer in baytu pregi hoxya ji wao tas moyte hu da inkadam.",
          "Each room in the house brought joy and wonder to those who entered."
        ]
      ],
      "story": [
        "Ban mara, in xantipul deha, hay lil baytu hu da sen alopul nenkom moy alo baytu.",
        "Moy kamer in baytu hare sesu suli magikali siri.",
        "In kokikamer, kaxoke ji forke danse denwatu hu nilte oko.",
        "Oto toka ji cundotu cel na krea musika hu sol baytu abil na ore da.",
        "Lama boyletul fale plu melodi hu da kosa ki cayfenjan hox rota.",
        "Jaxali, hay familkamer hu in da kusen per sofa pimpan alocu fe kolor.",
        "Eger bante ganjon hazuni, kusen sencu blue.",
        "Eger te sen hox, oto brila yon luminpul jalo ji roso kolor.",
        "Hin kamer jixi ku kemaner na hoxgi he bante hu da inkadam.",
        "Banyokamer sen maxim magikali to of moy kamer.",
        "Ayna per divar abil na pala.",
        "To gibe sofipul nasiha ji to moywatu jixi na loga nasibune xey.",
        "To loga hikaye fe teli dexa ji to alim darsu tem lutuf ji yunki.",
        "Fe supracengu, hay somnokamer hu in da janela onexa alo sahni fe moyun din.",
        "Un din, to ible onexa solapul sahel, ji jaxali din, talujipul jabalkapi.",
        "To sen denpul kom na hare neo aventur moywatu hu yu oko hoy exya.",
        "In sakfukamer, lama yuxitul hifazido denloka no sol harkakal leta.",
        "Fe noce, oto sencu jiwane.",
        "Oto yuxi ji soho loga tas se hikaye tem watu feki oto le belubi nini, hu da nun sen baligu.",
        "Moy kamer in baytu pregi hoxya ji wao tas moyte hu da inkadam.",
        "Hin lil baytu in deha le nilwatu sen sol baytu; to sen magikapul ogar hu da intizar na diskonegi sesu siri tas he bante hu da haja oto."
      ],
      "exercises": [
        {
          "id": "read-s05-baytu-fe-multi-kamer-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the little house in the village in {{Baytu fe multi kamer}}?",
          "passage": "Ban mara, in xantipul deha, hay lil baytu hu da sen alopul nenkom moy alo baytu. Moy kamer in baytu hare sesu suli magikali siri.",
          "options": [
            "Once upon a time, in a quiet village, there stood a little house that was different from all the others.",
            "The old kettle would whistle tunes that made the teacups spin joyfully around.",
            "This room knew how to cheer up anyone who walked in.",
            "It told stories of faraway lands and taught lessons about kindness and courage.",
            "At night, they came alive."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ban mara, in xantipul deha, hay lil baytu hu da sen alopul nenkom moy alo baytu.}} — 'Once upon a time, in a quiet village, there stood a little house that was different from all the others.'"
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the kitchen's music in {{Baytu fe multi kamer}}?",
          "passage": "In kokikamer, kaxoke ji forke danse denwatu hu nilte oko. Oto toka ji cundotu cel na krea musika hu sol baytu abil na ore da. Lama boyletul fale plu melodi hu da kosa ki cayfenjan hox rota.",
          "options": [
            "The old kettle would whistle tunes that made the teacups spin joyfully around.",
            "Each room in the house had its own magical secret.",
            "If someone felt sad, the cushions turned blue.",
            "The mirror on the wall could talk.",
            "It was like having a new adventure every time you looked outside."
          ],
          "correct": 0,
          "explanation": "The passage says {{Lama boyletul fale plu melodi hu da kosa ki cayfenjan hox rota.}} — 'The old kettle would whistle tunes that made the teacups spin joyfully around.'"
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the living room cushions in {{Baytu fe multi kamer}}?",
          "passage": "Jaxali, hay familkamer hu in da kusen per sofa pimpan alocu fe kolor. Eger bante ganjon hazuni, kusen sencu blue. Eger te sen hox, oto brila yon luminpul jalo ji roso kolor.",
          "options": [
            "If someone felt sad, the cushions turned blue.",
            "They tapped and clinked to make music that only the house could hear.",
            "The bathroom was the most magical of all.",
            "Upstairs, there was a bedroom where the window showed different views every day.",
            "They played games and told each other stories of the days they were loved by children now grown."
          ],
          "correct": 0,
          "explanation": "The passage says {{Eger bante ganjon hazuni, kusen sencu blue.}} — 'If someone felt sad, the cushions turned blue.'"
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what the house really is in {{Baytu fe multi kamer}}?",
          "passage": "Moy kamer in baytu pregi hoxya ji wao tas moyte hu da inkadam. Hin lil baytu in deha le nilwatu sen sol baytu; to sen magikapul ogar hu da intizar na diskonegi sesu siri tas he bante hu da haja oto.",
          "options": [
            "This little house in the village was never just a house; it was a home filled with magic, waiting to share its secrets with anyone who needed them.",
            "If they are happy, they sparkled with bright yellows and reds.",
            "It gave wise advice and always knew the right thing to say.",
            "One day it might display a sunny beach, and the next, a snowy mountain peak.",
            "At night, they came alive."
          ],
          "correct": 0,
          "explanation": "The passage says {{Hin lil baytu in deha le nilwatu sen sol baytu; to sen magikapul ogar hu da intizar na diskonegi sesu siri tas he bante hu da haja oto.}} — 'This little house in the village was never just a house; it was a home filled with magic, waiting to share its secrets with anyone who needed them.'"
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-5",
          "type": "mcq",
          "prompt": "In {{Baytu fe multi kamer}}, what does {{nasiha}} mean?",
          "options": [
            "advice",
            "story",
            "secret",
            "lesson",
            "music"
          ],
          "correct": 0,
          "explanation": "{{nasiha}} means 'advice'. The story says {{To gibe sofipul nasiha ji to moywatu jixi na loga nasibune xey.}} — 'It gave wise advice and always knew the right thing to say.'",
          "passage": null
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Hin kamer jixi ku kemaner na hoxgi he bante hu da inkadam.}}",
          "answer": "This room knew how to cheer up anyone who walked in.",
          "accept": [],
          "explanation": "The sentence reads {{Hin kamer jixi ku kemaner na hoxgi he bante hu da inkadam.}} — 'This room knew how to cheer up anyone who walked in.' {{hoxgi}} is 'cheer up'; {{inkadam}} is 'enter'."
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{To sen denpul kom na hare neo aventur moywatu hu yu oko hoy exya.}}",
          "answer": "It was like having a new adventure every time you looked outside.",
          "accept": [],
          "explanation": "The sentence reads {{To sen denpul kom na hare neo aventur moywatu hu yu oko hoy exya.}} — 'It was like having a new adventure every time you looked outside.' {{denpul kom}} is 'like'; {{hoy exya}} is 'outside'."
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Each room in the house brought joy and wonder to those who entered.",
          "answer": "Moy kamer in baytu pregi hoxya ji wao tas moyte hu da inkadam.",
          "accept": [],
          "explanation": "The sentence reads {{Moy kamer in baytu pregi hoxya ji wao tas moyte hu da inkadam.}} — 'Each room in the house brought joy and wonder to those who entered.' {{pregi}} is 'bring'; {{wao}} is 'wonder'."
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-9",
          "type": "fill",
          "prompt": "Eger bante ganjon ___, kusen sencu blue.",
          "gloss": "If someone felt sad, the cushions turned blue.",
          "blanks": [
            {
              "answer": "hazuni",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{hazuni}}. {{hazuni}} means 'sad'."
        },
        {
          "id": "read-s05-baytu-fe-multi-kamer-10",
          "type": "fill",
          "prompt": "Oto yuxi ji soho loga tas se hikaye tem watu ___ oto le ___ nini, hu da nun sen baligu.",
          "gloss": "They played games and told each other stories of the days they were loved by children now grown.",
          "blanks": [
            {
              "answer": "feki",
              "accept": []
            },
            {
              "answer": "belubi",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{feki}}, {{belubi}}. {{feki}} introduces an appositive clause specifying {{watu}}; {{belubi}} is the passive 'were loved' (followed directly by its agent {{nini}})."
        }
      ]
    },
    {
      "id": "read-s24-dragon",
      "area": "reading",
      "title": "Dragon hu da no abil na exhawa atex — The Dragon Who Could Not Breathe Fire",
      "blurb": "A dragon who cannot breathe fire is mocked until his water breath saves the forest, and he learns that being different is useful.",
      "refs": [
        "Thirty Short Stories — Story 24",
        "Reading practice"
      ],
      "notes": [
        "{{no abil na}} + verb expresses inability, and {{hinto sengi}} introduces a result: {{Hinto sengi Drako hazuni}}.",
        "The infinitive phrase {{na sen alopul}} acts as a subject naming a state: {{Na sen alopul no sen bur}} 'being different is not bad'."
      ],
      "examples": [
        [
          "Te no abil na exhawa atex.",
          "He cannot breathe fire."
        ],
        [
          "Na sen alopul no sen bur.",
          "Being different is not bad."
        ]
      ],
      "story": [
        "In xantipul drevogeo te jiwa, dragon har name Drako.",
        "Drako sen alopul fe moy alo dragon.",
        "Te no abil na exhawa atex.",
        "Hinto sengi Drako daymo hazuni.",
        "Te multi juhudi fe moy din, mas sol sui excu of tesu munte.",
        "Alo dragon coxo te.",
        "Ete namegi te \"Suidragon.\"",
        "Drako ganjon bursolo.",
        "Te sidecu jali fe hosu ji te oko sesu aynaya.",
        "\"Mi no abil na exhawa atex kom alo ete keseba?\" te jixivole.",
        "Un din, durki Drako sen jali fe hosu, te ore day bursoti.",
        "Te oko hoy super ji te oko dudan.",
        "Drevogeo atex!",
        "Alo dragon sen teli.",
        "Ete no abil na sahay.",
        "Drako fobi, mas te jixi ki te musi na fale banto.",
        "Te fley cel atexne drevogeo.",
        "Te buka sesu munte ji te esprey sui cel atexxeto.",
        "Atex xoru na lilcu.",
        "Drako fley fronpul ji rupul, fe na preporta sui cel atex.",
        "Hanman, atexxeto awcu.",
        "Hewan exidi sangudom.",
        "Ete afarin Drako.",
        "\"Yu le juyuen imi!\" ete loga.",
        "Drako tabasum fe unyum mara xafe lungo watu.",
        "Alo dragon ruata ji ete oko to hu Drako le fale da.",
        "Ete no haji coxo te.",
        "Drako xoraham muhim banto.",
        "Na sen alopul no sen bur.",
        "Tesu sui-exhawa sen espesyal ji faydapul.",
        "Xorfe den din, Drako sen fahuri tem se.",
        "Te sahay drevogeo na resta anjen.",
        "Te xwexi ki moyun te sen solunpul, ji na sen solunpul sen faydapul."
      ],
      "exercises": [
        {
          "id": "read-s24-dragon-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Drako's difference in {{Dragon hu da no abil na exhawa atex}}?",
          "passage": "In xantipul drevogeo te jiwa, dragon har name Drako. Drako sen alopul fe moy alo dragon. Te no abil na exhawa atex.",
          "options": [
            "He cannot breathe fire.",
            "The other dragons laugh at him.",
            "One day, while Drako is by the lake, he hears a loud noise.",
            "The other dragons are far away.",
            "Drako flies back and forth, bringing water to the fire."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te no abil na exhawa atex.}} — 'He cannot breathe fire.'"
        },
        {
          "id": "read-s24-dragon-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the fire in the forest in {{Dragon hu da no abil na exhawa atex}}?",
          "passage": "Un din, durki Drako sen jali fe hosu, te ore day bursoti. Te oko hoy super ji te oko dudan. Drevogeo atex!",
          "options": [
            "The forest is on fire!",
            "He tries hard every day, but only water comes out of his mouth.",
            "He sits by the lake and looks at his reflection.",
            "Drako feels scared but knows he must do something.",
            "The animals come out of hiding."
          ],
          "correct": 0,
          "explanation": "The passage says {{Drevogeo atex!}} — 'The forest is on fire!'"
        },
        {
          "id": "read-s24-dragon-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Drako fighting the fire in {{Dragon hu da no abil na exhawa atex}}?",
          "passage": "Te fley cel atexne drevogeo. Te buka sesu munte ji te esprey sui cel atexxeto. Atex xoru na lilcu.",
          "options": [
            "He opens his mouth and sprays water on the flames.",
            "He looks up and sees smoke.",
            "The other dragons are far away.",
            "Slowly, the flames disappear.",
            "The other dragons return and see what Drako has done."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te buka sesu munte ji te esprey sui cel atexxeto.}} — 'He opens his mouth and sprays water on the flames.'"
        },
        {
          "id": "read-s24-dragon-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Drako realizes in {{Dragon hu da no abil na exhawa atex}}?",
          "passage": "Drako xoraham muhim banto. Na sen alopul no sen bur. Tesu sui-exhawa sen espesyal ji faydapul.",
          "options": [
            "Being different is not bad.",
            "They cannot help.",
            "They cheer for Drako.",
            "They no longer laugh at him.",
            "He helps keep the forest safe."
          ],
          "correct": 0,
          "explanation": "The passage says {{Na sen alopul no sen bur.}} — 'Being different is not bad.'"
        },
        {
          "id": "read-s24-dragon-5",
          "type": "mcq",
          "prompt": "In {{Dragon hu da no abil na exhawa atex}}, what does {{exhawa}} mean?",
          "options": [
            "to breathe",
            "to fly",
            "to spray",
            "to burn",
            "to hide"
          ],
          "correct": 0,
          "explanation": "{{exhawa}} literally means 'to blow out air, exhale' (used in {{exhawa atex}} 'to breathe fire'). The story says {{Te no abil na exhawa atex.}} — 'He cannot breathe fire.'",
          "passage": null
        },
        {
          "id": "read-s24-dragon-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te sidecu jali fe hosu ji te oko sesu aynaya.}}",
          "answer": "He sits by the lake and looks at his reflection.",
          "accept": [],
          "explanation": "The sentence reads {{Te sidecu jali fe hosu ji te oko sesu aynaya.}} — 'He sits by the lake and looks at his reflection.' {{sidecu}} is 'sit down'; {{aynaya}} is 'reflection'."
        },
        {
          "id": "read-s24-dragon-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Drako fley fronpul ji rupul, fe na preporta sui cel atex.}}",
          "answer": "Drako flies back and forth, bringing water to the fire.",
          "accept": [],
          "explanation": "The sentence reads {{Drako fley fronpul ji rupul, fe na preporta sui cel atex.}} — 'Drako flies back and forth, bringing water to the fire.' {{fronpul ji rupul}} is 'back and forth'; {{preporta}} is 'bring'."
        },
        {
          "id": "read-s24-dragon-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: From that day on, Drako is proud of who he is.",
          "answer": "Xorfe den din, Drako sen fahuri tem se.",
          "accept": [],
          "explanation": "The sentence reads {{Xorfe den din, Drako sen fahuri tem se.}} — 'From that day on, Drako is proud of who he is.' {{xorfe}} means 'from, since'; {{fahuri tem se}} is 'proud of himself'."
        },
        {
          "id": "read-s24-dragon-9",
          "type": "fill",
          "prompt": "Te no abil na ___ atex.",
          "gloss": "He cannot breathe fire.",
          "blanks": [
            {
              "answer": "exhawa",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{exhawa}}. {{exhawa atex}} is 'breathe fire'."
        },
        {
          "id": "read-s24-dragon-10",
          "type": "fill",
          "prompt": "Atex xoru na ___.",
          "gloss": "The fire starts to die down.",
          "blanks": [
            {
              "answer": "lilcu",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{lilcu}}. {{lilcu}} means 'die down'."
        }
      ]
    },
    {
      "id": "read-s29-day-problema",
      "area": "reading",
      "title": "Day problema — A Big Problem",
      "blurb": "A bear too big for his favorite restaurant tries one diet after another, hides in a cave, and finally discovers what really happened.",
      "refs": [
        "Thirty Short Stories — Story 29",
        "Reading practice"
      ],
      "notes": [
        "{{eger … xa}} forms a real condition: {{Eger mi yam … mi xa sencu maxmo dambo}}.",
        "{{hata maxmo}} means 'even more': {{Mas Big sencu hata maxmo day}}."
      ],
      "examples": [
        [
          "Fe fato, te sen maxim day baru hu da sonzay.",
          "Actually, he is the biggest bear that exists."
        ],
        [
          "Mas Big sencu hata maxmo day!",
          "But Big grows even bigger!"
        ]
      ],
      "story": [
        "Big sen daymo day baru.",
        "Fe fato, te sen maxim day baru hu da sonzay.",
        "Big no sen tesu real name.",
        "Tesu real name sen Alfonso.",
        "Mas moyte namegi te Big, ji moyte kone te kom Big.",
        "Insan nadir oko Big koski te le sencu daydenmo day ki te eskaso abil na pasa pas dwer.",
        "Dento sen day problema, koski Big no haji abil na visita sesu preferido restoran.",
        "Fe folo, Big karar na sencu minmo day.",
        "Te vole na xoru dyeta!",
        "In teve, Big oko multi reklama.",
        "Te fikir, \"Eger mi yam den yamxey har min sukeri ji min yow, mi xa sencu maxmo dambo!\"",
        "Fe folo, fe tayti fe normali cipsu, Big kari \"wazenlil\" cipsu.",
        "Oto bedeliver cel tesu ogar.",
        "Dur un total mesi, Big yam sol wazenlil yamxey.",
        "Mas Big sencu hata maxmo day!",
        "\"To no funsyon!\"",
        "Fe folo, Big xerca aloto na yam.",
        "\"Ible, to sen yozay de karbonhidrato!\" Big fikir xafe na oko alo reklama tem karbonhidrato.",
        "Fe folo, Big xoru “keton”-dyeta ji te kari multi “keton”-tadikudo yamxey.",
        "Un mesi pasa.",
        "Big sen hata maxmo day.",
        "Eger tesu dayrapul muka sen candru, tesu fubu ger sen planeta.",
        "\"Mi no aham. Wal jui tem ku mi yam keto, mi haji sencu maxmo day!\"",
        "Voka de Big sotikalcu kos cibo in tesu gawlu.",
        "Fe hin fase, te fikir ki tesu jiwa fe baru sen tahamulnenible.",
        "\"Mi xa sol sangu in gufa, teli of sosyaltim.\"",
        "Ji Big fale preciso dento.",
        "Un total mosem pasa.",
        "Big sencu daymo suikal ji te idi cel exya de gufa cel na ewreka bankwanti sui.",
        "Jali fe suibirke, te oko sesu aynaya per perya.",
        "\"Kam mi le sencu maxmo dambo?\"",
        "Bante oko Big.",
        "\"Wao, Big, yu le finili mosemsomno!\""
      ],
      "exercises": [
        {
          "id": "read-s29-day-problema-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Big the bear in {{Day problema}}?",
          "passage": "Big sen daymo day baru. Fe fato, te sen maxim day baru hu da sonzay. Big no sen tesu real name.",
          "options": [
            "Actually, he is the biggest bear that exists.",
            "People rarely see Big because he has grown so large he can hardly fit through the door.",
            "He wants to start a diet!",
            "They are delivered to his house.",
            "One month passes."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe fato, te sen maxim day baru hu da sonzay.}} — 'Actually, he is the biggest bear that exists.'"
        },
        {
          "id": "read-s29-day-problema-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Big's problem in {{Day problema}}?",
          "passage": "Insan nadir oko Big koski te le sencu daydenmo day ki te eskaso abil na pasa pas dwer. Dento sen day problema, koski Big no haji abil na visita sesu preferido restoran. Fe folo, Big karar na sencu minmo day.",
          "options": [
            "That's a big problem, because Big can't visit his favorite restaurant anymore.",
            "Big is not his real name.",
            "On television, Big sees many ads.",
            "For a whole month, Big eats only light food.",
            "Big is even bigger."
          ],
          "correct": 0,
          "explanation": "The passage says {{Dento sen day problema, koski Big no haji abil na visita sesu preferido restoran.}} — 'That's a big problem, because Big can't visit his favorite restaurant anymore.'"
        },
        {
          "id": "read-s29-day-problema-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the result of Big's first diet in {{Day problema}}?",
          "passage": "Dur un total mesi, Big yam sol wazenlil yamxey. Mas Big sencu hata maxmo day!",
          "options": [
            "But Big grows even bigger!",
            "But everyone calls him Big, and everyone knows him as Big.",
            "Big's voice is muffled by the fat in his throat.",
            "A full season passes.",
            "Big becomes very thirsty and goes outside the cave to find some water."
          ],
          "correct": 0,
          "explanation": "The passage says {{Mas Big sencu hata maxmo day!}} — 'But Big grows even bigger!'"
        },
        {
          "id": "read-s29-day-problema-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Big's decision to hide in {{Day problema}}?",
          "passage": "Fe hin fase, te fikir ki tesu jiwa fe baru sen tahamulnenible. \"Mi xa sol sangu in gufa, teli of sosyaltim.\" Ji Big fale preciso dento.",
          "options": [
            "And Big does just that.",
            "So, Big decided to become less big.",
            "For a whole month, Big eats only light food.",
            "If his round face were the moon, his belly would be a planet.",
            "A full season passes."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ji Big fale preciso dento.}} — 'And Big does just that.'"
        },
        {
          "id": "read-s29-day-problema-5",
          "type": "mcq",
          "prompt": "In {{Day problema}}, what does {{dyeta}} mean?",
          "options": [
            "diet",
            "food",
            "weight",
            "sugar",
            "restaurant"
          ],
          "correct": 0,
          "explanation": "{{dyeta}} means 'diet'. The story says {{Te vole na xoru dyeta!}} — 'He wants to start a diet!'",
          "passage": null
        },
        {
          "id": "read-s29-day-problema-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Dento sen day problema, koski Big no haji abil na visita sesu preferido restoran.}}",
          "answer": "That's a big problem, because Big can't visit his favorite restaurant anymore.",
          "accept": [],
          "explanation": "The sentence reads {{Dento sen day problema, koski Big no haji abil na visita sesu preferido restoran.}} — 'That's a big problem, because Big can't visit his favorite restaurant anymore.' {{no haji abil na}} is 'can no longer'; {{preferido}} is 'favorite'."
        },
        {
          "id": "read-s29-day-problema-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mas Big sencu hata maxmo day!}}",
          "answer": "But Big grows even bigger!",
          "accept": [],
          "explanation": "The sentence reads {{Mas Big sencu hata maxmo day!}} — 'But Big grows even bigger!' {{hata maxmo}} is 'even more'; {{day}} is 'big'."
        },
        {
          "id": "read-s29-day-problema-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: And Big does just that.",
          "answer": "Ji Big fale preciso dento.",
          "accept": [],
          "explanation": "The sentence reads {{Ji Big fale preciso dento.}} — 'And Big does just that.' {{preciso dento}} means 'just that'."
        },
        {
          "id": "read-s29-day-problema-9",
          "type": "fill",
          "prompt": "Fe folo, Big karar na sencu ___ day.",
          "gloss": "So, Big decided to become less big.",
          "blanks": [
            {
              "answer": "minmo",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{minmo}}. {{minmo}} is 'less'."
        },
        {
          "id": "read-s29-day-problema-10",
          "type": "fill",
          "prompt": "Mas Big sencu ___ ___ day!",
          "gloss": "But Big grows even bigger!",
          "blanks": [
            {
              "answer": "hata",
              "accept": []
            },
            {
              "answer": "maxmo",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{hata}}, {{maxmo}}. {{hata maxmo}} means 'even more'."
        }
      ]
    },
    {
      "id": "read-s09-tom-lubi-na-pala",
      "area": "reading",
      "title": "Tom lubi na pala — Tom Loves to Talk",
      "blurb": "A talkative squirrel loses his friends to his own opinions, then learns from a quiet old lady that listening brings people back.",
      "refs": [
        "Thirty Short Stories — Story 9",
        "Reading practice"
      ],
      "notes": [
        "{{max}} and {{maxmo}} mark degree: {{pala max}}, {{maxmo bon kom ijen}}.",
        "{{fe dumara}} means 'sometimes': {{fe dumara, sotikalya sen maxmo bon kom ijen}}."
      ],
      "examples": [
        [
          "Mas sidetul fe jowey de te sencu kal.",
          "But the seats around him become empty."
        ],
        [
          "Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen.",
          "Tom learns that sometimes, silence is better than an opinion."
        ]
      ],
      "story": [
        "Te pala fe sobayam, midiyam, ji axamyam.",
        "Te hare ijen tem moyto: yamxey, klima, kitabu, ji hata kolor.",
        "Insan duore koski Tom pala har sexinloy.",
        "Un din, Tom xorjui ban ajabu to.",
        "Tesu doste xoru na fatmin benge.",
        "Ete loga ki ete sen godomo ixgalupul cel na randevu te.",
        "Tom pala max cel na pulgi sotikalya.",
        "Te gibe max ijen.",
        "Mas sidetul fe jowey de te sencu kal.",
        "Tom ganjon hazuni.",
        "Te walaganjon sesu doste.",
        "Un axam, te side in parke, fe na oko alo ete hu da haha ji bla.",
        "Lao femixu side fe comen de te.",
        "Te yamgi piu, wal na loga he ban lexi.",
        "\"Yu sen daydenmo blakal keseba?\" Tom swal tas te.",
        "\"Mi suki na ore,\" te jawabu har tabasum.",
        "Tom kapi-siya mas te no aham.",
        "Te pala tem sesu problema.",
        "Te pala ji pala.",
        "Femixu sol ore.",
        "Finili, Tom esto.",
        "Te oko femixu.",
        "\"Insan suki na sen ton yu keseba?\" te swal.",
        "\"Mi duore,\" te loga ripul.",
        "\"Denwatu hu yu ore, yu xwexi.",
        "Denwatu hu yu min pala, insan max hikaye tem se.\"",
        "Tom fikir tem hinto.",
        "Jaxali din, te jaribi neo banto.",
        "Te randevu sesu doste ji te pala xosu.",
        "Te kapi-siya, tabasum, ji ore.",
        "Tesu doste max pala.",
        "Ete haha ji resta dur maxmo lungo watu.",
        "Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen.",
        "Hanman, tesu doste ruata.",
        "Tom haji hare ijen, mas fe nunya, te dishadya aloto: sesu watu cel na ore."
      ],
      "exercises": [
        {
          "id": "read-s09-tom-lubi-na-pala-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Tom's constant talking in {{Tom lubi na pala}}?",
          "passage": "Te pala fe sobayam, midiyam, ji axamyam. Te hare ijen tem moyto: yamxey, klima, kitabu, ji hata kolor.",
          "options": [
            "He has an opinion about everything: food, weather, books, and even colors.",
            "They are too busy to meet him, they say.",
            "But the seats around him become empty.",
            "An old lady sits beside him.",
            "The lady just listens."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te hare ijen tem moyto: yamxey, klima, kitabu, ji hata kolor.}} — 'He has an opinion about everything: food, weather, books, and even colors.'"
        },
        {
          "id": "read-s09-tom-lubi-na-pala-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Tom's friends making excuses in {{Tom lubi na pala}}?",
          "passage": "Un din, Tom xorjui ban ajabu to. Tesu doste xoru na fatmin benge. Ete loga ki ete sen godomo ixgalupul cel na randevu te.",
          "options": [
            "His friends start making excuses.",
            "He has an opinion about everything: food, weather, books, and even colors.",
            "He gives more opinions.",
            "He misses his friends.",
            "Tom nods but doesn't understand."
          ],
          "correct": 0,
          "explanation": "The passage says {{Tesu doste xoru na fatmin benge.}} — 'His friends start making excuses.'"
        },
        {
          "id": "read-s09-tom-lubi-na-pala-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the old lady in the park in {{Tom lubi na pala}}?",
          "passage": "Un axam, te side in parke, fe na oko alo ete hu da haha ji bla. Lao femixu side fe comen de te. Te yamgi piu, wal na loga he ban lexi.",
          "options": [
            "She feeds the birds without a word.",
            "Tom talks more to fill the silence.",
            "He talks about his problem.",
            "He talks and talks.",
            "He looks at the lady."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te yamgi piu, wal na loga he ban lexi.}} — 'She feeds the birds without a word.'"
        },
        {
          "id": "read-s09-tom-lubi-na-pala-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Tom learns in {{Tom lubi na pala}}?",
          "passage": "Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen. Hanman, tesu doste ruata. Tom haji hare ijen, mas fe nunya, te dishadya aloto: sesu watu cel na ore.",
          "options": [
            "Tom learns that sometimes, silence is better than an opinion.",
            "He talks and talks.",
            "The next day, he tries something new.",
            "His friends talk more.",
            "They laugh and stay longer."
          ],
          "correct": 0,
          "explanation": "The passage says {{Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen.}} — 'Tom learns that sometimes, silence is better than an opinion.'"
        },
        {
          "id": "read-s09-tom-lubi-na-pala-5",
          "type": "mcq",
          "prompt": "In {{Tom lubi na pala}}, what does {{sotikalya}} mean?",
          "options": [
            "silence",
            "opinion",
            "excuse",
            "park",
            "story"
          ],
          "correct": 0,
          "explanation": "{{sotikalya}} means 'silence'. The story says {{Tom pala max cel na pulgi sotikalya.}} — 'Tom talks more to fill the silence.'",
          "passage": null
        },
        {
          "id": "read-s09-tom-lubi-na-pala-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te walaganjon sesu doste.}}",
          "answer": "He misses his friends.",
          "accept": [],
          "explanation": "The sentence reads {{Te walaganjon sesu doste.}} — 'He misses his friends.' {{walaganjon}} is 'miss (someone)'."
        },
        {
          "id": "read-s09-tom-lubi-na-pala-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te kapi-siya, tabasum, ji ore.}}",
          "answer": "He nods, smiles, and listens.",
          "accept": [],
          "explanation": "The sentence reads {{Te kapi-siya, tabasum, ji ore.}} — 'He nods, smiles, and listens.' {{kapi-siya}} is 'nod'; the three verbs share the subject Tom."
        },
        {
          "id": "read-s09-tom-lubi-na-pala-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Tom learns that sometimes, silence is better than an opinion.",
          "answer": "Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen.",
          "accept": [],
          "explanation": "The sentence reads {{Tom xwexi ki fe dumara, sotikalya sen maxmo bon kom ijen.}} — 'Tom learns that sometimes, silence is better than an opinion.' {{fe dumara}} is 'sometimes'; {{maxmo bon kom}} is 'better than'."
        },
        {
          "id": "read-s09-tom-lubi-na-pala-9",
          "type": "fill",
          "prompt": "Ete loga ki ete sen ___ ___ cel na randevu te.",
          "gloss": "They are too busy to meet him, they say.",
          "blanks": [
            {
              "answer": "godomo",
              "accept": []
            },
            {
              "answer": "ixgalupul",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{godomo}}, {{ixgalupul}}. {{godomo}} is 'too much'; {{ixgalupul}} is 'busy'."
        },
        {
          "id": "read-s09-tom-lubi-na-pala-10",
          "type": "fill",
          "prompt": "Tom haji hare ijen, mas fe nunya, te ___ aloto: sesu ___ cel na ore.",
          "gloss": "Tom still has opinions, but now, he shares something else: his time to listen.",
          "blanks": [
            {
              "answer": "dishadya",
              "accept": []
            },
            {
              "answer": "watu",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{dishadya}}, {{watu}}. {{dishadya}} is 'share'; {{watu}} is 'time'."
        }
      ]
    },
    {
      "id": "read-s28-jixifil-swini",
      "area": "reading",
      "title": "Jixifil swini — The Curious Pigs",
      "blurb": "Pigs in a battery farm hear rumors of cows, chickens, and green grass, and curiosity turns their pen into a place of dreams.",
      "refs": [
        "Thirty Short Stories — Story 28",
        "Reading practice"
      ],
      "notes": [
        "{{ku kam}} introduces an embedded yes/no question: {{Te jixivole ku kam to sen sati}}.",
        "The story quotes direct speech, but the reporting clauses stay outside the quotation marks."
      ],
      "examples": [
        [
          "Te xorjixi ki alo tipo fe hewan sonzay.",
          "He hears that other animals exist."
        ],
        [
          "Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala.",
          "Though they have never seen these things, the pigs keep hoping."
        ]
      ],
      "story": [
        "In day serye-nongyodom, hay swinilari.",
        "Ete ogar in lil kafas.",
        "Ete duoko sol insan ji alo swini.",
        "Un din, swini har name 1112 ore fumbun.",
        "Te xorjixi ki alo tipo fe hewan sonzay.",
        "Te jixivole ku kam to sen sati.",
        "1112 loga tas sesu doste, \"Kam uyu le ore? Hay hewan maxus insan ji swini.\"",
        "Tesu doste haha.",
        "\"Dento no abil na sen sati,\" ete loga.",
        "Mas 1112 sen jixifil.",
        "Te vole na max jixi.",
        "1112 pala tas swini namedo 0044.",
        "0044 sen sofipul.",
        "1112 swal tas te, \"0044, kam alo hewan sonzay?\"",
        "0044 hanman kapi-siya.",
        "\"Si, mi le ore hikaye. Hay mumu, kuku, ji hata meme. Ete ogar in alo nongyodom.\"",
        "Oko de 1112 max buka.",
        "\"Ete okocu kemaner?\" te swal.",
        "0044 tabasum.",
        "\"Mumu sen day har plu tyan. Kuku sen lil har yumawlari. Meme sen belopul har yanmo.\"",
        "1112 loga tas sesu doste dento hu 0044 le loga da.",
        "Fe nunya, pia ete sen jixifil.",
        "Ete xoru na swal maxpul swal.",
        "Un din, swini namedo 1368 swal, \"Kijawi sen keto?\"",
        "Moyete jixivole.",
        "Ete le nilwatu oko kolor kijawi.",
        "0044 xomin, \"Kijawi sen kolor de gras. To sen narem ji bardilil.\"",
        "Swini imaje hin kijawi gras.",
        "Ete roya na oko to fe ban din.",
        "Swini duregi na pala tem alo hewan ji tem kolor kijawi.",
        "Ete disgi fumbun.",
        "Nongyodom sencu loka fe roya ji jixifilya.",
        "Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala.",
        "Mas xafe bankwanti watu, swini xoru na fikir ki to sen sol komploto-teori.",
        "\"Eger to sen sati, swini ger ruata ji onexa jenmin. Imi, swini, sol hare godo imajeya,\" ete loga."
      ],
      "exercises": [
        {
          "id": "read-s28-jixifil-swini-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about life in the pig farm in {{Jixifil swini}}?",
          "passage": "In day serye-nongyodom, hay swinilari. Ete ogar in lil kafas. Ete duoko sol insan ji alo swini.",
          "options": [
            "They live in small pens.",
            "He hears that other animals exist.",
            "He wants to know more.",
            "0044 is wise.",
            "1112 tells his friends what 0044 said."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete ogar in lil kafas.}} — 'They live in small pens.'"
        },
        {
          "id": "read-s28-jixifil-swini-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the rumor about other animals in {{Jixifil swini}}?",
          "passage": "Un din, swini har name 1112 ore fumbun. Te xorjixi ki alo tipo fe hewan sonzay. Te jixivole ku kam to sen sati.",
          "options": [
            "He hears that other animals exist.",
            "They live in small pens.",
            "He wants to know more.",
            "1112's eyes widen.",
            "They start asking more questions."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te xorjixi ki alo tipo fe hewan sonzay.}} — 'He hears that other animals exist.'"
        },
        {
          "id": "read-s28-jixifil-swini-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about 0044's response in {{Jixifil swini}}?",
          "passage": "1112 swal tas te, \"0044, kam alo hewan sonzay?\" 0044 hanman kapi-siya.",
          "options": [
            "0044 nods slowly.",
            "He wonders if it is true.",
            "But 1112 is curious.",
            "0044 smiles.",
            "Now, they are curious too."
          ],
          "correct": 0,
          "explanation": "The passage says {{0044 hanman kapi-siya.}} — '0044 nods slowly.'"
        },
        {
          "id": "read-s28-jixifil-swini-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the farm's new mood in {{Jixifil swini}}?",
          "passage": "Nongyodom sencu loka fe roya ji jixifilya. Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala. Mas xafe bankwanti watu, swini xoru na fikir ki to sen sol komploto-teori.",
          "options": [
            "Though they have never seen these things, the pigs keep hoping.",
            "1112 tells his friends what 0044 said.",
            "They have never seen the color green.",
            "The pigs continue to talk about other animals and the color green.",
            "They spread the rumors."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala.}} — 'Though they have never seen these things, the pigs keep hoping.'"
        },
        {
          "id": "read-s28-jixifil-swini-5",
          "type": "mcq",
          "prompt": "In {{Jixifil swini}}, what does {{fumbun}} mean?",
          "options": [
            "rumor",
            "truth",
            "dream",
            "question",
            "story"
          ],
          "correct": 0,
          "explanation": "{{fumbun}} means 'rumor'. The story says {{Un din, swini har name 1112 ore fumbun.}} — 'One day, a pig named 1112 hears a rumor.'",
          "passage": null
        },
        {
          "id": "read-s28-jixifil-swini-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te jixivole ku kam to sen sati.}}",
          "answer": "He wonders if it is true.",
          "accept": [],
          "explanation": "The sentence reads {{Te jixivole ku kam to sen sati.}} — 'He wonders if it is true.' {{jixivole ku kam}} is 'wonder whether'."
        },
        {
          "id": "read-s28-jixifil-swini-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Swini imaje hin kijawi gras.}}",
          "answer": "The pigs imagine this green grass.",
          "accept": [],
          "explanation": "The sentence reads {{Swini imaje hin kijawi gras.}} — 'The pigs imagine this green grass.' {{imaje}} is 'imagine'; {{kijawi gras}} is 'green grass'."
        },
        {
          "id": "read-s28-jixifil-swini-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Though they have never seen these things, the pigs keep hoping.",
          "answer": "Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala.",
          "accept": [],
          "explanation": "The sentence reads {{Fe hataya ki ete le nilwatu oko hin plu xey, swini duregi na onxala.}} — 'Though they have never seen these things, the pigs keep hoping.' {{fe hataya ki}} is 'although'; {{onxala}} is 'hope'."
        },
        {
          "id": "read-s28-jixifil-swini-9",
          "type": "fill",
          "prompt": "Ete duoko ___ insan ji alo swini.",
          "gloss": "They only see humans and other pigs.",
          "blanks": [
            {
              "answer": "sol",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{sol}}. {{sol}} means 'only'."
        },
        {
          "id": "read-s28-jixifil-swini-10",
          "type": "fill",
          "prompt": "Ete le ___ oko kolor ___.",
          "gloss": "They have never seen the color green.",
          "blanks": [
            {
              "answer": "nilwatu",
              "accept": []
            },
            {
              "answer": "kijawi",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{nilwatu}}, {{kijawi}}. {{nilwatu}} is 'never'; {{kijawi}} is 'green'."
        }
      ]
    },
    {
      "id": "read-s30-na-seleti-keto",
      "area": "reading",
      "title": "Na seleti keto — What to Choose",
      "blurb": "A young man weighs five careers, sees the drawbacks of each, and wishes for a job that would not force him to choose.",
      "refs": [
        "Thirty Short Stories — Story 30",
        "Reading practice"
      ],
      "notes": [
        "{{na}} + verb turns the verb into a noun phrase: {{Na alim sen katina ergo}} 'teaching is hard work'.",
        "The careers are sequenced with {{unyum}}, {{jaxali}}, {{xafe dento}}, and {{fe fini}}."
      ],
      "examples": [
        [
          "Te jixivole ku te ingay na ergo fe ke ergoxey.",
          "He wonders which job he should do."
        ],
        [
          "Te jixi ki te musi na seleti.",
          "He knows he has to choose."
        ]
      ],
      "story": [
        "Olaf side fe mesa de kokikamer.",
        "Te jixivole ku te ingay na ergo fe ke ergoxey.",
        "Te oko hoy sesu lista fe ible seleti.",
        "Hay multi ergoxey na kolyo.",
        "Moyun to sen alopul.",
        "Moyun to teyan neo banto.",
        "Unyum, Olaf kolyo na sencu alimyen.",
        "Te suki na sahay aloete na xwexi.",
        "Te memori sesu preferido alimyen of eskol.",
        "Ete le sengi xwexi amusane.",
        "Mas te yolyu tem lungo ergowatu.",
        "Na alim sen katina ergo.",
        "Jaxali, Olaf kolyo na sencu medisyen.",
        "Te vole na sahay insan na resta seha.",
        "Te imaje se in sefide kotu, fe na kanho bemedisyen.",
        "Mas te fikir pia tem multi nyan fe estudi.",
        "Na sencu medisyen no sen asan.",
        "Xafe dento, Olaf kolyo na sencu eskriyen.",
        "Te lubi na hikaye.",
        "Na eskri izin te na yongu sesu imajeya.",
        "Mas te jixi ki to abil na sen bursolo ergoxey.",
        "Eskriyen pimpan ergo solo dur lungo watu.",
        "Olaf kolyo pia na sencu kokikef.",
        "Te suki na koki.",
        "Na krea xetocubon yam pregi hoxya tas te.",
        "Mas kokikamer sen bursotipul, estresne loka.",
        "Na sen kokikef no moywatu sen amusane.",
        "Fe fini, Olaf kolyo na sencu injeneriyen.",
        "Te suki na hala problema.",
        "Injeneriyen kosa ki xey maxmo bon funsyon.",
        "Mas te yolyu tem matemati ji syensi.",
        "Injeneri abil na sen daymo teknikali.",
        "Olaf amiku innafasu.",
        "Te jixi ki te musi na seleti.",
        "Mas te no suki dento.",
        "Te loga, \"Mi ingay na seleti ergoxey hu in da mi no musi na multi seleti.\""
      ],
      "exercises": [
        {
          "id": "read-s30-na-seleti-keto-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Olaf's list of jobs in {{Na seleti keto}}?",
          "passage": "Olaf side fe mesa de kokikamer. Te jixivole ku te ingay na ergo fe ke ergoxey. Te oko hoy sesu lista fe ible seleti.",
          "options": [
            "He wonders which job he should do.",
            "Each one is different.",
            "He remembers his favorite teachers from school.",
            "Next, Olaf thinks about being a doctor.",
            "He loves telling stories."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te jixivole ku te ingay na ergo fe ke ergoxey.}} — 'He wonders which job he should do.'"
        },
        {
          "id": "read-s30-na-seleti-keto-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Olaf considering teaching in {{Na seleti keto}}?",
          "passage": "Unyum, Olaf kolyo na sencu alimyen. Te suki na sahay aloete na xwexi. Te memori sesu preferido alimyen of eskol.",
          "options": [
            "He likes helping others learn.",
            "There are many jobs to consider.",
            "But he worries about the long hours.",
            "He imagines himself in a white coat, caring for patients.",
            "But he knows it can be a lonely job."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te suki na sahay aloete na xwexi.}} — 'He likes helping others learn.'"
        },
        {
          "id": "read-s30-na-seleti-keto-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Olaf considering medicine in {{Na seleti keto}}?",
          "passage": "Jaxali, Olaf kolyo na sencu medisyen. Te vole na sahay insan na resta seha. Te imaje se in sefide kotu, fe na kanho bemedisyen.",
          "options": [
            "He wants to help people stay healthy.",
            "They made learning fun.",
            "Becoming a doctor is not easy.",
            "Writing lets him use his imagination.",
            "He enjoys cooking."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te vole na sahay insan na resta seha.}} — 'He wants to help people stay healthy.'"
        },
        {
          "id": "read-s30-na-seleti-keto-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Olaf's final feeling in {{Na seleti keto}}?",
          "passage": "Olaf amiku innafasu. Te jixi ki te musi na seleti. Mas te no suki dento.",
          "options": [
            "He knows he has to choose.",
            "Writers often work alone for long hours.",
            "Being a chef is not always fun.",
            "Engineers make things work better.",
            "But he worries about the math and science."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te jixi ki te musi na seleti.}} — 'He knows he has to choose.'"
        },
        {
          "id": "read-s30-na-seleti-keto-5",
          "type": "mcq",
          "prompt": "In {{Na seleti keto}}, what does {{seleti}} mean?",
          "options": [
            "to choose",
            "to work",
            "to study",
            "to imagine",
            "to worry"
          ],
          "correct": 0,
          "explanation": "{{seleti}} means 'to choose'. The story says {{Te oko hoy sesu lista fe ible seleti.}} — 'He looks at his list of choices.'",
          "passage": null
        },
        {
          "id": "read-s30-na-seleti-keto-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Moyun to teyan neo banto.}}",
          "answer": "Each one offers something new.",
          "accept": [],
          "explanation": "The sentence reads {{Moyun to teyan neo banto.}} — 'Each one offers something new.' {{moyun to}} is 'each one'; {{teyan}} is 'offer'."
        },
        {
          "id": "read-s30-na-seleti-keto-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Mas te jixi ki to abil na sen bursolo ergoxey.}}",
          "answer": "But he knows it can be a lonely job.",
          "accept": [],
          "explanation": "The sentence reads {{Mas te jixi ki to abil na sen bursolo ergoxey.}} — 'But he knows it can be a lonely job.' {{bursolo ergoxey}} is 'a lonely job'."
        },
        {
          "id": "read-s30-na-seleti-keto-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He knows he has to choose.",
          "answer": "Te jixi ki te musi na seleti.",
          "accept": [],
          "explanation": "The sentence reads {{Te jixi ki te musi na seleti.}} — 'He knows he has to choose.' {{musi na}} is 'must'; {{seleti}} is 'choose'."
        },
        {
          "id": "read-s30-na-seleti-keto-9",
          "type": "fill",
          "prompt": "Te suki na ___ aloete na ___.",
          "gloss": "He likes helping others learn.",
          "blanks": [
            {
              "answer": "sahay",
              "accept": []
            },
            {
              "answer": "xwexi",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{sahay}}, {{xwexi}}. {{sahay}} is 'help'; {{xwexi}} is 'learn'."
        },
        {
          "id": "read-s30-na-seleti-keto-10",
          "type": "fill",
          "prompt": "Mas kokikamer sen ___, ___ loka.",
          "gloss": "But the kitchen is a busy, stressful place.",
          "blanks": [
            {
              "answer": "bursotipul",
              "accept": []
            },
            {
              "answer": "estresne",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{bursotipul}}, {{estresne}}. {{bursotipul}} literally means 'noisy' (rendering 'busy' here); {{estresne}} is 'stressful'."
        }
      ]
    },
    {
      "id": "read-s19-bursolo-yuxiyen",
      "area": "reading",
      "title": "Bursolo yuxiyen — The Lonely Gamer",
      "blurb": "A boy whose life revolves around video games loses his online friends when his parents set limits, then slowly finds balance offline.",
      "refs": [
        "Thirty Short Stories — Story 19",
        "Reading practice"
      ],
      "notes": [
        "{{xidu na}} marks an attempt: {{Johan xidu na pasa watu fe exya}} 'Johan tries to spend time outside'.",
        "{{minmo}} and {{maxmo}} track gradual change: {{lilmo maxmo bon}}, {{minmo muhim}}."
      ],
      "examples": [
        [
          "Ete awcudu komputer ji ete limite yuxiwatu de Johan cel un satu fe moyun din.",
          "They take away the computer and limit Johan's game time to one hour a day."
        ],
        [
          "Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto.",
          "Johan learns that balance is key, and life can be fun both online and offline."
        ]
      ],
      "story": [
        "Johan daysuki na yuxi videoyuxi.",
        "Fe moy din xafe eskol, Johan side fe fronta de komputer ji te yuxi dur plu satu.",
        "Johan hare multi netodoste.",
        "Ete tongo haha, bla ji yuxi.",
        "Atre de Johan no suki hinto.",
        "Ete oko ki Johan moywatu yuxi ji ki te nilwatu exidi.",
        "Ete loga, \"Johan, yu godo yuxi.\"",
        "\"Yu haja na esto.\"",
        "Atre de Johan karar na establi xucyofil regula.",
        "Ete awcudu komputer ji ete limite yuxiwatu de Johan cel un satu fe moyun din.",
        "Fe xoru, Johan sen gadibu.",
        "Johan walaganjon na yuxi ton doste.",
        "Hanman, netodoste de Johan esto na pala ton te.",
        "Ete ewreka alo person cel na tongo yuxi.",
        "Johan ganjon hazuni ji bursolo.",
        "Eskol sen katina, ji Johan hare nilte hu na pala ton da.",
        "Darsu-tonyen de Johan no hare sama interesxey.",
        "Midiyamwatu sen bursolo wal tesu netodoste.",
        "Atre de Johan xorjui alogi.",
        "Ete oko ki Johan sencu maxmo solo.",
        "Ete xidu na sahay yon na jeni neo falexey.",
        "Ete loga, \"Imi am idi cel parke.\"",
        "Ete jeni, \"Am membrocu in klubu of eskol.\"",
        "Mas Johan no ganjon joxu tem dento.",
        "Un din, patre de Johan sidecu ton te.",
        "Te loga, \"Mi jixi ki hinto sen katina.\"",
        "\"Imi vole ki yu hare egalwazen.\"",
        "\"Yuxi sen amusane, mas pia alo xey sen muhim.\"",
        "Johan kapi-siya.",
        "Hanman, Johan xidu na pasa watu fe exya ji na xorkone neo person.",
        "To no sen asan.",
        "Johan haji walaganjon sesu netodoste.",
        "Mas fe din xafe din, Johan xoru na ganjon lilmo maxmo bon.",
        "Te membrocu in basketoboltim ji te xorhare plu neo doste.",
        "Videoyuxi sencu minmo muhim, ji Johan xoru na befuraha alo xey.",
        "Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto."
      ],
      "exercises": [
        {
          "id": "read-s19-bursolo-yuxiyen-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Johan's gaming routine in {{Bursolo yuxiyen}}?",
          "passage": "Johan daysuki na yuxi videoyuxi. Fe moy din xafe eskol, Johan side fe fronta de komputer ji te yuxi dur plu satu. Johan hare multi netodoste.",
          "options": [
            "Every day after school, Johan sits in front of the computer and plays for hours.",
            "Johan's parents do not like this.",
            "Johan's parents decide to set strict rules.",
            "Johan misses playing with friends.",
            "Johan's parents notice the change."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe moy din xafe eskol, Johan side fe fronta de komputer ji te yuxi dur plu satu.}} — 'Every day after school, Johan sits in front of the computer and plays for hours.'"
        },
        {
          "id": "read-s19-bursolo-yuxiyen-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Johan's parents think in {{Bursolo yuxiyen}}?",
          "passage": "Atre de Johan no suki hinto. Ete oko ki Johan moywatu yuxi ji ki te nilwatu exidi. Ete loga, \"Johan, yu godo yuxi.\"",
          "options": [
            "They see Johan always playing and never going outside.",
            "Johan has many online friends.",
            "They take away the computer and limit Johan's game time to one hour a day.",
            "They find other people to play with.",
            "They try to help by suggesting new activities."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete oko ki Johan moywatu yuxi ji ki te nilwatu exidi.}} — 'They see Johan always playing and never going outside.'"
        },
        {
          "id": "read-s19-bursolo-yuxiyen-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the new rules in {{Bursolo yuxiyen}}?",
          "passage": "Atre de Johan karar na establi xucyofil regula. Ete awcudu komputer ji ete limite yuxiwatu de Johan cel un satu fe moyun din. Fe xoru, Johan sen gadibu.",
          "options": [
            "They take away the computer and limit Johan's game time to one hour a day.",
            "They laugh, chat, and play together.",
            "Slowly, Johan's online friends stop talking to him.",
            "Johan's classmates do not share the same interests.",
            "They see Johan becoming more isolated."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete awcudu komputer ji ete limite yuxiwatu de Johan cel un satu fe moyun din.}} — 'They take away the computer and limit Johan's game time to one hour a day.'"
        },
        {
          "id": "read-s19-bursolo-yuxiyen-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Johan learns in {{Bursolo yuxiyen}}?",
          "passage": "Te membrocu in basketoboltim ji te xorhare plu neo doste. Videoyuxi sencu minmo muhim, ji Johan xoru na befuraha alo xey. Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto.",
          "options": [
            "Johan learns that balance is key, and life can be fun both online and offline.",
            "But Johan does not feel excited about these things.",
            "It is not easy.",
            "Johan still misses his online friends.",
            "But day by day, Johan starts to feel a little better."
          ],
          "correct": 0,
          "explanation": "The passage says {{Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto.}} — 'Johan learns that balance is key, and life can be fun both online and offline.'"
        },
        {
          "id": "read-s19-bursolo-yuxiyen-5",
          "type": "mcq",
          "prompt": "In {{Bursolo yuxiyen}}, what does {{egalwazen}} mean?",
          "options": [
            "balance",
            "friendship",
            "school",
            "game",
            "rule"
          ],
          "correct": 0,
          "explanation": "{{egalwazen}} means 'balance'. The story says {{\"Imi vole ki yu hare egalwazen.\"}} — '\"We want you to have a balance.\"'",
          "passage": null
        },
        {
          "id": "read-s19-bursolo-yuxiyen-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Johan walaganjon na yuxi ton doste.}}",
          "answer": "Johan misses playing with friends.",
          "accept": [],
          "explanation": "The sentence reads {{Johan walaganjon na yuxi ton doste.}} — 'Johan misses playing with friends.' {{walaganjon}} is 'miss', followed by the infinitive complement {{na yuxi}}."
        },
        {
          "id": "read-s19-bursolo-yuxiyen-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Videoyuxi sencu minmo muhim, ji Johan xoru na befuraha alo xey.}}",
          "answer": "The games become less important, and Johan begins to enjoy other things.",
          "accept": [],
          "explanation": "The sentence reads {{Videoyuxi sencu minmo muhim, ji Johan xoru na befuraha alo xey.}} — 'The games become less important, and Johan begins to enjoy other things.' {{minmo muhim}} is 'less important'; {{befuraha}} is 'enjoy'."
        },
        {
          "id": "read-s19-bursolo-yuxiyen-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Johan learns that balance is key, and life can be fun both online and offline.",
          "answer": "Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto.",
          "accept": [],
          "explanation": "The sentence reads {{Johan xwexi ki egalwazen sen muhim, ji ki jiwa abil na sen amusane iji in neto ji ex neto.}} — 'Johan learns that balance is key, and life can be fun both online and offline.' {{iji … ji …}} is 'both … and …'."
        },
        {
          "id": "read-s19-bursolo-yuxiyen-9",
          "type": "fill",
          "prompt": "Ete ___ komputer ji ete ___ yuxiwatu de Johan cel un satu fe moyun din.",
          "gloss": "They take away the computer and limit Johan's game time to one hour a day.",
          "blanks": [
            {
              "answer": "awcudu",
              "accept": []
            },
            {
              "answer": "limite",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{awcudu}}, {{limite}}. {{awcudu}} is 'take away'; {{limite}} is 'limit'."
        },
        {
          "id": "read-s19-bursolo-yuxiyen-10",
          "type": "fill",
          "prompt": "Un din, patre de Johan ___ ton te.",
          "gloss": "One day, Johan's dad sits down with him.",
          "blanks": [
            {
              "answer": "sidecu",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{sidecu}}. {{sidecu}} means 'sit down'."
        }
      ]
    },
    {
      "id": "read-s17-wanjido-basa",
      "area": "reading",
      "title": "Wanjido basa — The Forgotten Language",
      "blurb": "A girl finds a book in a forgotten script, learns it from the village scholar, and brings the old language back to life.",
      "refs": [
        "Thirty Short Stories — Story 17",
        "Reading practice"
      ],
      "notes": [
        "{{te no esto}} means 'she does not give up'; {{esto}} can mean 'stop' or 'quit'.",
        "The potential adjective {{ahamible}} 'understandable' uses {{-ible}}, and {{linkudo}} 'connected' uses {{-do}}."
      ],
      "examples": [
        [
          "Oto sen in wanjido basa.",
          "They are in a forgotten language."
        ],
        [
          "Lama basa rujiwa.",
          "The old language comes alive again."
        ]
      ],
      "story": [
        "In lil deha, Ana ewreka lama kitabu.",
        "To sen gubarpul ji bangura.",
        "Lexi in to sen ajabu.",
        "Oto sen in wanjido basa.",
        "Ana vole na doxo kitabu.",
        "Te ganjon jixipeldo ji joxupul.",
        "Ana visita Senyor Ley, jixipulyen de deha.",
        "Te jixi multi basa.",
        "Senyor Ley oko kitabu.",
        "Te loga ki to sen in lama eskri-sistema.",
        "Xosu insan abil na doxo to fe nunya.",
        "Mas Senyor Ley swikara na sahay Ana.",
        "Ete randevu fe moy din xafe eskol.",
        "Unyum, Senyor Ley alim harufi tas Ana.",
        "Oto no sen sim kom he ban harufi hu te kone da.",
        "Bannumer harufi okocu kom hewan, aloete okocu kom planta.",
        "Ana abyasa na eskri oto.",
        "Te riloga soti de oto.",
        "To sen katina fe xoru, mas te no esto.",
        "Hanman, Ana xwexi na krea lexi.",
        "Te doxo jandan jumle.",
        "Kitabu xoru na sencu ahamible.",
        "To loga telileli hikaye de deha.",
        "Ana xwexi tem lama cwenton ji wanjido jaxne.",
        "Te ganjon linkudo tas sesu lefeatrelari.",
        "Un din, Ana doxo un total sayfa wal sahay.",
        "Te ganjon fahuri ji hox.",
        "Te xukra Senyor Ley kos tesu sabarya.",
        "Senyor Ley tabasum ji te loga ki dente sen bon estudiyen.",
        "Ana diskonegi plu hikaye ton sesu doste.",
        "Ete bewao.",
        "Ete peti ki te alim wanjido basa tas ete.",
        "Ana swikara.",
        "Te xoru lil darsulari.",
        "Max nini preata fe moyun safta.",
        "Lama basa rujiwa.",
        "Deha xormemori sesu leya."
      ],
      "exercises": [
        {
          "id": "read-s17-wanjido-basa-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Ana's old book in {{Wanjido basa}}?",
          "passage": "In lil deha, Ana ewreka lama kitabu. To sen gubarpul ji bangura. Lexi in to sen ajabu.",
          "options": [
            "The words inside are strange.",
            "Ana wants to read the book.",
            "He knows many languages.",
            "Few people can read it now.",
            "Some look like animals, others like plants."
          ],
          "correct": 0,
          "explanation": "The passage says {{Lexi in to sen ajabu.}} — 'The words inside are strange.'"
        },
        {
          "id": "read-s17-wanjido-basa-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Senyor Ley the scholar in {{Wanjido basa}}?",
          "passage": "Ana visita Senyor Ley, jixipulyen de deha. Te jixi multi basa. Senyor Ley oko kitabu.",
          "options": [
            "Ana visits Mr. Ley, the village scholar.",
            "The words inside are strange.",
            "He says it is in an ancient script.",
            "They meet every day after school.",
            "She repeats their sounds."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ana visita Senyor Ley, jixipulyen de deha.}} — 'Ana visits Mr. Ley, the village scholar.'"
        },
        {
          "id": "read-s17-wanjido-basa-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about learning the letters in {{Wanjido basa}}?",
          "passage": "Unyum, Senyor Ley alim harufi tas Ana. Oto no sen sim kom he ban harufi hu te kone da. Bannumer harufi okocu kom hewan, aloete okocu kom planta.",
          "options": [
            "Some look like animals, others like plants.",
            "They are in a forgotten language.",
            "Mr. Ley looks at the book.",
            "But Mr. Ley agrees to help Ana.",
            "It is hard at first, but she does not give up."
          ],
          "correct": 0,
          "explanation": "The passage says {{Bannumer harufi okocu kom hewan, aloete okocu kom planta.}} — 'Some look like animals, others like plants.'"
        },
        {
          "id": "read-s17-wanjido-basa-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the language coming back in {{Wanjido basa}}?",
          "passage": "Te xoru lil darsulari. Max nini preata fe moyun safta. Lama basa rujiwa.",
          "options": [
            "The old language comes alive again.",
            "She reads simple sentences.",
            "One day, Ana reads a whole page by herself.",
            "They are amazed.",
            "The village remembers its past."
          ],
          "correct": 0,
          "explanation": "The passage says {{Lama basa rujiwa.}} — 'The old language comes alive again.'"
        },
        {
          "id": "read-s17-wanjido-basa-5",
          "type": "mcq",
          "prompt": "In {{Wanjido basa}}, what does {{wanjido}} mean?",
          "options": [
            "forgotten",
            "ancient",
            "strange",
            "dusty",
            "fragile"
          ],
          "correct": 0,
          "explanation": "{{wanjido}} means 'forgotten'. The story says {{Oto sen in wanjido basa.}} — 'They are in a forgotten language.'",
          "passage": null
        },
        {
          "id": "read-s17-wanjido-basa-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Xosu insan abil na doxo to fe nunya.}}",
          "answer": "Few people can read it now.",
          "accept": [],
          "explanation": "The sentence reads {{Xosu insan abil na doxo to fe nunya.}} — 'Few people can read it now.' {{xosu}} is 'few'; {{fe nunya}} is 'now'."
        },
        {
          "id": "read-s17-wanjido-basa-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te ganjon linkudo tas sesu lefeatrelari.}}",
          "answer": "She feels connected to her ancestors.",
          "accept": [],
          "explanation": "The sentence reads {{Te ganjon linkudo tas sesu lefeatrelari.}} — 'She feels connected to her ancestors.' {{linkudo}} is 'connected'; {{lefeatrelari}} is 'ancestors'."
        },
        {
          "id": "read-s17-wanjido-basa-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The old language comes alive again.",
          "answer": "Lama basa rujiwa.",
          "accept": [],
          "explanation": "The sentence reads {{Lama basa rujiwa.}} — 'The old language comes alive again.' {{rujiwa}} is 'come alive again'."
        },
        {
          "id": "read-s17-wanjido-basa-9",
          "type": "fill",
          "prompt": "Lexi in to sen ___.",
          "gloss": "The words inside are strange.",
          "blanks": [
            {
              "answer": "ajabu",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{ajabu}}. {{ajabu}} means 'strange'."
        },
        {
          "id": "read-s17-wanjido-basa-10",
          "type": "fill",
          "prompt": "To sen ___ fe xoru, mas te no ___.",
          "gloss": "It is hard at first, but she does not give up.",
          "blanks": [
            {
              "answer": "katina",
              "accept": []
            },
            {
              "answer": "esto",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{katina}}, {{esto}}. {{katina}} is 'hard'; {{esto}} is 'give up/stop'."
        }
      ]
    },
    {
      "id": "read-s08-sonxido-tiketo",
      "area": "reading",
      "title": "Sonxido tiketo — The Lost Ticket",
      "blurb": "A girl loses her bus ticket in a crowded bus, remembers a stranger touching her bag, and recovers it through a lost-items app.",
      "refs": [
        "Thirty Short Stories — Story 8",
        "Reading practice"
      ],
      "notes": [
        "{{hisi ki}} reports a felt event: {{Ana hisi ki bante lamese tesu bao}}.",
        "{{ible}} marks a possibility: {{Ible, tiketo le exsokutu}} 'Maybe the ticket fell out'."
      ],
      "examples": [
        [
          "Ana hisi ki bante lamese tesu bao.",
          "Ana feels someone touch her bag."
        ],
        [
          "Lutufpul femixu le ewreka tiketo in bus.",
          "A kind woman has found the ticket on the bus."
        ]
      ],
      "story": [
        "Ana sen in bus.",
        "Te idi cel xahercentro.",
        "Te hare lil bao ji bus-tiketo.",
        "Ana plasi tiketo in sesu bao.",
        "Bus sen daymo pul.",
        "Insan sen moyloka.",
        "Ana estay koski hay nil ixgalukal sidetul.",
        "Te hanta lankan supra sesu kapi.",
        "Fe jaxali estodom, multi insan peridi bus.",
        "Manixu estay daymo ner fe Ana.",
        "Te loga, \"Asif, to sen daymo insanpul.\"",
        "Ana tabasum ji kapi-siya.",
        "Bus ripul harka.",
        "Ana hisi ki bante lamese tesu bao.",
        "Te oko mas te oko nil bur xey.",
        "Ana fikir tem sesu din.",
        "Te xa randevu sesu doste Sara.",
        "Ete vole na oko neo filme.",
        "Bus esto in xahercentro.",
        "Ana ofidi bus.",
        "Te xerca sesu tiketo cel na moni watu fe sesu rudao.",
        "Mas tiketo no sen denloka!",
        "Te xerca moyloka in sesu bao.",
        "No hay tiketo.",
        "Ana yolyu.",
        "Te haja tiketo cel na ruidi cel ogar.",
        "Te memori daymo insanpul bus ji manixu hu da le sen ner fe te.",
        "Ible, tiketo le exsokutu.",
        "Te no jixi ku na fale keto.",
        "Denwatu, Ana xorhare idey.",
        "Te exgi sesu telifon ji te yongu aplikaxey fe sonxido xey in bus.",
        "Te taypu, \"Sonxido bus-tiketo, dao de xahercentro.\"",
        "Xafe xosu minuto, bante jawabu.",
        "Lutufpul femixu le ewreka tiketo in bus.",
        "Ana randevu femixu in kafe.",
        "Femixu gibe tiketo tas te.",
        "Ana sen daymo hox ji te xukra femixu.",
        "Te xwexi na sen juipul tem tiketo jaxali mara."
      ],
      "exercises": [
        {
          "id": "read-s08-sonxido-tiketo-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Ana on the bus in {{Sonxido tiketo}}?",
          "passage": "Ana sen in bus. Te idi cel xahercentro. Te hare lil bao ji bus-tiketo.",
          "options": [
            "She has a small bag and a bus ticket.",
            "People are everywhere.",
            "A man stands very close to Ana.",
            "Ana feels someone touch her bag.",
            "Ana gets off the bus."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te hare lil bao ji bus-tiketo.}} — 'She has a small bag and a bus ticket.'"
        },
        {
          "id": "read-s08-sonxido-tiketo-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about someone touching Ana's bag in {{Sonxido tiketo}}?",
          "passage": "Ana hisi ki bante lamese tesu bao. Te oko mas te oko nil bur xey. Ana fikir tem sesu din.",
          "options": [
            "Ana feels someone touch her bag.",
            "The bus is very full.",
            "At the next stop, many people get on the bus.",
            "The bus moves again.",
            "They want to see a new movie."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ana hisi ki bante lamese tesu bao.}} — 'Ana feels someone touch her bag.'"
        },
        {
          "id": "read-s08-sonxido-tiketo-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the missing ticket in {{Sonxido tiketo}}?",
          "passage": "Te xerca sesu tiketo cel na moni watu fe sesu rudao. Mas tiketo no sen denloka! Te xerca moyloka in sesu bao.",
          "options": [
            "She looks everywhere in her bag.",
            "Ana stands because there are no free seats.",
            "Ana smiles and nods.",
            "She is going to meet her friend, Sara.",
            "Ana is worried."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te xerca moyloka in sesu bao.}} — 'She looks everywhere in her bag.'"
        },
        {
          "id": "read-s08-sonxido-tiketo-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Ana's idea in {{Sonxido tiketo}}?",
          "passage": "Denwatu, Ana xorhare idey. Te exgi sesu telifon ji te yongu aplikaxey fe sonxido xey in bus. Te taypu, \"Sonxido bus-tiketo, dao de xahercentro.\"",
          "options": [
            "She takes out her phone and opens an app for lost items on buses.",
            "She looks but sees nothing wrong.",
            "No ticket.",
            "She does not know what to do.",
            "The woman gives her the ticket."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te exgi sesu telifon ji te yongu aplikaxey fe sonxido xey in bus.}} — 'She takes out her phone and opens an app for lost items on buses.'"
        },
        {
          "id": "read-s08-sonxido-tiketo-5",
          "type": "mcq",
          "prompt": "In {{Sonxido tiketo}}, what does {{exsokutu}} mean?",
          "options": [
            "to fall out",
            "to steal",
            "to find",
            "to touch",
            "to reply"
          ],
          "correct": 0,
          "explanation": "{{exsokutu}} means 'to fall out'. The story says {{Ible, tiketo le exsokutu.}} — 'Maybe the ticket fell out.'",
          "passage": null
        },
        {
          "id": "read-s08-sonxido-tiketo-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ana yolyu.}}",
          "answer": "Ana is worried.",
          "accept": [],
          "explanation": "The sentence reads {{Ana yolyu.}} — 'Ana is worried.' {{yolyu}} is the state/feeling verb 'worry, be worried'."
        },
        {
          "id": "read-s08-sonxido-tiketo-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Lutufpul femixu le ewreka tiketo in bus.}}",
          "answer": "A kind woman has found the ticket on the bus.",
          "accept": [],
          "explanation": "The sentence reads {{Lutufpul femixu le ewreka tiketo in bus.}} — 'A kind woman has found the ticket on the bus.' {{lutufpul}} is 'kind'; {{le ewreka}} is past 'has found'."
        },
        {
          "id": "read-s08-sonxido-tiketo-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: She learns to be careful with her ticket next time.",
          "answer": "Te xwexi na sen juipul tem tiketo jaxali mara.",
          "accept": [],
          "explanation": "The sentence reads {{Te xwexi na sen juipul tem tiketo jaxali mara.}} — 'She learns to be careful with her ticket next time.' {{juipul}} means 'careful'."
        },
        {
          "id": "read-s08-sonxido-tiketo-9",
          "type": "fill",
          "prompt": "Ana ___ ki bante ___ tesu bao.",
          "gloss": "Ana feels someone touch her bag.",
          "blanks": [
            {
              "answer": "hisi",
              "accept": []
            },
            {
              "answer": "lamese",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{hisi}}, {{lamese}}. {{hisi}} is 'feel'; {{lamese}} is 'touch'."
        },
        {
          "id": "read-s08-sonxido-tiketo-10",
          "type": "fill",
          "prompt": "Mas tiketo no sen ___!",
          "gloss": "But the ticket is not there!",
          "blanks": [
            {
              "answer": "denloka",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{denloka}}. {{denloka}} means 'there'."
        }
      ]
    },
    {
      "id": "read-s16-fleyabil-mumu",
      "area": "reading",
      "title": "Fleyabil Mumu — The Flying Cow",
      "blurb": "A cow facing slaughter wishes to fly, becomes a balloon cow, and chooses a free life in the sky.",
      "refs": [
        "Thirty Short Stories — Story 16",
        "Reading practice"
      ],
      "notes": [
        "{{xiwon ki}} introduces a wish: {{Mu xiwon ki te abil na awfley}}.",
        "{{yon na onexa}} expresses means: {{Ete sahay Mu yon na onexa tas te sahi dao}}."
      ],
      "examples": [
        [
          "Te oko piu in asman ji te roya tem huruya.",
          "She sees birds in the sky and dreams of freedom."
        ],
        [
          "Mu karar na resta balon.",
          "Mu decides to stay a balloon."
        ]
      ],
      "story": [
        "Mumu Mu ogar in lil nongyodom.",
        "Te befuraha kijawi gras ji termopul sola.",
        "Un din, Mu ore nongyoyen fe na pala.",
        "Te loga ki Mu ner xa bemasogi.",
        "Mu ganjon fobipul ji hazuni.",
        "Mu xiwon ki te abil na awfley.",
        "Te oko piu in asman ji te roya tem huruya.",
        "Un axam, lutufpul peari visita Mu.",
        "Peari ore xiwon de Mu.",
        "Te karar na sahay Mu.",
        "Peari harka sesu magikagumbo ji te loga magikapul lexi.",
        "Abruto, Mu hisicu wazenlil.",
        "Te xoru na levita in hawa.",
        "Mu nun sen balonmumu!",
        "Mu supracu supra nongyodom.",
        "Te oko geomon ji nahir of daysuper.",
        "Mu sen hox ji huru.",
        "Mas nerxali, te xorjui tyojan.",
        "Vento sen bala.",
        "To pel te hoy xaher.",
        "Mu yolyu ki te xa ible sonxicu or sungaycu.",
        "Mu haja plani.",
        "Te oko piulari.",
        "Ete fley fol V-figura.",
        "Mu xorhare idey.",
        "Te levita cel nerya de piu ji te mumusa narem.",
        "Piu aham.",
        "Ete sahay Mu yon na onexa tas te sahi dao.",
        "Piu gida Mu rupul cel nongyogeo.",
        "Mu ewreka xantipul grasgeo.",
        "Te narem levita cel infer ji te rahatu.",
        "Peari ruata ji tabasum.",
        "Te loga tas Mu ki te abil na resta kom balon or na rupul sen mumu.",
        "Mu karar na resta balon.",
        "Te lubi sesu neo jiwa in asman.",
        "Mu hox jiwa, fe na levita supra globa.",
        "Te supraoko nongyodom of teliya, huru ji anjen.",
        "Xiwon de Mu realcu, ji te nilwatu ripul befobi nongyoyen."
      ],
      "exercises": [
        {
          "id": "read-s16-fleyabil-mumu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Mu on the farm in {{Fleyabil Mumu}}?",
          "passage": "Mumu Mu ogar in lil nongyodom. Te befuraha kijawi gras ji termopul sola. Un din, Mu ore nongyoyen fe na pala.",
          "options": [
            "She enjoys the green grass and the warm sun.",
            "Mu feels scared and sad.",
            "The fairy hears Mu's wish.",
            "She starts to float in the air.",
            "But soon, she faces a challenge."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te befuraha kijawi gras ji termopul sola.}} — 'She enjoys the green grass and the warm sun.'"
        },
        {
          "id": "read-s16-fleyabil-mumu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the farmer's news in {{Fleyabil Mumu}}?",
          "passage": "Te loga ki Mu ner xa bemasogi. Mu ganjon fobipul ji hazuni. Mu xiwon ki te abil na awfley.",
          "options": [
            "He says Mu will be butchered soon.",
            "Mu the cow lives on a small farm.",
            "One evening, a kind fairy visits Mu.",
            "The fairy waves her wand and says magic words.",
            "She sees the fields and the river from high up."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te loga ki Mu ner xa bemasogi.}} — 'He says Mu will be butchered soon.'"
        },
        {
          "id": "read-s16-fleyabil-mumu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the fairy's magic in {{Fleyabil Mumu}}?",
          "passage": "Peari harka sesu magikagumbo ji te loga magikapul lexi. Abruto, Mu hisicu wazenlil. Te xoru na levita in hawa.",
          "options": [
            "Suddenly, Mu feels light.",
            "Mu wishes she can fly away.",
            "She decides to help Mu.",
            "Mu is now a balloon cow!",
            "The wind is strong."
          ],
          "correct": 0,
          "explanation": "The passage says {{Abruto, Mu hisicu wazenlil.}} — 'Suddenly, Mu feels light.'"
        },
        {
          "id": "read-s16-fleyabil-mumu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Mu's choice in {{Fleyabil Mumu}}?",
          "passage": "Te loga tas Mu ki te abil na resta kom balon or na rupul sen mumu. Mu karar na resta balon. Te lubi sesu neo jiwa in asman.",
          "options": [
            "Mu decides to stay a balloon.",
            "Mu worries she might get lost or hurt.",
            "The birds understand.",
            "She floats gently down and rests.",
            "She watches over the farm from afar, free and safe."
          ],
          "correct": 0,
          "explanation": "The passage says {{Mu karar na resta balon.}} — 'Mu decides to stay a balloon.'"
        },
        {
          "id": "read-s16-fleyabil-mumu-5",
          "type": "mcq",
          "prompt": "In {{Fleyabil Mumu}}, what does {{awfley}} mean?",
          "options": [
            "to fly away",
            "to run away",
            "to float",
            "to fall",
            "to rest"
          ],
          "correct": 0,
          "explanation": "{{awfley}} means 'to fly away'. The story says {{Mu xiwon ki te abil na awfley.}} — 'Mu wishes she can fly away.'",
          "passage": null
        },
        {
          "id": "read-s16-fleyabil-mumu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te oko piu in asman ji te roya tem huruya.}}",
          "answer": "She sees birds in the sky and dreams of freedom.",
          "accept": [],
          "explanation": "The sentence reads {{Te oko piu in asman ji te roya tem huruya.}} — 'She sees birds in the sky and dreams of freedom.' {{roya tem}} is 'dream of'; {{huruya}} is 'freedom'."
        },
        {
          "id": "read-s16-fleyabil-mumu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ete sahay Mu yon na onexa tas te sahi dao.}}",
          "answer": "They help Mu by showing her the way.",
          "accept": [],
          "explanation": "The sentence reads {{Ete sahay Mu yon na onexa tas te sahi dao.}} — 'They help Mu by showing her the way.' {{yon na onexa}} is 'by showing'; {{sahi dao}} is 'the right way'."
        },
        {
          "id": "read-s16-fleyabil-mumu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Mu's wish comes true, and she never fears farmers again.",
          "answer": "Xiwon de Mu realcu, ji te nilwatu ripul befobi nongyoyen.",
          "accept": [],
          "explanation": "The sentence reads {{Xiwon de Mu realcu, ji te nilwatu ripul befobi nongyoyen.}} — 'Mu's wish comes true, and she never fears farmers again.' {{realcu}} is 'come true'; {{ripul}} is 'again'."
        },
        {
          "id": "read-s16-fleyabil-mumu-9",
          "type": "fill",
          "prompt": "Abruto, Mu hisicu ___.",
          "gloss": "Suddenly, Mu feels light.",
          "blanks": [
            {
              "answer": "wazenlil",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{wazenlil}}. {{wazenlil}} means 'light (weight)'."
        },
        {
          "id": "read-s16-fleyabil-mumu-10",
          "type": "fill",
          "prompt": "Mu yolyu ki te xa ible ___ or ___.",
          "gloss": "Mu worries she might get lost or hurt.",
          "blanks": [
            {
              "answer": "sonxicu",
              "accept": []
            },
            {
              "answer": "sungaycu",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{sonxicu}}, {{sungaycu}}. {{sonxicu}} is 'get lost'; {{sungaycu}} is 'get hurt'."
        }
      ]
    },
    {
      "id": "read-s15-ambisipul-letuka",
      "area": "reading",
      "title": "Ambisipul letuka — The Ambitious Lettuce",
      "blurb": "A lettuce sets out to conquer the world, gains a rabbit companion, and wins people over with words and kindness rather than force.",
      "refs": [
        "Thirty Short Stories — Story 15",
        "Reading practice"
      ],
      "notes": [
        "{{abil na suyon}} expresses ability, and its negative is {{no abil na suyon}}.",
        "{{yon}} names the instrument: {{krasi to yon sesu lexi ji lutuf}} 'conquer it with words and kindness'."
      ],
      "examples": [
        [
          "Te roya tem na krasi globa.",
          "He dreams of conquering the world."
        ],
        [
          "Te krasi to yon sesu lexi ji lutuf.",
          "He conquers it with his words and kindness."
        ]
      ],
      "story": [
        "Hay letuka namedo Letus.",
        "Letus ogar in lil jarden.",
        "Te roya tem na krasi globa.",
        "Moy din, te oko asman ji te imaje sesu xaya.",
        "Un soba, Letus karar na xoru sesu aventur.",
        "Te gulun cel ex jarden ji per dolo.",
        "Te ewreka kargux har name Konen.",
        "\"Yu idi cel keloka?\" Konen swal.",
        "\"Mi xa krasi globa,\" Letus jawabu.",
        "Konen haha, mas te karar na sahay.",
        "Ete xoru na dao tongo.",
        "Ete ultrapasa nongyodom.",
        "Mumu haha tem roya de Letus.",
        "\"Yu sen sol letuka,\" ete loga.",
        "Letus no juiore.",
        "Te duregi na frongulun.",
        "Jaxali, ete dadal nahir.",
        "Letus no abil na suyon.",
        "Konen fikir dur momento.",
        "Te ewreka day dahun ji te krea navi tas Letus.",
        "Ete anjen traspasa nahir.",
        "Ete inidi day xaher.",
        "Insan sen moyloka.",
        "Letus ganjon lil, mas te sen kararpul.",
        "Te ewreka sahnidom in parke.",
        "Te supraidi ji te xoru na pala.",
        "\"Mi sen letuka Letus. Mi vole na maxbongi globa,\" te loga.",
        "Unyum, insan haha.",
        "Mas xali, ete juiore.",
        "Letus pala tem engyan ji lutuf.",
        "Tesu lexi ganjonpel ete.",
        "Ete xoru na hura Letus.",
        "Haberi tem palane letuka discu.",
        "Letus sencu xohrapul.",
        "Te dao cel multi loka, fe na disgi sesu anjil.",
        "Insan xoru na maxmo sehagine yam ji na sencu maxmo lutufpul.",
        "Letuka Letus no krasi globa yon kowa.",
        "Te krasi to yon sesu lexi ji lutuf.",
        "Te jenmin ki hata lil letuka abil na fale day alogi."
      ],
      "exercises": [
        {
          "id": "read-s15-ambisipul-letuka-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Letus and his dream in {{Ambisipul letuka}}?",
          "passage": "Hay letuka namedo Letus. Letus ogar in lil jarden. Te roya tem na krasi globa.",
          "options": [
            "He dreams of conquering the world.",
            "He rolls out of the garden and onto the road.",
            "Konen laughs but decides to help.",
            "The cows laugh at Letus's dream.",
            "Konen thinks for a moment."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te roya tem na krasi globa.}} — 'He dreams of conquering the world.'"
        },
        {
          "id": "read-s15-ambisipul-letuka-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Letus meeting Konen in {{Ambisipul letuka}}?",
          "passage": "Te ewreka kargux har name Konen. \"Yu idi cel keloka?\" Konen swal. \"Mi xa krasi globa,\" Letus jawabu.",
          "options": [
            "He meets a rabbit named Konen.",
            "Letus lives in a small garden.",
            "They start traveling together.",
            "Letus does not listen.",
            "They enter a big city."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te ewreka kargux har name Konen.}} — 'He meets a rabbit named Konen.'"
        },
        {
          "id": "read-s15-ambisipul-letuka-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about crossing the river in {{Ambisipul letuka}}?",
          "passage": "Letus no abil na suyon. Konen fikir dur momento. Te ewreka day dahun ji te krea navi tas Letus.",
          "options": [
            "She finds a big leaf and makes a boat for Letus.",
            "One morning, Letus decides to start his journey.",
            "They pass by a farm.",
            "They cross the river safely.",
            "Letus feels small but determined."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te ewreka day dahun ji te krea navi tas Letus.}} — 'She finds a big leaf and makes a boat for Letus.'"
        },
        {
          "id": "read-s15-ambisipul-letuka-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Letus conquers the world in {{Ambisipul letuka}}?",
          "passage": "Letuka Letus no krasi globa yon kowa. Te krasi to yon sesu lexi ji lutuf. Te jenmin ki hata lil letuka abil na fale day alogi.",
          "options": [
            "He conquers it with his words and kindness.",
            "He finds a stage in the park.",
            "His words touch their hearts.",
            "Letus becomes famous.",
            "People start to eat healthier and become kinder."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te krasi to yon sesu lexi ji lutuf.}} — 'He conquers it with his words and kindness.'"
        },
        {
          "id": "read-s15-ambisipul-letuka-5",
          "type": "mcq",
          "prompt": "In {{Ambisipul letuka}}, what does {{krasi}} mean?",
          "options": [
            "to conquer",
            "to travel",
            "to dream",
            "to speak",
            "to cheer"
          ],
          "correct": 0,
          "explanation": "{{krasi}} means 'to rule, govern, control' (translated in the story as 'to conquer'). The story says {{Te roya tem na krasi globa.}} — 'He dreams of conquering the world.'",
          "passage": null
        },
        {
          "id": "read-s15-ambisipul-letuka-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te duregi na frongulun.}}",
          "answer": "He keeps rolling forward.",
          "accept": [],
          "explanation": "The sentence reads {{Te duregi na frongulun.}} — 'He keeps rolling forward.' {{duregi na}} is 'keep on'; {{frongulun}} is 'roll forward'."
        },
        {
          "id": "read-s15-ambisipul-letuka-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ete xoru na hura Letus.}}",
          "answer": "They start to cheer for Letus.",
          "accept": [],
          "explanation": "The sentence reads {{Ete xoru na hura Letus.}} — 'They start to cheer for Letus.' {{hura}} is 'cheer for'."
        },
        {
          "id": "read-s15-ambisipul-letuka-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He conquers it with his words and kindness.",
          "answer": "Te krasi to yon sesu lexi ji lutuf.",
          "accept": [],
          "explanation": "The sentence reads {{Te krasi to yon sesu lexi ji lutuf.}} — 'He conquers it with his words and kindness.' {{yon}} marks the instrument; {{lexi}} is 'words'."
        },
        {
          "id": "read-s15-ambisipul-letuka-9",
          "type": "fill",
          "prompt": "Letus no abil na ___.",
          "gloss": "Letus cannot swim.",
          "blanks": [
            {
              "answer": "suyon",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{suyon}}. {{suyon}} means 'swim'."
        },
        {
          "id": "read-s15-ambisipul-letuka-10",
          "type": "fill",
          "prompt": "Letus ganjon ___, mas te sen ___.",
          "gloss": "Letus feels small but determined.",
          "blanks": [
            {
              "answer": "lil",
              "accept": []
            },
            {
              "answer": "kararpul",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{lil}}, {{kararpul}}. {{kararpul}} means 'determined'."
        }
      ]
    },
    {
      "id": "read-s20-maxim-bon-fruta",
      "area": "reading",
      "title": "Maxim bon fruta — The Best Fruit",
      "blurb": "An apple, a banana, and a grape campaign to be named the best fruit, and the election ends in a tie that teaches them what 'best' really means.",
      "refs": [
        "Thirty Short Stories — Story 20",
        "Reading practice"
      ],
      "notes": [
        "{{maxim bon}} is the superlative of {{bon}}; {{maxmo … kom}} compares two things.",
        "{{tem}} means 'about': {{na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete}}."
      ],
      "examples": [
        [
          "Moy ete vole na sen maxim bon fruta.",
          "They all want to be the best fruit."
        ],
        [
          "Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete.",
          "They understand that being the best fruit is not about being better than others."
        ]
      ],
      "story": [
        "In jarden, hay multi fruta.",
        "Hay pingo, banana, ji puto.",
        "Moy ete vole na sen maxim bon fruta.",
        "Moyun fruta imanu ki te sen maxim bon.",
        "Pingo sen roso ji brilapul.",
        "Banana sen jalo ji tami.",
        "Puto sen lil mas jusupul.",
        "Un din, ete karar na organisa tupyo-seleti.",
        "Moy fruta tonata in jarden.",
        "Ete establi sahnidom ji ete jumbicu cel na hotuba.",
        "Pingo turno unyum.",
        "\"Mi sen maxim bon fruta,\" pingo loga.",
        "\"Mi sen pul fe vitamin.",
        "Mi restagi insan seha.",
        "Moyte daysuki pingopay ji pingojusu.\"",
        "Jaxali, banana peridi sahnidom.",
        "\"Mi sen maxim bon fruta,\" banana loga.",
        "\"Mi sen asan na beyam.",
        "Mi hare multi energi.",
        "Insan yam mi fe sobayam ji xafe vyayama.\"",
        "Xali, puto estaycu.",
        "\"Mi sen maxim bon fruta,\" puto loga.",
        "\"Mi begongin fe gucam.",
        "Mi abil na sen lilyam or na alocu cel xetocubon jusu.",
        "Mi sen lil, mas mi pregi hoxya tas multi te.\"",
        "Alo fruta ore ji fikir.",
        "Ete memori moyun mara feki ete le befuraha na yam moyun fruta.",
        "Ete xoraham ki moyun fruta sen espesyal fe sesu suli maner.",
        "Seletidin preata.",
        "Moy fruta tupyo.",
        "Resulta surprisa moyte.",
        "To sen patu!",
        "Pingo, banana, ji puto, moyte triunfa.",
        "Jarden afarin.",
        "Fruta jaxne tongo.",
        "Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete.",
        "To sen tem na sen maxim bon fe na sen se.",
        "Moyun fruta sen maxim bon fe sesu suli maner.",
        "Jarden sen hox ji pul fe lubi."
      ],
      "exercises": [
        {
          "id": "read-s20-maxim-bon-fruta-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the fruits in the garden in {{Maxim bon fruta}}?",
          "passage": "In jarden, hay multi fruta. Hay pingo, banana, ji puto. Moy ete vole na sen maxim bon fruta.",
          "options": [
            "They all want to be the best fruit.",
            "The apple is red and shiny.",
            "The banana is yellow and sweet.",
            "The grape is small but juicy.",
            "The fruits gather in the garden."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy ete vole na sen maxim bon fruta.}} — 'They all want to be the best fruit.'"
        },
        {
          "id": "read-s20-maxim-bon-fruta-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about preparing the election in {{Maxim bon fruta}}?",
          "passage": "Un din, ete karar na organisa tupyo-seleti. Moy fruta tonata in jarden. Ete establi sahnidom ji ete jumbicu cel na hotuba.",
          "options": [
            "The fruits gather in the garden.",
            "Each fruit believes it is the best.",
            "The apple goes first.",
            "Next, the banana takes the stage.",
            "Then, the grape steps up."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy fruta tonata in jarden.}} — 'The fruits gather in the garden.'"
        },
        {
          "id": "read-s20-maxim-bon-fruta-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what the fruits remember in {{Maxim bon fruta}}?",
          "passage": "Alo fruta ore ji fikir. Ete memori moyun mara feki ete le befuraha na yam moyun fruta. Ete xoraham ki moyun fruta sen espesyal fe sesu suli maner.",
          "options": [
            "They remember all the times they enjoyed eating each fruit.",
            "There is an apple, a banana, and a grape.",
            "They set up a stage and prepare to give speeches.",
            "The results surprise everyone.",
            "The garden cheers."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete memori moyun mara feki ete le befuraha na yam moyun fruta.}} — 'They remember all the times they enjoyed eating each fruit.'"
        },
        {
          "id": "read-s20-maxim-bon-fruta-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what the fruits understand in {{Maxim bon fruta}}?",
          "passage": "Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete. To sen tem na sen maxim bon fe na sen se. Moyun fruta sen maxim bon fe sesu suli maner.",
          "options": [
            "They understand that being the best fruit is not about being better than others.",
            "Each fruit believes it is the best.",
            "The apple, the banana, and the grape all win.",
            "The fruits celebrate together.",
            "The garden is happy and full of love."
          ],
          "correct": 0,
          "explanation": "The passage says {{Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete.}} — 'They understand that being the best fruit is not about being better than others.'"
        },
        {
          "id": "read-s20-maxim-bon-fruta-5",
          "type": "mcq",
          "prompt": "In {{Maxim bon fruta}}, what does {{tupyo}} mean?",
          "options": [
            "to vote",
            "to win",
            "to speak",
            "to gather",
            "to celebrate"
          ],
          "correct": 0,
          "explanation": "{{tupyo}} means 'to vote'. The story says {{Un din, ete karar na organisa tupyo-seleti.}} — 'One day, they decide to have an election.'",
          "passage": null
        },
        {
          "id": "read-s20-maxim-bon-fruta-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ete xoraham ki moyun fruta sen espesyal fe sesu suli maner.}}",
          "answer": "They realize each fruit is special in its own way.",
          "accept": [],
          "explanation": "The sentence reads {{Ete xoraham ki moyun fruta sen espesyal fe sesu suli maner.}} — 'They realize each fruit is special in its own way.' {{suli maner}} is 'own way'; {{espesyal}} is 'special'."
        },
        {
          "id": "read-s20-maxim-bon-fruta-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete.}}",
          "answer": "They understand that being the best fruit is not about being better than others.",
          "accept": [],
          "explanation": "The sentence reads {{Ete aham ki na sen maxim bon fruta no sen tem na sen maxmo bon kom aloete.}} — 'They understand that being the best fruit is not about being better than others.' {{tem}} is 'about'; the {{na}} phrase is the subject."
        },
        {
          "id": "read-s20-maxim-bon-fruta-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Each fruit is the best in its own way.",
          "answer": "Moyun fruta sen maxim bon fe sesu suli maner.",
          "accept": [],
          "explanation": "The sentence reads {{Moyun fruta sen maxim bon fe sesu suli maner.}} — 'Each fruit is the best in its own way.' {{maxim bon}} is 'the best', and {{fe sesu suli maner}} is 'in its own way'."
        },
        {
          "id": "read-s20-maxim-bon-fruta-9",
          "type": "fill",
          "prompt": "Moy fruta ___ in jarden.",
          "gloss": "The fruits gather in the garden.",
          "blanks": [
            {
              "answer": "tonata",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{tonata}}. {{tonata}} is 'gather'."
        },
        {
          "id": "read-s20-maxim-bon-fruta-10",
          "type": "fill",
          "prompt": "Pingo, banana, ji puto, moyte ___.",
          "gloss": "The apple, the banana, and the grape all win.",
          "blanks": [
            {
              "answer": "triunfa",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{triunfa}}. {{triunfa}} means 'win'."
        }
      ]
    },
    {
      "id": "read-s13-perfetofil-pentuyen",
      "area": "reading",
      "title": "Perfetofil pentuyen — The Perfectionist Painter",
      "blurb": "A painter who cannot finish anything invites his friends to help, and their mixed styles teach him that art is expression, not perfection.",
      "refs": [
        "Thirty Short Stories — Story 13",
        "Reading practice"
      ],
      "notes": [
        "{{nilwatu fini}} is a strong 'never finish'; {{duregi na}} is 'keep on'.",
        "{{perfetofilya}} and {{nenperfetoxey}} are abstract nouns built from {{perfeto}}."
      ],
      "examples": [
        [
          "Tesu artedom sen pul fe nenfinido pentu.",
          "His studio is full of unfinished paintings."
        ],
        [
          "Te xoraham ki arte sen tem vyata, no tem perfetoya.",
          "He realizes that art is about expression, not perfection."
        ]
      ],
      "story": [
        "Edi sen pentuyen.",
        "Te lubi sesu ergo.",
        "Te vole ki moy detale sen perfeto.",
        "Tesu artedom sen pul fe nenfinido pentu.",
        "Te xoru multi projeto mas te nilwatu fini oto.",
        "Te yolyu tem moyun lil malxey.",
        "Un din, Edi cudu day tyojan.",
        "Xohrapul arte-onexadom peti pentu of te.",
        "Ete haja to xafe un safta.",
        "Edi ganjon joxupul ji fobipul.",
        "Te jixi ki hinto sen day kihoy.",
        "Mas te jixi pia sesu problema.",
        "Te moywatu awyongu godomo multi watu fe detale.",
        "Edi xoru pentu.",
        "Te ergo dur nuru ji noce.",
        "Te pentu meli xanxwi.",
        "Mas te duregi na xuli plu lil xey.",
        "Te alogi kolor de asman multi mara.",
        "Te maxusgi max drevo, ji xali, te awmotsu oto.",
        "Plu din velosi pasa.",
        "Fe tiga din lefe finidin, ergo sen teli fe fini.",
        "Te ganjon estrespul.",
        "Te no abil na somno.",
        "Te fikir tem na teslimu.",
        "Mas denwatu, te xorhare idey.",
        "Te karar na fale alopul banto.",
        "Edi invita sesu plu doste cel sesu artedom.",
        "Te peti ete na sahay te.",
        "Te gibe tas ete pentubroxa ji kolorente.",
        "Tesu doste xoru na pentu ton te.",
        "Ete maxusgi sesu suli estilo tas pentu.",
        "Edi esto sesu perfetofilya.",
        "Te izin sesu doste na huru pentu.",
        "Pentu sencu mixtura fe doyan estilo.",
        "To okocu ativo ji jiwapul.",
        "Edi xoroko meliya in nenperfetoxey.",
        "Te xoraham ki arte sen tem vyata, no tem perfetoya.",
        "Fe finili din, Edi ji tesu doste kompletogi pentu.",
        "Ete deliver to tas onexadom.",
        "Onexadom lubi to.",
        "Ete namegi to \"Ustaxey of multi hanta\".",
        "Edi le xwexi muhim darsu.",
        "Fe dumara, na awrestagi perfetoya abil na krea waone banto."
      ],
      "exercises": [
        {
          "id": "read-s13-perfetofil-pentuyen-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Edi the painter in {{Perfetofil pentuyen}}?",
          "passage": "Edi sen pentuyen. Te lubi sesu ergo. Te vole ki moy detale sen perfeto.",
          "options": [
            "He wants every detail to be perfect.",
            "He starts many projects but never finishes them.",
            "Edi feels excited and scared.",
            "Edi starts the painting.",
            "He adds more trees and then erases them."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te vole ki moy detale sen perfeto.}} — 'He wants every detail to be perfect.'"
        },
        {
          "id": "read-s13-perfetofil-pentuyen-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the gallery's request in {{Perfetofil pentuyen}}?",
          "passage": "Un din, Edi cudu day tyojan. Xohrapul arte-onexadom peti pentu of te. Ete haja to xafe un safta.",
          "options": [
            "A famous art gallery asks him for a painting.",
            "He loves his work.",
            "He worries about every small mistake.",
            "He knows this is a big chance.",
            "He works day and night."
          ],
          "correct": 0,
          "explanation": "The passage says {{Xohrapul arte-onexadom peti pentu of te.}} — 'A famous art gallery asks him for a painting.'"
        },
        {
          "id": "read-s13-perfetofil-pentuyen-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Edi's struggle with details in {{Perfetofil pentuyen}}?",
          "passage": "Mas te duregi na xuli plu lil xey. Te alogi kolor de asman multi mara. Te maxusgi max drevo, ji xali, te awmotsu oto.",
          "options": [
            "He adds more trees and then erases them.",
            "His studio is full of unfinished paintings.",
            "But he also knows his problem.",
            "He paints a beautiful landscape.",
            "Three days before the deadline, Edi is nowhere near finished."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te maxusgi max drevo, ji xali, te awmotsu oto.}} — 'He adds more trees and then erases them.'"
        },
        {
          "id": "read-s13-perfetofil-pentuyen-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Edi realizes in {{Perfetofil pentuyen}}?",
          "passage": "Edi xoroko meliya in nenperfetoxey. Te xoraham ki arte sen tem vyata, no tem perfetoya. Fe finili din, Edi ji tesu doste kompletogi pentu.",
          "options": [
            "He realizes that art is about expression, not perfection.",
            "He feels stressed.",
            "His friends start painting with him.",
            "It looks vibrant and lively.",
            "They deliver it to the gallery."
          ],
          "correct": 0,
          "explanation": "The passage says {{Te xoraham ki arte sen tem vyata, no tem perfetoya.}} — 'He realizes that art is about expression, not perfection.'"
        },
        {
          "id": "read-s13-perfetofil-pentuyen-5",
          "type": "mcq",
          "prompt": "In {{Perfetofil pentuyen}}, what does {{perfeto}} mean?",
          "options": [
            "perfect",
            "famous",
            "finished",
            "beautiful",
            "stressed"
          ],
          "correct": 0,
          "explanation": "{{perfeto}} means 'perfect'. The story says {{Te vole ki moy detale sen perfeto.}} — 'He wants every detail to be perfect.'",
          "passage": null
        },
        {
          "id": "read-s13-perfetofil-pentuyen-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te moywatu awyongu godomo multi watu fe detale.}}",
          "answer": "He always spends too much time on details.",
          "accept": [],
          "explanation": "The sentence reads {{Te moywatu awyongu godomo multi watu fe detale.}} — 'He always spends too much time on details.' {{godomo multi}} is 'too much'; {{detale}} is 'details'."
        },
        {
          "id": "read-s13-perfetofil-pentuyen-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Edi xoroko meliya in nenperfetoxey.}}",
          "answer": "Edi sees beauty in the imperfections.",
          "accept": [],
          "explanation": "The sentence reads {{Edi xoroko meliya in nenperfetoxey.}} — 'Edi sees beauty in the imperfections.' {{xoroko}} is 'see, notice'; {{nenperfetoxey}} is 'imperfections'."
        },
        {
          "id": "read-s13-perfetofil-pentuyen-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: He realizes that art is about expression, not perfection.",
          "answer": "Te xoraham ki arte sen tem vyata, no tem perfetoya.",
          "accept": [],
          "explanation": "The sentence reads {{Te xoraham ki arte sen tem vyata, no tem perfetoya.}} — 'He realizes that art is about expression, not perfection.' {{vyata}} is 'expression'; {{tem}} is 'about'."
        },
        {
          "id": "read-s13-perfetofil-pentuyen-9",
          "type": "fill",
          "prompt": "Te xoru multi projeto mas te ___ ___ oto.",
          "gloss": "He starts many projects but never finishes them.",
          "blanks": [
            {
              "answer": "nilwatu",
              "accept": []
            },
            {
              "answer": "fini",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{nilwatu}}, {{fini}}. {{nilwatu}} is 'never'; {{fini}} is 'finish'."
        },
        {
          "id": "read-s13-perfetofil-pentuyen-10",
          "type": "fill",
          "prompt": "Edi esto sesu ___.",
          "gloss": "Edi lets go of his perfectionism.",
          "blanks": [
            {
              "answer": "perfetofilya",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{perfetofilya}}. {{perfetofilya}} is 'perfectionism'."
        }
      ]
    },
    {
      "id": "read-s21-uma-su-xerca",
      "area": "reading",
      "title": "Uma su xerca fe medisente — The Horse's Search for Medicine",
      "blurb": "A troubled horse searches pharmacy after pharmacy for a medicine nobody has, and his story ends in darkness.",
      "refs": [
        "Thirty Short Stories — Story 21",
        "Reading practice"
      ],
      "notes": [
        "{{no haji hare}} means 'no longer have', and {{nilte hare}} means 'nobody has'.",
        "The story builds intensity with {{xoru na}} + verb: {{Te xoru na ore voka}} 'he starts to hear voices'."
      ],
      "examples": [
        [
          "Hin medisente abil na ganjongi te maxmo bon.",
          "This medicine can make him feel better."
        ],
        [
          "Medisente nilwatu beewreka.",
          "The medicine is never found."
        ]
      ],
      "story": [
        "Hay uma har name Part.",
        "Part no ganjon bon.",
        "Tesu siko sen problemapul.",
        "Te pimpan ganjon fobi ji hazuniya.",
        "Part jixi ki te haja sahay.",
        "Te ore tem espesyal medisente.",
        "Hin medisente abil na ganjongi te maxmo bon.",
        "Part karar na xerca medisente.",
        "Te idi cel unyum davadukan.",
        "Davadukanyen kapi-noya.",
        "Te loga, \"Imi no haji hare den medisente.\"",
        "Part ganjon lilmo yolyudo.",
        "Te xukra davadukanyen ji te awidi.",
        "Part idi cel duayum davadukan.",
        "Jawabu sen sama to.",
        "Davadukanyen loga, \"Imi no haji hare den medisente.\"",
        "Part ganjon ki tesu siko sencu maxmo onxalakal.",
        "Te awidi, fe na ganjon onxalakalya.",
        "Part jaribi tigayum davadukan.",
        "Davadukanyen okocu hazuni.",
        "Te loga, \"Imi le duhare den medisente, mas no haji.\"",
        "Part hisi sesu tutum-nabiza na velosicu.",
        "Te xoru na paniko mas te xukra davadukanyen ji te awidi.",
        "Part visita max davadukan.",
        "Moy mara, jawabu sen sama to.",
        "Nilte hare medisente.",
        "Siko de Part burcu.",
        "Te xoru na ore voka.",
        "Te oko saye hu da fobi te.",
        "Te ganjon sonxido ji bursolo.",
        "Xerca de Part sencu dayonxalakal.",
        "Te pawbu of davadukan cel davadukan.",
        "Tesu siko kasiru.",
        "Te no abil na fikir mingu.",
        "Te ganjon bujodo in sesu siko.",
        "Un din, Part esto na xerca.",
        "Te sen godomo pilodo.",
        "Te leta per geomon.",
        "Tesu oko sen daybukado ji fobido.",
        "Tesu siko sen pul fe kaos.",
        "Part ganjon kwas te garaku in sesu fikir.",
        "Part no estaycu.",
        "Te klosi sesu oko, ji finili tesu siko sencu sotikal.",
        "Dao de Part esto hinloka.",
        "Medisente nilwatu beewreka.",
        "Hikaye de Part finicu in luminkalya."
      ],
      "exercises": [
        {
          "id": "read-s21-uma-su-xerca-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Part's trouble in {{Uma su xerca fe medisente}}?",
          "passage": "Hay uma har name Part. Part no ganjon bon. Tesu siko sen problemapul.",
          "options": [
            "His mind is troubled.",
            "Part knows he needs help.",
            "He goes to the first pharmacy.",
            "Part goes to a second pharmacy.",
            "Part tries a third pharmacy."
          ],
          "correct": 0,
          "explanation": "The passage says {{Tesu siko sen problemapul.}} — 'His mind is troubled.'"
        },
        {
          "id": "read-s21-uma-su-xerca-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the special medicine in {{Uma su xerca fe medisente}}?",
          "passage": "Te ore tem espesyal medisente. Hin medisente abil na ganjongi te maxmo bon. Part karar na xerca medisente.",
          "options": [
            "This medicine can make him feel better.",
            "Part is not feeling well.",
            "The answer is the same.",
            "The pharmacist looks sad.",
            "Part visits more pharmacies."
          ],
          "correct": 0,
          "explanation": "The passage says {{Hin medisente abil na ganjongi te maxmo bon.}} — 'This medicine can make him feel better.'"
        },
        {
          "id": "read-s21-uma-su-xerca-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the search across pharmacies in {{Uma su xerca fe medisente}}?",
          "passage": "Part visita max davadukan. Moy mara, jawabu sen sama to. Nilte hare medisente.",
          "options": [
            "Every time, the answer is the same.",
            "The pharmacist shakes his head.",
            "Part feels his mind getting darker.",
            "He sees shadows that scare him.",
            "He runs from pharmacy to pharmacy."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy mara, jawabu sen sama to.}} — 'Every time, the answer is the same.'"
        },
        {
          "id": "read-s21-uma-su-xerca-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Part's story ends in {{Uma su xerca fe medisente}}?",
          "passage": "Te klosi sesu oko, ji finili tesu siko sencu sotikal. Dao de Part esto hinloka. Medisente nilwatu beewreka.",
          "options": [
            "The medicine is never found.",
            "He feels trapped in his own head.",
            "His mind is full of chaos.",
            "Part does not get up.",
            "Part's story ends in darkness."
          ],
          "correct": 0,
          "explanation": "The passage says {{Medisente nilwatu beewreka.}} — 'The medicine is never found.'"
        },
        {
          "id": "read-s21-uma-su-xerca-5",
          "type": "mcq",
          "prompt": "In {{Uma su xerca fe medisente}}, what does {{medisente}} mean?",
          "options": [
            "medicine",
            "pharmacy",
            "help",
            "mind",
            "journey"
          ],
          "correct": 0,
          "explanation": "{{medisente}} means 'medicine'. The story says {{Te ore tem espesyal medisente.}} — 'He hears about a special medicine.'",
          "passage": null
        },
        {
          "id": "read-s21-uma-su-xerca-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te xukra davadukanyen ji te awidi.}}",
          "answer": "He thanks the pharmacist and leaves.",
          "accept": [],
          "explanation": "The sentence reads {{Te xukra davadukanyen ji te awidi.}} — 'He thanks the pharmacist and leaves.' {{xukra}} is 'thank'; {{awidi}} is 'leave'."
        },
        {
          "id": "read-s21-uma-su-xerca-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te pawbu of davadukan cel davadukan.}}",
          "answer": "He runs from pharmacy to pharmacy.",
          "accept": [],
          "explanation": "The sentence reads {{Te pawbu of davadukan cel davadukan.}} — 'He runs from pharmacy to pharmacy.' {{of … cel …}} is 'from … to …'."
        },
        {
          "id": "read-s21-uma-su-xerca-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: The medicine is never found.",
          "answer": "Medisente nilwatu beewreka.",
          "accept": [],
          "explanation": "The sentence reads {{Medisente nilwatu beewreka.}} — 'The medicine is never found.' {{nilwatu}} is 'never'; {{beewreka}} is the passive 'be found'."
        },
        {
          "id": "read-s21-uma-su-xerca-9",
          "type": "fill",
          "prompt": "Te ___ ganjon fobi ji hazuniya.",
          "gloss": "He often feels scared and sad.",
          "blanks": [
            {
              "answer": "pimpan",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{pimpan}}. {{pimpan}} means 'often'."
        },
        {
          "id": "read-s21-uma-su-xerca-10",
          "type": "fill",
          "prompt": "Te sen ___ ___.",
          "gloss": "He is too tired.",
          "blanks": [
            {
              "answer": "godomo",
              "accept": []
            },
            {
              "answer": "pilodo",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{godomo}}, {{pilodo}}. {{godomo}} is 'too much'; {{pilodo}} is 'tired'."
        }
      ]
    },
    {
      "id": "read-s18-godo-kafe",
      "area": "reading",
      "title": "Godo kafe — Too Much Coffee",
      "blurb": "An office worker drinks more and more coffee until the jitters and mistakes force him to cut back to one cup a day.",
      "refs": [
        "Thirty Short Stories — Story 18",
        "Reading practice"
      ],
      "notes": [
        "{{xor-}} marks the onset of a state: {{Tesu hanta xosu xortreme}} 'his hands start to shake a little'.",
        "{{daydenmo multi}} is 'so much'; {{godo}} alone means 'too much'."
      ],
      "examples": [
        [
          "Mas te glu godo to.",
          "But he drinks too much."
        ],
        [
          "Godo kafe no sen bon.",
          "Too much coffee is not good."
        ]
      ],
      "story": [
        "Jon ergo in ofisikamer.",
        "Te hare ixgalupul ergo.",
        "Moy din, te glu multi kafe.",
        "Te suki xetocu.",
        "Te fikir ki to sahay te na resta jage.",
        "Mas te glu godo to.",
        "Fe soba, Jon jumbigi sesu unyum fenjan.",
        "To sen termopul ji bala.",
        "Te hanman glu to.",
        "Tesu siko xorjagecu.",
        "Xafe unyum fenjan, te hisicu bon.",
        "Te sidecu fe sesu eskrimesa ji te xoru na ergo.",
        "Fe midisoba, Jon ripul hisicu pilodo.",
        "Te jumbigi duayum fenjan fe kafe.",
        "Hinto sen maxmo day.",
        "Te velosi glu to.",
        "Tesu hanta xosu xortreme.",
        "Mas te hisicu maxmo jage.",
        "Te velosi taypu per sesu komputer.",
        "Te fini multi ergomon.",
        "Lefe midiyam, Jon glu tigayum fenjan.",
        "Tesu tutum nun velosi nabiza.",
        "Tesu oko sen daymo bukado.",
        "Te velosi pala.",
        "Tesu tonergoyen xorjui.",
        "Ete loga tas te na hanmancu.",
        "Jon haha tem to.",
        "Te hisicu estonenible.",
        "Fe xafesoba, Jon glu maxpul kafe.",
        "Te wanji hesabu fe gludo fenjan.",
        "Tesu hanta max treme.",
        "Tesu mida hisicu ajabu.",
        "Te no abil na fokus.",
        "Te fale plu malxey.",
        "Tesu kef xorjui.",
        "Te swal ku kam te ganjon bon.",
        "Jon loga ki te sen bon.",
        "Mas te jixi ki te no sen denpul.",
        "Dur axam, Jon ganjon daybur.",
        "Te sen tremepeldo ji ansyapul.",
        "Tesu kapi guton.",
        "Te karar na esto na glu daydenmo multi kafe.",
        "Te vada na min glu jaxadin.",
        "Jaxadin, Jon xoru yon cay fe tayti.",
        "To no sen samapul, mas te ganjon maxmo bon.",
        "Te trankwilo ergo.",
        "Tesu tonergoyen tabasum.",
        "Ete juioko alogi.",
        "Jon le xwexi alimxey.",
        "Godo kafe no sen bon.",
        "Fe nunya, te glu sol un fenjan fe moyun din."
      ],
      "exercises": [
        {
          "id": "read-s18-godo-kafe-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Jon's coffee habit in {{Godo kafe}}?",
          "passage": "Jon ergo in ofisikamer. Te hare ixgalupul ergo. Moy din, te glu multi kafe.",
          "options": [
            "Every day, he drinks a lot of coffee.",
            "He thinks it helps him stay awake.",
            "He sips it slowly.",
            "He makes a second cup of coffee.",
            "Before lunch, Jon drinks a third cup."
          ],
          "correct": 0,
          "explanation": "The passage says {{Moy din, te glu multi kafe.}} — 'Every day, he drinks a lot of coffee.'"
        },
        {
          "id": "read-s18-godo-kafe-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the first cup in {{Godo kafe}}?",
          "passage": "Fe soba, Jon jumbigi sesu unyum fenjan. To sen termopul ji bala. Te hanman glu to.",
          "options": [
            "In the morning, Jon makes his first cup.",
            "He likes the taste.",
            "After the first cup, he feels good.",
            "He drinks it quickly.",
            "Now, his heart races."
          ],
          "correct": 0,
          "explanation": "The passage says {{Fe soba, Jon jumbigi sesu unyum fenjan.}} — 'In the morning, Jon makes his first cup.'"
        },
        {
          "id": "read-s18-godo-kafe-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about the third cup in {{Godo kafe}}?",
          "passage": "Lefe midiyam, Jon glu tigayum fenjan. Tesu tutum nun velosi nabiza. Tesu oko sen daymo bukado.",
          "options": [
            "Now, his heart races.",
            "By mid-morning, Jon feels tired again.",
            "His hands start to shake a little.",
            "He talks fast.",
            "He loses count of how many cups."
          ],
          "correct": 0,
          "explanation": "The passage says {{Tesu tutum nun velosi nabiza.}} — 'Now, his heart races.'"
        },
        {
          "id": "read-s18-godo-kafe-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Jon learns in {{Godo kafe}}?",
          "passage": "Jon le xwexi alimxey. Godo kafe no sen bon. Fe nunya, te glu sol un fenjan fe moyun din.",
          "options": [
            "Too much coffee is not good.",
            "He makes mistakes.",
            "He is jittery and anxious.",
            "It is not the same, but he feels better.",
            "They see the change."
          ],
          "correct": 0,
          "explanation": "The passage says {{Godo kafe no sen bon.}} — 'Too much coffee is not good.'"
        },
        {
          "id": "read-s18-godo-kafe-5",
          "type": "mcq",
          "prompt": "In {{Godo kafe}}, what does {{fenjan}} mean?",
          "options": [
            "cup",
            "coffee",
            "office",
            "boss",
            "tea"
          ],
          "correct": 0,
          "explanation": "{{fenjan}} means 'cup'. The story says {{Fe soba, Jon jumbigi sesu unyum fenjan.}} — 'In the morning, Jon makes his first cup.'",
          "passage": null
        },
        {
          "id": "read-s18-godo-kafe-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te hisicu estonenible.}}",
          "answer": "He feels unstoppable.",
          "accept": [],
          "explanation": "The sentence reads {{Te hisicu estonenible.}} — 'He feels unstoppable.' {{estonenible}} is 'unstoppable'."
        },
        {
          "id": "read-s18-godo-kafe-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Te sen tremepeldo ji ansyapul.}}",
          "answer": "He is jittery and anxious.",
          "accept": [],
          "explanation": "The sentence reads {{Te sen tremepeldo ji ansyapul.}} — 'He is jittery and anxious.' {{tremepeldo}} is 'jittery'; {{ansyapul}} is 'anxious'."
        },
        {
          "id": "read-s18-godo-kafe-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Too much coffee is not good.",
          "answer": "Godo kafe no sen bon.",
          "accept": [],
          "explanation": "The sentence reads {{Godo kafe no sen bon.}} — 'Too much coffee is not good.' {{godo}} means 'too much'."
        },
        {
          "id": "read-s18-godo-kafe-9",
          "type": "fill",
          "prompt": "Tesu hanta xosu ___.",
          "gloss": "His hands start to shake a little.",
          "blanks": [
            {
              "answer": "xortreme",
              "accept": []
            }
          ],
          "explanation": "The missing word is {{xortreme}}. {{xortreme}} means 'start to shake'."
        },
        {
          "id": "read-s18-godo-kafe-10",
          "type": "fill",
          "prompt": "Te karar na ___ na glu ___ multi kafe.",
          "gloss": "He decides to stop drinking so much coffee.",
          "blanks": [
            {
              "answer": "esto",
              "accept": []
            },
            {
              "answer": "daydenmo",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{esto}}, {{daydenmo}}. {{esto na}} is 'stop'; {{daydenmo}} is 'so' ({{daydenmo multi}} = 'so much')."
        }
      ]
    },
    {
      "id": "read-s11-kacupa-ji-piu",
      "area": "reading",
      "title": "Kacupa ji piu — The Turtle and the Bird",
      "blurb": "A restless bird searches the whole forest for the tallest tree while a wise turtle stays put, and the best view turns out to be right where she is.",
      "refs": [
        "Thirty Short Stories — Story 11",
        "Reading practice"
      ],
      "notes": [
        "{{fe kompara ki}} introduces a contrast: {{Tim harkacu hanman … fe kompara ki Bela velosi fley}}.",
        "{{denloka hu in da}} is a relative place clause: {{preciso denloka hu in da yu sen}} 'exactly where you are'."
      ],
      "examples": [
        [
          "Tim harkacu hanman mas te befuraha moyun momento, fe kompara ki Bela velosi fley of drevo cel drevo; te moywatu xerca neo banto.",
          "Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new."
        ],
        [
          "Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen.",
          "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be."
        ]
      ],
      "story": [
        "In day xantipul drevogeo, sofipul lao kacupa namedo Tim ji juni nensabar piu namedo Bela ogar.",
        "Tim harkacu hanman mas te befuraha moyun momento, fe kompara ki Bela velosi fley of drevo cel drevo; te moywatu xerca neo banto.",
        "Un solapul din, Bela side per xube supra Tim ji te xekaye, \"Tim, mi xiwon na ewreka maxim gao drevo.\"",
        "\"Drevo hinloka sen godomo cote tas mi.\"",
        "Tim supraoko har tabasum ji te loga, \"Mas Bela, of hin xube, yu abil na oko nahir, grasgeo, ji hata jabal. Kam dento no sen waone?\"",
        "Bela harka sesu yumaw. \"To no sen kufi. Mi vole na oko moyto!\"",
        "Kararpul na sahay Bela, Tim jeni tyojan. \"Moydua imi am ewreka maxim gao drevo. Yu am fley fe super, ji mi xa anda. Imi xa tonata ripul hinloka fe solainfracu.\"",
        "Joxupul, Bela xorfley cel asman, fe na ofxerca moy gona de drevogeo.",
        "Mas Tim resta preciso samaloka, fe na oko asman na alocu fe kolor dur nurupasa.",
        "Fe solainfracu, Bela ruata, pilodo ji gitayfrustrado. \"Mi le fley moyloka ji mi le no sukses na ewreka maxim gao drevo.\"",
        "Tim kapi-siya ji peti te na oko jowey of loka hu in da ete sen. Bela exoko ji oko total drevogeo banyodo in dahabukolordo lumin.",
        "To sen meli, maxmo meli kom te memori. \"Yu oko,\" Tim hasaxi loga, \"fe dumara, otima okoxey sen preciso denloka hu in da yu sen. Yu haja sol na oko to yon neo oko.\"",
        "Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen."
      ],
      "exercises": [
        {
          "id": "read-s11-kacupa-ji-piu-1",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Tim and Bela in the forest in {{Kacupa ji piu}}?",
          "passage": "In day xantipul drevogeo, sofipul lao kacupa namedo Tim ji juni nensabar piu namedo Bela ogar.",
          "options": [
            "In a large, peaceful forest, there lives a wise old turtle named Tim and a young, restless bird named Bela.",
            "Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new.",
            "Excited, Bela takes off into the sky, searching every corner of the forest.",
            "Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
            "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be."
          ],
          "correct": 0,
          "explanation": "The passage says {{In day xantipul drevogeo, sofipul lao kacupa namedo Tim ji juni nensabar piu namedo Bela ogar.}} — 'In a large, peaceful forest, there lives a wise old turtle named Tim and a young, restless bird named Bela.'"
        },
        {
          "id": "read-s11-kacupa-ji-piu-2",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about how Tim and Bela move in {{Kacupa ji piu}}?",
          "passage": "Tim harkacu hanman mas te befuraha moyun momento, fe kompara ki Bela velosi fley of drevo cel drevo; te moywatu xerca neo banto.",
          "options": [
            "Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new.",
            "In a large, peaceful forest, there lives a wise old turtle named Tim and a young, restless bird named Bela.",
            "Excited, Bela takes off into the sky, searching every corner of the forest.",
            "Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
            "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be."
          ],
          "correct": 0,
          "explanation": "The passage says {{Tim harkacu hanman mas te befuraha moyun momento, fe kompara ki Bela velosi fley of drevo cel drevo; te moywatu xerca neo banto.}} — 'Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new.'"
        },
        {
          "id": "read-s11-kacupa-ji-piu-3",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about Tim waiting while Bela searches in {{Kacupa ji piu}}?",
          "passage": "Mas Tim resta preciso samaloka, fe na oko asman na alocu fe kolor dur nurupasa.",
          "options": [
            "Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
            "In a large, peaceful forest, there lives a wise old turtle named Tim and a young, restless bird named Bela.",
            "Excited, Bela takes off into the sky, searching every corner of the forest.",
            "Tim nods and asks her to look around from where they are. Bela gazes out and sees the whole forest bathed in golden light.",
            "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be."
          ],
          "correct": 0,
          "explanation": "The passage says {{Mas Tim resta preciso samaloka, fe na oko asman na alocu fe kolor dur nurupasa.}} — 'Tim, however, stays right where he is, watching the sky change colors as the day goes by.'"
        },
        {
          "id": "read-s11-kacupa-ji-piu-4",
          "type": "mcq",
          "prompt": "Which sentence best matches the passage about what Bela decides in {{Kacupa ji piu}}?",
          "passage": "Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen.",
          "options": [
            "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be.",
            "In a large, peaceful forest, there lives a wise old turtle named Tim and a young, restless bird named Bela.",
            "Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new.",
            "Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
            "Tim nods and asks her to look around from where they are. Bela gazes out and sees the whole forest bathed in golden light."
          ],
          "correct": 0,
          "explanation": "The passage says {{Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen.}} — 'Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be.'"
        },
        {
          "id": "read-s11-kacupa-ji-piu-5",
          "type": "mcq",
          "prompt": "In {{Kacupa ji piu}}, what does {{hanman}} mean?",
          "options": [
            "slowly",
            "quickly",
            "gently",
            "suddenly",
            "often"
          ],
          "correct": 0,
          "explanation": "{{hanman}} means 'slowly'. The story says {{Tim harkacu hanman mas te befuraha moyun momento, fe kompara ki Bela velosi fley of drevo cel drevo; te moywatu xerca neo banto.}} — 'Tim moves slowly but enjoys every moment, while Bela flies quickly from tree to tree, always looking for something new.'",
          "passage": null
        },
        {
          "id": "read-s11-kacupa-ji-piu-6",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Joxupul, Bela xorfley cel asman, fe na ofxerca moy gona de drevogeo.}}",
          "answer": "Excited, Bela takes off into the sky, searching every corner of the forest.",
          "accept": [],
          "explanation": "The sentence reads {{Joxupul, Bela xorfley cel asman, fe na ofxerca moy gona de drevogeo.}} — 'Excited, Bela takes off into the sky, searching every corner of the forest.' {{xorfley}} is 'take off'; {{ofxerca}} is 'search all over'."
        },
        {
          "id": "read-s11-kacupa-ji-piu-7",
          "type": "translate",
          "direction": "gl-en",
          "prompt": "Translate into English: {{Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen.}}",
          "answer": "Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be.",
          "accept": [],
          "explanation": "The sentence reads {{Bela tabasum, te xoraham meliya de sesu ogar. Te karar ki te sen preciso denloka hu in da te haja na sen.}} — 'Bela smiles, realizing the beauty of her home. She decides she is exactly where she needs to be.' {{xoraham}} is 'realize'; {{preciso denloka hu in da}} is 'exactly where'."
        },
        {
          "id": "read-s11-kacupa-ji-piu-8",
          "type": "translate",
          "direction": "en-gl",
          "prompt": "Translate into Globasa: Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
          "answer": "Mas Tim resta preciso samaloka, fe na oko asman na alocu fe kolor dur nurupasa.",
          "accept": [],
          "explanation": "The sentence reads {{Mas Tim resta preciso samaloka, fe na oko asman na alocu fe kolor dur nurupasa.}} — 'Tim, however, stays right where he is, watching the sky change colors as the day goes by.' {{preciso samaloka}} is 'right in the same place'."
        },
        {
          "id": "read-s11-kacupa-ji-piu-9",
          "type": "fill",
          "prompt": "Joxupul, Bela ___ cel asman, fe na ___ moy gona de drevogeo.",
          "gloss": "Excited, Bela takes off into the sky, searching every corner of the forest.",
          "blanks": [
            {
              "answer": "xorfley",
              "accept": []
            },
            {
              "answer": "ofxerca",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{xorfley}}, {{ofxerca}}. {{xorfley}} is 'take off'; {{ofxerca}} is 'search all over'."
        },
        {
          "id": "read-s11-kacupa-ji-piu-10",
          "type": "fill",
          "prompt": "Mas Tim resta ___ ___, fe na oko asman na alocu fe kolor dur nurupasa.",
          "gloss": "Tim, however, stays right where he is, watching the sky change colors as the day goes by.",
          "blanks": [
            {
              "answer": "preciso",
              "accept": []
            },
            {
              "answer": "samaloka",
              "accept": []
            }
          ],
          "explanation": "The missing words are {{preciso}}, {{samaloka}}. {{preciso}} is 'exactly'; {{samaloka}} is 'in the same place'."
        }
      ]
    }
  ],
  "totals": {
    "concepts": 78,
    "exercises": 780
  }
};
window.GLOBASA_CURRICULUM.byId = {};
window.GLOBASA_CURRICULUM.concepts.forEach(function (c) { window.GLOBASA_CURRICULUM.byId[c.id] = c; });
window.GLOBASA_CURRICULUM.totals = {
  concepts: window.GLOBASA_CURRICULUM.concepts.length,
  exercises: window.GLOBASA_CURRICULUM.concepts.reduce(function (n, c) { return n + c.exercises.length; }, 0)
};
