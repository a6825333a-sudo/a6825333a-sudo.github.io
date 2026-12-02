/* SympTalk — data structure (text lives in i18n/*.js) */
window.SYMPTALK = window.SYMPTALK || {};

/* Body parts: id + patient side + list group.
   Front: viewer-left = patient's right. 24 parts. */
SYMPTALK.PARTS = {
  front: [
    { id: 'head', side: 'center', group: 'head_neck' },
    { id: 'face', side: 'center', group: 'head_neck' },
    { id: 'neck', side: 'center', group: 'head_neck' },
    { id: 'shoulder_r', side: 'right', group: 'arm' },
    { id: 'shoulder_l', side: 'left', group: 'arm' },
    { id: 'chest_r', side: 'right', group: 'trunk' },
    { id: 'chest_l', side: 'left', group: 'trunk' },
    { id: 'upper_abdomen', side: 'center', group: 'trunk' },
    { id: 'lower_abdomen', side: 'center', group: 'trunk' },
    { id: 'pelvis', side: 'center', group: 'trunk' },
    { id: 'upper_arm_r', side: 'right', group: 'arm' },
    { id: 'upper_arm_l', side: 'left', group: 'arm' },
    { id: 'forearm_r', side: 'right', group: 'arm' },
    { id: 'forearm_l', side: 'left', group: 'arm' },
    { id: 'hand_r', side: 'right', group: 'arm' },
    { id: 'hand_l', side: 'left', group: 'arm' },
    { id: 'thigh_r', side: 'right', group: 'leg' },
    { id: 'thigh_l', side: 'left', group: 'leg' },
    { id: 'knee_r', side: 'right', group: 'leg' },
    { id: 'knee_l', side: 'left', group: 'leg' },
    { id: 'shin_r', side: 'right', group: 'leg' },
    { id: 'shin_l', side: 'left', group: 'leg' },
    { id: 'foot_r', side: 'right', group: 'leg' },
    { id: 'foot_l', side: 'left', group: 'leg' }
  ],
  back: [
    { id: 'back_head', side: 'center', group: 'head_neck' },
    { id: 'back_neck', side: 'center', group: 'head_neck' },
    { id: 'upper_back_r', side: 'right', group: 'back_core' },
    { id: 'upper_back_l', side: 'left', group: 'back_core' },
    { id: 'lower_back', side: 'center', group: 'back_core' },
    { id: 'glutes', side: 'center', group: 'back_core' },
    { id: 'back_upper_arm_r', side: 'right', group: 'arm' },
    { id: 'back_upper_arm_l', side: 'left', group: 'arm' },
    { id: 'back_forearm_r', side: 'right', group: 'arm' },
    { id: 'back_forearm_l', side: 'left', group: 'arm' },
    { id: 'back_hand_r', side: 'right', group: 'arm' },
    { id: 'back_hand_l', side: 'left', group: 'arm' },
    { id: 'hamstring_r', side: 'right', group: 'hips_legs' },
    { id: 'hamstring_l', side: 'left', group: 'hips_legs' },
    { id: 'back_knee_r', side: 'right', group: 'hips_legs' },
    { id: 'back_knee_l', side: 'left', group: 'hips_legs' },
    { id: 'calf_r', side: 'right', group: 'hips_legs' },
    { id: 'calf_l', side: 'left', group: 'hips_legs' },
    { id: 'heel_r', side: 'right', group: 'hips_legs' },
    { id: 'heel_l', side: 'left', group: 'hips_legs' }
  ]
};

/* Order of the groups in the "pick from list" helper. */
SYMPTALK.PART_GROUPS = {
  front: ['head_neck', 'trunk', 'arm', 'leg'],
  back: ['head_neck', 'back_core', 'arm', 'hips_legs']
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
