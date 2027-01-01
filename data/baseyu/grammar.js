/* Standalone study summary of the main Baseyu grammar rules.
   Content is authored from the Baseyu Grammar (Andrew Meyer & Vicente Costalago)
   and calibrated against resources/baseyu/word-list.csv. */
window.BASEYU_GRAMMAR = {
  "title": "Baseyu Grammar in Brief",
  "subtitle": "A concise guide to how Baseyu works, with examples for each topic.",
  "intro": "Use these chapters to look up rules as you go or read through the basics before practising.",
  "sourceText": "Summarised from the Baseyu Grammar (Andrew Meyer & Vicente Costalago).",
  "coreLead": "Eight core rules that cover most everyday Baseyu sentences.",
  "coreRules": [
    {
      "title": "Simple (C)V(C) syllables and invariant roots",
      "text": "Baseyu uses 25 letters (no `q`), has no phonemic stress or tone, and limits syllables to `(C)V(C)`. Roots never inflect for person, tense, case, or gender.",
      "examples": [
        [
          "Dosta kula gua.",
          "The friend eats fruit."
        ],
        [
          "Mi ave anik kitab.",
          "I have many books."
        ],
        [
          "Ta kuasi ariva a doma.",
          "He or she almost arrived at the house."
        ],
        [
          "Baton xau es an meza.",
          "The small stick is on the table."
        ],
        [
          "Nos kaixi sika Baseyu en dis suba.",
          "We start learning Baseyu this morning."
        ]
      ]
    },
    {
      "title": "Strict SVO order and copula `es`",
      "text": "Sentences follow strict Subject → Verb → Object order. Use the copula `es` before a noun, adjective, or prepositional predicate whenever there is no other verb.",
      "examples": [
        [
          "Anak wan ko tayo dosta.",
          "The child plays with his or her friend."
        ],
        [
          "Mi es kuxi.",
          "I am happy."
        ],
        [
          "Kat es en sanduk.",
          "The cat is in the box."
        ],
        [
          "Miyo pater es yixa bon en xi.",
          "My father is a good doctor in the city."
        ],
        [
          "Dis kitab es miyo favori karan ito es kanxinane.",
          "This book is my favorite because it is interesting."
        ]
      ]
    },
    {
      "title": "Adjectives follow nouns (N–Adj)",
      "text": "Descriptive adjectives, participles, and gender modifiers stand immediately after the noun they modify. Adverbs of degree like `mui` go before the adjective.",
      "examples": [
        [
          "Doma nu",
          "A new house"
        ],
        [
          "Tori bilu kanta en puno.",
          "The blue bird sings in the tree."
        ],
        [
          "Dis jus es mui savori.",
          "This juice is very tasty."
        ],
        [
          "Mi da bili kursi mura a bazar.",
          "I bought a cheap chair at the market."
        ],
        [
          "Miyo dosta ju en doma dai ko jardin sundari.",
          "My friend lives in a big house with a beautiful garden."
        ]
      ]
    },
    {
      "title": "Bare nouns and plural `ni`",
      "text": "Baseyu has no definite or indefinite articles (`a`, `the`). Place `ni` before a noun to make it plural, but omit `ni` after cardinal numbers greater than one.",
      "examples": [
        [
          "Kat lala an bed.",
          "The cat sleeps on the bed."
        ],
        [
          "Ni kat lala an bed.",
          "The cats sleep on the bed."
        ],
        [
          "Ta malik saba embua.",
          "She owns seven dogs."
        ],
        [
          "Mi ave un ide bon pora noso safar.",
          "I have a good idea for our trip."
        ],
        [
          "Dis ni anak da baca dua kitab en eskula.",
          "These children read two books at school."
        ]
      ]
    },
    {
      "title": "Pre-verbal particles with negation `na` first",
      "text": "Tense (`da`, `va`, `dulu`), aspect (`zai`, `ja`, `vu`, `sap`), mood (`wude`, `xude`, `kude`), and passive (`be`) are particles before the verb. Negation `na` always comes before them all.",
      "examples": [
        [
          "Mi na kula niama.",
          "I do not eat meat."
        ],
        [
          "Mi na da baca dat kitab.",
          "I did not read that book."
        ],
        [
          "Nos na va iku a bazar nista-din.",
          "We will not go to the market tomorrow."
        ],
        [
          "Ta da zai eskeri mesaje a tayo mader.",
          "She was writing a message to her mother."
        ],
        [
          "Kitab na be da baca dara miyo birada.",
          "The book was not read by my brother."
        ]
      ]
    },
    {
      "title": "Relative clauses with `yan` and adposition fronting",
      "text": "Introduce relative clauses after a noun with `yan` (no resumptive pronoun is needed). When a preposition governs the relative object, it can stay at the end or move directly before `yan`.",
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
          "Dosta ko yan mi da safar es de Nihon.",
          "The friend with whom I traveled is from Japan."
        ]
      ]
    },
    {
      "title": "Questions with `ma`, `ba`, and fronted wh-words",
      "text": "Form yes/no questions by adding `ma` at the end of a normal statement (or `ba` to soften a request or seek confirmation). For content questions, put `kem`, `ki`, `kahan`, `kiwan`, `kiyon`, or `komu` at the start.",
      "examples": [
        [
          "Tu faham Baseyu ma?",
          "Do you understand Baseyu?"
        ],
        [
          "Tu kan tupa zubala ba?",
          "Can you take out the trash?"
        ],
        [
          "Kahan tu ju?",
          "Where do you live?"
        ],
        [
          "Kiwan tu va ariva a xi?",
          "When will you arrive in the city?"
        ],
        [
          "Kiyon tuyo dosta na da komen a festa?",
          "Why did your friend not come to the party?"
        ]
      ]
    },
    {
      "title": "39 productive affixes and Modifier–Head compounds",
      "text": "Hyphenated compounds place the modifier before the head (`kuzin-kitab`). Baseyu's 39 affixes keep roots intact by inserting a connecting vowel or consonant in parentheses to preserve `(C)V(C)` syllables.",
      "examples": [
        [
          "Mi da bili kuzin-kitab nu.",
          "I bought a new cookbook."
        ],
        [
          "Jardinowala rabota en jardin mai din.",
          "The gardener works in the garden every day."
        ],
        [
          "Uwajil es uzaruri pora kenajia.",
          "Agility is a necessity for a swordsman."
        ],
        [
          "Ta da anda silensumo upe ni sidi.",
          "She walked quietly up the stairs."
        ],
        [
          "Kuzinajia bon daima haja afilaza tayo caku.",
          "A good chef always needs to sharpen his knife."
        ]
      ]
    }
  ],
  "sections": [
    {
      "id": "sounds",
      "title": "Spelling, pronunciation & capitalization",
      "source": "Grammar Ch. 1, Ch. 13",
      "lead": "Baseyu spelling is strictly phonemic across 25 letters, with `(C)V(C)` syllables, two diphthongs, and clear capitalization rules.",
      "rules": [
        {
          "title": "25-letter phonemic alphabet",
          "text": "Baseyu uses `A B C D E F G H I J K L M N O P R S T U V W X Y Z` (omitting `Q`). Every letter has one sound, and Baseyu has no digraphs: adjacent consonants are always pronounced separately across syllable boundaries.",
          "examples": [
            [
              "Dosta cata ko mi en sala.",
              "A friend talks with me in the room."
            ],
            [
              "Xok de miyo birada es muzik.",
              "My brother's hobby is music."
            ],
            [
              "Jardin es karib a noso doma.",
              "The garden is near our house."
            ],
            [
              "Tori da bunsan en asman.",
              "The bird scattered across the sky."
            ],
            [
              "Yixa joven da aide anik jen en hospital.",
              "The young doctor helped many people at the hospital."
            ]
          ]
        },
        {
          "title": "Strict `(C)V(C)` syllables, diphthongs & hiatus",
          "text": "Every syllable has the shape `(C)V(C)` with no onset or coda consonant clusters, and no syllable may end in `v`, `y`, `w`, `x`, `j`, `h`, or `c`. The letter `y` is always a consonant `/j/`. Only `ai` (`/aɪ/`) and `au` (`/aʊ/`) are diphthongs; all other vowel pairs form two separate syllables.",
          "examples": [
            [
              "Mi ai miyo famile.",
              "I love my family."
            ],
            [
              "Nos da kaixi safar en suba.",
              "We started the journey in the morning."
            ],
            [
              "Ta da kula gua savori an meza.",
              "She ate tasty fruit at the table."
            ],
            [
              "Mi kuasi da bule tuyo nama.",
              "I almost forgot your name."
            ],
            [
              "Dau ausi de kijiji iku a montan gau.",
              "The path out of the village goes to a tall mountain."
            ]
          ]
        },
        {
          "title": "Capitalization & acronyms",
          "text": "Capitalize the first word of a sentence and proper names (people, cities, countries, languages). Acronyms are written in uppercase and enclosed by periods at both ends, such as `.KJ.` (`kompu-ci jeni`).",
          "examples": [
            [
              "Dis es din bon.",
              "This is a good day."
            ],
            [
              "Mi ju en Maderid.",
              "I live in Madrid."
            ],
            [
              "Miyo dosta da safar a Xikago i Tokio.",
              "My friend traveled to Chicago and Tokyo."
            ],
            [
              "Nos sika Baseyu i Engaleyu en eskula.",
              "We learn Baseyu and English at school."
            ],
            [
              "Ta uso .KJ. pora eskeri tayo kitab.",
              "He uses a personal computer to write his book."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Key consonant values",
          "head": [
            "Letter",
            "IPA",
            "Pronunciation",
            "Baseyu example"
          ],
          "rows": [
            [
              "`c`",
              "`/tʃ/`",
              "ch in *chair*",
              "`cata` (talk), `ca` (tea)"
            ],
            [
              "`j`",
              "`/dʒ/`",
              "j in *jazz*",
              "`ju` (live), `jardin` (garden)"
            ],
            [
              "`r`",
              "`/ɾ/`",
              "voiced alveolar tap",
              "`rabota` (work), `ruta` (road)"
            ],
            [
              "`x`",
              "`/ʃ/`",
              "sh in *shop*",
              "`xok` (hobby), `xau` (small)"
            ],
            [
              "`y`",
              "`/j/`",
              "y in *yard* (consonant only)",
              "`yu` (language), `yixa` (doctor)"
            ],
            [
              "`b d f g h k l m n p s t v w z`",
              "standard values",
              "one sound per letter, no digraphs",
              "`dos-ta` (friend), `bun-san` (scatter)"
            ]
          ],
          "note": "Syllables cannot end in `v`, `y`, `w`, `x`, `j`, `h`, or `c`. The letter `q` is not part of the alphabet."
        },
        {
          "title": "Vowels, diphthongs & hiatus",
          "head": [
            "Spelling",
            "Pronunciation",
            "Behavior",
            "Example"
          ],
          "rows": [
            [
              "`a` `e` `i` `o` `u`",
              "`/ä/` `/e/` `/i/` `/o/` `/u/`",
              "five pure vowels",
              "`ba-ton` (stick), `do-ma` (house)"
            ],
            [
              "`ai`",
              "`/aɪ/` (like *pie*)",
              "single diphthong vowel",
              "`kai-xi` (start), `ai` (love)"
            ],
            [
              "`au`",
              "`/aʊ/` (like *cow*)",
              "single diphthong vowel",
              "`au-si` (out), `dau` (path)"
            ],
            [
              "`ua` `ue` `ui` `uo`",
              "`oo-ah`, `oo-eh`, `oo-ee`, `oo-oh`",
              "hiatus (two syllables)",
              "`gu-a` (fruit), `ku-a-si` (almost)"
            ],
            [
              "`ia` `ie` `io` `iu`",
              "`ee-ah`, `ee-eh`, `ee-oh`, `ee-oo`",
              "hiatus (two syllables)",
              "`ha-di-a` (gift), `ji-e` (borrow)"
            ],
            [
              "`ei` `eu` `oi` `ou`",
              "`eh-ee`, `eh-oo`, `oh-ee`, `oh-oo`",
              "hiatus (two syllables)",
              "two distinct vowel beats"
            ]
          ],
          "note": "Diphthongs `ai` and `au` count as a single vowel sound and cannot combine directly with another vowel."
        }
      ],
      "notes": [
        "Baseyu is syllable-timed with no phonemic lexical stress, no tones, and no pitch accent.",
        "Natural rising intonation is used for emphasis or to signal a spoken question.",
        "Because `q` is excluded from the alphabet, international roots take `k` or `ku` (e.g., `kuasi` \"almost\")."
      ],
      "links": [
        {
          "label": "Practise spelling & sounds",
          "href": "#/lesson/by-alphabet"
        }
      ]
    },
    {
      "id": "nouns",
      "title": "Nouns, plural `ni`, gender & determiners",
      "source": "Grammar Ch. 2, Ch. 3",
      "lead": "Nouns stay invariant: plural is marked by `ni`, articles are absent, gender is optional, and determiners precede the noun.",
      "rules": [
        {
          "title": "Bare nouns & plural particle `ni`",
          "text": "Baseyu has no articles (`a`, `an`, `the`); definiteness comes from context. Place `ni` before a noun for the plural, except after cardinal numbers greater than one, where `ni` is omitted. You may use `un`, `dis`, or `dat` for emphasis.",
          "examples": [
            [
              "Kat sid an kursi.",
              "A cat sits on the chair."
            ],
            [
              "Ni kat sid an kursi.",
              "The cats sit on the chair."
            ],
            [
              "Mi ave dua doma en kijiji.",
              "I have two houses in the village."
            ],
            [
              "Mi ave un ide nu.",
              "I have an idea (one new idea)."
            ],
            [
              "Dis embua da kamu miyo birada.",
              "This dog bit my brother."
            ]
          ]
        },
        {
          "title": "Semantic gender with `lelaki` & `femi`",
          "text": "Baseyu has no grammatical gender. Most nouns covering people or animals are gender-neutral (`esposu`, `neti`, `uma`). Add the post-nominal adjectives `lelaki` (male) or `femi` (female) when needed. A small group of kinship nouns has separate forms (`mader`/`pater`, `tante`/`onkel`, `doter`/`zon`).",
          "examples": [
            [
              "Miyo esposu rabota en hospital.",
              "My spouse works at the hospital."
            ],
            [
              "Uma lelaki pau rapida en felda.",
              "The stallion runs fast in the field."
            ],
            [
              "Uma femi inom voda karib a lak.",
              "The mare drinks water near the lake."
            ],
            [
              "Miyo mader i pater ju en Roma.",
              "My mother and father live in Rome."
            ],
            [
              "Tayo doter i zon sika Baseyu juntamo.",
              "Her daughter and son learn Baseyu together."
            ]
          ]
        },
        {
          "title": "Determiners, demonstratives & predeterminers",
          "text": "Determiners (`anik`, `poku`, `mai`, `kada`, `badi`, `ayi`, `adero`, `dis`, `dat`) precede the noun. Use `dis ni` for \"these\" and `dat ni` for \"those\". The two predeterminers `ala` (all) and `uba` (both) precede any other determiner or possessive.",
          "examples": [
            [
              "Mi jana poku nas en dis xi.",
              "I know a few people in this city."
            ],
            [
              "Nos na ave anik tem alan-din.",
              "We do not have much time today."
            ],
            [
              "Dis ni wan-wu es miyo favori.",
              "These toys are my favorite."
            ],
            [
              "Dat ni anak na va kiku.",
              "Those children will not listen."
            ],
            [
              "Ala miyo dosta i uba dis kitab es aki.",
              "All my friends and both of these books are here."
            ]
          ]
        },
        {
          "title": "Noun gerunds `pag(u)-` & abstract nouns `u(w)-`",
          "text": "Prefix `pag(u)-` to a verb to form an \"act of\" noun gerund (`pagupau` running, `pagukaja` hunting). Prefix `u(w)-` to an adjective or root to form an abstract noun denoting a quality or state (`uwajil` agility, `ukuxi` happiness).",
          "examples": [
            [
              "Tayo pagupau va gaixen agar ta len.",
              "His running will improve if he trains."
            ],
            [
              "Pagukaja es humo xok favori.",
              "Hunting is their favorite hobby."
            ],
            [
              "Pagalim es wazifa juyau.",
              "Teaching is an important job."
            ],
            [
              "Uwajil es uzaruri pora kenajia.",
              "Agility is a necessity for a swordsman."
            ],
            [
              "Ukuxi i usadik es juyau en famile.",
              "Happiness and honesty are important in a family."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Determiners & predeterminers",
          "head": [
            "Word",
            "Role",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`ala`",
              "predeterminer",
              "all",
              "`ala miyo dosta` (all my friends)"
            ],
            [
              "`uba`",
              "predeterminer",
              "both",
              "`uba dis kitab` (both of these books)"
            ],
            [
              "`dis` / `dis ni`",
              "demonstrative",
              "this / these",
              "`dis kitab`, `dis ni wan-wu`"
            ],
            [
              "`dat` / `dat ni`",
              "demonstrative",
              "that / those",
              "`dat tori`, `dat ni anak`"
            ],
            [
              "`anik` / `poku`",
              "quantifier",
              "many, much / few, a little",
              "`anik tem`, `poku nas`"
            ],
            [
              "`mai` / `kada`",
              "distributive",
              "every / each",
              "`mai din`, `kada jen`"
            ],
            [
              "`badi` / `ayi`",
              "indefinite",
              "some / any",
              "`badi voda`, `ayi kitu`"
            ],
            [
              "`adero`",
              "determiner",
              "other, another, different",
              "`adero luga` (another place)"
            ]
          ]
        },
        {
          "title": "Gender modifiers & kinship pairs",
          "head": [
            "Category",
            "Neutral / male",
            "Female",
            "Meaning"
          ],
          "rows": [
            [
              "Modifier",
              "`uma lelaki`",
              "`uma femi`",
              "stallion / mare"
            ],
            [
              "Neutral noun",
              "`esposu`, `neti`, `saudara`",
              "—",
              "spouse, grandchild, sibling"
            ],
            [
              "Parents",
              "`pater`",
              "`mader`",
              "father / mother"
            ],
            [
              "Children",
              "`zon`",
              "`doter`",
              "son / daughter"
            ],
            [
              "Siblings",
              "`birada`",
              "`sister`",
              "brother / sister"
            ],
            [
              "Extended family",
              "`onkel`",
              "`tante`",
              "uncle / aunt"
            ]
          ]
        }
      ],
      "notes": [
        "Predeterminers `ala` and `uba` always come **before** demonstratives and possessives: `ala miyo dosta`, never `miyo ala dosta`.",
        "Never combine `ni` with a cardinal number greater than one: write `dua doma`, not `dua ni doma` or `ni dua doma`.",
        "Baseyu also lets most nouns serve directly as verbs and most verbs as nouns without affixes (see **Verbs**)."
      ],
      "links": [
        {
          "label": "Practise nouns & plurals",
          "href": "#/lesson/by-nouns"
        },
        {
          "label": "Practise determiners",
          "href": "#/lesson/by-determiners"
        }
      ]
    },
    {
      "id": "pronouns",
      "title": "Pronouns, possession & reflexives",
      "source": "Grammar Ch. 4, Ch. 3",
      "lead": "Seven personal pronouns cover every subject and object role, pair with possessive forms, and take `-se` for reflexives.",
      "rules": [
        {
          "title": "Personal pronouns do not change for case",
          "text": "The seven personal pronouns (`mi`, `tu`, `ta`, `nos`, `vos`, `hum`, `ito`) keep the exact same form whether they act as subject, direct object, or object of a preposition. `Ta` is gender-neutral (\"he\" or \"she\"), and `vos` marks plural \"you\".",
          "examples": [
            [
              "Mi viza tu en parke.",
              "I see you in the park."
            ],
            [
              "Ta da done hadia a nos.",
              "He or she gave a gift to us."
            ],
            [
              "Vos kan sid an dis meza.",
              "You all can sit at this table."
            ],
            [
              "Hum da alika mi a humo doma.",
              "They invited me to their house."
            ],
            [
              "Mi da tanci ito en miyo bak-sak.",
              "I found it in my backpack."
            ]
          ]
        },
        {
          "title": "Two ways to express possession",
          "text": "Show possession either by placing a possessive pronoun (`miyo`, `tuyo`, `tayo`, `noso`, `voso`, `humo`, `itoyo`) **before** the noun, or by placing `de` + personal pronoun **after** the noun (`pater de mi`).",
          "examples": [
            [
              "Dis es miyo pater.",
              "This is my father."
            ],
            [
              "Dis es pater de mi.",
              "This is my father."
            ],
            [
              "Tuyo kitab nu es an meza.",
              "Your new book is on the table."
            ],
            [
              "Noso famile ju karib a mer.",
              "Our family lives near the sea."
            ],
            [
              "Humo embua suki wan ko itoyo wan-wu.",
              "Their dog likes to play with its toy."
            ]
          ]
        },
        {
          "title": "Reflexive pronouns with `-se`",
          "text": "Join `-se` to any personal pronoun to refer back to the subject (`mi-se`, `tu-se`, `ta-se`, `nos-se`, `vos-se`, `hum-se`, `ito-se`), or use `jen-se` for general \"oneself\".",
          "examples": [
            [
              "Mi viza mi-se en foto.",
              "I see myself in the photo."
            ],
            [
              "Ta da alim ta-se Baseyu.",
              "She taught herself Baseyu."
            ],
            [
              "Nos da kuzin kana pora nos-se.",
              "We cooked food for ourselves."
            ],
            [
              "Tu xude kuida tu-se mai din.",
              "You should take care of yourself every day."
            ],
            [
              "Hum da dekau hum-se mui jino en testo.",
              "They proved themselves very smart on the test."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Personal, possessive & reflexive pronouns",
          "head": [
            "Person",
            "Personal",
            "Possessive",
            "`de` phrase",
            "Reflexive"
          ],
          "rows": [
            [
              "1st sg.",
              "`mi` (I, me)",
              "`miyo` (my, mine)",
              "`de mi`",
              "`mi-se` (myself)"
            ],
            [
              "2nd sg.",
              "`tu` (you)",
              "`tuyo` (your, yours)",
              "`de tu`",
              "`tu-se` (yourself)"
            ],
            [
              "3rd sg. (animate)",
              "`ta` (he, she)",
              "`tayo` (his, her, hers)",
              "`de ta`",
              "`ta-se` (himself, herself)"
            ],
            [
              "3rd sg. (inanimate)",
              "`ito` (it)",
              "`itoyo` (its)",
              "`de ito`",
              "`ito-se` (itself)"
            ],
            [
              "1st pl.",
              "`nos` (we, us)",
              "`noso` (our, ours)",
              "`de nos`",
              "`nos-se` (ourselves)"
            ],
            [
              "2nd pl.",
              "`vos` (you all)",
              "`voso` (your pl.)",
              "`de vos`",
              "`vos-se` (yourselves)"
            ],
            [
              "3rd pl.",
              "`hum` (they, them)",
              "`humo` (their, theirs)",
              "`de hum`",
              "`hum-se` (themselves)"
            ],
            [
              "General",
              "`jen` (person, one)",
              "`de jen`",
              "`de jen`",
              "`jen-se` (oneself)"
            ]
          ]
        }
      ],
      "notes": [
        "`Ta` covers both \"he\" and \"she\" without marking gender; `ito` refers to things, animals, or clauses.",
        "Note the shorter vowel-final possessives `noso`, `voso`, `humo` alongside `miyo`, `tuyo`, `tayo`, `itoyo`.",
        "Both `miyo kitab` and `kitab de mi` are standard; `de` is especially clear after long noun phrases (`nama de dis luga`)."
      ],
      "links": [
        {
          "label": "Practise pronouns & possessives",
          "href": "#/lesson/by-pronouns"
        },
        {
          "label": "Practise determiners",
          "href": "#/lesson/by-determiners"
        }
      ]
    },
    {
      "id": "adjectives",
      "title": "Adjectives, participles & reduplication",
      "source": "Grammar Ch. 7, Ch. 3",
      "lead": "Adjectives follow the noun (`N–Adj`), derive productively with `-(y)i`, `-(a)ne`, and `-(e)do`, intensify by reduplication, and compare with `mas ... ce`.",
      "rules": [
        {
          "title": "Post-nominal `N–Adj` order & `-(y)i` adjectives",
          "text": "Adjectives follow the noun they modify (`doma nu`, `kursi mura`). Many derived adjectives end in `-(y)i` (inserting `-y-` after a vowel, as in `ruidoyi`, `buleyi`), though plain root adjectives like `bon`, `dai`, `nu`, `xau` need no suffix.",
          "examples": [
            [
              "Mi ju en doma nu.",
              "I live in a new house."
            ],
            [
              "Dis jus es mui savori.",
              "This juice is very tasty."
            ],
            [
              "Dat tori es ruidoyi.",
              "That bird is noisy."
            ],
            [
              "Ta es mui buleyi fi suba.",
              "He is very forgetful in the morning."
            ],
            [
              "Nos da viza puno gau i fulora sundari en parke.",
              "We saw a tall tree and a beautiful flower in the park."
            ]
          ]
        },
        {
          "title": "Continuous `-(a)ne` & past-participle `-(e)do` adjectives",
          "text": "Add `-(a)ne` to a verb to form an active or continuous participle (\"-ing\"). Add `-(e)do` to form a past or passive participle (\"-ed\"). Both follow the noun or appear after `es`.",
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
              "Dis kisa kanxinane es kurta.",
              "This interesting story is short."
            ],
            [
              "Miyo fono es mortedo alan.",
              "My phone is dead now."
            ],
            [
              "Nos es junbido pora kaixi dis rabota.",
              "We are ready to start this work."
            ]
          ]
        },
        {
          "title": "Reduplication for dramatic emphasis",
          "text": "Repeat an adjective or noun with a hyphen to form an emphatic or intensified adjective: `kuxi` → `kuxi-kuxi` (delighted), `joi` → `joi-joi` (overjoyed), `maha` → `maha-maha` (fantastic).",
          "examples": [
            [
              "Mi es kuxi-kuxi ko tuyo hadia.",
              "I am delighted with your gift."
            ],
            [
              "Ni anak da es joi-joi a festa.",
              "The children were overjoyed at the party."
            ],
            [
              "Dat fim nu da es maha-maha.",
              "That new movie was fantastic."
            ],
            [
              "Noso dosta es kuxi-kuxi karan ta da jai.",
              "Our friend is delighted because she won."
            ],
            [
              "Hum da es joi-joi kiwan hum da ariva a mer.",
              "They were overjoyed when they arrived at the sea."
            ]
          ]
        },
        {
          "title": "Comparatives & superlatives",
          "text": "Compare with `... kama` (as ... as), `mas ... ce` (more ... than), `mine ... ce` (less ... than), `betar ... ce` (better ... than), and `pir ... ce` (worse ... than). Form superlatives with `maxi`, `bes`, `asua`, and `minimo` before the adjective.",
          "examples": [
            [
              "Dis kitab es mas bon ce dat kitab.",
              "This book is better than that book."
            ],
            [
              "Ta da bili kursi maxi mura a bazar.",
              "He bought the cheapest chair at the market."
            ],
            [
              "Dis kuzin es maxi savori en xi.",
              "This dish is the tastiest in the city."
            ],
            [
              "Ta da fikar dat ta wude haja paye mas ce ata dolaru pora dis kursi.",
              "She thought she would need to pay more than eight dollars for this chair."
            ],
            [
              "Mas tu fikar, mine tu faham.",
              "The more you think, the less you understand."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Adjective patterns & suffixes",
          "head": [
            "Pattern",
            "Function",
            "Example",
            "Meaning"
          ],
          "rows": [
            [
              "`N + Adj`",
              "attributive modifier",
              "`doma nu`, `kursi mura`",
              "new house, cheap chair"
            ],
            [
              "`-(y)i`",
              "derived adjective",
              "`savori`, `ruidoyi`, `buleyi`",
              "tasty, noisy, forgetful"
            ],
            [
              "`-(a)ne`",
              "continuous participle (`-ing`)",
              "`falikane`, `kanxinane`",
              "flickering, interesting"
            ],
            [
              "`-(e)do`",
              "past participle (`-ed`)",
              "`farizedo`, `mortedo`, `junbido`",
              "frozen, dead, ready"
            ],
            [
              "`X-X`",
              "emphatic reduplication",
              "`kuxi-kuxi`, `joi-joi`, `maha-maha`",
              "delighted, overjoyed, fantastic"
            ]
          ]
        },
        {
          "title": "Comparatives & superlatives",
          "head": [
            "Structure",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`Adj + kama`",
              "as ... as",
              "`forti kama uma` (strong as a horse)"
            ],
            [
              "`mas Adj ce`",
              "more ... than",
              "`mas mura ce dat` (cheaper than that)"
            ],
            [
              "`mine Adj ce`",
              "less ... than",
              "`mine mahal ce dis` (less expensive than this)"
            ],
            [
              "`betar ... ce` / `pir ... ce`",
              "better / worse ... than",
              "`betar ce kabela` (better than before)"
            ],
            [
              "`maxi` / `minimo`",
              "the most / the least",
              "`kursi maxi mura` (cheapest chair)"
            ],
            [
              "`bes` / `asua`",
              "the best / the worst",
              "`bes dosta` (best friend), `asua din` (worst day)"
            ]
          ]
        }
      ],
      "notes": [
        "Not every word ending in `-i` is an adjective (e.g., `kijiji` \"village\", `tori` \"bird\"), and many root adjectives do not end in `-i` (`bon`, `dai`, `xau`, `nu`).",
        "Adverbs modifying an adjective stand **before** the adjective: `doma mui dai` (a very big house), `caramemo forti` (extremely strong).",
        "Use `ce` (not `dat`) for \"than\" in comparisons: `mas dai ce`, `mas ce ata dolaru`."
      ],
      "links": [
        {
          "label": "Practise adjectives",
          "href": "#/lesson/by-adjectives"
        },
        {
          "label": "Practise participles",
          "href": "#/lesson/by-participles"
        },
        {
          "label": "Practise comparatives",
          "href": "#/lesson/by-comparatives"
        }
      ]
    },
    {
      "id": "adverbs",
      "title": "Adverbs, `-(e)mo` & placement rules",
      "source": "Grammar Ch. 5",
      "lead": "Baseyu combines primary adverbs with `-(e)mo` derived adverbs, and places each type in a predictable position around the verb or adjective.",
      "rules": [
        {
          "title": "Derived adverbs with `-(e)mo`",
          "text": "Attach `-(e)mo` to adjectives, nouns, or verbs to create adverbs (inserting `-e-` after a consonant when needed): `silensu` → `silensumo`, `abil` → `abilemo`, `junta` → `juntamo`.",
          "examples": [
            [
              "Ta da anda silensumo upe ni sidi.",
              "She walked quietly up the stairs."
            ],
            [
              "Hum da kanta mui kanbemo a festa.",
              "They sang very cheerfully at the party."
            ],
            [
              "Nos da rabota juntamo an dis kitab.",
              "We worked together on this book."
            ],
            [
              "Miyo sister da jab abilemo a ala suali.",
              "My sister answered capably to all the questions."
            ],
            [
              "Ta da cata kilaro i silensumo ko ni anak.",
              "He spoke clearly and quietly with the children."
            ]
          ]
        },
        {
          "title": "Time & frequency adverbs before the verb",
          "text": "Adverbs of time and frequency (`daima`, `yoku`, `neva`, `xigero`, `tena`, `kam`) go **before** the verb phrase (and after any modal verbs).",
          "examples": [
            [
              "Nos daima va tanci dau bon.",
              "We will always find a good way."
            ],
            [
              "Ta xigero va ariva a luga.",
              "He will soon arrive at the location."
            ],
            [
              "Mi yoku baca kitab fi suare.",
              "I often read books in the evening."
            ],
            [
              "Ta neva inom kafe fi nit.",
              "She never drinks coffee at night."
            ],
            [
              "Nos tena va tembele noso dosta en Roma.",
              "We will again visit our friend in Rome."
            ]
          ]
        },
        {
          "title": "Manner, location, degree & focusing adverbs after the verb",
          "text": "Adverbs of manner (`silensumo`, `kanbemo`), location (`aki`, `tam`), degree, and focus (`solomo`, `pia`) stand **after** the verb they modify.",
          "examples": [
            [
              "Mi es solomo aki aide tuyo sister.",
              "I am only here to help your sister."
            ],
            [
              "Miyo dosta ju tam karib a parke.",
              "My friend lives there near the park."
            ],
            [
              "Ito es sundari aki fi suba.",
              "It is beautiful here in the morning."
            ],
            [
              "Ta da eskeri mesaje rapida i kilaro.",
              "She wrote the message quickly and clearly."
            ],
            [
              "Nos da kula apel i da inom ca pia.",
              "We ate apples and drank tea too."
            ]
          ]
        },
        {
          "title": "Adverbs modifying adjectives and other adverbs",
          "text": "When an adverb modifies an adjective or another adverb, place it directly **before** the word it modifies (`mui kuxi`, `caramemo forti`, `tai mahal`, `mui kanbemo`).",
          "examples": [
            [
              "Nos da es mui kuxi ko tuyo rabota.",
              "We were very happy with your work."
            ],
            [
              "Tuyo pater es caramemo forti.",
              "Your father is extremely strong."
            ],
            [
              "Dat kar nu es tai mahal pora mi.",
              "That new car is too expensive for me."
            ],
            [
              "Ta da pau mui rapida en parke.",
              "He ran very fast in the park."
            ],
            [
              "Hum da kanta caramemo kanbemo a festa.",
              "They sang extremely cheerfully at the party."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Core primary adverbs",
          "head": [
            "Group",
            "Adverbs"
          ],
          "rows": [
            [
              "Time & frequency",
              "`alan` (now), `daima` (always), `yoku` (often), `neva` (never), `kam` (barely, seldom), `xigero` (soon), `tena` (again), `kabela` (before), `duran` (during), `hata` (until), `bado` (yet, still), `we` (not yet)"
            ],
            [
              "Location",
              "`aki` (here), `tam` (there), `karib` (near, around)"
            ],
            [
              "Degree & focus",
              "`mui` (very), `tai` (too), `kuasi` (almost), `solomo` (only), `pia` (also), `adimo` (additionally), `juntamo` (together)"
            ],
            [
              "Logic & discourse",
              "`asi` (so, thus), `badilamo` (instead), `tel` (such), `ama` (either), `dara` (by)"
            ],
            [
              "Interrogative / relative",
              "`kem` (who), `ki` (what), `kahan` (where), `kiwan` (when), `kiyon` (why), `komu` (how)"
            ]
          ]
        }
      ],
      "notes": [
        "Time/frequency adverbs precede the verb phrase (`Nos daima va ...`), whereas manner and place adverbs follow the verb (`... anda silensumo`, `... es aki`).",
        "Interrogative adverbs (`kahan`, `kiwan`, etc.) also serve as relative adverbs introducing place or time clauses (see **Relative & content clauses**).",
        "`We` (\"not yet\") contrasts with `ja` (\"already\") and `bado` (\"still, yet\")."
      ],
      "links": [
        {
          "label": "Practise adverbs",
          "href": "#/lesson/by-adverbs"
        }
      ]
    },
    {
      "id": "verbforms",
      "title": "Verbs, voice, mood, imperatives & negation",
      "source": "Grammar Ch. 6",
      "lead": "Baseyu verbs never conjugate. Pre-verbal particles handle tense, aspect, mood, passive voice, commands, and negation in a fixed slot order.",
      "rules": [
        {
          "title": "Strict SVO, transitivity & copula `es`",
          "text": "Transitive verbs take a bare direct object right after the verb, while intransitive verbs use a preposition for destination or location (`anda a dukan`). Use `es` to link a subject to a noun, adjective, or prepositional predicate.",
          "examples": [
            [
              "Mi da anda.",
              "I walked."
            ],
            [
              "Mi da anda a dukan.",
              "I walked to the store."
            ],
            [
              "Miyo dosta da baca kitab nu.",
              "My friend read a new book."
            ],
            [
              "Noso yixa es mui jentil i hakim.",
              "Our doctor is very kind and wise."
            ],
            [
              "Ta da done fulora sundari a tayo mader.",
              "He gave a beautiful flower to his mother."
            ]
          ]
        },
        {
          "title": "Negation `na` always comes first",
          "text": "Negate a verb by placing `na` **before** the verb and before all tense, aspect, mood, or passive particles. The full pre-verbal order is: `(Subject) – Negation – Time adverb – Passive – Tense – Mood – Continuous – Verb`.",
          "examples": [
            [
              "Mi na faham dis jumela.",
              "I do not understand this sentence."
            ],
            [
              "Nos na da rabota an ayi kitu alan-din.",
              "We did not work on anything today."
            ],
            [
              "Ta na va komen a festa fi suare.",
              "She will not come to the party in the evening."
            ],
            [
              "Mi na wude bili dat kar mahal.",
              "I would not buy that expensive car."
            ],
            [
              "Hum na da zai kiku a alimajia.",
              "They were not listening to the teacher."
            ]
          ]
        },
        {
          "title": "Passive voice with `be`",
          "text": "Form the passive voice by placing `be` before the verb (or before tense and `zai`). Express the agent with `dara` (\"by\").",
          "examples": [
            [
              "Kitab be baca dara anik jen.",
              "The book is read by many people."
            ],
            [
              "Kitab be zai baca dara mi.",
              "The book is being read by me."
            ],
            [
              "Kana da be kuzin dara miyo pater.",
              "The food was cooked by my father."
            ],
            [
              "Doma nu va be bauna en dis kijiji.",
              "A new house will be built in this village."
            ],
            [
              "Mesaje na be da arsalu kabela-din.",
              "The message was not sent yesterday."
            ]
          ]
        },
        {
          "title": "Imperative `e` & prohibition `ne`",
          "text": "Place `e` at the start of an imperative sentence to add emphasis or formality to a command, request, or warning. Start a negative command (prohibition) with `ne` — never `na` alone or `e na`.",
          "examples": [
            [
              "E kiku a mi!",
              "Listen to me!"
            ],
            [
              "E cukua dat bak-sak.",
              "Grab that backpack."
            ],
            [
              "E komen aki i sid an kursi!",
              "Come here and sit on the chair!"
            ],
            [
              "Ne kula dat!",
              "Do not eat that!"
            ],
            [
              "Ne bule porta tuyo tiket a tiren-jan.",
              "Do not forget to bring your ticket to the train station."
            ]
          ]
        },
        {
          "title": "Verbing, nominalization & causative `-(i)za` / `-(i)zan`",
          "text": "Most nouns can serve directly as verbs and most verbs as nouns with zero affixes (`ai` love / to love). To turn an adjective or noun into a causative verb (\"-ize, -ify\"), add `-(i)za`; add `-(i)zan` for the resulting process or state noun (\"-ization\").",
          "examples": [
            [
              "Mi ai miyo birada i sister.",
              "I love my brother and sister."
            ],
            [
              "Nos uba ave ai amik pora muzik.",
              "We both have a profound love for music."
            ],
            [
              "Kuzinajia bon daima haja afilaza tayo caku.",
              "A good chef always needs to sharpen his knife."
            ],
            [
              "Mi na suki duramaza ni kadan.",
              "I do not like to dramatize situations."
            ],
            [
              "Dis fosil es natija de batuzan.",
              "This fossil is a result of petrification."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Pre-verbal particles at a glance",
          "head": [
            "Category",
            "Particles",
            "Meaning"
          ],
          "rows": [
            [
              "Tense",
              "`da`, `dulu`, `va`",
              "past, distant past, future (bare verb = present)"
            ],
            [
              "Aspect",
              "`zai`, `ja`, `vu`, `sap`, `we`",
              "continuous, perfect/already, imminent past, imminent future, not yet"
            ],
            [
              "Mood & modal",
              "`wude`, `xude`, `kude`, `kan`, `muza`",
              "would, should, could, can, must"
            ],
            [
              "Voice",
              "`be`",
              "passive voice (agent with `dara`)"
            ],
            [
              "Negation",
              "`na`",
              "declarative negation (always precedes verb particles)"
            ],
            [
              "Imperative",
              "`e`, `ne`",
              "emphatic/formal command, negative command (don't)"
            ]
          ]
        },
        {
          "title": "Pre-verbal slot order",
          "head": [
            "Slot",
            "Element",
            "Example"
          ],
          "rows": [
            [
              "1",
              "Subject",
              "`Mi` / `Kitab`"
            ],
            [
              "2",
              "Negation",
              "`na`"
            ],
            [
              "3",
              "Time / frequency adverb",
              "`daima` / `xigero`"
            ],
            [
              "4",
              "Passive",
              "`be`"
            ],
            [
              "5",
              "Tense",
              "`da` / `va` / `dulu`"
            ],
            [
              "6",
              "Mood",
              "`wude` / `xude` / `kude`"
            ],
            [
              "7",
              "Continuous",
              "`zai`"
            ],
            [
              "8",
              "Main verb",
              "`kula` / `baca`"
            ]
          ],
          "note": "See the **Verb tenses** chapter right above for full timelines, compound stacks, and 14 worked tense/mood/voice cards."
        }
      ],
      "notes": [
        "Grammar Ch. 6 prints `duara` once for the passive agent, while `word-list.csv` and Ch. 5 standardize `dara`. Always use `dara`.",
        "Use `no` only as the standalone interjection (\"No.\"), never before a verb — declarative verb negation is always `na`.",
        "Informal imperatives can omit `e` (`Toma tuyo tem.`), while `e` adds emphasis or polite formality (`E pardon mi.`)."
      ],
      "links": [
        {
          "label": "Practise SVO & copula",
          "href": "#/lesson/by-svo"
        },
        {
          "label": "Practise tenses",
          "href": "#/lesson/by-tense"
        },
        {
          "label": "Practise aspect",
          "href": "#/lesson/by-aspect"
        },
        {
          "label": "Practise mood",
          "href": "#/lesson/by-mood"
        },
        {
          "label": "Practise imperatives",
          "href": "#/lesson/by-imperative"
        },
        {
          "label": "Practise passive voice",
          "href": "#/lesson/by-passive"
        },
        {
          "label": "Practise negation & order",
          "href": "#/lesson/by-negation-order"
        }
      ]
    },
    {
      "id": "prepositions",
      "title": "Prepositions & adposition fronting",
      "source": "Grammar Ch. 8",
      "lead": "Baseyu prepositions precede their noun phrase in main clauses and can front before `yan` or interrogative words in subordinate clauses.",
      "rules": [
        {
          "title": "Spatial & relational prepositions",
          "text": "Core prepositions mark location, direction, accompaniment, means, and possession: `a` (at location, to), `en` (in, into), `an` (on), `de` (of, from), `ko` (with), `beza` (without), `atas` (above), `nije` (under), `entaro` (between), `abura` (through), `anti` (against), `via` (by means of), `dara` (by), `kama` (as).",
          "examples": [
            [
              "Kitab es an meza en sala.",
              "The book is on the table in the room."
            ],
            [
              "Nos da anda abura parke ko noso embua.",
              "We walked through the park with our dog."
            ],
            [
              "Kat lala nije kursi.",
              "The cat sleeps under the chair."
            ],
            [
              "Mi kan paye via karda o moneta.",
              "I can pay by card or cash."
            ],
            [
              "Tori vole atas puno i entaro dua doma.",
              "The bird flies above the tree and between two houses."
            ]
          ]
        },
        {
          "title": "Time prepositions: `fi`, `kabela`, `duran`, `hata`",
          "text": "Use `fi` for clock or calendar time (\"at, in, on\" a time), reserving `a` for spatial location and recipients. `Kabela` (before), `duran` (during), and `hata` (until) frame time spans.",
          "examples": [
            [
              "Mi inom kafe fi suba.",
              "I drink coffee in the morning."
            ],
            [
              "Nos va temu a parke fi suare.",
              "We will meet at the park in the evening."
            ],
            [
              "Ta da baca kitab duran safar.",
              "She read a book during the trip."
            ],
            [
              "E fin tuyo rabota kabela nit.",
              "Finish your work before night."
            ],
            [
              "Mi da pauza aki hata tuyo ariva.",
              "I waited here until your arrival."
            ]
          ]
        },
        {
          "title": "Adposition fronting in relative & question clauses",
          "text": "When a preposition governs the object of a relative or interrogative clause, place it directly before `yan` or the interrogative pronoun (`en yan`, `ko kem`, `pora ki`, `an ki`).",
          "examples": [
            [
              "Dis es kijiji en yan mi ju.",
              "This is the village in which I live."
            ],
            [
              "Ko kem tu da iku a sinema?",
              "With whom did you go to the cinema?"
            ],
            [
              "Pora ki tu da bili dis hadia?",
              "For what did you buy this gift?"
            ],
            [
              "Dosta a yan mi da arsalu mesaje da jab.",
              "The friend to whom I sent the message replied."
            ],
            [
              "Kahan es tu de?",
              "Where are you from?"
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Baseyu prepositions",
          "head": [
            "Preposition",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`a`",
              "at (location), to (destination / recipient)",
              "`iku a dukan`, `done a mi`"
            ],
            [
              "`abura`",
              "through, across",
              "`anda abura parke`"
            ],
            [
              "`an`",
              "on, onto",
              "`an meza`, `an mapa`"
            ],
            [
              "`anti`",
              "against, opposed to",
              "`anti dis ide`"
            ],
            [
              "`atas`",
              "above, over",
              "`atas puno`"
            ],
            [
              "`beza`",
              "without",
              "`kafe beza sukar`"
            ],
            [
              "`dara`",
              "by (agent)",
              "`be baca dara mi`"
            ],
            [
              "`de`",
              "of, from, belonging to",
              "`pater de mi`, `de Nihon`"
            ],
            [
              "`en`",
              "in, into",
              "`en doma`, `en Baseyu`"
            ],
            [
              "`entaro`",
              "between, among",
              "`entaro dua doma`"
            ],
            [
              "`fi`",
              "at, in, on (time)",
              "`fi suba`, `fi nit`"
            ],
            [
              "`hata`",
              "until, even",
              "`hata suare`"
            ],
            [
              "`kabela`",
              "before",
              "`kabela nit`"
            ],
            [
              "`kama`",
              "as, like",
              "`rabota kama yixa`"
            ],
            [
              "`ko`",
              "with",
              "`wan ko dosta`"
            ],
            [
              "`nije`",
              "below, under",
              "`nije kursi`"
            ],
            [
              "`pora`",
              "for",
              "`pora tu`, `pora dis kursi`"
            ],
            [
              "`via`",
              "by means of, via",
              "`paye via karda`"
            ]
          ]
        }
      ],
      "notes": [
        "Distinguish `a` (spatial location / destination / recipient) from `fi` (time): `Nos temu a bazar fi suba.`",
        "`Via` marks an instrument or method (`paye via karda`), whereas `dara` marks the passive agent (`be eskeri dara ta`).",
        "In casual questions with `kahan`, `de` can also appear at the end (`Kahan es tu de?` \"Where are you from?\")."
      ],
      "links": [
        {
          "label": "Practise prepositions",
          "href": "#/lesson/by-prepositions"
        }
      ]
    },
    {
      "id": "conjunctions",
      "title": "Conjunctions & subordinate clauses",
      "source": "Grammar Ch. 9",
      "lead": "Coordinating conjunctions link equal elements, while subordinating clauses can open or follow the main clause.",
      "rules": [
        {
          "title": "Coordinating conjunctions",
          "text": "Join equal words, phrases, or independent clauses with `i` (and), `o` (or), `dan` (but), `bado` (yet, still), `pora` (for), `asi` (so, thus), and `miama` (however).",
          "examples": [
            [
              "Mi suki kafe i ca.",
              "I like coffee and tea."
            ],
            [
              "Tu yau apel o banana?",
              "Do you want an apple or a banana?"
            ],
            [
              "Mi es fameyi, dan mi na ave kana.",
              "I am hungry, but I have no food."
            ],
            [
              "Ta da rabota anik, asi ta es taka alan.",
              "He worked a lot, so he is tired now."
            ],
            [
              "Dis ruta es lon, bado ito es sundari.",
              "This road is long, yet it is beautiful."
            ]
          ]
        },
        {
          "title": "Conditional, causal, contrast & purpose clauses",
          "text": "Use `agar` for conditions (\"if\"), `karan` for causes (\"because\"), `miama` for concession (\"although\"), and `asi` for purpose (\"so that\"). A subordinate clause may precede or follow the main clause; put a comma after a fronted clause.",
          "examples": [
            [
              "Agar tu suki mi, mi va suki tu.",
              "If you like me, I will like you."
            ],
            [
              "Mi zai rahat, karan mi es taka.",
              "I am resting, because I am tired."
            ],
            [
              "Miama mi es joven, mi na suki dis sinema.",
              "Although I am young, I do not like this movie."
            ],
            [
              "Mi da sika Baseyu asi mi kan cata ko anik jen.",
              "I learned Baseyu so that I can speak with many people."
            ],
            [
              "Agar tenki es bon nista-din, nos va iku a mer.",
              "If the weather is good tomorrow, we will go to the sea."
            ]
          ]
        },
        {
          "title": "Temporal clauses with `kabela`, `pos`, `kiwan` & `duran`",
          "text": "Link events in time with `kabela` (before), `pos` (after), `kiwan` (when), and `duran` (while/during).",
          "examples": [
            [
              "Kabela nos da ju juntamo, nos da cata.",
              "Before we lived together, we talked."
            ],
            [
              "Mi na da es tam pos tu da likai.",
              "I was not there after you left."
            ],
            [
              "Mi da es kuxi kiwan mi da ju en kijiji.",
              "I was happy when I lived in the village."
            ],
            [
              "Ta da kiku a muzik duran ta da rabota.",
              "She listened to music while she worked."
            ],
            [
              "Pos nos va fin kula, nos va anda en parke.",
              "After we finish eating, we will walk in the park."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Conjunction reference",
          "head": [
            "Conjunction",
            "Type",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`i`",
              "coordinating",
              "and",
              "`pater i mader`"
            ],
            [
              "`o`",
              "coordinating",
              "or",
              "`ca o kafe`"
            ],
            [
              "`dan`",
              "coordinating",
              "but",
              "`xau, dan forti`"
            ],
            [
              "`bado`",
              "coordinating",
              "yet, still",
              "`bado es farizedo`"
            ],
            [
              "`agar`",
              "conditional",
              "if, whether",
              "`Agar tu komen, ...`"
            ],
            [
              "`karan`",
              "causal",
              "because",
              "`... karan mi es taka.`"
            ],
            [
              "`miama`",
              "contrast",
              "although, however",
              "`Miama ito es mahal, ...`"
            ],
            [
              "`asi`",
              "result / purpose",
              "so, thus, so that",
              "`... asi mi kan cata.`"
            ],
            [
              "`kabela` / `pos`",
              "temporal",
              "before / after",
              "`Kabela nos da iku, ...`"
            ],
            [
              "`kiwan` / `duran`",
              "temporal",
              "when / while, during",
              "`... kiwan tu likai.`"
            ],
            [
              "`hata` / `kirome`",
              "extent / exclusion",
              "until / except, besides",
              "`hata tu ariva`"
            ]
          ]
        }
      ],
      "notes": [
        "When a subordinate clause precedes the main clause, a comma is standard for clarity (`Agar tu suki mi, mi va suki tu.`).",
        "Grammar Ch. 9 mentions `kunda` in its temporal heading, but uses `kiwan` in its own example and `word-list.csv` lists only `kiwan`. Always use `kiwan`.",
        "Note that `asi` can express either consequence (\"so, therefore\") or purpose (\"so that\")."
      ],
      "links": [
        {
          "label": "Practise conjunctions",
          "href": "#/lesson/by-conjunctions"
        }
      ]
    },
    {
      "id": "questions",
      "title": "Yes-no, confirmation & wh-questions",
      "source": "Grammar Ch. 10",
      "lead": "Baseyu never inverts subjects and verbs to ask a question: add `ma` or `ba` at the end, or front an interrogative word.",
      "rules": [
        {
          "title": "Yes/no questions with final `ma`",
          "text": "Keep normal SVO word order, place `ma` at the end of the sentence, raise intonation in speech, and end with `?` in writing. Reply with `Ya` (yes) or `No` (no).",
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
              "Ito es dur de aki ma?",
              "Is it far from here?"
            ],
            [
              "Dis kuzin pikanta es bon ma?",
              "Is this spicy dish good?"
            ]
          ]
        },
        {
          "title": "Softening & confirmation with final `ba`",
          "text": "Place `ba` at the end of a question to soften a request or seek polite confirmation (similar to \"right?\" or \"would you?\").",
          "examples": [
            [
              "Tu kan tupa zubala ba?",
              "Can you take out the trash?"
            ],
            [
              "Tu kan aide mi ko dis sak ba?",
              "Could you help me with this bag?"
            ],
            [
              "Nos va temu a bazar ba?",
              "We will meet at the market, right?"
            ],
            [
              "Tu da baca miyo mesaje ba?",
              "You read my message, right?"
            ],
            [
              "Tu kan dekau mi an mapa ba?",
              "Can you show me on the map?"
            ]
          ]
        },
        {
          "title": "Content (wh-) questions",
          "text": "Place the interrogative word (`kem`, `ki`, `kahan`, `kiwan`, `kiyon`, `komu`) at the beginning of the sentence and end with `?`. Do not add `ma` to a wh-question.",
          "examples": [
            [
              "Kem da eskeri dis kitab?",
              "Who wrote this book?"
            ],
            [
              "Ki es tuyo nama?",
              "What is your name?"
            ],
            [
              "Kahan es hospital?",
              "Where is the hospital?"
            ],
            [
              "Kiwan tu va ariva?",
              "When will you arrive?"
            ],
            [
              "Komu tu dize dis en Baseyu?",
              "How do you say this in Baseyu?"
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Question markers & interrogative words",
          "head": [
            "Word",
            "Position",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`ma`",
              "sentence-final",
              "yes/no question",
              "`Tu es junbido ma?`"
            ],
            [
              "`ba`",
              "sentence-final",
              "soft request / confirmation",
              "`Tu kan tupa zubala ba?`"
            ],
            [
              "`kem`",
              "sentence-initial",
              "who",
              "`Kem da komen?`"
            ],
            [
              "`ki`",
              "sentence-initial",
              "what / which",
              "`Ki tu da dize?`, `Ki din es ito?`"
            ],
            [
              "`kahan`",
              "sentence-initial",
              "where",
              "`Kahan tu ju?`"
            ],
            [
              "`kiwan`",
              "sentence-initial",
              "when",
              "`Kiwan ito likai?`"
            ],
            [
              "`kiyon`",
              "sentence-initial",
              "why",
              "`Kiyon tu es duka?`"
            ],
            [
              "`komu`",
              "sentence-initial",
              "how",
              "`Komu mi ariva a bazar?`"
            ]
          ]
        }
      ],
      "notes": [
        "Always end a `ma` question with `?` in prose, and never put `ma` at the start of the sentence.",
        "`Ki` can also act as an interrogative determiner before a noun (`Ki tem es ito?` \"What time is it?\", `Ki konta dis?` \"How much is this?\").",
        "After `No,` in a negative answer, still negate the verb with `na`: `No, mi na faham.`"
      ],
      "links": [
        {
          "label": "Practise yes/no questions",
          "href": "#/lesson/by-questions-yn"
        },
        {
          "label": "Practise wh-questions",
          "href": "#/lesson/by-questions-wh"
        }
      ]
    },
    {
      "id": "relatives",
      "title": "Relative & content clauses (`yan`, `cewa`, `dat`)",
      "source": "Grammar Ch. 3, Ch. 5, Ch. 8",
      "lead": "Relative clauses follow the noun with `yan`, relative adverbs `kahan`/`kiwan` link place and time clauses, and `cewa`/`dat` introduce content clauses.",
      "rules": [
        {
          "title": "Relative clauses with `yan` (subject & object gaps)",
          "text": "Place `yan` (\"who, which, that\") directly after the noun it modifies. Leave the subject or object position inside the clause empty — Baseyu uses no resumptive pronoun.",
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
              "Dosta yan ju en Tokio va tembele nos.",
              "The friend who lives in Tokyo will visit us."
            ],
            [
              "Kana yan miyo pater da kuzin es mui savori.",
              "The food that my father cooked is very tasty."
            ],
            [
              "Tori yan zai kanta an puno es bilu.",
              "The bird that is singing on the tree is blue."
            ]
          ]
        },
        {
          "title": "Prepositional relatives (stranded vs. fronted)",
          "text": "When the noun plays the role of a prepositional object inside the relative clause, Baseyu allows either a stranded preposition (`doma yan mi ju en`) or adposition fronting right before `yan` (`kijiji en yan mi ju`).",
          "examples": [
            [
              "Dis es doma yan mi ju en.",
              "This is the house that I live in."
            ],
            [
              "Dis es kijiji en yan mi ju.",
              "This is the village in which I live."
            ],
            [
              "Dosta ko yan mi da rabota es mui jino.",
              "The friend with whom I worked is very smart."
            ],
            [
              "Kursi an yan kat zai lala es lau.",
              "The chair on which the cat is sleeping is old."
            ],
            [
              "Luga a yan nos va safar es karib a mer.",
              "The place to which we will travel is near the sea."
            ]
          ]
        },
        {
          "title": "Relative adverbs `kahan` & `kiwan`",
          "text": "Use `kahan` (where) and `kiwan` (when) to attach a place or time clause to the main clause. Do not use `kahan` or `kiwan` in place of `yan` for ordinary noun modifiers.",
          "examples": [
            [
              "Mi ju en Maderid, kahan mi rabota.",
              "I live in Madrid, where I work."
            ],
            [
              "Toma noso mel, kiwan tu likai.",
              "Take our mail when you leave."
            ],
            [
              "Nos da temu a parke, kahan ni anak wan.",
              "We met at the park, where the children play."
            ],
            [
              "Mi da es kuxi kiwan mi da viza tu.",
              "I was happy when I saw you."
            ],
            [
              "Ta va xokan mi kiwan ta ariva a doma.",
              "She will call me when she arrives home."
            ]
          ]
        },
        {
          "title": "Content clauses with `cewa` and `dat`",
          "text": "Introduce reported speech, thoughts, or facts (\"that ...\") with the content-clause particle `cewa` or with `dat`.",
          "examples": [
            [
              "Mi jana cewa ta es en xi.",
              "I know that he is in the city."
            ],
            [
              "Ta da dize cewa nos va kaixi zau.",
              "She said that we will start early."
            ],
            [
              "Mi karedi cewa dis dau es sahi.",
              "I believe that this way is right."
            ],
            [
              "Ta da fikar dat ta wude haja paye mas.",
              "She thought that she would need to pay more."
            ],
            [
              "Nos axa cewa vos va suki dis kisa.",
              "We hope that you all will like this story."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Subordinate clause linkers",
          "head": [
            "Linker",
            "Role",
            "Pattern",
            "Example"
          ],
          "rows": [
            [
              "`yan`",
              "relative clause (subject / object)",
              "`N + yan + clause`",
              "`kitab yan tu da baca`"
            ],
            [
              "`Prep + yan`",
              "fronted prepositional relative",
              "`N + Prep + yan + clause`",
              "`kijiji en yan mi ju`"
            ],
            [
              "`kahan`",
              "relative adverb of place",
              "`... , kahan + clause`",
              "`en Maderid, kahan mi rabota`"
            ],
            [
              "`kiwan`",
              "relative adverb of time",
              "`... kiwan + clause`",
              "`kiwan tu likai`"
            ],
            [
              "`cewa` / `dat`",
              "content clause (\"that\")",
              "`V + cewa/dat + clause`",
              "`Mi jana cewa ta es aki.`"
            ]
          ]
        }
      ],
      "notes": [
        "Never leave `yan` dangling at the end of a clause — it always introduces the relative clause that follows.",
        "Use `yan` to modify a noun phrase (`jen yan ...`, `kitab yan ...`); use `cewa` or `dat` for a content clause after a verb of thinking, knowing, or saying.",
        "Adposition fronting (`en yan`, `ko yan`, `a yan`) is the cleanest choice whenever a preposition would otherwise be stranded."
      ],
      "links": [
        {
          "label": "Practise relative clauses",
          "href": "#/lesson/by-relatives"
        },
        {
          "label": "Practise relative adverbs & content clauses",
          "href": "#/lesson/by-rel-adv-content"
        }
      ]
    },
    {
      "id": "numbers",
      "title": "Cardinal numbers, compounds & ordinals",
      "source": "Grammar Ch. 11, Ch. 3",
      "lead": "Numbers build regularly with hyphens, act as pre-nominal quantifiers without `ni`, and form ordinals after the noun with `di`.",
      "rules": [
        {
          "title": "Cardinal numbers as quantifiers",
          "text": "Place a cardinal number directly before the noun. When the number is greater than one (`dua`, `san`, `epat`, ...), omit the plural particle `ni`.",
          "examples": [
            [
              "Mi ave un kat i dua embua.",
              "I have one cat and two dogs."
            ],
            [
              "Ta malik saba embua en kijiji.",
              "She owns seven dogs in the village."
            ],
            [
              "San tori sid an puno gau.",
              "Three birds sit on the tall tree."
            ],
            [
              "Nos da bili lima apel a bazar.",
              "We bought five apples at the market."
            ],
            [
              "Ta va pauza aki pora das minut.",
              "He will wait here for ten minutes."
            ]
          ]
        },
        {
          "title": "Hyphenated compound numbers",
          "text": "Build numbers above ten by joining digits and place values (`das` 10, `sat` 100, `elfu` 1,000, `milon`, `bilon`) with hyphens: `das-un` (11), `dua-das` (20), `dua-sat-epat-das-dua` (242).",
          "examples": [
            [
              "Sala ave das-dua kursi.",
              "The room has twelve chairs."
            ],
            [
              "Miyo birada ave dua-das tahun.",
              "My brother is twenty years old."
            ],
            [
              "Dis kitab ave dua-sat-epat-das-dua paji.",
              "This book has two hundred and forty-two pages."
            ],
            [
              "Kijiji ave lima-elfu-saba-sat-san jen.",
              "The village has five thousand seven hundred and three people."
            ],
            [
              "Nos da anda san-das minut a parke.",
              "We walked thirty minutes to the park."
            ]
          ]
        },
        {
          "title": "Ordinal numbers with `di`",
          "text": "Form ordinal numbers (first, second, third...) by placing `di` followed by the cardinal number **after** the noun: `kitab di un` (first book), `din di dua` (second day).",
          "examples": [
            [
              "Dis es miyo kitab di un.",
              "This is my first book."
            ],
            [
              "Nos va ariva fi din di dua.",
              "We will arrive on the second day."
            ],
            [
              "Sala di san es karib a sidi.",
              "The third room is near the stairs."
            ],
            [
              "Ta da baca paji di das kabela-din.",
              "She read the tenth page yesterday."
            ],
            [
              "Dosta di lima da jai en testo.",
              "The fifth friend won the test."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "Baseyu numbers",
          "head": [
            "Value",
            "Baseyu",
            "Value",
            "Baseyu"
          ],
          "rows": [
            [
              "0",
              "`zero`",
              "10",
              "`das`"
            ],
            [
              "1",
              "`un`",
              "11 / 12",
              "`das-un` / `das-dua`"
            ],
            [
              "2",
              "`dua`",
              "20 / 30",
              "`dua-das` / `san-das`"
            ],
            [
              "3",
              "`san`",
              "40",
              "`epat-das`"
            ],
            [
              "4",
              "`epat`",
              "100",
              "`sat`"
            ],
            [
              "5",
              "`lima`",
              "1,000",
              "`elfu`"
            ],
            [
              "6",
              "`sis`",
              "1,000,000",
              "`milon`"
            ],
            [
              "7",
              "`saba`",
              "1,000,000,000",
              "`bilon`"
            ],
            [
              "8",
              "`ata`",
              "242",
              "`dua-sat-epat-das-dua`"
            ],
            [
              "9",
              "`tisa`",
              "1st / 2nd / 3rd",
              "`N di un` / `N di dua` / `N di san`"
            ]
          ]
        }
      ],
      "notes": [
        "Cardinals go **before** the noun (`un kitab`, `dua kitab`); ordinals with `di` go **after** the noun (`kitab di un`, `kitab di dua`).",
        "`Di` must always be followed by a number — never leave `di` standing alone.",
        "Zero and one do not imply plurality; for numbers 2 and above, the number itself makes `ni` redundant."
      ],
      "links": [
        {
          "label": "Practise numbers & ordinals",
          "href": "#/lesson/by-numbers"
        }
      ]
    },
    {
      "id": "affixes",
      "title": "Compounds & the 39 productive affixes",
      "source": "Grammar Ch. 2, Ch. 3, Ch. 12",
      "lead": "Baseyu builds new vocabulary transparently through Modifier–Head hyphenated compounds and exactly 39 productive affixes.",
      "rules": [
        {
          "title": "Modifier–Head hyphenated compounds",
          "text": "Join two words with a hyphen in **Modifier–Head** order: the first word narrows the meaning of the second head word (`kuzin-kitab` cookbook, `bak-sak` backpack, `wan-wu` toy, `kijiji-jen` villager).",
          "examples": [
            [
              "Mi da bili kuzin-kitab a kitaberia.",
              "I bought a cookbook at the bookstore."
            ],
            [
              "E cukua tuyo bak-sak kabela tu likai.",
              "Grab your backpack before you leave."
            ],
            [
              "Kahan es tiren-jan de dis xi?",
              "Where is the train station of this city?"
            ],
            [
              "Kijiji-jen da aide nos tanci ruta.",
              "The villager helped us find the road."
            ],
            [
              "Miyo kompu-ci nu rabota mui rapida.",
              "My new computer works very fast."
            ]
          ]
        },
        {
          "title": "Euphony connectors preserve `(C)V(C)`",
          "text": "Roots never change form when an affix is added. Instead, the affix supplies a parenthesized connecting vowel to separate two consonants (`jardin + -(o)wala` → `jardinowala`) or a connecting consonant to separate two vowels (`u(w)- + ajil` → `uwajil`, `arte + -(a)jia` → `artejia`).",
          "examples": [
            [
              "Artejia da canzau imaje sundari.",
              "The artist created a beautiful picture."
            ],
            [
              "Jardinowala kuida ala puno en parke.",
              "The gardener takes care of all the trees in the park."
            ],
            [
              "Uwabil de dis anak es maha.",
              "The ability of this child is great."
            ],
            [
              "Ta da rehuniza ko tayo famile.",
              "She reunited with her family."
            ],
            [
              "Dis kitu es nanamabil.",
              "This thing is unnamable."
            ]
          ]
        },
        {
          "title": "Six agent & person affixes",
          "text": "Baseyu distinguishes six person-forming affixes: `-(e)re` (habitual doer), `-(o)wala` (caretaker/profession), `-(a)jia` (specialist in art, trade, or science), `-(a)jen` (nationality/region), `-(y)is` (religion/philosophy), and prefix `ma(h)-` (person acted upon). You can also compound with `-jen`.",
          "examples": [
            [
              "Eskire pau rapida an montan.",
              "The skier moves fast on the mountain."
            ],
            [
              "Barowala da done voda a nos.",
              "The bartender gave water to us."
            ],
            [
              "Dentajia rabota karib a hospital.",
              "The dentist works near the hospital."
            ],
            [
              "Nihonajen da sika Baseyu en un tahun.",
              "The Japanese person learned Baseyu in one year."
            ],
            [
              "Budayis i matalak da cata en parke.",
              "The Buddhist and the divorcee talked in the park."
            ]
          ]
        },
        {
          "title": "Places, languages, degree & size suffixes",
          "text": "Derive shops with `-(e)ria`, regions or domains with `-(y)ia`, languages with `-(e)yu`, sciences with `-(i)loji`, beliefs with `-(i)sem`, degree/amount with `-(i)du`, ability with `-(a)bil`, diminutives with `-(y)et`, and augmentatives with `-(i)xa`.",
          "examples": [
            [
              "Nos da bili kitab a kitaberia i kana a bakeria.",
              "We bought a book at the bookstore and food at the bakery."
            ],
            [
              "Rejayia kadim da sunzai karib a mer.",
              "The ancient kingdom existed near the sea."
            ],
            [
              "Ta cata Baseyu, Engaleyu, i Nihoneyu.",
              "She speaks Baseyu, English, and Japanese."
            ],
            [
              "Daidu i amikidu de dis lak es maha.",
              "The bigness and depth of this lake are great."
            ],
            [
              "Hum ju en domayet karib a buset.",
              "They live in a cottage near the mini-bus."
            ]
          ]
        },
        {
          "title": "Productive prefixes",
          "text": "Combine roots with negation and reversal prefixes (`na(n)-`, `we(h)-`, `bez(a)-`, `dis(a)-`, `mis(a)-`), repetition and relation prefixes (`re(h)-`, `ko(w)-`, `anti(y)-`, `adi(y)-`), and spatial/scope prefixes (`a(h)-`, `aus(i)-`, `en(i)-`, `entar(o)-`, `pan(a)-`, `pur(i)-`, `uber(a)-`).",
          "examples": [
            [
              "Mi da misafaham tuyo mesaje.",
              "I misunderstood your message."
            ],
            [
              "Nos va korabota an dis pureskeri.",
              "We will collaborate on this program."
            ],
            [
              "Dis rabota bado es wefinedo.",
              "This work is still unfinished."
            ],
            [
              "Ne uberakula a festa!",
              "Do not overeat at the party!"
            ],
            [
              "Dis kitu bezakima es bezabase.",
              "This worthless thing is baseless."
            ]
          ]
        }
      ],
      "tables": [
        {
          "title": "The 20 productive suffixes",
          "head": [
            "Suffix",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`-(a)bil`",
              "ability (`-able`)",
              "`abotabil` (reachable)"
            ],
            [
              "`-(a)jen`",
              "nationality, ethnicity, region",
              "`Nihonajen` (Japanese person)"
            ],
            [
              "`-(a)jia`",
              "specialist (art, trade, science)",
              "`artejia` (artist), `dentajia` (dentist)"
            ],
            [
              "`-(a)ne`",
              "continuous adjective (`-ing`)",
              "`falikane` (flickering)"
            ],
            [
              "`-(e)do`",
              "past participle adjective (`-ed`)",
              "`farizedo` (frozen)"
            ],
            [
              "`-(e)mo`",
              "adverb (`-ly`)",
              "`silensumo` (quietly)"
            ],
            [
              "`-(e)re`",
              "habitual agent",
              "`eskire` (skier), `aidere` (helper)"
            ],
            [
              "`-(e)ria`",
              "place that sells something",
              "`kitaberia` (bookstore), `bakeria` (bakery)"
            ],
            [
              "`-(e)yu`",
              "language",
              "`Baseyu`, `Engaleyu`, `Nihoneyu`"
            ],
            [
              "`-(i)du`",
              "degree, amount, quantity",
              "`amikidu` (depth), `daidu` (bigness)"
            ],
            [
              "`-(i)loji`",
              "study of (`-logy`)",
              "`ardiloji` (geology), `arkeloji` (archeology)"
            ],
            [
              "`-(i)sem`",
              "belief or practice (`-ism`)",
              "`realisem` (realism), `asuasem` (pessimism)"
            ],
            [
              "`-(i)xa`",
              "augmentative (big, huge)",
              "`domaxa` (mansion), `kitabixa` (huge book)"
            ],
            [
              "`-(i)za`",
              "causative verb (`-ize`, `-ify`)",
              "`afilaza` (sharpen), `duramaza` (dramatize)"
            ],
            [
              "`-(i)zan`",
              "causative process / result (`-ization`)",
              "`batuzan` (petrification), `normazan` (normalization)"
            ],
            [
              "`-(o)wala`",
              "profession / caretaker agent",
              "`barowala` (bartender), `jardinowala` (gardener)"
            ],
            [
              "`-(y)et`",
              "diminutive (small, mini)",
              "`domayet` (cottage), `buset` (mini-bus)"
            ],
            [
              "`-(y)i`",
              "adjective",
              "`savori` (tasty), `ruidoyi` (noisy)"
            ],
            [
              "`-(y)ia`",
              "region, place, or domain",
              "`rejayia` (kingdom), `Arabia`"
            ],
            [
              "`-(y)is`",
              "person of religion / philosophy",
              "`Budayis` (Buddhist), `realiyis` (realist)"
            ]
          ]
        },
        {
          "title": "The 19 productive prefixes",
          "head": [
            "Prefix",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "`a(h)-`",
              "at, to",
              "`ajunta` (attach), `aluga` (allocate)"
            ],
            [
              "`adi(y)-`",
              "more, additional",
              "`adisuali` (request), `adiyi` (additional)"
            ],
            [
              "`anti(y)-`",
              "against",
              "`antibadan` (antibody), `antiyatak` (counterattack)"
            ],
            [
              "`aus(i)-`",
              "ex-, out",
              "`ausifarize` (defrost), `ausifelda` (outfield)"
            ],
            [
              "`bez(a)-`",
              "less, without (`-less`)",
              "`bezakima` (worthless), `bezabase` (baseless)"
            ],
            [
              "`dis(a)-`",
              "reversal, descending",
              "`disabauna` (demolish), `disabanda` (untie)"
            ],
            [
              "`en(i)-`",
              "in, into",
              "`enibadan` (embody), `enibirasu` (embrace)"
            ],
            [
              "`entar(o)-`",
              "between, inter-",
              "`entarobadila` (interchange), `entaranda` (crosswalk)"
            ],
            [
              "`ko(w)-`",
              "with, co-",
              "`korabota` (collaborate), `kowoku` (compose)"
            ],
            [
              "`ma(h)-`",
              "person acted upon (`-ee`)",
              "`matalak` (divorcee), `mahamor` (beloved)"
            ],
            [
              "`mis(a)-`",
              "wrong, inaccurate, bad",
              "`misafaham` (misunderstand), `misabaca` (misread)"
            ],
            [
              "`na(n)-`",
              "negation (`un-`, `in-`)",
              "`nanamabil` (unnamable), `nanasibu` (inappropriate)"
            ],
            [
              "`pag(u)-`",
              "an act of (gerund)",
              "`pagupau` (running), `pagukaja` (hunting)"
            ],
            [
              "`pan(a)-`",
              "across, wide (`pan-`)",
              "`panaduniayi` (worldwide), `panabimar` (pandemic)"
            ],
            [
              "`pur(i)-`",
              "before (`pre-`, `fore-`)",
              "`puriviza` (foresight), `pureskeri` (program)"
            ],
            [
              "`re(h)-`",
              "repeat (`re-`)",
              "`refa` (redo), `rehuniza` (reunite)"
            ],
            [
              "`u(w)-`",
              "abstract noun (`-ness`, `-ity`)",
              "`uwajil` (agility), `ukuxi` (happiness)"
            ],
            [
              "`uber(a)-`",
              "over (`over-`)",
              "`uberakula` (overeat), `uberaceko` (overachieve)"
            ],
            [
              "`we(h)-`",
              "un-, not yet",
              "`wefinedo` (unfinished), `wehusodo` (unused)"
            ]
          ]
        }
      ],
      "notes": [
        "19 prefixes + 20 suffixes = **39 productive affixes** in total. Every connector in parentheses is inserted only when needed to avoid a consonant cluster or forbidden vowel clash.",
        "Always check whether the head word comes **last** in a compound: `kuzin-kitab` = cooking-book (cookbook), `tiren-jan` = train-station.",
        "Prefer `na(n)-` for general negation (`nanasibu` inappropriate) and `we(h)-` for \"not yet done\" (`wefinedo` unfinished, `webukado` unopened)."
      ],
      "links": [
        {
          "label": "Practise compounds",
          "href": "#/lesson/by-compounds"
        },
        {
          "label": "Practise euphony connectors",
          "href": "#/lesson/by-euphony"
        },
        {
          "label": "Practise agent affixes",
          "href": "#/lesson/by-agents"
        },
        {
          "label": "Practise abstract & place affixes",
          "href": "#/lesson/by-abstract-places"
        },
        {
          "label": "Practise degree & size suffixes",
          "href": "#/lesson/by-degree-size"
        },
        {
          "label": "Practise prefixes",
          "href": "#/lesson/by-prefixes"
        }
      ]
    }
  ],
  "quickReference": {
    "subtitle": "Pre-verbal particle order, the 39 productive affixes, relative clauses, and core syntax in one place.",
    "tables": [
      {
        "title": "Baseyu pre-verbal particles & question markers",
        "head": [
          "Slot / Role",
          "Marker",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "1. Negation",
            "`na`",
            "not (always first before verb particles)",
            "`Mi na da kula.`"
          ],
          [
            "2. Time adverb",
            "`daima`, `xigero`, `yoku`",
            "always, soon, often",
            "`Nos daima va tanci dau.`"
          ],
          [
            "3. Passive",
            "`be`",
            "passive voice (agent: `dara`)",
            "`Kitab be zai baca dara mi.`"
          ],
          [
            "4. Tense",
            "`da` / `dulu` / `va`",
            "past / distant past / future (bare = present)",
            "`Mi da kula.`, `Mi va kula.`"
          ],
          [
            "5. Aspect",
            "`ja` / `we` / `vu` / `sap`",
            "perfect (already) / not yet / just / about to",
            "`Mi ja kula.`, `Mi vu kula.`"
          ],
          [
            "6. Mood & modal",
            "`wude` / `xude` / `kude` / `kan`",
            "would / should / could / can",
            "`Mi wude kula.`, `Mi xude kula.`"
          ],
          [
            "7. Continuous",
            "`zai`",
            "ongoing action (`-ing`)",
            "`Mi da zai kula.`"
          ],
          [
            "Imperative",
            "`e` / `ne`",
            "command / negative command (clause-initial)",
            "`E kiku a mi!`, `Ne kula dat!`"
          ],
          [
            "Questions",
            "`ma` / `ba` (final) · `kem, ki, kahan, kiwan, kiyon, komu` (initial)",
            "yes/no · polite confirmation · wh-questions",
            "`Tu faham Baseyu ma?`, `Kahan tu ju?`"
          ]
        ],
        "note": "Pre-verbal order: `(Subject) – Negation (na) – Time adverb – Passive (be) – Tense – Mood – Continuous (zai) – Verb`."
      },
      {
        "title": "Compact 39 productive affixes",
        "head": [
          "Group",
          "Affixes (connector in parentheses)"
        ],
        "rows": [
          [
            "Agent & person (6)",
            "`-(e)re` habitual doer · `-(o)wala` profession/caretaker · `-(a)jia` specialist · `-(a)jen` nationality/region · `-(y)is` religion/philosophy · `ma(h)-` person acted upon"
          ],
          [
            "Adjectives, adverbs & verbs (5)",
            "`-(y)i` adjective · `-(a)ne` continuous participle · `-(e)do` past participle · `-(e)mo` adverb · `-(i)za` causative verb"
          ],
          [
            "Nouns, places, fields & size (12)",
            "`pag(u)-` act of (gerund) · `u(w)-` abstract noun · `-(i)zan` causative result · `-(e)ria` shop · `-(y)ia` region/domain · `-(e)yu` language · `-(i)loji` study of · `-(i)sem` belief/practice · `-(i)du` degree · `-(a)bil` ability · `-(y)et` diminutive · `-(i)xa` augmentative"
          ],
          [
            "Negation, reversal & repetition (6)",
            "`na(n)-` not/un- · `we(h)-` not yet/un- · `bez(a)-` without/-less · `dis(a)-` reversal · `mis(a)-` wrong/mis- · `re(h)-` repeat/re-"
          ],
          [
            "Space, scope & relation (10)",
            "`a(h)-` at/to · `adi(y)-` more/additional · `anti(y)-` against · `aus(i)-` out/ex- · `en(i)-` in · `entar(o)-` between · `ko(w)-` with/co- · `pan(a)-` across/wide · `pur(i)-` before/pre- · `uber(a)-` over"
          ]
        ],
        "note": "Insert the parenthesized vowel between two consonants (`jardinowala`) or consonant between two vowels (`uwajil`, `rehuniza`) so roots stay invariant and syllables stay `(C)V(C)`. (Count: 6 + 5 + 12 + 6 + 10 = 39 affixes.)"
      }
    ],
    "panels": [
      {
        "title": "Relative & clause patterns",
        "examples": [
          [
            "Mi suki jen yan da done mi fulora.",
            "Subject gap: `yan` after noun, no resumptive pronoun."
          ],
          [
            "Mi da baca kitab yan tu da done a mi.",
            "Object gap: `yan` links directly to the verb phrase."
          ],
          [
            "Dis es doma yan mi ju en.",
            "Stranded preposition at the end of a `yan` clause."
          ],
          [
            "Dis es kijiji en yan mi ju.",
            "Adposition fronting: preposition directly before `yan`."
          ],
          [
            "Mi ju en Maderid, kahan mi rabota.",
            "Relative adverb `kahan` (where) or `kiwan` (when)."
          ],
          [
            "Mi jana cewa ta es en xi.",
            "Content clause introduced by `cewa` (or `dat`)."
          ]
        ]
      },
      {
        "title": "Baseyu syntax checklist",
        "notes": [
          "Strict **Subject – Verb – Object** order; use copula `es` before noun, adjective, or prepositional predicates.",
          "Descriptive adjectives and participles follow the noun (`N–Adj`: `doma nu`), while determiners and numbers precede it (`dua doma`, `ala miyo dosta`).",
          "Mark plurals with `ni` before the noun, but omit `ni` after cardinal numbers greater than one (`saba embua`, not `saba ni embua`).",
          "Place negation `na` **before** all tense, aspect, mood, and passive particles (`Mi na da kula.`, never `Mi da na kula.`).",
          "Form commands with `e` and negative commands with `ne` at the start (`Ne kula dat!`), never `e na`.",
          "End yes/no questions with `ma` (or polite `ba`) and `?`; front wh-words (`kem, ki, kahan, kiwan, kiyon, komu`) without `ma`.",
          "Keep compounds hyphenated in **Modifier–Head** order (`kuzin-kitab`) and ordinals post-nominal with `di` (`kitab di un`)."
        ]
      }
    ]
  }
};
