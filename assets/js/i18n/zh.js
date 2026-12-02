/* SympTalk — 简体中文 */
window.I18N = window.I18N || {};
window.I18N.zh = {
  code: 'zh',
  name: '简体中文',
  intl: 'zh-CN',
  meta: {
    title: 'SympTalk — 把症状说清楚，让就诊更准确',
    description: '用身体图和选项把难以描述的症状整理成就诊时可直接出示的摘要。本工具不是诊断工具，所有记录只在浏览器内处理。'
  },
  brand: {
    name: 'SympTalk',
    sub: '',
    tagline: '把症状说清楚，让就诊更准确'
  },
  nav: {
    app: '症状记录',
    about: '服务介绍',
    privacy: '隐私政策',
    terms: '使用条款',
    disclaimer: '医疗免责声明',
    lang: '语言',
    menu: '菜单'
  },
  common: {
    skipToContent: '跳到正文',
    next: '下一步',
    prev: '上一步',
    back: '返回',
    skip: '跳过',
    optional: '选填',
    required: '必填',
    none: '无',
    add: '添加',
    close: '关闭',
    start: '开始',
    edit: '修改',
    editParts: '添加或修改部位',
    restart: '重新记录',
    ad: '广告',
    part: '部位',
    step: '步骤',
    of: '/',
    remove: '删除'
  },
  start: {
    eyebrow: '症状整理工具',
    title: '难以启齿的症状，<br>用选择整理清楚。',
    lead: '选择身体不舒服的部位和感觉，我们会整理成一份就诊时可以直接出示的摘要。',
    cta: '开始记录症状',
    howTitle: '使用方法',
    how: [
      { t: '选择部位', d: '在身体图上点击不舒服的地方，可以同时选择多个部位。' },
      { t: '逐部位记录', d: '分别记录每个部位的感觉、强度、时间、诱因和对生活的影响。' },
      { t: '用摘要沟通', d: '复制、保存为图片或 PDF，出示给医护人员。' }
    ],
    privacyTitle: '填写的内容不会上传到服务器',
    privacyText: '所有记录只在当前浏览器内处理，无需注册，也不会保存，关闭标签页后即消失。',
    notDiagTitle: '这不是诊断工具',
    notDiagText: 'SympTalk 不推测病名，也不建议治疗方案。请带着整理好的记录咨询医护人员。',
    emergencyTitle: '紧急症状请立即就医',
    emergency: '如出现呼吸困难、胸痛、意识不清等可能危及生命的症状，请勿使用本应用，请拨打120或立即前往急诊。',
    emergencyNumbers: '中国 120 · 韩国 119 · 美国 911 · 欧盟 112',
    startNote: '大约 3 分钟即可完成。全部为选择操作，随时可以停止。'
  },
  body: {
    title: '哪里不舒服？',
    lead: '请选择所有不舒服的部位，每个部位可以分别记录。',
    front: '正面',
    back: '背面',
    sideNoteFront: '左右以您自己的身体为准，而不是屏幕。正面视图中，屏幕左侧是您的右侧。',
    sideNoteBack: '背面视图中，屏幕右侧是您的右侧。',
    myLeft: '我的左侧',
    myRight: '我的右侧',
    tipTitle: '每个部位分别记录',
    tipText: '即使选择多个部位，感觉、强度和时间也会分别保存。已完成的部位会显示为绿色。',
    tapHint: '点击身体图选择部位',
    selectedTitle: '已选部位',
    selectedEmpty: '还没有选择部位，请点击身体图。',
    next: '记录所选部位',
    count: '已选 {n} 处',
    clear: '全部清除',
    viewFront: '查看正面',
    viewBack: '查看背面'
  },
  detail: {
    backToBody: '返回选择部位',
    title: '{part}记录',
    progress: '第 {n} / {total} 个部位',
    tabsLabel: '已选部位列表',
    steps: ['感觉', '对比', '强度', '时间', '诱因', '生活'],
    done: '已完成',
    partial: '部分记录',
    empty: '尚未记录',
    sensation: {
      title: '“{part}”是什么感觉？',
      lead: '请选择最接近的一项。',
      noMatch: '没有合适的选项'
    },
    compare: {
      title: '请再具体一点',
      lead: '请选择更符合的一侧，也可以跳过。',
      skip: '不太确定'
    },
    intensity: {
      title: '不适有多严重？',
      lead: '0 表示没有不适，10 表示最难忍受。',
      min: '0 · 无',
      max: '10 · 非常严重',
      value: '当前选择：{n}'
    },
    timing: {
      title: '什么时候、怎样不舒服？',
      lead: '请选择符合的项目，可以多选。',
      onset: '从什么时候开始？',
      pattern: '以什么方式出现？',
      times: '一天中什么时候最严重？'
    },
    factors: {
      title: '什么会让它加重，什么能缓解？',
      lead: '请选择所有符合的项目。',
      worse: '让它更不舒服的',
      better: '让它舒服一些的'
    },
    impact: {
      title: '对日常生活有什么影响？',
      lead: '请选择所有符合的项目，没有影响可以跳过。',
      noImpact: '没有影响'
    },
    nextPart: '下一个部位：{part}',
    toSummary: '查看摘要',
    finish: '完成并查看摘要',
    saved: '已保存该部位的记录'
  },
  summary: {
    title: '就诊摘要',
    lead: '就诊时给医护人员看，或读给他们听。内容只包含您亲自选择的信息。',
    generated: '生成时间',
    language: '摘要语言',
    sameAsInput: '与输入语言相同',
    langNote: '可以用与输入不同的语言查看摘要，方便在国外或接待外籍患者时使用。',
    emptyTitle: '还没有记录任何部位',
    emptyText: '在身体图上选择部位并记录感觉后，摘要会显示在这里。',
    goRecord: '去选择部位',
    partCard: '部位 {n}',
    noRecord: '该部位只做了选择，尚未记录内容。',
    intensityOf: '{n} / 10',
    questionsTitle: '想问医生的问题',
    questionsLead: '请选择想问的问题，也可以自行添加。',
    customLabel: '自行输入',
    customPlaceholder: '请输入您想问的问题',
    addQuestion: '添加问题',
    copy: '复制文本',
    copied: '已复制',
    png: '保存 PNG 图片',
    pngBusy: '正在生成图片…',
    pngError: '图片生成失败，请再试一次。',
    print: '打印 / PDF',
    printHint: '在打印窗口中选择“另存为 PDF”，即可保存 PDF 文件。',
    edit: '修改',
    editParts: '添加或修改部位',
    restart: '重新记录',
    disclaimer: '本摘要仅记录患者本人选择的内容，不构成诊断。',
    emergency: '如出现呼吸困难、胸痛、意识不清等紧急症状，请立即拨打120或前往急诊。',
    textTitle: 'SympTalk 就诊摘要',
    noSensation: '未选择感觉',
    noAnswer: '未记录',
    questionPrefix: '问',
    filename: 'SympTalk-摘要',
    customQuestions: '自行添加的问题',
    rowLabels: {
      sensation: '感觉',
      compare: '感觉对比',
      intensity: '不适强度',
      onset: '开始时间',
      pattern: '出现方式',
      times: '最严重的时间',
      worse: '加重因素',
      better: '缓解因素',
      impact: '生活影响'
    }
  },
  parts: {
    head: '头部', face: '面部', neck: '颈部',
    shoulder_r: '右肩', shoulder_l: '左肩',
    chest_r: '右胸', chest_l: '左胸',
    abdomen: '腹部', pelvis: '骨盆',
    arm_r: '右臂及手', arm_l: '左臂及手',
    leg_r: '右腿及脚', leg_l: '左腿及脚',
    head_back: '后脑', neck_back: '后颈',
    shoulder_r_back: '右肩（后）', shoulder_l_back: '左肩（后）',
    upperback_r: '右上背', upperback_l: '左上背',
    lowback: '腰部', hips: '臀部',
    arm_r_back: '右臂（后）', arm_l_back: '左臂（后）',
    leg_r_back: '右腿（后）', leg_l_back: '左腿（后）'
  },
  sensations: {
    aching: { name: '酸痛', desc: '隐隐的、沉重的持续酸痛' },
    sharp: { name: '刺痛', desc: '像针扎一样的尖锐疼痛' },
    burning: { name: '烧灼感', desc: '像被烫到一样火辣辣的感觉' },
    squeezing: { name: '压迫／紧缩感', desc: '像被紧紧压住或勒住' },
    stiffness: { name: '僵硬', desc: '发硬、活动不灵活' },
    tightness: { name: '牵拉感', desc: '像从里面被拉紧' },
    throbbing: { name: '跳痛', desc: '像脉搏一样一下一下地痛' },
    numbness: { name: '麻木', desc: '感觉迟钝、发麻' },
    fullness: { name: '胀闷感', desc: '像有东西堵着、胀满' },
    heaviness: { name: '沉重感', desc: '像压着重物' },
    prickling: { name: '刺痒', desc: '细小的针扎般刺痒' },
    cold: { name: '发凉', desc: '发冷、冰凉的感觉' },
    itching: { name: '瘙痒', desc: '痒得想抓' },
    nausea: { name: '恶心', desc: '胃里翻腾、想吐' },
    dizzy: { name: '头晕', desc: '发晕、天旋地转' }
  },
  comparisons: {
    sharpness: { label: '疼痛的性质', a: '尖锐', b: '钝痛' },
    depth: { label: '疼痛的位置', a: '表面（皮肤）', b: '深处' },
    spread: { label: '疼痛的范围', a: '集中在一处', b: '大面积扩散' },
    trigger: { label: '静止或活动时', a: '不动也痛', b: '只在活动时痛' }
  },
  options: {
    onset: {
      today: '今天', days1_3: '1~3天前', week1: '约1周前', weeks2_4: '2~4周前',
      months1_6: '1~6个月前', months6: '6个月前以上', unknown: '记不清'
    },
    pattern: {
      constant: '一直痛', comes_goes: '时好时坏', situational: '只在特定情况下痛',
      night: '晚上加重', morning: '早上加重', nopattern: '没有规律'
    },
    times: {
      morning: '早上', afternoon: '下午', evening: '晚上', night: '夜里', dawn: '凌晨', varies: '与时间无关'
    },
    worse: {
      movement: '活动时', rest: '休息时', lying: '躺下时', sitting: '坐着时',
      after_meal: '饭后', empty_stomach: '空腹时', stress: '有压力时',
      cold_weather: '寒冷时', hot_weather: '炎热时', exercise: '运动后',
      lack_sleep: '睡眠不足时', touch: '触摸或按压时'
    },
    better: {
      rest_better: '休息', warmth: '保暖', cold_pack: '冷敷', medication: '服药',
      massage: '按摩', position: '改变姿势', sleep: '睡一觉', nothing_helps: '没有明显缓解'
    },
    impact: {
      sleep: '睡眠', work: '工作或学习', meal: '进食', exercise_impact: '运动',
      mobility: '行走或移动', focus: '注意力', mood: '情绪', no_impact: '没有影响'
    }
  },
  questions: {
    q1: '这个症状可以通过哪些检查来确认？',
    q2: '目前日常生活中需要注意什么？',
    q3: '如果症状加重，什么时候需要再来就诊？',
    q4: '这可能与我正在服用的药物或其他疾病有关吗？',
    q5: '这种症状通常会持续多久？',
    custom: '自行添加的问题'
  },
  footer: {
    tagline: '用选择整理就诊前的准备',
    desc: 'SympTalk 不是医疗设备，也不进行诊断。记录只在浏览器内处理。',
    emergency: '紧急情况：120 / 急诊',
    copyright: '© 2026 SympTalk. All rights reserved.',
    links: '链接'
  },
  ads: {
    label: '广告',
    placeholder: 'Google 广告位',
    note: '填入 AdSense 发布商 ID 后，这里将显示广告。'
  },
  docs: {
    about: {
      title: '关于 SympTalk',
      updated: '生效日期：2026年12月2日',
      intro: 'SympTalk（심프톡）是一款网页工具，帮助难以用语言描述身体不适的人，通过简单选择整理症状并与医护人员沟通。',
      sections: [
        {
          h: '为什么开发它',
          p: [
            '在诊室里被问到“哪里不舒服、怎么不舒服”时，很多人会一时说不清楚。感觉明明存在，却很难转换成准确的语言。',
            'SympTalk 用选择式提问填补这个空白。在身体图上选择部位，再依次选择感觉、强度、时间、诱因和生活影响，零散的感受就会变成一份有条理的记录。'
          ]
        },
        {
          h: '可以做什么',
          ul: [
            '从正面 13 处、背面 12 处身体部位中选择，可同时记录多个部位。',
            '每个部位独立记录感觉、感觉对比、强度（0~10）、开始时间、出现方式、时间段、加重/缓解因素和生活影响。',
            '支持韩语、英语、简体中文和西班牙语界面。',
            '可以用与输入不同的语言生成摘要，方便在国外就诊。',
            '支持复制摘要文本、保存 PNG 图片、打印或保存为 PDF。',
            '所有处理都在浏览器内完成，不会发送到服务器。'
          ]
        },
        {
          h: '不做什么',
          ul: [
            '不推测病名，也不进行诊断。',
            '不建议治疗方法或药物。',
            '不判定风险程度。',
            '不擅自添加或解释您没有选择的内容。'
          ]
        },
        {
          h: '使用方法',
          ul: [
            '在首页点击“开始记录症状”。',
            '在正面或背面图上选择所有不舒服的部位。',
            '在部位标签之间切换，记录感觉、强度、时间、诱因和生活影响。',
            '在摘要页面确认语言，复制、保存图片或打印为 PDF。',
            '就诊时直接给医护人员看或读给他们听。'
          ]
        },
        {
          h: '隐私与安全',
          p: [
            'SympTalk 无需注册，症状记录不会发送或保存到服务器。关闭标签页后内容即消失，详情请见隐私政策。',
            '本工具不是医疗设备。紧急情况下请拨打120或前往最近的急诊，而不是使用本应用。'
          ]
        },
        {
          h: '联系我们',
          p: [
            '欢迎通过以下邮箱提出改进建议或报告问题。',
            '邮箱：hello@symptalk.app'
          ]
        }
      ]
    },
    privacy: {
      title: '隐私政策',
      updated: '生效日期：2026年12月2日',
      intro: 'SympTalk 不会把您的健康信息发送到服务器。本政策说明我们如何处理信息。',
      sections: [
        {
          h: '1. 收集的信息',
          p: [
            'SympTalk 无需注册，不会要求您提供姓名、电话号码、电子邮箱或出生日期等可识别个人身份的信息。',
            '症状记录（部位、感觉、强度、时间、诱因、生活影响、问题）只在您的浏览器内存中处理，不会发送或保存到服务器。关闭或刷新标签页后记录即消失。',
            '只有语言选择会保存在浏览器的本地存储（localStorage）中。它不属于个人信息，您可以随时在浏览器设置中删除。'
          ]
        },
        {
          h: '2. 使用目的',
          p: ['您填写的内容仅用于在页面上显示以及生成摘要、图片和打印内容，不会用于其他目的，也不会提供给第三方。']
        },
        {
          h: '3. Cookie 与广告',
          p: [
            'SympTalk 免费提供服务，网站上可能展示 Google AdSense 广告。',
            '包括 Google 在内的第三方广告服务商可能使用 Cookie，根据您访问本网站或其他网站的记录展示广告。',
            'Google 使用广告 Cookie 时，您可以在 Google 广告设置（https://adssettings.google.com）中停用个性化广告，也可以在 www.aboutads.info 拒绝第三方服务商的个性化广告。',
            'Google 的数据处理方式请参阅 Google 隐私权政策（https://policies.google.com/privacy）。',
            '症状记录本身不会提供给广告服务商。'
          ]
        },
        {
          h: '4. 第三方提供',
          p: ['除法律要求外，我们不会出售或向第三方提供您的信息。上述广告 Cookie 由 Google 等广告服务商直接运营。']
        },
        {
          h: '5. 保存与删除',
          p: ['服务器上不保存症状记录，因此没有需要删除的服务器数据。关闭浏览器后填写内容即消失。']
        },
        {
          h: '6. 您的权利',
          p: ['您可以随时通过浏览器的网站数据删除功能清除已保存的语言设置，也可以在 Google 广告设置中拒绝个性化广告。']
        },
        {
          h: '7. 儿童隐私',
          p: ['SympTalk 不以 14 岁以下儿童为主要对象，也不会故意收集儿童信息。儿童使用时请由监护人陪同。']
        },
        {
          h: '8. 安全性',
          p: ['建议通过 HTTPS 访问。在公共设备上使用后，请关闭标签页以清除记录。']
        },
        {
          h: '9. 政策变更',
          p: ['本政策变更时，我们会在本页面公布并注明生效日期。如有重要变更，将通过网站通知。']
        },
        {
          h: '10. 联系我们',
          p: ['有关个人信息处理的咨询，请发送邮件至：', '邮箱：hello@symptalk.app']
        }
      ]
    },
    terms: {
      title: '使用条款',
      updated: '生效日期：2026年12月2日',
      intro: '本条款规定 SympTalk 网站与服务的使用条件。使用本服务即视为同意以下内容。',
      sections: [
        {
          h: '1. 目的',
          p: ['本条款旨在规定 SympTalk（以下简称“服务”）运营者与用户之间在使用服务方面的权利、义务和责任。']
        },
        {
          h: '2. 非医疗服务',
          p: [
            '本服务是整理并呈现用户所描述症状的工具，不是医疗设备，不提供诊断、治疗或处方。',
            '服务显示的内容不能替代医生、药师等医疗专业人员的咨询。有关健康的决定请务必咨询专业人员。',
            '紧急情况下，请拨打120或前往最近的急诊，而不是使用本服务。'
          ]
        },
        {
          h: '3. 使用许可',
          p: [
            '运营者允许用户以个人、非商业目的使用本服务。',
            '为个人就诊而打印或保存摘要是允许的。未经许可，不得复制、传播服务的代码、设计或文字，也不得制作衍生作品。'
          ]
        },
        {
          h: '4. 禁止行为',
          ul: [
            '违反法律或侵犯他人权利的行为',
            '未经同意输入他人个人信息或健康信息的行为',
            '妨碍服务正常运营的行为',
            '使用自动化工具大量采集或复制服务内容的行为',
            '对服务进行逆向工程或未经许可的修改'
          ]
        },
        {
          h: '5. 知识产权',
          p: ['服务的设计、代码、文字和商标等权利归运营者或合法权利人所有。不得超出本条款明确许可的范围使用。']
        },
        {
          h: '6. 广告与第三方链接',
          p: ['服务可能包含 Google AdSense 等第三方广告。广告内容由广告服务商提供，运营者对广告内容及通过广告访问的外部网站不承担责任。']
        },
        {
          h: '7. 免责保证',
          p: ['服务按“现状”提供。运营者不保证服务不中断、无错误，也不保证其适合特定目的。']
        },
        {
          h: '8. 责任限制',
          p: [
            '在法律允许的范围内，运营者对因使用或无法使用服务而产生的损失，以及因信赖服务内容而做出的医疗决定所产生的后果不承担责任。',
            '因运营者故意或重大过失造成的损失，依照相关法律规定处理。'
          ]
        },
        {
          h: '9. 适用法律与争议',
          p: ['本条款依大韩民国法律解释，与服务相关的争议由相关法律规定的管辖法院处理。']
        },
        {
          h: '10. 条款变更与联系',
          p: ['运营者可以变更本条款，变更后的条款在本页面公布后生效。', '联系邮箱：hello@symptalk.app']
        }
      ]
    },
    disclaimer: {
      title: '医疗免责声明',
      updated: '生效日期：2026年12月2日',
      intro: 'SympTalk 是整理和传达症状的工具，不能代替医疗行为或诊断。',
      sections: [
        {
          h: '1. 不是诊断工具',
          p: [
            'SympTalk 不是医疗设备，不诊断疾病，也不推测病名。服务生成的摘要只是对您所选内容的整理记录。',
            '摘要内容不是经过医学验证的结论，不能替代医护人员的判断。'
          ]
        },
        {
          h: '2. 紧急情况',
          p: ['如出现呼吸困难、胸痛、意识不清等可能危及生命的症状，请勿使用本应用，立即拨打120或前往最近的急诊。']
        },
        {
          h: '3. 信息的性质',
          p: [
            '服务只列出您选择的感觉和项目，不对症状的原因、严重程度或预后作出任何判断。',
            '疼痛程度是主观的，同样的数值在不同人身上的感受可能不同。'
          ]
        },
        {
          h: '4. 无自动解读',
          p: ['服务不使用人工智能推断病名或计算风险。所有结果都是对您选择的整理。']
        },
        {
          h: '5. 翻译的局限',
          p: ['韩语、英语、中文和西班牙语翻译仅为方便理解，不同语言之间可能存在语感差异，就诊时请与医护人员确认。']
        },
        {
          h: '6. 外部链接',
          p: ['运营者对服务中包含的外部链接内容及准确性不承担责任。']
        },
        {
          h: '7. 联系我们',
          p: ['有关本免责声明的咨询，请发送邮件至 hello@symptalk.app。']
        }
      ]
    }
  }
};
