"use strict";

// Four blocks per language: A1, A2, B1 and B2. Each item lists its correct option index.
const placementQuestions = {
  "en": [
    [
      "I ___ from Canada.",
      [
        "is",
        "am",
        "are"
      ],
      1
    ],
    [
      "My sister ___ tennis on Saturdays.",
      [
        "plays",
        "play",
        "playing"
      ],
      0
    ],
    [
      "Как спросить, где находится вокзал?",
      [
        "When is the station?",
        "How is the station?",
        "Where is the station?"
      ],
      2
    ],
    [
      "We ___ the museum yesterday.",
      [
        "visit",
        "visited",
        "are visiting"
      ],
      1
    ],
    [
      "There isn't ___ milk left.",
      [
        "any",
        "many",
        "some"
      ],
      0
    ],
    [
      "The bus leaves at 9:15. It is now 9:05. How long do you have?",
      [
        "Five minutes",
        "Fifteen minutes",
        "Ten minutes"
      ],
      2
    ],
    [
      "I haven't heard from Mei ___ Monday.",
      [
        "for",
        "during",
        "since"
      ],
      2
    ],
    [
      "If I had more free time, I ___ a new language.",
      [
        "will learn",
        "would learn",
        "learned"
      ],
      1
    ],
    [
      "The meeting was postponed because Nina was ill. What happened?",
      [
        "The meeting was moved to a later time.",
        "Nina went to the meeting.",
        "The meeting started early."
      ],
      0
    ],
    [
      "Not until I got home ___ that I had left my keys at work.",
      [
        "I realized",
        "had I realized",
        "did I realize"
      ],
      2
    ],
    [
      "If we had left earlier, we ___ at the airport by now.",
      [
        "would be",
        "will be",
        "would have been yesterday"
      ],
      0
    ],
    [
      "The reviewers praised the proposal's ambition, but questioned whether the deadline was realistic. What worried them?",
      [
        "The proposal lacked ambition.",
        "The time available might be too short.",
        "The proposal was already finished."
      ],
      1
    ]
  ],
  "es": [
    [
      "Yo ___ en Madrid.",
      [
        "vive",
        "vivimos",
        "vivo"
      ],
      2
    ],
    [
      "El museo ___ al lado de la estación.",
      [
        "está",
        "es",
        "hay"
      ],
      0
    ],
    [
      "Как поздороваться утром?",
      [
        "Buenas noches.",
        "Buenos días.",
        "Hasta mañana."
      ],
      1
    ],
    [
      "Ayer ___ una película con mis amigos.",
      [
        "veo",
        "veré",
        "vi"
      ],
      2
    ],
    [
      "Este ejercicio es ___ fácil que el anterior.",
      [
        "más",
        "muy",
        "mucho"
      ],
      0
    ],
    [
      "La tienda cierra a las seis. Son las cinco y media. ¿Cuánto tiempo queda?",
      [
        "Veinte minutos.",
        "Media hora.",
        "Una hora."
      ],
      1
    ],
    [
      "Espero que Marta ___ venir mañana.",
      [
        "puede",
        "pudo",
        "pueda"
      ],
      2
    ],
    [
      "Cuando era pequeño, ___ al colegio a pie todos los días.",
      [
        "iba",
        "fui",
        "iré"
      ],
      0
    ],
    [
      "La exposición se ha aplazado por obras. ¿Qué significa?",
      [
        "La exposición se abrirá más tarde.",
        "La exposición abre hoy.",
        "La entrada ya es gratuita."
      ],
      0
    ],
    [
      "Si me lo hubieras dicho antes, te ___ ayudado.",
      [
        "habré",
        "habría",
        "haya"
      ],
      1
    ],
    [
      "Aunque mañana ___, iremos de excursión.",
      [
        "llovió",
        "llovería",
        "llueva"
      ],
      2
    ],
    [
      "El informe reconoce avances, pero advierte de que los resultados todavía no son concluyentes. ¿Qué afirma?",
      [
        "Hay mejoras, pero aún no se puede concluir con seguridad.",
        "Se ha demostrado que no hubo mejoras.",
        "Los resultados ya permiten tomar una decisión definitiva."
      ],
      0
    ]
  ],
  "de": [
    [
      "Ich ___ aus Berlin.",
      [
        "kommt",
        "komme",
        "kommen"
      ],
      1
    ],
    [
      "Das ___ meine Schwester.",
      [
        "ist",
        "bist",
        "sind"
      ],
      0
    ],
    [
      "Как сказать «Спасибо»?",
      [
        "Bitte",
        "Guten Morgen",
        "Danke"
      ],
      2
    ],
    [
      "Gestern ___ ich einen Film gesehen.",
      [
        "bin",
        "habe",
        "werde"
      ],
      1
    ],
    [
      "Der Zug fährt um acht Uhr ___.",
      [
        "ab",
        "anrufen",
        "mit"
      ],
      0
    ],
    [
      "Das Geschäft schließt um 18 Uhr. Jetzt ist es 17.30 Uhr. Wie viel Zeit bleibt?",
      [
        "Fünf Minuten.",
        "Eine Stunde.",
        "Eine halbe Stunde."
      ],
      2
    ],
    [
      "Ich bleibe heute zu Hause, weil ich früh aufstehen ___.",
      [
        "muss ich",
        "muss",
        "müssen"
      ],
      1
    ],
    [
      "Das ist der Mann, ___ mir gestern geholfen hat.",
      [
        "dem",
        "den",
        "der"
      ],
      2
    ],
    [
      "Die Sitzung wurde verschoben, weil mehrere Kolleginnen krank waren. Was heißt das?",
      [
        "Die Sitzung findet später statt.",
        "Die Sitzung begann früher.",
        "Alle waren bei der Sitzung."
      ],
      0
    ],
    [
      "Die Sprecherin sagte, die Ergebnisse ___ noch nicht bestätigt.",
      [
        "seien",
        "seid",
        "war"
      ],
      0
    ],
    [
      "Wenn ich früher losgefahren wäre, ___ ich jetzt schon zu Hause.",
      [
        "bin",
        "wäre",
        "werde"
      ],
      1
    ],
    [
      "Der Bericht würdigt die Fortschritte, warnt jedoch vor voreiligen Schlussfolgerungen. Wie ist das zu verstehen?",
      [
        "Der Bericht sieht keine Fortschritte.",
        "Der Bericht bestätigt das Ergebnis endgültig.",
        "Es gab Fortschritte, aber man sollte noch kein endgültiges Urteil fällen."
      ],
      2
    ]
  ]
};
