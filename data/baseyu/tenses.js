/* Authored Baseyu tense, aspect, mood, and voice reference rendered inside the grammar page. */
window.BASEYU_TENSES = {
  "title": "Verb tenses",
  "subtitle": "One unchanging verb form, clear pre-verbal particles, and a fixed slot order.",
  "intro": "Baseyu does not conjugate verbs for person, number, or time. The bare dictionary form expresses the general present, while short particles placed before the verb mark past, future, aspect, mood, passive voice, and commands. Each card below summarizes one pattern with its formula, usage, and examples.",
  "principlesLead": "Baseyu places all tense, aspect, mood, passive, and negation markers before an unchanging verb. Learn these three principles before memorising the cards below.",
  "principles": [
    {
      "title": "The verb never conjugates",
      "text": "Person and number never add endings. `Mi kula`, `tu kula`, `ta kula`, `nos kula`, and `hum kula` all use the exact same verb form."
    },
    {
      "title": "Negation `na` always comes first",
      "text": "Place `na` before every tense, aspect, mood, or passive particle: `Mi na da kula` (I did not eat), `Nos na va iku` (We will not go)."
    },
    {
      "title": "Fixed pre-verbal slot order",
      "text": "When particles combine, they follow one order: `Negation → Time adverb → Passive (be) → Tense (da / va / dulu) → Mood (wude / xude / kude) → Continuous (zai) → Verb`."
    }
  ],
  "groups": [
    {
      "id": "simple",
      "title": "Simple tenses",
      "lead": "Start with the basic timeline: bare present, past `da`, distant past `dulu`, and future `va`. The verb itself never changes.",
      "cards": [
        {
          "id": "general-present",
          "name": "General present",
          "marker": "(bare verb)",
          "formula": "S + V + O",
          "summary": "A general truth, habit, current state, or present action.",
          "detail": "Present tense is assumed whenever no tense particle precedes the verb. Time adverbs such as `alan` (now) or `mai din` (every day) can clarify whether the action is current or habitual.",
          "examples": [
            [
              "Mi kula apel.",
              "I eat an apple."
            ],
            [
              "Ta baca kitab mai din.",
              "He or she reads books every day."
            ],
            [
              "Nos inom kafe fi suba.",
              "We drink coffee in the morning."
            ],
            [
              "Miyo dosta ju en Maderid.",
              "My friend lives in Madrid."
            ],
            [
              "Ni anak wan en parke ko humo embua.",
              "The children play in the park with their dog."
            ]
          ],
          "watch": "Do not add a present-tense suffix or auxiliary. Use `zai` only when you want to highlight an action actively in progress right now."
        },
        {
          "id": "past",
          "name": "Past",
          "marker": "`da`",
          "formula": "S + da + V + O",
          "summary": "A completed action or state in the past.",
          "detail": "Place `da` directly before the verb. Like all Baseyu particles, `da` stays identical for every subject.",
          "examples": [
            [
              "Mi da kula.",
              "I ate."
            ],
            [
              "Ta da baca kitab nu kabela-din.",
              "She read a new book yesterday."
            ],
            [
              "Nos da anda a dukan fi suba.",
              "We walked to the store in the morning."
            ],
            [
              "Miyo pater da kuzin kana savori pora famile.",
              "My father cooked tasty food for the family."
            ],
            [
              "Mi na da bili dat kitab karan ito da es tai mahal.",
              "I did not buy that book because it was too expensive."
            ]
          ],
          "watch": "Negation `na` comes **before** `da`: `Mi na da kula.`, never `Mi da na kula.`"
        },
        {
          "id": "distant-past",
          "name": "Distant past",
          "marker": "`dulu`",
          "formula": "S + dulu + V + O",
          "summary": "An event or state from a long time ago.",
          "detail": "Place `dulu` before the verb to locate an action far back in the past (\"a long time ago\", \"once upon a time\"). It replaces `da` rather than stacking with it.",
          "examples": [
            [
              "Mi dulu kula.",
              "I ate a long time ago."
            ],
            [
              "Noso famile dulu ju en kijiji xau.",
              "Our family lived in a small village a long time ago."
            ],
            [
              "Rejayia kadim dulu sunzai karib a mer.",
              "An ancient kingdom existed near the sea long ago."
            ],
            [
              "Miyo onkel dulu safar abura anik naxau.",
              "My uncle traveled across many countries long ago."
            ],
            [
              "Hum na dulu ave kompu-ci en eskula.",
              "They did not have computers at school a long time ago."
            ]
          ],
          "watch": "Do not stack `dulu` with `da` (`da dulu` and `dulu da` conflict). Use `dulu` by itself for the distant past."
        },
        {
          "id": "future",
          "name": "Future",
          "marker": "`va`",
          "formula": "S + va + V + O",
          "summary": "An action, plan, or state located in the future.",
          "detail": "Place `va` before the verb. Time expressions like `nista-din` (tomorrow) or `xigero` (soon) often appear alongside `va`.",
          "examples": [
            [
              "Mi va kula.",
              "I will eat. / I am going to eat."
            ],
            [
              "Ta va ariva a xi nista-din.",
              "He or she will arrive in the city tomorrow."
            ],
            [
              "Nos va iku a parke fi suare.",
              "We will go to the park in the evening."
            ],
            [
              "Ta xigero va arsalu mesaje a tu.",
              "She will soon send a message to you."
            ],
            [
              "Agar tenki es bon, nos va nade en lak.",
              "If the weather is good, we will swim in the lake."
            ]
          ],
          "watch": "Never combine `va` with `da`, `dulu`, or `vu`. Negate future actions with `na va`: `Mi na va iku.`"
        }
      ]
    },
    {
      "id": "aspect",
      "title": "Aspect markers",
      "lead": "Aspect particles describe how an action unfolds in relation to the reference time: ongoing (`zai`), already completed (`ja` / `we`), just finished (`vu`), or about to begin (`sap`).",
      "cards": [
        {
          "id": "continuous",
          "name": "Continuous",
          "marker": "`zai`",
          "formula": "S + zai + V + O",
          "summary": "An action actively in progress right now.",
          "detail": "Place `zai` immediately before the verb for ongoing progressive meaning (\"am / is / are doing\"). Unlike English, no copula `es` is needed before `zai`.",
          "examples": [
            [
              "Mi zai kula.",
              "I am eating."
            ],
            [
              "Ta zai baca kitab en sala.",
              "She is reading a book in the room."
            ],
            [
              "Nos zai rahat, karan nos es taka.",
              "We are resting, because we are tired."
            ],
            [
              "Kahan tu zai iku alan?",
              "Where are you going now?"
            ],
            [
              "Miyo sister zai jau tayo tiket en bak-sak.",
              "My sister is looking for her ticket in the backpack."
            ]
          ],
          "watch": "Do not add `es` before `zai`: say `Mi zai kula.`, not `Mi es zai kula.`"
        },
        {
          "id": "perfect",
          "name": "Perfect (`ja` / `we`)",
          "marker": "`ja` / `we`",
          "formula": "S + ja / we + V + O",
          "summary": "An action already completed (`ja`) or not yet completed (`we`).",
          "detail": "Place `ja` (already / perfect aspect) before the verb for \"have / has done\". Use the counterpart particle `we` (not yet) when the expected action has not happened yet.",
          "examples": [
            [
              "Mi ja kula.",
              "I have eaten. / I already ate."
            ],
            [
              "Ta ja fin tayo rabota alan-din.",
              "She has already finished her work today."
            ],
            [
              "Nos ja tembele Tokio dua gatina.",
              "We have already visited Tokyo twice."
            ],
            [
              "Mi we baca dat kitab nu.",
              "I have not yet read that new book."
            ],
            [
              "Tiren we ariva a tiren-jan.",
              "The train has not yet arrived at the train station."
            ]
          ],
          "watch": "Do not use `ave` (to possess) as a perfect auxiliary like English \"have eaten\" — use `ja` (and `we` for \"not yet\")."
        },
        {
          "id": "imminent-past",
          "name": "Imminent past",
          "marker": "`vu`",
          "formula": "S + vu + V + O",
          "summary": "An action that just finished moments ago.",
          "detail": "Place `vu` before the verb to express \"just did\" or \"have just done\" without needing an extra time adverb.",
          "examples": [
            [
              "Mi vu kula.",
              "I just ate."
            ],
            [
              "Ta vu ariva a doma de eskula.",
              "He just arrived home from school."
            ],
            [
              "Nos vu fin noso kisa di un.",
              "We just finished our first story."
            ],
            [
              "Miyo dosta vu arsalu foto sundari a mi.",
              "My friend just sent a beautiful photo to me."
            ],
            [
              "Bus vu likai de bazar.",
              "The bus just left the market."
            ]
          ],
          "watch": "Do not combine `vu` with `va` or `sap`. Use `vu` by itself for an action that just happened."
        },
        {
          "id": "imminent-future",
          "name": "Imminent future",
          "marker": "`sap`",
          "formula": "S + sap + V + O",
          "summary": "An action just about to happen.",
          "detail": "Place `sap` before the verb to mark an event on the verge of starting (\"is about to\", \"was just about to\").",
          "examples": [
            [
              "Mi sap kula.",
              "I am just about to eat."
            ],
            [
              "Tiren sap likai de tiren-jan.",
              "The train is about to depart from the station."
            ],
            [
              "Nos sap kaixi noso safar a montan.",
              "We are about to start our trip to the mountain."
            ],
            [
              "Fim nu sap kaixi en sinema.",
              "The new movie is about to start at the cinema."
            ],
            [
              "Ta sap cata kiwan fono da sono.",
              "She was about to speak when the phone sounded."
            ]
          ],
          "watch": "Do not stack `sap` with `da` or `vu`. Context or a companion clause anchors whether the imminent action is present or past."
        }
      ]
    },
    {
      "id": "compound",
      "title": "Compound tenses",
      "lead": "Combine a tense particle (`da` or `va`) with the continuous marker `zai` to express an action in progress in the past or future. Tense always precedes `zai`.",
      "cards": [
        {
          "id": "past-continuous",
          "name": "Past continuous",
          "marker": "`da zai`",
          "formula": "S + da zai + V + O",
          "summary": "An action that was in progress at a past moment.",
          "detail": "Put past `da` first and continuous `zai` second (`da zai` = \"was / were doing\"). Negation `na` still sits before both (`na da zai`).",
          "examples": [
            [
              "Mi da zai kula.",
              "I was eating."
            ],
            [
              "Ta da zai eskeri mesaje kiwan mi da ariva.",
              "She was writing a message when I arrived."
            ],
            [
              "Nos da zai anda en parke fi suare.",
              "We were walking in the park in the evening."
            ],
            [
              "Ni anak da zai wan ko humo wan-wu en jardin.",
              "The children were playing with their toys in the garden."
            ],
            [
              "Hum na da zai kiku duran alimajia da cata.",
              "They were not listening while the teacher spoke."
            ]
          ],
          "watch": "Keep tense before continuous: `da zai`, never `zai da`."
        },
        {
          "id": "future-continuous",
          "name": "Future continuous",
          "marker": "`va zai`",
          "formula": "S + va zai + V + O",
          "summary": "An action that will be in progress at a future moment.",
          "detail": "Put future `va` first and continuous `zai` second (`va zai` = \"will be doing\"). Negate with `na va zai`.",
          "examples": [
            [
              "Mi va zai kula fi suare.",
              "I will be eating in the evening."
            ],
            [
              "Nos va zai rabota an dis kitab nista-din.",
              "We will be working on this book tomorrow."
            ],
            [
              "Ta va zai safar a Nihon fi mes nista.",
              "He will be traveling to Japan next month."
            ],
            [
              "Hum va zai kanta i danse a festa.",
              "They will be singing and dancing at the party."
            ],
            [
              "Mi na va zai lala kiwan tu ariva.",
              "I will not be sleeping when you arrive."
            ]
          ],
          "watch": "Keep `va` before `zai`: `va zai`, never `zai va`."
        }
      ]
    },
    {
      "id": "mood-voice",
      "title": "Mood, voice & commands",
      "lead": "Mood markers (`wude`, `xude`, `kude`), passive voice (`be`), and commands (`e`, `ne`) plug into the exact same pre-verbal architecture.",
      "cards": [
        {
          "id": "conditional",
          "name": "Conditional",
          "marker": "`wude`",
          "formula": "S + wude + V + O",
          "summary": "A hypothetical outcome or polite desire (\"would\").",
          "detail": "Place modal `wude` before the verb for hypothetical situations (often paired with an `agar` \"if\" clause) and polite requests such as `Mi wude suki ...` (\"I would like ...\").",
          "examples": [
            [
              "Mi wude kula.",
              "I would eat."
            ],
            [
              "Mi wude suki badi ca, juseyo.",
              "I would like some tea, please."
            ],
            [
              "Nos wude iku a mer agar tenki da es goram.",
              "We would go to the sea if the weather were warm."
            ],
            [
              "Ta da fikar dat ta wude haja paye mas.",
              "She thought that she would need to pay more."
            ],
            [
              "Mi na wude bili dat kar mahal.",
              "I would not buy that expensive car."
            ]
          ],
          "watch": "Negate with `na wude`, never `wude na`. For polite \"would like\", pair `wude` with `suki`."
        },
        {
          "id": "jussive-modal",
          "name": "Jussive (`xude`) & modal (`kude`)",
          "marker": "`xude` / `kude`",
          "formula": "S + xude / kude + V + O",
          "summary": "Advice or duty (`xude` \"should\") and possibility or polite ability (`kude` \"could\").",
          "detail": "Use `xude` before the verb for recommendations, obligations, or jussive advice (\"should, ought to\"). Use modal `kude` for hypothetical or polite ability (\"could\"), contrasting with plain `kan` (\"can\").",
          "examples": [
            [
              "Mi xude kula kana afiya.",
              "I should eat healthy food."
            ],
            [
              "Tu xude rahat karan tu es taka.",
              "You should rest because you are tired."
            ],
            [
              "Nos na xude bule noso dosta.",
              "We should not forget our friends."
            ],
            [
              "Ta kude aide nos ko dis konan.",
              "He could help us with this problem."
            ],
            [
              "Vos kude sika Baseyu mui rapida.",
              "You all could learn Baseyu very fast."
            ]
          ],
          "watch": "Keep `na` before both modals: `Mi na xude ...`, `Ta na kude ...`. Use `kan` for direct present ability (\"can\") and `kude` for conditional \"could\"."
        },
        {
          "id": "passive",
          "name": "Passive voice",
          "marker": "`be`",
          "formula": "S + (na) + be + (tense/zai) + V + (dara Agent)",
          "summary": "Focuses on the recipient of the action rather than the doer.",
          "detail": "Place `be` before the verb (or before `da`, `va`, or `zai`). Introduce the agent with `dara` (\"by\") when needed, or leave the agent out when unknown or unimportant.",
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
              "Mesaje be da arsalu kabela-din.",
              "The message was sent yesterday."
            ],
            [
              "Doma nu be va bauna karib a parke.",
              "A new house will be built near the park."
            ],
            [
              "Kana na be da kula dara kat.",
              "The food was not eaten by the cat."
            ]
          ],
          "watch": "Use `dara` (standardized in `word-list.csv`) for the passive agent rather than the single-PDF variant `duara`. Put `na` before `be` when negating."
        },
        {
          "id": "imperative",
          "name": "Imperative (`e`) & Prohibition (`ne`)",
          "marker": "`e` / `ne`",
          "formula": "E + V + O! / Ne + V + O!",
          "summary": "Direct commands, requests, warnings, and prohibitions.",
          "detail": "Start a command with `e` to add emphasis or polite formality (`E kiku a mi!`, `E pardon mi.`). For negative commands (\"Don't ...\"), always open the clause with `ne` (`Ne kula dat!`).",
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
              "Ne bule porta tuyo mapa!",
              "Do not forget to bring your map!"
            ]
          ],
          "watch": "Never write `e na` or put `ne` after a subject: use `Ne` at the start of a negative command, and use `na` for ordinary declarative negation."
        }
      ]
    }
  ],
  "order": {
    "title": "Word order inside the verb phrase",
    "lead": "Baseyu stacks pre-verbal modifiers in one strict sequence from negation to the main verb. Reversing the order produces an ungrammatical sentence.",
    "head": [
      "Position",
      "Element",
      "Example"
    ],
    "rows": [
      [
        "1",
        "Negation (`na`)",
        "`Mi` **`na`** `...`"
      ],
      [
        "2",
        "Time / frequency adverb",
        "`Nos na` **`daima`** `...`"
      ],
      [
        "3",
        "Passive (`be`)",
        "`Kitab na` **`be`** `...`"
      ],
      [
        "4",
        "Tense (`da`, `va`, `dulu`)",
        "`Mi na` **`da`** `...`"
      ],
      [
        "5",
        "Mood (`wude`, `xude`, `kude`)",
        "`Mi na` **`wude`** `...`"
      ],
      [
        "6",
        "Continuous (`zai`)",
        "`Mi na da` **`zai`** `...`"
      ],
      [
        "7",
        "Main verb",
        "`...` **`kula`** `apel.`"
      ]
    ],
    "note": "Grammar Ch. 6 summarises the full chain as `(Subject) – Negation – Adverb of Time – Passive – Tense – Mood – Continuous – (Verb)`. For example: `Kitab na be da baca dara mi.` = The book was not read by me."
  },
  "choosing": {
    "title": "Choose the particle from the meaning",
    "lead": "Start with the English meaning, then select the matching Baseyu particle pattern instead of translating English auxiliaries word for word.",
    "head": [
      "English cue",
      "Baseyu pattern",
      "Example"
    ],
    "rows": [
      [
        "General truth, habit, or present",
        "bare verb",
        "`Mi kula apel.`"
      ],
      [
        "Completed past event",
        "`da`",
        "`Mi da kula apel.`"
      ],
      [
        "Long ago (distant past)",
        "`dulu`",
        "`Mi dulu ju en kijiji.`"
      ],
      [
        "Future event or plan",
        "`va`",
        "`Mi va baca kitab.`"
      ],
      [
        "Happening right now (`-ing`)",
        "`zai`",
        "`Mi zai kula apel.`"
      ],
      [
        "Have / has already done",
        "`ja`",
        "`Mi ja fin rabota.`"
      ],
      [
        "Have not yet done",
        "`we`",
        "`Mi we baca dat kitab.`"
      ],
      [
        "Just happened moments ago",
        "`vu`",
        "`Mi vu ariva a doma.`"
      ],
      [
        "Just about to happen",
        "`sap`",
        "`Tiren sap likai.`"
      ],
      [
        "Was / were doing",
        "`da zai`",
        "`Mi da zai eskeri mesaje.`"
      ],
      [
        "Will be doing",
        "`va zai`",
        "`Nos va zai rabota.`"
      ],
      [
        "Would do (conditional / polite)",
        "`wude`",
        "`Mi wude suki badi ca.`"
      ],
      [
        "Should / could do",
        "`xude` / `kude`",
        "`Tu xude rahat.`, `Ta kude aide.`"
      ],
      [
        "Passive (is / was / is being done)",
        "`be` (+ `da` / `va` / `zai`)",
        "`Kitab be zai baca dara mi.`"
      ],
      [
        "Command / Don't!",
        "`E ...!` / `Ne ...!`",
        "`E kiku a mi!`, `Ne kula dat!`"
      ]
    ]
  },
  "traps": [
    "Always place negation `na` **before** tense, aspect, mood, and passive particles: say `Mi na da kula.`, never `Mi da na kula.`",
    "Never use the standalone interjection `no` before a verb: answer `No, mi na faham.`, never `No, mi no faham.`",
    "Keep tense before continuous aspect: `da zai` (was doing) and `va zai` (will be doing), never `zai da` or `zai va`.",
    "Do not stack conflicting tense particles (`da va`, `da dulu`, `vu va`, `da sap`, `vu sap`). Each timeline needs only one tense anchor.",
    "Do not insert `es` before `zai` or `be`: say `Mi zai kula.` and `Kitab be baca.`, not `Mi es zai kula.`",
    "Use `Ne` at the very start of a negative command (`Ne kula dat!`), never `E na kula dat!` or mid-clause `Mi ne kula.`",
    "Do not translate English \"have done\" with `ave` (to possess): use the perfect particle `ja` (`Mi ja kula.`) and `we` for \"not yet\" (`Mi we kula.`)."
  ]
};
