// Všetky texty rozhrania. Kľúče sú rovnaké pre oba jazyky.
export const translations = {
  sk: {
    appName: '112 SOS',
    languageLabel: 'Jazyk',
    quickCall: 'Rýchle Volanie 112',
    back: 'Späť',
    step: (n) => `Krok ${n}/3`,
    continue: 'Pokračovať',

    incident: {
      title: 'Čo sa stalo?',
      description: 'Vyberte typ mimoriadnej udalosti:',
      types: {
        fire: 'Požiar',
        crash: 'Nehoda',
        medical: 'Zdravie',
        other: 'Iné',
      },
    },

    location: {
      heading: 'Kde sa nachádzate?',
      gpsLoading: 'Zisťujem polohu…',
      gpsUnavailable: 'Poloha nie je k dispozícii',
      gpsFailTitle: 'VAROVANIE: Zlyhanie GPS',
      gpsFailText:
        'Polohu sa nepodarilo zistiť. Popíšte miesto slovami alebo zavolajte na 112.',
      retry: 'Skúsiť znova',
      landmarksLabel: 'Popíšte orientačné body v okolí',
      landmarksPlaceholder: 'Napr. 200m za mostom smerom na Prešov...',
      landmarksError: 'Popíšte, kde sa nachádzate, aby vás záchranári našli.',
      landmarksVoiceSample: 'Pri Dóme svätej Alžbety, oproti lekárni',
    },

    details: {
      question: 'Sú na mieste zranení?',
      yes: 'Áno',
      no: 'Nie',
      unknown: 'Neviem',
      descriptionLabel: 'Stručný popis situácie:',
      descriptionPlaceholder: 'Napr. hustý dym vychádza z okna na 3. poschodí...',
      descriptionVoiceSample: 'Hustý dym vychádza z okna na 3. poschodí',
      send: 'Odoslať Núdzový Signál',
      sending: 'Odosielam…',
    },

    voice: {
      start: 'Diktovať hlasom',
      stop: 'Zastaviť diktovanie',
      listening: 'Počúvam… hovorte teraz',
      simulated: 'Rozpoznávanie reči tu nie je dostupné – vložili sme ukážkový text.',
      denied: 'Prístup k mikrofónu je zablokovaný. Povoľte ho v nastaveniach prehliadača.',
      noSpeech: 'Nezachytili sme žiadnu reč. Skúste to znova.',
      error: 'Rozpoznávanie reči zlyhalo. Skúste to znova alebo text napíšte.',
    },

    confirmation: {
      title: 'HLÁSENIE PRIJATÉ!',
      status: 'Záchranné zložky sú na ceste.',
      eta: 'Odhadovaný príchod: 8–12 min',
      guidanceHeading: 'Čo robiť do príchodu pomoci:',
      instructions: {
        stay: {
          title: '1. Neopúšťajte bezpečné miesto',
          detail: 'Zostávajte na signáli pre dispečera',
        },
        firstAid: {
          title: '2. Poskytnite prvú pomoc',
          detail: 'Ak je to bezpečné',
        },
        mark: {
          title: '3. Označte svoju polohu',
          detail: 'V tme použite svetlo',
        },
      },
      callDispatcher: 'Volať Dispečera',
      newReport: 'Nové hlásenie',
    },

    demo: {
      label: 'Nastavenie prototypu',
      gpsFail: 'Simulovať zlyhanie GPS',
    },
  },

  en: {
    appName: '112 SOS',
    languageLabel: 'Language',
    quickCall: 'Quick Call 112',
    back: 'Back',
    step: (n) => `Step ${n}/3`,
    continue: 'Continue',

    incident: {
      title: 'What happened?',
      description: 'Select emergency type:',
      types: {
        fire: 'Fire',
        crash: 'Crash',
        medical: 'Medical',
        other: 'Other',
      },
    },

    location: {
      heading: 'Where are you?',
      gpsLoading: 'Getting your location…',
      gpsUnavailable: 'Location unavailable',
      gpsFailTitle: 'WARNING: GPS Failure',
      gpsFailText:
        'We could not get your location. Describe the place in words or call 112.',
      retry: 'Try again',
      landmarksLabel: 'Describe nearby landmarks',
      landmarksPlaceholder: 'E.g., 200m past the bridge towards Prešov...',
      landmarksError: 'Describe where you are so that rescuers can find you.',
      landmarksVoiceSample: 'Next to St. Elisabeth Cathedral, opposite the pharmacy',
    },

    details: {
      question: 'Are there any injured people at the scene?',
      yes: 'Yes',
      no: 'No',
      unknown: "Don't know",
      descriptionLabel: 'Brief description of the situation:',
      descriptionPlaceholder: 'E.g., heavy smoke is coming out of the 3rd-floor window...',
      descriptionVoiceSample: 'Heavy smoke is coming out of the 3rd-floor window',
      send: 'Send Emergency Signal',
      sending: 'Sending…',
    },

    voice: {
      start: 'Dictate by voice',
      stop: 'Stop dictation',
      listening: 'Listening… speak now',
      simulated: 'Speech recognition is not available here – sample text was inserted.',
      denied: 'Microphone access is blocked. Allow it in your browser settings.',
      noSpeech: 'No speech was detected. Please try again.',
      error: 'Speech recognition failed. Try again or type the text.',
    },

    confirmation: {
      title: 'REPORT RECEIVED!',
      status: 'Emergency services are on the way.',
      eta: 'Estimated arrival: 8–12 min',
      guidanceHeading: 'What to do until help arrives:',
      instructions: {
        stay: {
          title: '1. Do not leave a safe place',
          detail: 'Stay reachable for the dispatcher',
        },
        firstAid: {
          title: '2. Provide first aid',
          detail: 'If it is safe',
        },
        mark: {
          title: '3. Mark your location',
          detail: 'Use light in the dark',
        },
      },
      callDispatcher: 'Call Dispatcher',
      newReport: 'New report',
    },

    demo: {
      label: 'Prototype settings',
      gpsFail: 'Simulate GPS failure',
    },
  },
};

export const LANGUAGES = ['sk', 'en'];
