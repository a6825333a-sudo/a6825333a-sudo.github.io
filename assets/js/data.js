/* SympTalk — data structure (text lives in i18n/*.js) */
window.SYMPTALK = window.SYMPTALK || {};

/* Body parts: id + patient side. Front: viewer-left = patient's right. */
SYMPTALK.PARTS = {
  front: [
    { id: 'head', side: 'center' },
    { id: 'face', side: 'center' },
    { id: 'neck', side: 'center' },
    { id: 'shoulder_r', side: 'right' },
    { id: 'shoulder_l', side: 'left' },
    { id: 'chest_r', side: 'right' },
    { id: 'chest_l', side: 'left' },
    { id: 'abdomen', side: 'center' },
    { id: 'pelvis', side: 'center' },
    { id: 'arm_r', side: 'right' },
    { id: 'arm_l', side: 'left' },
    { id: 'leg_r', side: 'right' },
    { id: 'leg_l', side: 'left' }
  ],
  back: [
    { id: 'head_back', side: 'center' },
    { id: 'neck_back', side: 'center' },
    { id: 'shoulder_r_back', side: 'right' },
    { id: 'shoulder_l_back', side: 'left' },
    { id: 'upperback_r', side: 'right' },
    { id: 'upperback_l', side: 'left' },
    { id: 'lowback', side: 'center' },
    { id: 'hips', side: 'center' },
    { id: 'arm_r_back', side: 'right' },
    { id: 'arm_l_back', side: 'left' },
    { id: 'leg_r_back', side: 'right' },
    { id: 'leg_l_back', side: 'left' }
  ]
};

SYMPTALK.SENSATIONS = [
  'aching', 'sharp', 'burning', 'squeezing', 'stiffness', 'tightness',
  'throbbing', 'numbness', 'fullness', 'heaviness', 'prickling', 'cold',
  'itching', 'nausea', 'dizzy'
];

SYMPTALK.COMPARISONS = [
  { id: 'sharpness', a: 'sharp', b: 'dull' },
  { id: 'depth', a: 'surface', b: 'deep' },
  { id: 'spread', a: 'local', b: 'wide' },
  { id: 'trigger', a: 'rest', b: 'move' }
];

SYMPTALK.ONSET = ['today', 'days1_3', 'week1', 'weeks2_4', 'months1_6', 'months6', 'unknown'];
SYMPTALK.PATTERN = ['constant', 'comes_goes', 'situational', 'night', 'morning', 'nopattern'];
SYMPTALK.TIMES = ['morning', 'afternoon', 'evening', 'night', 'dawn', 'varies'];
SYMPTALK.WORSE = ['movement', 'rest', 'lying', 'sitting', 'after_meal', 'empty_stomach', 'stress', 'cold_weather', 'hot_weather', 'exercise', 'lack_sleep', 'touch'];
SYMPTALK.BETTER = ['rest_better', 'warmth', 'cold_pack', 'medication', 'massage', 'position', 'sleep', 'nothing_helps'];
SYMPTALK.IMPACT = ['sleep', 'work', 'meal', 'exercise_impact', 'mobility', 'focus', 'mood', 'no_impact'];

SYMPTALK.QUESTIONS = ['q1', 'q2', 'q3', 'q4', 'q5'];

SYMPTALK.STEPS = ['sensation', 'compare', 'intensity', 'timing', 'factors', 'impact'];

SYMPTALK.INTENSITY_DEFAULT = 4;
