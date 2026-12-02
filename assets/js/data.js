/* SympTalk — data structure (text lives in i18n/*.js) */
window.SYMPTALK = window.SYMPTALK || {};

/* ---------------------------------------------------------------------------
   Detail parts (70).  Each part is one tappable spot inside a zoom-in view.
   group = which chip group it appears in and which body zone counts it.
   side  = 'r' | 'l' | 'c' (centre parts are single and have no suffix).
--------------------------------------------------------------------------- */
SYMPTALK.DETAIL = [
  /* head & neck — 16 */
  { id: 'head_top', group: 'head_neck', side: 'c' },
  { id: 'forehead', group: 'head_neck', side: 'c' },
  { id: 'temple_r', group: 'head_neck', side: 'r' },
  { id: 'temple_l', group: 'head_neck', side: 'l' },
  { id: 'ear_r', group: 'head_neck', side: 'r' },
  { id: 'ear_l', group: 'head_neck', side: 'l' },
  { id: 'occiput', group: 'head_neck', side: 'c' },
  { id: 'eye_r', group: 'head_neck', side: 'r' },
  { id: 'eye_l', group: 'head_neck', side: 'l' },
  { id: 'nose_sinus', group: 'head_neck', side: 'c' },
  { id: 'cheek_r', group: 'head_neck', side: 'r' },
  { id: 'cheek_l', group: 'head_neck', side: 'l' },
  { id: 'mouth', group: 'head_neck', side: 'c' },
  { id: 'jaw', group: 'head_neck', side: 'c' },
  { id: 'throat', group: 'head_neck', side: 'c' },
  { id: 'nape', group: 'head_neck', side: 'c' },

  /* trunk, front — 10 */
  { id: 'clavicle', group: 'trunk_front', side: 'c' },
  { id: 'chest_r', group: 'trunk_front', side: 'r' },
  { id: 'chest_l', group: 'trunk_front', side: 'l' },
  { id: 'epigastrium', group: 'trunk_front', side: 'c' },
  { id: 'upper_abdomen', group: 'trunk_front', side: 'c' },
  { id: 'navel', group: 'trunk_front', side: 'c' },
  { id: 'lower_abdomen', group: 'trunk_front', side: 'c' },
  { id: 'flank_r', group: 'trunk_front', side: 'r' },
  { id: 'flank_l', group: 'trunk_front', side: 'l' },
  { id: 'pelvis', group: 'trunk_front', side: 'c' },

  /* trunk, back — 6 */
  { id: 'trapezius', group: 'trunk_back', side: 'c' },
  { id: 'upper_back_r', group: 'trunk_back', side: 'r' },
  { id: 'upper_back_l', group: 'trunk_back', side: 'l' },
  { id: 'mid_back', group: 'trunk_back', side: 'c' },
  { id: 'lower_back', group: 'trunk_back', side: 'c' },
  { id: 'glutes', group: 'trunk_back', side: 'c' },

  /* arms — 8 per side */
  { id: 'shoulder_r', group: 'arm_r', side: 'r' },
  { id: 'armpit_r', group: 'arm_r', side: 'r' },
  { id: 'upper_arm_r', group: 'arm_r', side: 'r' },
  { id: 'elbow_r', group: 'arm_r', side: 'r' },
  { id: 'forearm_r', group: 'arm_r', side: 'r' },
  { id: 'wrist_r', group: 'arm_r', side: 'r' },
  { id: 'hand_r', group: 'arm_r', side: 'r' },
  { id: 'fingers_r', group: 'arm_r', side: 'r' },

  { id: 'shoulder_l', group: 'arm_l', side: 'l' },
  { id: 'armpit_l', group: 'arm_l', side: 'l' },
  { id: 'upper_arm_l', group: 'arm_l', side: 'l' },
  { id: 'elbow_l', group: 'arm_l', side: 'l' },
  { id: 'forearm_l', group: 'arm_l', side: 'l' },
  { id: 'wrist_l', group: 'arm_l', side: 'l' },
  { id: 'hand_l', group: 'arm_l', side: 'l' },
  { id: 'fingers_l', group: 'arm_l', side: 'l' },

  /* legs — 11 per side */
  { id: 'hip_r', group: 'leg_r', side: 'r' },
  { id: 'thigh_front_r', group: 'leg_r', side: 'r' },
  { id: 'thigh_back_r', group: 'leg_r', side: 'r' },
  { id: 'knee_front_r', group: 'leg_r', side: 'r' },
  { id: 'knee_back_r', group: 'leg_r', side: 'r' },
  { id: 'shin_r', group: 'leg_r', side: 'r' },
  { id: 'calf_r', group: 'leg_r', side: 'r' },
  { id: 'ankle_r', group: 'leg_r', side: 'r' },
  { id: 'foot_r', group: 'leg_r', side: 'r' },
  { id: 'heel_r', group: 'leg_r', side: 'r' },
  { id: 'toes_r', group: 'leg_r', side: 'r' },

  { id: 'hip_l', group: 'leg_l', side: 'l' },
  { id: 'thigh_front_l', group: 'leg_l', side: 'l' },
  { id: 'thigh_back_l', group: 'leg_l', side: 'l' },
  { id: 'knee_front_l', group: 'leg_l', side: 'l' },
  { id: 'knee_back_l', group: 'leg_l', side: 'l' },
  { id: 'shin_l', group: 'leg_l', side: 'l' },
  { id: 'calf_l', group: 'leg_l', side: 'l' },
  { id: 'ankle_l', group: 'leg_l', side: 'l' },
  { id: 'foot_l', group: 'leg_l', side: 'l' },
  { id: 'heel_l', group: 'leg_l', side: 'l' },
  { id: 'toes_l', group: 'leg_l', side: 'l' }
];

/* Order of the chip groups in the "pick from list" accordion. */
SYMPTALK.PART_GROUPS = ['head_neck', 'trunk_front', 'trunk_back', 'arm_r', 'arm_l', 'leg_r', 'leg_l'];

/* ---------------------------------------------------------------------------
   Whole-body zones.  The body map (body-map.js) paints one <g class="zone">
   per zone; tapping it opens the matching zoom-in view.
     zoom / tab : which zoom view opens first
     side       : 'r' | 'l' for the sided arm / leg views
     parts      : detail parts counted in the zone badge
--------------------------------------------------------------------------- */
SYMPTALK.ZONES = {
  front: [
    { id: 'head_neck', zoom: 'head', tab: 'head_front', parts: 'head_neck' },
    { id: 'trunk', zoom: 'trunk', tab: 'trunk_front', parts: 'trunk_front' },
    { id: 'arm_r', zoom: 'arm', side: 'r', parts: 'arm_r' },
    { id: 'arm_l', zoom: 'arm', side: 'l', parts: 'arm_l' },
    { id: 'leg_r', zoom: 'leg', side: 'r', tab: 'leg_front', parts: 'leg_r' },
    { id: 'leg_l', zoom: 'leg', side: 'l', tab: 'leg_front', parts: 'leg_l' }
  ],
  back: [
    { id: 'head_neck', zoom: 'head', tab: 'head_back', parts: 'head_neck' },
    { id: 'trunk', zoom: 'trunk', tab: 'trunk_back', parts: 'trunk_back' },
    { id: 'arm_r', zoom: 'arm', side: 'r', parts: 'arm_r' },
    { id: 'arm_l', zoom: 'arm', side: 'l', parts: 'arm_l' },
    { id: 'leg_r', zoom: 'leg', side: 'r', tab: 'leg_back', parts: 'leg_r' },
    { id: 'leg_l', zoom: 'leg', side: 'l', tab: 'leg_back', parts: 'leg_l' }
  ]
};

/* Zoom views: their tabs and the chip groups they show. */
SYMPTALK.ZOOM_VIEWS = {
  head: {
    tabs: ['head_front', 'head_side', 'head_back'],
    sided: false,
    sideTab: 'head_side',
    groups: ['head_neck']
  },
  trunk: {
    tabs: ['trunk_front', 'trunk_back'],
    sided: false,
    groups: ['trunk_front', 'trunk_back']
  },
  arm: {
    tabs: [],
    sided: true,
    groups: { r: ['arm_r'], l: ['arm_l'] }
  },
  leg: {
    tabs: ['leg_front', 'leg_back'],
    sided: true,
    groups: { r: ['leg_r'], l: ['leg_l'] }
  }
};

/* detail part id -> group */
SYMPTALK.PART_GROUP = (function () {
  var m = {};
  SYMPTALK.DETAIL.forEach(function (p) { m[p.id] = p.group; });
  return m;
})();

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
