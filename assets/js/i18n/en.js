/* SympTalk — English */
window.I18N = window.I18N || {};
window.I18N.en = {
  code: 'en',
  name: 'English',
  intl: 'en-US',
  meta: {
    title: 'SympTalk — Describe symptoms clearly, get care precisely',
    description: 'Turn hard-to-describe symptoms into a clear, visit-ready summary with a body map and simple choices. Not a diagnostic tool; everything stays in your browser.'
  },
  brand: {
    name: 'SympTalk',
    sub: '',
    tagline: 'Describe symptoms clearly, get care precisely'
  },
  creator: {
    eyebrow: 'Made by EROUN',
    title: 'EROUN',
    tagline: 'An IP creative lab that makes the world better',
    desc: 'EROUN planned and built SympTalk. We share it as a free tool with accessibility and care at its centre, so anyone can use it without hesitation.'
  },
  nav: {
    app: 'Symptom notes',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    disclaimer: 'Medical disclaimer',
    guide: 'Visit guide',
    lang: 'Language',
    menu: 'Menu'
  },
  common: {
    skipToContent: 'Skip to content',
    next: 'Next',
    prev: 'Back',
    back: 'Go back',
    skip: 'Skip',
    optional: 'Optional',
    required: 'Required',
    none: 'None',
    add: 'Add',
    close: 'Close',
    start: 'Get started',
    edit: 'Edit',
    editParts: 'Add or edit areas',
    restart: 'Start a new note',
    ad: 'Ad',
    part: 'Area',
    step: 'Step',
    of: '/',
    remove: 'Remove'
  },
  start: {
    eyebrow: 'Symptom organizer',
    title: 'Symptoms that are hard to say,<br>organized by choosing.',
    lead: 'Pick where and how your body feels uncomfortable. SympTalk turns your choices into a summary you can show your doctor.',
    cta: 'Start my symptom note',
    howTitle: 'How it works',
    how: [
      { t: 'Pick the areas', d: 'Tap the body map where it hurts. You can choose more than one area.' },
      { t: 'Note each area', d: 'Record sensation, intensity, timing, triggers and daily impact separately for each area.' },
      { t: 'Share the summary', d: 'Copy it or save it as an image or PDF to show your clinician.' }
    ],
    privacyTitle: 'What you enter never leaves your browser',
    privacyText: 'Everything is processed only in this browser. No account, no storage — close the tab and it is gone.',
    notDiagTitle: 'Not a diagnostic tool',
    notDiagText: 'SympTalk does not guess conditions or recommend treatment. Take your organized notes to a healthcare professional.',
    emergencyTitle: 'Emergencies need the ER, not this app',
    emergency: 'For emergencies such as difficulty breathing, chest pain, or loss of consciousness, do not use this app — call 911 or go to the nearest emergency room.',
    emergencyNumbers: 'Korea 119 · US 911 · China 120 · Spain/EU 112',
    startNote: 'About 3 minutes. Everything is a choice, and you can stop anytime.',
    guideTitle: 'Visit preparation guide',
    guideText: 'Tips for describing symptoms, words for pain, using the summary abroad, and FAQs.',
    guideCta: 'Read the guide',
  },
  body: {
    title: 'Where does it feel uncomfortable?',
    lead: 'Tap a large area first, then pick the exact spots in the enlarged drawing. Each spot gets its own note.',
    front: 'Front',
    back: 'Back',
    sideNoteFront: 'Left and right follow your own body, not the screen. In the front view, the left side of the screen is your right side.',
    sideNoteBack: 'In the back view, the right side of the screen is your right side.',
    myLeft: 'My left',
    myRight: 'My right',
    tipTitle: 'Each area has its own note',
    tipText: 'Even with several areas, sensation, intensity and timing are saved per area. Completed areas turn green.',
    tapHint: 'Tap a large area to choose its detailed spots',
    hoverHint: 'Hover or touch the body to see the area name',
    listToggle: 'Choose from the area list',
    listNote: 'If tapping the drawing is hard, pick the same areas from this list.',
    selectedTitle: 'Selected areas',
    selectedEmpty: 'No area selected yet. Tap the body map.',
    next: 'Note the selected areas',
    count: '{n} selected',
    clear: 'Clear all',
    viewFront: 'View front',
    viewBack: 'View back'
  },
  detail: {
    backToBody: 'Back to areas',
    title: '{part} note',
    progress: 'Area {n} of {total}',
    tabsLabel: 'Selected areas',
    steps: ['Sensation', 'Detail', 'Intensity', 'Timing', 'Triggers', 'Impact'],
    done: 'Completed',
    partial: 'Partly noted',
    empty: 'Not noted yet',
    sensation: {
      title: 'How does “{part}” feel?',
      lead: 'Choose the closest description.',
      noMatch: 'None of these fit'
    },
    compare: {
      title: 'Tell us a little more',
      lead: 'Choose the side that fits. You can skip this.',
      skip: "I'm not sure"
    },
    intensity: {
      title: 'How severe is the discomfort?',
      lead: '0 means no discomfort, 10 means the hardest you could bear.',
      min: '0 · None',
      max: '10 · Very severe',
      value: 'Selected: {n}'
    },
    timing: {
      title: 'When and how does it feel uncomfortable?',
      lead: 'Choose what applies. You can pick several.',
      onset: 'When did it start?',
      pattern: 'How does it appear?',
      times: 'What time of day is it worst?'
    },
    factors: {
      title: 'What makes it worse, and what helps?',
      lead: 'Choose all that apply.',
      worse: 'Makes it worse',
      better: 'Makes it better'
    },
    impact: {
      title: 'How does it affect daily life?',
      lead: 'Choose all that apply. Skip if there is no impact.',
      noImpact: 'No impact'
    },
    nextPart: 'Next area: {part}',
    toSummary: 'View summary',
    finish: 'Finish and view summary',
    saved: 'This area is saved'
  },
  summary: {
    title: 'Visit summary',
    lead: 'Show this to your clinician or read it aloud. It contains only what you selected.',
    generated: 'Created',
    language: 'Summary language',
    sameAsInput: 'Same as input',
    langNote: 'You can view the summary in a different language from your input — useful when seeing a doctor abroad.',
    emptyTitle: 'No areas noted yet',
    emptyText: 'Choose an area on the body map and note how it feels, and your summary will appear here.',
    goRecord: 'Choose areas',
    partCard: 'Area {n}',
    noRecord: 'This area was selected but not noted.',
    intensityOf: '{n} / 10',
    questionsTitle: 'Questions for your doctor',
    questionsLead: 'Choose the questions you want to ask. You can add your own.',
    customLabel: 'Your own question',
    customPlaceholder: 'Type a question you want to ask',
    addQuestion: 'Add question',
    copy: 'Copy text',
    copied: 'Copied',
    png: 'Save PNG image',
    pngBusy: 'Creating the image…',
    pngError: "Couldn't create the image. Please try again.",
    print: 'Print / PDF',
    printHint: 'In the print dialog, choose “Save as PDF” to keep a PDF copy.',
    edit: 'Edit',
    editParts: 'Add or edit areas',
    restart: 'Start a new note',
    disclaimer: 'This summary reflects only what the patient selected. It is not a diagnosis.',
    emergency: 'For emergency symptoms such as difficulty breathing, chest pain or loss of consciousness, call 911 or go to the ER now.',
    textTitle: 'SympTalk — Visit summary',
    noSensation: 'No sensation chosen',
    noAnswer: 'Not noted',
    questionPrefix: 'Q',
    filename: 'SympTalk-summary',
    customQuestions: 'Your own questions',
    rowLabels: {
      sensation: 'Sensation',
      compare: 'Comparison',
      intensity: 'Intensity',
      onset: 'Started',
      pattern: 'Pattern',
      times: 'Worst time of day',
      worse: 'Worse with',
      better: 'Better with',
      impact: 'Daily impact'
    }
  },
  parts: {
    head_top: 'top of head',
    forehead: 'forehead',
    temple_r: 'right temple',
    temple_l: 'left temple',
    ear_r: 'right ear',
    ear_l: 'left ear',
    occiput: 'back of head',
    eye_r: 'right eye',
    eye_l: 'left eye',
    nose_sinus: 'nose & sinuses',
    cheek_r: 'right cheek & cheekbone',
    cheek_l: 'left cheek & cheekbone',
    mouth: 'mouth & inside',
    jaw: 'jaw & jaw joint',
    throat: 'front of neck (throat)',
    nape: 'back of neck (nape)',
    clavicle: 'collarbone & upper chest',
    chest_r: 'right chest',
    chest_l: 'left chest',
    epigastrium: 'upper stomach',
    upper_abdomen: 'upper abdomen',
    navel: 'around the navel',
    lower_abdomen: 'lower abdomen',
    flank_r: 'right flank',
    flank_l: 'left flank',
    pelvis: 'pelvis & groin',
    trapezius: 'trapezius & shoulder line',
    upper_back_r: 'right upper back & shoulder blade',
    upper_back_l: 'left upper back & shoulder blade',
    mid_back: 'mid-back (spine)',
    lower_back: 'lower back (lumbar)',
    glutes: 'buttocks & tailbone',
    shoulder_r: 'right shoulder',
    armpit_r: 'right armpit',
    upper_arm_r: 'right upper arm',
    elbow_r: 'right elbow',
    forearm_r: 'right forearm',
    wrist_r: 'right wrist',
    hand_r: 'right palm & back of hand',
    fingers_r: 'right fingers',
    shoulder_l: 'left shoulder',
    armpit_l: 'left armpit',
    upper_arm_l: 'left upper arm',
    elbow_l: 'left elbow',
    forearm_l: 'left forearm',
    wrist_l: 'left wrist',
    hand_l: 'left palm & back of hand',
    fingers_l: 'left fingers',
    hip_r: 'right hip joint',
    thigh_front_r: 'front of right thigh',
    thigh_back_r: 'back of right thigh',
    knee_front_r: 'front of right knee',
    knee_back_r: 'back of right knee',
    shin_r: 'right shin',
    calf_r: 'right calf',
    ankle_r: 'right ankle',
    foot_r: 'top & sole of right foot',
    heel_r: 'right heel',
    toes_r: 'right toes',
    hip_l: 'left hip joint',
    thigh_front_l: 'front of left thigh',
    thigh_back_l: 'back of left thigh',
    knee_front_l: 'front of left knee',
    knee_back_l: 'back of left knee',
    shin_l: 'left shin',
    calf_l: 'left calf',
    ankle_l: 'left ankle',
    foot_l: 'top & sole of left foot',
    heel_l: 'left heel',
    toes_l: 'left toes',
  },
  partGroups: { head_neck: 'head & neck', trunk_front: 'front of trunk', trunk_back: 'back of trunk', arm_r: 'right arm & hand', arm_l: 'left arm & hand', leg_r: 'right leg & foot', leg_l: 'left leg & foot' },
  zones: { head_neck: 'head & neck', trunk: 'trunk', arm_r: 'right arm & hand', arm_l: 'left arm & hand', leg_r: 'right leg & foot', leg_l: 'left leg & foot' },
  zoom: {
    title: 'Choose a spot on the {zone}',
    lead: 'Tap the detailed spot in the drawing. You can pick several at once.',
    nowHint: 'Touch the drawing to see each spot name',
    chipTitle: 'Spots in this area',
    done: 'Done',
    close: 'Close',
    count: '{n} selected',
    tabFront: 'Front',
    tabSide: 'Side',
    tabBack: 'Back',
    viewFront: 'Front',
    viewBack: 'Back',
    sideR: 'right',
    sideL: 'left',
    zoneHint: 'Tap a large area to open its detailed view',
  },
  sensations: {
    aching: { name: 'Aching', desc: 'A dull, heavy, continuous ache' },
    sharp: { name: 'Sharp', desc: 'A sharp, needle-like stab' },
    burning: { name: 'Burning', desc: 'A hot, burning feeling like a burn' },
    squeezing: { name: 'Squeezing', desc: 'Feels pressed or squeezed tightly' },
    stiffness: { name: 'Stiffness', desc: 'Stiff and hard to move' },
    tightness: { name: 'Tightness', desc: 'Pulled tight from inside' },
    throbbing: { name: 'Throbbing', desc: 'Throbs like a pulse' },
    numbness: { name: 'Numbness', desc: 'Numb, tingling or loss of feeling' },
    fullness: { name: 'Fullness', desc: 'Feels full or blocked' },
    heaviness: { name: 'Heaviness', desc: 'Feels weighted down' },
    prickling: { name: 'Prickling', desc: 'Small prickling, tingling jabs' },
    cold: { name: 'Cold sensation', desc: 'Cold or chilled feeling' },
    itching: { name: 'Itching', desc: 'Itchy enough to want to scratch' },
    nausea: { name: 'Queasiness', desc: 'Queasy or nauseous' },
    dizzy: { name: 'Dizziness', desc: 'Light-headed or spinning' }
  },
  comparisons: {
    sharpness: { label: 'How the pain feels', a: 'Sharp', b: 'Dull' },
    depth: { label: 'Where it hurts', a: 'On the surface (skin)', b: 'Deep inside' },
    spread: { label: 'How wide it is', a: 'In one spot', b: 'Spread out' },
    trigger: { label: 'At rest or moving', a: 'Hurts even at rest', b: 'Only when moving' }
  },
  options: {
    onset: {
      today: 'Today', days1_3: '1–3 days ago', week1: 'About a week ago', weeks2_4: '2–4 weeks ago',
      months1_6: '1–6 months ago', months6: 'More than 6 months ago', unknown: "I don't remember"
    },
    pattern: {
      constant: 'Constant', comes_goes: 'Comes and goes', situational: 'Only in certain situations',
      night: 'Worse at night', morning: 'Worse in the morning', nopattern: 'No clear pattern'
    },
    times: {
      morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', night: 'Night', dawn: 'Early morning', varies: 'No particular time'
    },
    worse: {
      movement: 'When moving', rest: 'When resting', lying: 'When lying down', sitting: 'When sitting',
      after_meal: 'After eating', empty_stomach: 'When hungry', stress: 'When stressed',
      cold_weather: 'In cold weather', hot_weather: 'In hot weather', exercise: 'After exercise',
      lack_sleep: 'When short on sleep', touch: 'When touched or pressed'
    },
    better: {
      rest_better: 'Rest', warmth: 'Warmth', cold_pack: 'Cold pack', medication: 'Medication',
      massage: 'Massage', position: 'Changing position', sleep: 'Sleep', nothing_helps: 'Nothing helps'
    },
    impact: {
      sleep: 'Sleep', work: 'Work or study', meal: 'Eating', exercise_impact: 'Exercise',
      mobility: 'Walking or moving', focus: 'Concentration', mood: 'Mood', no_impact: 'No impact'
    }
  },
  questions: {
    q1: 'What tests can help check this symptom?',
    q2: 'Is there anything I should be careful about in daily life for now?',
    q3: 'When should I come back if the symptom gets worse?',
    q4: 'Could this be related to my current medications or other conditions?',
    q5: 'How long does this kind of symptom usually last?',
    custom: 'Your own question'
  },
  footer: {
    tagline: 'A visit-prep tool built on your own choices',
    desc: 'SympTalk is not a medical device and does not diagnose. Your notes are processed only in your browser.',
    emergency: 'Emergency: 911 / ER',
    copyright: '© 2026 SympTalk. All rights reserved.',
    links: 'Links',
    creator: 'Made by EROUN'
  },
  ads: {
    label: 'Ad',
    placeholder: 'Google ad space',
    note: 'Add your AdSense publisher ID and an ad will appear here.'
  },
  docs: {
    guide: {
      "title": "Visit preparation guide",
      "updated": "Effective: December 2, 2026",
      "intro": "Writing down your symptoms beforehand helps you use a short appointment well. This page covers what to prepare before a visit, how words for pain differ, how to use a multilingual summary abroad, and answers to common questions. SympTalk is not a diagnostic tool and nothing here replaces medical advice.",
      "sections": [
        {
          "h": "1. Five tips for describing symptoms to a doctor",
          "p": [
            "If \"where does it hurt, and how?\" once left you stuck, preparing these five things makes the conversation much easier."
          ],
          "ul": [
            "Note when it started. Saying \"since Tuesday evening\", with a date and time, helps your clinician follow the course.",
            "Point to the area on a body map. If several areas hurt, record each one separately.",
            "Turn the feeling into specific words. \"It stabs\" or \"something heavy is pressing on it\" carries more than \"it hurts\".",
            "Rate the intensity from 0 to 10. If it changes through the day — \"6 now, 3 in the morning\" — mention that too.",
            "Write down what makes it worse and what eases it. Sitting, lying down, or after a meal are useful clues."
          ],
          "p2": [
            "Mention medicines you take, recent injuries and other conditions. Appointments are short, so simply showing your notes helps."
          ]
        },
        {
          "h": "2. What pain words mean and how they differ",
          "p": [
            "The same \"it hurts\" can carry different information. The words below describe the sensation a patient feels; they do not point to a particular disease."
          ],
          "ul": [
            "Stabbing — short and sharp, like a needle. It may appear for a moment when you breathe in.",
            "Aching — deep, dull and continuous. Sometimes described as a dull soreness inside the bone.",
            "Burning — hot and stinging; clothes brushing the skin can make it worse.",
            "Squeezing or pressing — as if a band is tightened around you, or something heavy rests on you.",
            "Throbbing — pain that beats in time with your pulse.",
            "Numbness or tingling — less pain than a dulled, prickling feeling. It differs from having no feeling at all.",
            "Stiffness — less pain than a hard-to-move, tight feeling."
          ],
          "p2": [
            "If several words apply, describe them in order. A change such as \"it tingled at first, now it throbs\" is useful information too."
          ]
        },
        {
          "h": "3. Using a multilingual summary at hospitals and emergency rooms abroad",
          "p": [
            "When you see a clinician in another language, showing a written summary is more accurate than speaking. SympTalk can produce the summary in a language different from your input."
          ],
          "ul": [
            "After recording, change \"Summary language\" on the summary screen to the local language.",
            "Save it as a PNG image or PDF so you can show it without an internet connection.",
            "Show the summary at reception first, and ask for an interpreter if you need one.",
            "In an emergency department, tell the staff you have a summary. If you have trouble breathing, chest pain or reduced consciousness, say that first — before showing the summary."
          ],
          "p2": [
            "Translations help understanding but do not replace confirming details with the clinician. It is best to write medicine names and allergies into the summary yourself."
          ]
        },
        {
          "h": "4. Frequently asked questions",
          "faq": [
            {
              "q": "Does SympTalk diagnose me?",
              "a": "No. SympTalk organizes what you choose so you can show it to a clinician. It does not guess a disease or recommend treatment."
            },
            {
              "q": "Is my record saved?",
              "a": "No. Everything is processed only in your browser and is never sent to a server. Closing the tab or refreshing clears it. Only the language choice is stored in your browser."
            },
            {
              "q": "Do I need an account?",
              "a": "No. You can use it without a name, phone number or email address."
            },
            {
              "q": "Can I change the language of the summary?",
              "a": "Yes. On the summary screen you can choose Korean, English, Simplified Chinese or Spanish."
            },
            {
              "q": "Can I print it or keep a file?",
              "a": "You can copy the text, save a PNG image, or print (save as PDF). In the print dialog, choose \"Save as PDF\" to keep a file."
            },
            {
              "q": "Is it suitable for children?",
              "a": "Please use it together with a guardian. It is not aimed primarily at children under 14."
            },
            {
              "q": "What if my symptoms suddenly get worse?",
              "a": "For emergencies such as trouble breathing, chest pain or reduced consciousness, do not use the app — call 119 or go to the nearest emergency department right away."
            },
            {
              "q": "How should I show it to a clinician?",
              "a": "Show the summary screen as it is, or print it and hand it over. It is organized by body area, which makes a good starting point for the conversation."
            }
          ]
        },
        {
          "h": "5. Please remember",
          "p": [
            "SympTalk is not a medical device and does not diagnose, treat or prescribe. A summary is only a record of what the patient chose.",
            "In an emergency, call 119 (Korea) · 911 (US) · 120 (China) · 112 (Spain/EU) or go to the nearest emergency department instead of using the app."
          ]
        }
      ]
    },
    about: {
      title: 'About SympTalk',
      updated: 'Effective: December 2, 2026',
      intro: 'SympTalk is a web tool that helps you organize hard-to-describe physical discomfort through simple choices, so you can share it with a clinician.',
      sections: [
        {
          h: 'Why we built it',
          p: [
            'In a consultation, the question "Where does it hurt, and how?" can be hard to answer. The feeling is clear, but turning it into precise words is not.',
            'SympTalk fills that gap with choice-based questions. Pick the area on a body map, then choose sensation, intensity, timing, triggers and daily impact — and scattered symptoms become one organized record.'
          ]
        },
        {
          h: 'What you can do',
          ul: [
            'Tap a large area (head & neck / trunk / arms & hands / legs & feet) to open its detailed view, then pick as many of the 70 detailed spots as you need and record them together.',
            'For each area, record sensation, comparisons, intensity (0–10), onset, pattern, time of day, worse/better factors and daily impact independently.',
            'Use the interface in Korean, English, Simplified Chinese or Spanish.',
            'Generate the summary in a language different from your input — useful for appointments abroad.',
            'Copy the summary text, save it as a PNG image, or print / save as PDF.',
            'Everything is processed in your browser and never sent to a server.'
          ]
        },
        {
          h: 'What it does not do',
          ul: [
            'It does not guess a condition or diagnose.',
            'It does not recommend treatment or medication.',
            'It does not rate risk or severity as a medical judgment.',
            'It does not add or interpret anything you did not select.'
          ]
        },
        {
          h: 'How to use it',
          ul: [
            'Press "Start my symptom note" on the home screen.',
            'Tap a large area on the front or back view, then choose the detailed spots in the enlarged drawing.',
            'Move between area tabs and note sensation, intensity, timing, triggers and impact.',
            'On the summary screen, check the language and copy, save an image, or print to PDF.',
            'Show or read the summary to your clinician during the visit.'
          ]
        },
        {
          h: 'Privacy and safety',
          p: [
            'There is no sign-up, and your symptom notes are never sent to or stored on a server. Closing the tab clears them. See the Privacy Policy for details.',
            'This tool is not a medical device. In an emergency, call 911 or go to the nearest emergency room instead of using the app.'
          ]
        },
        {
          h: 'Contact',
          p: [
            'For feedback or bug reports, email us.',
            'Email: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Effective: December 2, 2026',
      intro: 'SympTalk does not send your health information to a server. This policy explains what is processed and how.',
      sections: [
        {
          h: '1. Information we collect',
          p: [
            'SympTalk has no sign-up and does not ask for your name, phone number, email address or date of birth.',
            'Your symptom notes (areas, sensations, intensity, timing, triggers, daily impact, questions) are processed only in your browser memory and are never sent to or stored on a server. Closing or refreshing the tab clears them.',
            'Only your language choice is kept in the browser\'s local storage. It is not personal information and can be deleted at any time in your browser settings.'
          ]
        },
        {
          h: '2. Purpose of use',
          p: [
            'What you enter is used only to display the screen and produce the summary, image and printout. It is not used for any other purpose or shared with third parties.'
          ]
        },
        {
          h: '3. Cookies and advertising',
          p: [
            'SympTalk is free to use and may display Google AdSense ads.',
            'Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this or other websites.',
            'Google\'s use of advertising cookies enables you to opt out of personalized advertising in Google Ad Settings (https://adssettings.google.com). You can also opt out of third-party vendors\' personalized advertising at www.aboutads.info.',
            'See Google\'s Privacy Policy (https://policies.google.com/privacy) for how Google handles data.',
            'Your symptom notes themselves are never shared with advertisers.'
          ]
        },
        {
          h: '4. Sharing with third parties',
          p: [
            'We do not sell or share your information with third parties except where required by law. The advertising cookies described above are operated directly by Google and other vendors.'
          ]
        },
        {
          h: '5. Retention',
          p: [
            'Because no symptom notes are stored on a server, there is no server data to delete. Closing the browser clears what you entered.'
          ]
        },
        {
          h: '6. Your choices',
          p: [
            'You can clear the saved language setting through your browser\'s site-data settings at any time. You can opt out of personalized ads in Google Ad Settings.'
          ]
        },
        {
          h: '7. Children\'s privacy',
          p: [
            'SympTalk is not primarily intended for children under 14 and does not knowingly collect information from children. Children should use it with a guardian.'
          ]
        },
        {
          h: '8. Security',
          p: [
            'We recommend accessing SympTalk over HTTPS. On a shared device, close the tab when you are done.'
          ]
        },
        {
          h: '9. Changes to this policy',
          p: [
            'If this policy changes, we will post the updated version on this page with an effective date. Significant changes will be announced on the site.'
          ]
        },
        {
          h: '10. Contact',
          p: [
            'For privacy questions, email us.',
            'Email: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    terms: {
      title: 'Terms of Use',
      updated: 'Effective: December 2, 2026',
      intro: 'These terms govern your use of the SympTalk website and service. By using the service, you agree to them.',
      sections: [
        {
          h: '1. Purpose',
          p: ['These terms set out the rights, obligations and responsibilities between the operator and users of SympTalk (the "Service").']
        },
        {
          h: '2. Not a medical service',
          p: [
            'The Service is a tool that organizes the symptoms you describe. It is not a medical device and does not provide diagnosis, treatment or prescriptions.',
            'Nothing shown by the Service replaces advice from a doctor, pharmacist or other healthcare professional. Always consult a professional for health decisions.',
            'In an emergency, call 911 or go to the nearest emergency room instead of using the Service.'
          ]
        },
        {
          h: '3. Permission to use',
          p: [
            'We grant you permission to use the Service for personal, non-commercial purposes.',
            'You may print or save a summary for your own appointment. You may not copy, distribute or create derivative works from the Service\'s code, design or text without permission.'
          ]
        },
        {
          h: '4. Prohibited conduct',
          ul: [
            'Violating laws or infringing the rights of others',
            'Entering another person\'s personal or health information without consent',
            'Interfering with the normal operation of the Service',
            'Scraping or copying the Service at scale with automated tools',
            'Reverse engineering or modifying the Service without permission'
          ]
        },
        {
          h: '5. Intellectual property',
          p: ['Rights in the Service\'s design, code, text and trademarks belong to the operator or their rightful owners. You may not use them beyond what these terms permit.']
        },
        {
          h: '6. Advertising and third-party links',
          p: [
            'The Service may include third-party advertising such as Google AdSense. Ads are provided by the vendors, and we are not responsible for their content or for external sites reached through them.'
          ]
        },
        {
          h: '7. Disclaimer of warranties',
          p: ['The Service is provided "as is". We do not warrant that it will be uninterrupted or error-free, or that it fits a particular purpose.']
        },
        {
          h: '8. Limitation of liability',
          p: [
            'To the extent permitted by law, we are not liable for damages arising from the use or inability to use the Service, or for the results of medical decisions made in reliance on it.',
            'Nothing in these terms limits liability for intentional misconduct or gross negligence under applicable law.'
          ]
        },
        {
          h: '9. Governing law',
          p: ['These terms are governed by the laws of the Republic of Korea, and disputes will be handled by the competent court under applicable law.']
        },
        {
          h: '10. Changes and contact',
          p: [
            'We may update these terms, and changes take effect when posted on this page.',
            'Contact: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    disclaimer: {
      title: 'Medical Disclaimer',
      updated: 'Effective: December 2, 2026',
      intro: 'SympTalk organizes symptoms so you can share them. It does not replace medical care or diagnosis.',
      sections: [
        {
          h: '1. Not a diagnostic tool',
          p: [
            'SympTalk is not a medical device and does not diagnose disease or guess a condition. The summary it produces is only a record of what you selected.',
            'The summary is not a medically verified finding and cannot replace a clinician\'s judgment.'
          ]
        },
        {
          h: '2. Emergencies',
          p: [
            'If you have potentially life-threatening symptoms such as difficulty breathing, chest pain or loss of consciousness, do not use the app — call 911 or go to the nearest emergency room immediately.'
          ]
        },
        {
          h: '3. Nature of the information',
          p: [
            'The Service lists the sensations and items you chose. It makes no judgment about the cause, severity or outlook of a symptom.',
            'Pain intensity is subjective, and the same number can feel different from person to person.'
          ]
        },
        {
          h: '4. No automated interpretation',
          p: ['The Service does not use AI to infer a condition or calculate risk. Every result is an arrangement of your own choices.']
        },
        {
          h: '5. Translation limits',
          p: ['Translations into Korean, English, Chinese and Spanish are provided for convenience. Nuance can differ between languages, so confirm details with your clinician during the visit.']
        },
        {
          h: '6. External links',
          p: ['We are not responsible for the content or accuracy of external sites linked from the Service.']
        },
        {
          h: '7. Contact',
          p: ['Questions about this disclaimer can be sent to symptalk.official@gmail.com.']
        }
      ]
    }
  }
};
