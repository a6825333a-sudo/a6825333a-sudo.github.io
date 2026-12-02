/* SympTalk — body map SVG builder.
   Geometry is drawn on a 240 x 505 canvas: a clean, unisex adult silhouette
   split into tappable regions. Left/right follows the patient's own body:
   in the front view the patient's right side is on the viewer's left.
   Paint order is deliberate so that the torso sits above the limbs at the
   seams and taps in the middle of the chest/back are never stolen by an arm. */
window.SYMPTALK = window.SYMPTALK || {};

(function () {
  var S = {
    head: '<ellipse cx="120" cy="46" rx="26" ry="32"/>',
    face: '<ellipse cx="120" cy="60" rx="18" ry="15"/>',
    neck: '<path d="M109 74 L131 74 L134 98 Q120 104 106 98 Z"/>',
    chestR: '<path d="M104 96 C93 97 86 104 84 114 C83 124 85 136 89 146 C92 154 96 160 100 163 L100 176 L120 176 L120 99 Z"/>',
    abdomen: '<path d="M100 176 L140 176 L143 196 L141 214 Q120 224 99 214 L97 196 Z"/>',
    pelvis: '<path d="M99 214 Q120 224 141 214 L150 244 Q143 256 134 260 L128 252 Q120 247 112 252 L106 260 Q97 256 90 244 Z"/>',
    shoulder: '<path d="M104 96 C97 96 91 99 88 104 C85 109 85 116 87 121 C89 127 94 130 101 131 Z"/>',
    arm: '<path d="M99 130 C90 134 86 144 84 158 C81 178 76 198 72 218 C69 238 67 256 66 268 L78 271 C80 253 83 235 86 217 C89 197 93 179 96 161 C98 150 101 142 106 137 Z"/>' +
      '<ellipse cx="72" cy="282" rx="8" ry="13" transform="rotate(-6 72 282)"/>',
    leg: '<path d="M92 244 C88 276 90 320 95 354 C98 382 100 420 100 448 L99 466 Q97 482 105 486 Q114 488 118 481 Q120 475 117 463 C116 436 114 396 116 354 C119 320 120 276 120 244 Z"/>'
  };

  var FRONT = [
    ['leg_r', S.leg, false],
    ['leg_l', S.leg, true],
    ['arm_r', S.arm, false],
    ['arm_l', S.arm, true],
    ['pelvis', S.pelvis, false],
    ['abdomen', S.abdomen, false],
    ['chest_r', S.chestR, false],
    ['chest_l', S.chestR, true],
    ['shoulder_r', S.shoulder, false],
    ['shoulder_l', S.shoulder, true],
    ['neck', S.neck, false],
    ['head', S.head, false],
    ['face', S.face, false]
  ];

  var BACK = [
    ['leg_r_back', S.leg, true],
    ['leg_l_back', S.leg, false],
    ['arm_r_back', S.arm, true],
    ['arm_l_back', S.arm, false],
    ['hips', S.pelvis, false],
    ['lowback', S.abdomen, false],
    ['upperback_r', S.chestR, true],
    ['upperback_l', S.chestR, false],
    ['shoulder_r_back', S.shoulder, true],
    ['shoulder_l_back', S.shoulder, false],
    ['neck_back', S.neck, false],
    ['head_back', S.head, false]
  ];

  function group(shapes, mirror) {
    return mirror
      ? '<g transform="translate(240,0) scale(-1,1)">' + shapes + '</g>'
      : shapes;
  }

  function build(view) {
    var list = view === 'back' ? BACK : FRONT;
    var base = '';
    var regions = '';
    list.forEach(function (item) {
      base += group(item[1], item[2]);
      regions += '<g class="region" data-part="' + item[0] + '" role="button" tabindex="0" aria-pressed="false">' +
        group(item[1], item[2]) + '</g>';
    });
    return '<svg class="body-svg" viewBox="0 0 240 505" xmlns="http://www.w3.org/2000/svg" ' +
      'role="group">' +
      '<g class="body-base" aria-hidden="true">' + base + '</g>' +
      '<g class="body-regions">' + regions + '</g></svg>';
  }

  window.SYMPTALK.buildBody = build;
})();
