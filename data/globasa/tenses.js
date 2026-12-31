/* Authored tense reference rendered inside the grammar page. */
window.GLOBASA_TENSES = {
  "title": "Verb tenses",
  "subtitle": "One verb form, a handful of particles, and a clear timeline.",
  "intro": "Globasa does not conjugate verbs. The dictionary form handles the general present, while particles such as `le` and `xa` place an action in time. Each card below summarizes one tense pattern with its formula, usage, and examples.",
  "principles": [
    {
      "title": "The verb never changes",
      "text": "Person and number do not add endings. `Mi yam`, `yu yam`, `te yam`, and `imi yam` all use the same verb form."
    },
    {
      "title": "Particles open the verb phrase",
      "text": "Tense and mood markers stand before the verb: `Mi le yam`, `Mi xa yam`. Negation follows the tense marker: `Mi le no yam`."
    },
    {
      "title": "Order creates meaning",
      "text": "Compound tenses combine two markers. `Nun le` is present perfective (\"have done\"), while `le nun` is past progressive (\"was doing\")."
    }
  ],
  "groups": [
    {
      "id": "simple",
      "title": "Simple tenses",
      "lead": "Start with the three viewpoints: present, past, and future. The dictionary form is already a complete present tense; `nun` only makes the present explicit. Add `du-` when the action is a habit or a state that lasts.",
      "cards": [
        {
          "id": "general-present",
          "name": "General present",
          "marker": "(`nun`)",
          "formula": "S + (nun) + V + O",
          "summary": "A general truth, a current state, or an action happening now.",
          "detail": "The dictionary verb form is the default present. Adding `nun` makes the present viewpoint explicit, especially when contrasting with another time.",
          "examples": [
            [
              "Mi yam pingo.",
              "I eat an apple. / I am eating an apple."
            ],
            [
              "Te (nun) yam pingo.",
              "He or she eats the apple. / He or she is eating the apple."
            ],
            [
              "Mi (nun) doxo gazeta.",
              "I read the newspaper. / I am reading the newspaper."
            ],
            [
              "Imi glu kafe in kokikamer fe soba.",
              "We drink coffee in the kitchen in the morning."
            ],
            [
              "Misu doste nun ergo in kitabudom, mas te pimpan xwexi in baytu.",
              "My friend is working in the library now, but he often studies at home."
            ]
          ],
          "watch": "Do not add a present-tense ending. `Nun` is optional when the context is already clear."
        },
        {
          "id": "habitual-present",
          "name": "Habitual present",
          "marker": "(`nun`) `du-`",
          "formula": "S + (nun) + du-V + O",
          "summary": "A habit, repeated action, or state that extends over time.",
          "detail": "The prefix `du-` attaches directly to the verb. With the present, it is usually omitted when the habitual meaning is obvious, but it may be used for clarity.",
          "examples": [
            [
              "Mi duyam pingo.",
              "I eat apples. (habitually)"
            ],
            [
              "Imi dudanse fe soba.",
              "We dance in the morning. (habitually)"
            ],
            [
              "Te duglu kafe moydin.",
              "She drinks coffee every day."
            ],
            [
              "Misu sodar dudoxo gazeta fe soba in baytu.",
              "My sibling regularly reads the newspaper in the morning at home."
            ],
            [
              "Imi dusuki na dulala tongo koski to sengi imi hox xafe ergo.",
              "We like to sing together because it makes us happy after work."
            ]
          ],
          "watch": "`du-` is a prefix, not a separate word: `duyam`, not `du yam`. As a noun, a `du-` word forms a gerund: `dudanse` = (the act of) dancing."
        },
        {
          "id": "general-past",
          "name": "General past",
          "marker": "`le`",
          "formula": "S + le + V + O",
          "summary": "A completed action or a state viewed from the past.",
          "detail": "Place `le` before the verb. The verb itself stays in dictionary form, and `le` is the same for every person.",
          "examples": [
            [
              "Te le fini ergo.",
              "He or she finished work."
            ],
            [
              "Mi le doxo gazeta.",
              "I read the newspaper."
            ],
            [
              "Imi le idi cel parke jaledin.",
              "We went to the park yesterday."
            ],
            [
              "Misu doste le koki supa tas famil fe axam.",
              "My friend cooked soup for the family in the evening."
            ],
            [
              "Mi le no kari den kitabu koski mi le uje doxo to in kitabudom.",
              "I did not buy that book because I had already read it in the library."
            ]
          ],
          "watch": "The past marker comes before negation: `Mi le no yam`, not `Mi no le yam`."
        },
        {
          "id": "habitual-past",
          "name": "Habitual past",
          "marker": "`le du-`",
          "formula": "S + le + du-V + O",
          "summary": "A past habit or a state that lasted through a past period.",
          "detail": "Combine the past viewpoint `le` with the durative/habitual prefix `du-`. This is the natural way to say \"used to\" without a separate verb.",
          "examples": [
            [
              "Mi le dudoxo gazeta.",
              "I used to read the newspaper."
            ],
            [
              "Imi le dudanse fe soba.",
              "We used to dance in the morning."
            ],
            [
              "Te le duogar in lil xaher.",
              "She used to live in a small city."
            ],
            [
              "Misu patre le duergo in neo restoran lefe multi nyan.",
              "My father used to work in the new restaurant many years ago."
            ],
            [
              "Imi le dusuki na duanda in parke denwatu hu imi le sen juni.",
              "We used to like to walk in the park when we were young."
            ]
          ],
          "watch": "Keep the order: tense first, then the prefixed verb. `Le dudoxo`, not `du le doxo`."
        },
        {
          "id": "general-future",
          "name": "General future",
          "marker": "`xa`",
          "formula": "S + xa + V + O",
          "summary": "An action or state located in the future.",
          "detail": "Place `xa` before the verb. Like `le`, it does not change for person or number.",
          "examples": [
            [
              "Mi xa doxo kitabu.",
              "I will read the book."
            ],
            [
              "Te xa ata jaxadin.",
              "He or she will come tomorrow."
            ],
            [
              "Imi xa idi cel baytu fe axam.",
              "We will go home in the evening."
            ],
            [
              "Misu doste xa gibe neo kalamu tas mi fe lunadin.",
              "My friend will give a new pen to me on Monday."
            ],
            [
              "Eger barix no okur jaxadin, imi xa yuxi in day parke ton nini.",
              "If it does not rain tomorrow, we will play in the big park with the children."
            ]
          ],
          "watch": "`Xa` is a particle before the verb, not a suffix. Time words such as `jaxadin` can appear in the same sentence."
        },
        {
          "id": "habitual-future",
          "name": "Habitual future",
          "marker": "`xa du-`",
          "formula": "S + xa + du-V + O",
          "summary": "A future habit or a state expected to last.",
          "detail": "The future viewpoint `xa` combines with `du-` on the verb. Use it when the repetition or duration matters, not for a single future event.",
          "examples": [
            [
              "Mi xa dudoxo gazeta.",
              "I will read the newspaper regularly."
            ],
            [
              "Imi xa dudanse fe soba.",
              "We will dance in the morning regularly."
            ],
            [
              "Te xa duxwexi Globasa moydin.",
              "She will study Globasa regularly every day."
            ],
            [
              "Mi xa duglu cay fe soba xafe ki mi awidi cel neo xaher.",
              "I will regularly drink tea in the morning after I move to the new city."
            ],
            [
              "Misu famil xa duogar in hin day baytu koski imi lubi hin loka.",
              "My family will keep living in this big house because we love this place."
            ]
          ],
          "watch": "For one future event, use plain `xa`: `Mi xa doxo gazeta`. Add `du-` only for habit or duration."
        }
      ]
    },
    {
      "id": "immediate",
      "title": "Immediate tenses",
      "lead": "`Jale` and `jaxa` combine the prefix `ja-` (immediately adjacent) with `le` and `xa` to place an action right next to the present moment. Write each as a single word, not two separate particles.",
      "cards": [
        {
          "id": "immediate-past",
          "name": "Immediate past",
          "marker": "`jale`",
          "formula": "S + jale + V + O",
          "summary": "Something that has just happened.",
          "detail": "`Jale` is the immediate-past marker. It is more precise than plain `le` when the action happened moments ago.",
          "examples": [
            [
              "Te jale ata.",
              "He or she just arrived."
            ],
            [
              "Mi jale fini ergo.",
              "I just finished work."
            ],
            [
              "Imi jale glu bardi sui.",
              "We just drank cold water."
            ],
            [
              "Misu doste jale eskri mesaje tas mi.",
              "My friend just wrote a message to me."
            ],
            [
              "Bebe jale xorsomno in somnokamer, mas bwaw jale xoru na yuxi.",
              "The baby just fell asleep in the bedroom, but the dog just started to play."
            ]
          ],
          "watch": "Write `jale` as one word. It is not `ja le`."
        },
        {
          "id": "immediate-future",
          "name": "Immediate future",
          "marker": "`jaxa`",
          "formula": "S + jaxa + V + O",
          "summary": "Something that is about to happen.",
          "detail": "`Jaxa` is the immediate-future marker. It signals that the action is on the edge of happening now.",
          "examples": [
            [
              "Te jaxa ata.",
              "He or she is about to arrive."
            ],
            [
              "Mi jaxa fini ergo.",
              "I am about to finish work."
            ],
            [
              "Imi jaxa koki risi ji supa.",
              "We are about to cook rice and soup."
            ],
            [
              "Misu sodar jaxa awidi cel eskol fe hin momento.",
              "My sibling is about to leave for school right now."
            ],
            [
              "Tren jaxa preata, mas misu doste haji no sen in hin loka.",
              "The train is about to arrive, but my friend is still not here."
            ]
          ],
          "watch": "`Jaxa` is not a general future. For a later event, use `xa`."
        }
      ]
    },
    {
      "id": "compound",
      "title": "Common compound tenses",
      "lead": "A compound tense combines two of the viewpoint markers `nun`, `le`, and `xa`. The first marker sets the viewpoint; the second adds progressive or perfective aspect. The rare prospective combinations are omitted here, but the same logic applies.",
      "cards": [
        {
          "id": "present-progressive",
          "name": "Present progressive",
          "marker": "(`nun`) `nun`",
          "formula": "S + (nun) nun + V + O",
          "summary": "An action explicitly in progress now.",
          "detail": "The second `nun` marks progressive aspect. The first is optional and may be omitted when the present is already clear.",
          "examples": [
            [
              "Imi nun danse.",
              "We are dancing."
            ],
            [
              "Mi nun doxo gazeta.",
              "I am reading the newspaper."
            ],
            [
              "Te nun koki yam in kokikamer.",
              "She is cooking a meal in the kitchen."
            ],
            [
              "Nini nun yuxi ton lil bwaw in parke.",
              "The children are playing with the small dog in the park."
            ],
            [
              "Mi nun nun eskri mesaje tas misu alimyen durki misu sodar lala.",
              "I am writing a message to my teacher right now while my sibling sings."
            ]
          ],
          "watch": "The dictionary form can also translate \"I am reading\"; the explicit progressive stresses that the action is ongoing."
        },
        {
          "id": "present-perfective",
          "name": "Present perfective",
          "marker": "`nun le`",
          "formula": "S + nun le + V + O",
          "summary": "A completed action with present relevance.",
          "detail": "Present viewpoint plus perfective aspect: the action is finished, but the result matters now. English often uses \"have\" or \"has\".",
          "examples": [
            [
              "Mi nun le fini ergo.",
              "I have finished work."
            ],
            [
              "Te nun le yam pingo.",
              "He or she has eaten the apple."
            ],
            [
              "Imi nun le kari neo mobil.",
              "We have bought a new car."
            ],
            [
              "Misu doste nun le doxo hin lungo kitabu.",
              "My friend has read this long book."
            ],
            [
              "Mi nun le xuli janela in somnokamer, mas dwer haji no klosi.",
              "I have fixed the window in the bedroom, but the door still does not close."
            ]
          ],
          "watch": "Do not reverse the markers. `Nun le` = have done; `le nun` = was doing."
        },
        {
          "id": "past-progressive",
          "name": "Past progressive",
          "marker": "`le nun`",
          "formula": "S + le nun + V + O",
          "summary": "An action that was in progress at a past moment.",
          "detail": "Past viewpoint plus progressive aspect. It commonly sets the background for another past event.",
          "examples": [
            [
              "Imi le nun danse.",
              "We were dancing."
            ],
            [
              "Mi le nun doxo gazeta.",
              "I was reading the newspaper."
            ],
            [
              "Te le nun somno fe midinuru.",
              "She was sleeping at noon."
            ],
            [
              "Misu patre le nun koki supa in kokikamer.",
              "My father was cooking soup in the kitchen."
            ],
            [
              "Mi le nun eskri poema denwatu hu misu doste le preata cel baytu.",
              "I was writing a poem when my friend arrived at the house."
            ]
          ],
          "watch": "`Le nun` is one verb phrase, not two separate actions. The order carries the progressive meaning."
        },
        {
          "id": "past-perfective",
          "name": "Past perfective",
          "marker": "`le le`",
          "formula": "S + le le + V + O",
          "summary": "An action completed before another past moment.",
          "detail": "Past viewpoint plus perfective aspect: the action was already finished at the reference point in the past. English often uses \"had\".",
          "examples": [
            [
              "Mi le le fini ergo.",
              "I had finished work."
            ],
            [
              "Te le le yam pingo.",
              "He or she had eaten the apple."
            ],
            [
              "Imi le le awidi lefe barix.",
              "We had left before the rain."
            ],
            [
              "Misu sodar le le klosi janela lefe ki te le xorsomno.",
              "My sibling had closed the window before she fell asleep."
            ],
            [
              "Denwatu hu mi le preata cel restoran, misu doste le le fini yam.",
              "When I arrived at the restaurant, my friend had already finished eating."
            ]
          ],
          "watch": "`Le le` is not a typo. The first `le` is the viewpoint; the second marks completion."
        },
        {
          "id": "future-progressive",
          "name": "Future progressive",
          "marker": "`xa nun`",
          "formula": "S + xa nun + V + O",
          "summary": "An action that will be in progress at a future moment.",
          "detail": "Future viewpoint plus progressive aspect. Use it for an ongoing action seen from the future.",
          "examples": [
            [
              "Imi xa nun danse.",
              "We will be dancing."
            ],
            [
              "Mi xa nun doxo gazeta.",
              "I will be reading the newspaper."
            ],
            [
              "Te xa nun ergo fe soba jaxadin.",
              "She will be working tomorrow morning."
            ],
            [
              "Misu doste xa nun xwexi Globasa in kitabudom fe axam.",
              "My friend will be studying Globasa in the library in the evening."
            ],
            [
              "Denwatu hu yu ruata cel baytu, imi xa nun yam supa ji roti.",
              "When you return home, we will be eating soup and bread."
            ]
          ],
          "watch": "`Xa nun` is \"will be doing\"; `xa le` is \"will have done\"."
        },
        {
          "id": "future-perfective",
          "name": "Future perfective",
          "marker": "`xa le`",
          "formula": "S + xa le + V + O",
          "summary": "An action that will be completed before a future moment.",
          "detail": "Future viewpoint plus perfective aspect. English usually says \"will have\" plus a past participle.",
          "examples": [
            [
              "Mi xa le fini ergo.",
              "I will have finished work."
            ],
            [
              "Te xa le yam pingo.",
              "He or she will have eaten the apple."
            ],
            [
              "Imi xa le doxo hin kitabu jaxadin.",
              "We will have read this book by tomorrow."
            ],
            [
              "Misu alimyen xa le eskri neo darsu lefe lunadin.",
              "My teacher will have written the new lesson before Monday."
            ],
            [
              "Denwatu hu yu preata cel xaher, mi xa le kari moy xey fe yam.",
              "When you arrive in the city, I will have bought everything for the meal."
            ]
          ],
          "watch": "Do not use `xa le` for a simple future. `Mi xa fini` = I will finish; `Mi xa le fini` = I will have finished."
        },
        {
          "id": "past-prospective",
          "name": "Past prospective",
          "marker": "`le xa`",
          "formula": "S + le xa + V + O",
          "summary": "A past intention or expectation about a later action.",
          "detail": "Past viewpoint plus prospective aspect: from a past moment, the action was going to happen. It does not guarantee that it happened.",
          "examples": [
            [
              "Te le xa ata.",
              "He or she was going to come."
            ],
            [
              "Mi le xa fini ergo.",
              "I was going to finish work."
            ],
            [
              "Imi le xa idi cel parke jaledin.",
              "We were going to go to the park yesterday."
            ],
            [
              "Mi le xa kari neo kamisa, mas to le sen godomo kimapul.",
              "I was going to buy a new shirt, but it was too expensive."
            ],
            [
              "Misu doste le xa koki risi tas imi, mas te le wanji na kari risi.",
              "My friend was going to cook rice for us, but she forgot to buy rice."
            ]
          ],
          "watch": "`Le xa` is about a plan from the past. If the action actually happened, use a past tense instead."
        }
      ]
    }
  ],
  "order": {
    "title": "Word order inside the verb phrase",
    "lead": "Tense sits at the front of the predicate. The rest follows in a fixed order, so changing the order changes the meaning or produces an ungrammatical sentence.",
    "head": [
      "Position",
      "Element",
      "Example"
    ],
    "rows": [
      [
        "1",
        "Tense or mood marker",
        "`Mi` **`le`** `...` / `Mi` **`xa`** `...`"
      ],
      [
        "2",
        "Affirmation or negation",
        "`Mi le` **`no`** `...` / `Mi le` **`si`** `...`"
      ],
      [
        "3",
        "Modifying adverb and adverb",
        "`Mi le no` **`pimpan`** `...`"
      ],
      [
        "4",
        "Passive prefix `be-`",
        "`...` **`beyam`** `...`"
      ],
      [
        "5",
        "Durative prefix `du-`",
        "`...` **`duyam`** `...`"
      ],
      [
        "6",
        "Verb",
        "`...` **`yam`** `pingo.`"
      ]
    ],
    "note": "A full example is `Mi le no pimpan dudanse.` = I did not often dance. The passive slot is empty there; the pattern still runs tense → negation → adverb → verb."
  },
  "choosing": {
    "title": "Choose the tense from the meaning",
    "lead": "Start with the English cue, then choose the Globasa pattern. Do not translate the English auxiliary word by word.",
    "head": [
      "English cue",
      "Globasa pattern",
      "Example"
    ],
    "rows": [
      [
        "General truth or current action",
        "dictionary form or `(nun)`",
        "`Mi (nun) doxo gazeta.`"
      ],
      [
        "Habit or state over time",
        "`(nun) du-`",
        "`Mi duyam pingo.`"
      ],
      [
        "Finished past event",
        "`le`",
        "`Mi le fini ergo.`"
      ],
      [
        "Past habit or \"used to\"",
        "`le du-`",
        "`Mi le dudoxo gazeta.`"
      ],
      [
        "Have lived / have been doing (continuing now)",
        "`dupul`",
        "`Mi dupul ogar denloka dur des nyan.`"
      ],
      [
        "Future event",
        "`xa`",
        "`Mi xa doxo kitabu.`"
      ],
      [
        "Future habit",
        "`xa du-`",
        "`Mi xa dudoxo gazeta.`"
      ],
      [
        "Just happened",
        "`jale`",
        "`Mi jale fini ergo.`"
      ],
      [
        "About to happen",
        "`jaxa`",
        "`Mi jaxa fini ergo.`"
      ],
      [
        "Explicitly happening now",
        "`(nun) nun`",
        "`Mi nun doxo gazeta.`"
      ],
      [
        "Have or has done",
        "`nun le`",
        "`Mi nun le fini ergo.`"
      ],
      [
        "Was doing",
        "`le nun`",
        "`Mi le nun doxo gazeta.`"
      ],
      [
        "Had done",
        "`le le`",
        "`Mi le le fini ergo.`"
      ],
      [
        "Will be doing",
        "`xa nun`",
        "`Mi xa nun doxo gazeta.`"
      ],
      [
        "Will have done",
        "`xa le`",
        "`Mi xa le fini ergo.`"
      ],
      [
        "Was going to do",
        "`le xa`",
        "`Mi le xa fini ergo.`"
      ]
    ]
  },
  "traps": [
    "Do not conjugate the verb: say `mi le yam`, `yu le yam`, and `te le yam`, never a person-specific ending.",
    "Negation follows the tense marker: `Mi le no yam`, not `Mi no le yam`.",
    "Compound order is meaningful: `nun le` is \"have done\", while `le nun` is \"was doing\".",
    "`Jale` and `jaxa` are single particles, not `ja le` and `ja xa`.",
    "Do not use `du-` for a single event. Use it for a habit, repeated action, or lasting state.",
    "Use the continuative adverb `dupul` — not `nun le` — for an action or state that began in the past and still continues now: `Mi dupul ogar denloka dur des nyan.`",
    "A time word does not replace the tense marker. `Jaxadin` can appear with `xa`, and `jaledin` can appear with `le`."
  ]
};
