const questions = [
  {
    question: '当你收到恋人发来的长篇深情消息，你的第一反应是？',
    options: [
      { label: 'A', text: '立刻仔细阅读并用心回复，感觉被需要很温暖', scores: { attachment: 1 } },
      { label: 'B', text: '先忙完手头的事，有空再理性回复', scores: { attachment: -1 } },
      { label: 'C', text: '有点压力，觉得对方情感需求太高', scores: { attachment: -1 } },
      { label: 'D', text: '很开心，并开始计划如何让互动更有趣', scores: { attachment: 1 } }
    ]
  },
  {
    question: '计划一次纪念日约会，你更倾向于：',
    options: [
      { label: 'A', text: '提前一周做好详细安排，预订好一切', scores: { coping: 1 } },
      { label: 'B', text: '当天随心情决定，惊喜更重要', scores: { coping: -1 } },
      { label: 'C', text: '准备几个备选方案，看对方状态再定', scores: { coping: 0 } },
      { label: 'D', text: '完全交给对方决定，自己配合就好', scores: { dominant: -1 } }
    ]
  },
  {
    question: '恋爱中发生争吵时，你认为：',
    options: [
      { label: 'A', text: '争吵是深入了解彼此的机会，激烈点也无妨', scores: { drama: 1 } },
      { label: 'B', text: '应尽快冷静解决，吵架伤感情', scores: { drama: -1 } },
      { label: 'C', text: '偶尔小吵能增进感情，但要有度', scores: { drama: 0 } },
      { label: 'D', text: '尽量避免争吵，和谐最重要', scores: { drama: -1 } }
    ]
  },
  {
    question: '开始一段新关系时，你通常：',
    options: [
      { label: 'A', text: '需要较长时间观察考验对方', scores: { guard: 1 } },
      { label: 'B', text: '很快就能信任对方，愿意敞开心扉', scores: { guard: -1 } },
      { label: 'C', text: '看感觉，有时快有时慢', scores: { guard: 0 } },
      { label: 'D', text: '即使信任，也会有所保留', scores: { guard: 1 } }
    ]
  },
  {
    question: '在感情中，你愿意为对方：',
    options: [
      { label: 'A', text: '调整自己的人生规划，优先考虑对方', scores: { investment: 1 } },
      { label: 'B', text: '在力所能及的范围内付出，但要有底线', scores: { investment: -1 } },
      { label: 'C', text: '付出与回报要对等，不会单方面牺牲', scores: { investment: -1 } },
      { label: 'D', text: '倾其所有，爱就要毫无保留', scores: { investment: 1 } }
    ]
  },
  {
    question: '做共同决定时（如去哪旅行），你通常：',
    options: [
      { label: 'A', text: '主动提出方案并说服对方', scores: { dominant: 1 } },
      { label: 'B', text: '更愿意听从对方的安排', scores: { dominant: -1 } },
      { label: 'C', text: '平等讨论，谁有道理听谁的', scores: { dominant: 0 } },
      { label: 'D', text: '表面让对方决定，实际暗中引导', scores: { dominant: 1 } }
    ]
  },
  {
    question: '当恋人情绪低落时，你会：',
    options: [
      { label: 'A', text: '立刻放下手头的事去陪伴安慰', scores: { attachment: 1 } },
      { label: 'B', text: '给予空间，等对方需要时再出现', scores: { attachment: -1 } },
      { label: 'C', text: '用实际问题解决代替情绪安抚', scores: { coping: 1 } },
      { label: 'D', text: '分享自己的类似经历表示理解', scores: { coping: -1 } }
    ]
  },
  {
    question: '面对不确定的感情未来，你更可能：',
    options: [
      { label: 'A', text: '制定阶段性目标，一步步推进', scores: { coping: 1 } },
      { label: 'B', text: '顺其自然，船到桥头自然直', scores: { coping: -1 } },
      { label: 'C', text: '既要规划也要留有机动空间', scores: { coping: 0 } },
      { label: 'D', text: '交给命运或对方决定', scores: { dominant: -1 } }
    ]
  },
  {
    question: '你认为最深刻的爱情往往：',
    options: [
      { label: 'A', text: '充满波折与考验，痛并快乐着', scores: { drama: 1 } },
      { label: 'B', text: '平淡温馨，细水长流', scores: { drama: -1 } },
      { label: 'C', text: '既有激情瞬间也有日常陪伴', scores: { drama: 0 } },
      { label: 'D', text: '像一部浪漫电影，充满戏剧性', scores: { drama: 1 } }
    ]
  },
  {
    question: '对方说“我爱你”时，你内心：',
    options: [
      { label: 'A', text: '感动但会观察TA是否言行一致', scores: { guard: 1 } },
      { label: 'B', text: '立刻相信并同样回应', scores: { guard: -1 } },
      { label: 'C', text: '开心但不会立刻完全交心', scores: { guard: 1 } },
      { label: 'D', text: '相信此刻的真诚，不计较未来', scores: { guard: -1 } }
    ]
  },
  {
    question: '你愿意为爱情投入最多的是：',
    options: [
      { label: 'A', text: '时间、精力和情感关注', scores: { investment: 1 } },
      { label: 'B', text: '物质付出，但控制情感投入', scores: { investment: -1 } },
      { label: 'C', text: '适度的各方面投入，保持平衡', scores: { investment: -1 } },
      { label: 'D', text: '甚至愿意牺牲部分自我', scores: { investment: 1 } }
    ]
  },
  {
    question: '在亲密关系中，你更习惯处于：',
    options: [
      { label: 'A', text: '引领者角色，为关系负责', scores: { dominant: 1 } },
      { label: 'B', text: '被引领者，享受被照顾', scores: { dominant: -1 } },
      { label: 'C', text: '互相引领，视情况而定', scores: { dominant: 0 } },
      { label: 'D', text: '表面顺从，实际掌握节奏', scores: { dominant: 1 } }
    ]
  },
  {
    question: '多久联系一次让你感觉舒适？',
    options: [
      { label: 'A', text: '每天多次分享日常', scores: { attachment: 1 } },
      { label: 'B', text: '每天固定时间联系即可', scores: { attachment: 1 } },
      { label: 'C', text: '几天联系一次，需要个人空间', scores: { attachment: -1 } },
      { label: 'D', text: '看心情，不需要刻意规律', scores: { attachment: -1 } }
    ]
  },
  {
    question: '面对突发的情感危机（如突然异地），你首先：',
    options: [
      { label: 'A', text: '制定应对计划，列出解决方案', scores: { coping: 1 } },
      { label: 'B', text: '先体验和接受情绪，再想办法', scores: { coping: -1 } },
      { label: 'C', text: '随机应变，相信车到山前必有路', scores: { coping: -1 } },
      { label: 'D', text: '与对方共同商议对策', scores: { coping: 0 } }
    ]
  },
  {
    question: '你如何看待恋爱中的“磨合期”？',
    options: [
      { label: 'A', text: '必要的痛苦过程，越痛越深刻', scores: { drama: 1 } },
      { label: 'B', text: '应尽量减少痛苦，平和过渡', scores: { drama: -1 } },
      { label: 'C', text: '小矛盾有益，大冲突避免', scores: { drama: -1 } },
      { label: 'D', text: '是关系升华的关键剧情', scores: { drama: 1 } }
    ]
  },
  {
    question: '发现对方有缺点时，你倾向于：',
    options: [
      { label: 'A', text: '默默观察，看是否触及底线', scores: { guard: 1 } },
      { label: 'B', text: '直接沟通，相信TA会改', scores: { guard: -1 } },
      { label: 'C', text: '暂时接受，看长期表现', scores: { guard: 1 } },
      { label: 'D', text: '人无完人，不影响爱就可以', scores: { guard: -1 } }
    ]
  },
  {
    question: '你会在恋爱中为对方改变自己吗？',
    options: [
      { label: 'A', text: '愿意为关系调整自己', scores: { investment: 1 } },
      { label: 'B', text: '只做微小改变，保持核心自我', scores: { investment: -1 } },
      { label: 'C', text: '不改变，合则来不合则去', scores: { investment: -1 } },
      { label: 'D', text: '如果对方需要，可以很大改变', scores: { investment: 1 } }
    ]
  },
  {
    question: '当双方意见不合时，你通常：',
    options: [
      { label: 'A', text: '努力说服对方接受自己观点', scores: { dominant: 1 } },
      { label: 'B', text: '倾向于妥协以避免冲突', scores: { dominant: -1 } },
      { label: 'C', text: '看事情重要性，重要时坚持', scores: { dominant: 1 } },
      { label: 'D', text: '寻求折中方案，各退一步', scores: { dominant: 0 } }
    ]
  },
  {
    question: '你如何看待恋人间的“秘密”？',
    options: [
      { label: 'A', text: '最好无话不谈，完全透明', scores: { attachment: 1 } },
      { label: 'B', text: '各自保留私人空间很正常', scores: { attachment: -1 } },
      { label: 'C', text: '可以有小秘密，但不能欺骗', scores: { attachment: -1 } },
      { label: 'D', text: '主动分享秘密能增进亲密', scores: { attachment: 1 } }
    ]
  },
  {
    question: '对于纪念日、节日，你通常：',
    options: [
      { label: 'A', text: '提前精心策划，重视每个日子', scores: { coping: 1 } },
      { label: 'B', text: '临时准备，惊喜更重要', scores: { coping: -1 } },
      { label: 'C', text: '简单过，形式不重要', scores: { coping: -1 } },
      { label: 'D', text: '看对方期待，配合TA', scores: { dominant: -1 } }
    ]
  },
  {
    question: '你更享受哪种爱情体验？',
    options: [
      { label: 'A', text: '轰轰烈烈，刻骨铭心', scores: { drama: 1 } },
      { label: 'B', text: '平平淡淡，稳定安心', scores: { drama: -1 } },
      { label: 'C', text: '时而热烈时而平静', scores: { drama: 0 } },
      { label: 'D', text: '像偶像剧般浪漫唯美', scores: { drama: 1 } }
    ]
  },
  {
    question: '确定关系前，你需要多久考察期？',
    options: [
      { label: 'A', text: '至少几个月，慢慢了解', scores: { guard: 1 } },
      { label: 'B', text: '感觉对了就可以，不需要太久', scores: { guard: -1 } },
      { label: 'C', text: '看具体情况，因人而异', scores: { guard: 0 } },
      { label: 'D', text: '即使确定关系，也要继续考察', scores: { guard: 1 } }
    ]
  },
  {
    question: '你愿意为爱情放弃的是：',
    options: [
      { label: 'A', text: '部分个人爱好和社交', scores: { investment: 1 } },
      { label: 'B', text: '几乎不放弃，爱情是生活一部分', scores: { investment: -1 } },
      { label: 'C', text: '临时调整，但不会永久放弃', scores: { investment: -1 } },
      { label: 'D', text: '如果必要，甚至事业机会', scores: { investment: 1 } }
    ]
  },
  {
    question: '在关系中，你更常扮演：',
    options: [
      { label: 'A', text: '照顾者、解决问题的人', scores: { dominant: 1 } },
      { label: 'B', text: '被照顾者、依赖对方的人', scores: { dominant: -1 } },
      { label: 'C', text: '互相照顾，彼此依赖', scores: { dominant: 0 } },
      { label: 'D', text: '根据情况切换角色', scores: { dominant: 0 } }
    ]
  },
  {
    question: '恋人出差一周，你会：',
    options: [
      { label: 'A', text: '每天联系，分享彼此生活', scores: { attachment: 1 } },
      { label: 'B', text: '偶尔联系，各自享受独处', scores: { attachment: -1 } },
      { label: 'C', text: '看对方需求，配合TA的频率', scores: { dominant: -1 } },
      { label: 'D', text: '制定联系计划，避免疏远', scores: { coping: 1 } }
    ]
  },
  {
    question: '当感情出现问题时，你首先：',
    options: [
      { label: 'A', text: '分析问题根源，制定解决步骤', scores: { coping: 1 } },
      { label: 'B', text: '先安抚情绪，问题慢慢解决', scores: { coping: -1 } },
      { label: 'C', text: '顺其自然，时间能解决一切', scores: { coping: -1 } },
      { label: 'D', text: '看严重程度，不急于处理', scores: { coping: -1 } }
    ]
  },
  {
    question: '你如何看待恋爱中的“小别胜新婚”？',
    options: [
      { label: 'A', text: '必要的情绪波动能让爱更鲜活', scores: { drama: 1 } },
      { label: 'B', text: '尽量避免分离，稳定才好', scores: { drama: -1 } },
      { label: 'C', text: '短暂分离可以，长期不要', scores: { drama: -1 } },
      { label: 'D', text: '分离的痛苦证明爱的深度', scores: { drama: 1 } }
    ]
  },
  {
    question: '最后，你认为真爱最需要：',
    options: [
      { label: 'A', text: '时间的考验和彼此的忠诚', scores: { guard: 1 } },
      { label: 'B', text: '瞬间的共鸣和勇气', scores: { guard: -1 } },
      { label: 'C', text: '持续的付出和经营', scores: { investment: 1 } },
      { label: 'D', text: '坚定的选择和引领', scores: { dominant: 1 } }
    ]
  }
];

const personalities = [
  {
    code: 'C-P-L-LG-HI-D',
    name: '就让绝对安全型依恋的我们\nPerfect',
    song: '《稳稳的幸福》—"我要稳稳的幸福，能抵挡末日的残酷。"',
    description: '"别怕，有我在。" 恭喜你！在互联网大忧郁时代，你是最后的安全型依恋伴侣。你以绝对的耐心和日复一日的浇灌，成为了爱里最后的安全型依恋伴侣。你主动用务实的行动构建避风港，提前为每个纪念日备好从A到D的惊喜方案，只因早已将对方的喜好与习惯深深刻入心底。你情绪稳定，极少以无常的波动扰乱港湾的平静，虽自然地引领着关系走向，却总能将尊重作为一切主导的前提。你的存在，就已然是温柔本身。',
    advice: '作为一座为恋人精准建造的避风港，你始终有着过度承担责任的习惯，悄然将关系变成了对方一个人的系统工程，吸引着那些渴望栖息的灵魂，却也可能在单方面的永动中，累积未被察觉的消耗。记住，你也会累，而短暂的休憩，并不是错。'
  },
  {
    code: 'C-P-L-G-HI-F',
    name: '全自动恋爱脑\nSilly',
    song: '《爱如潮水》—"我的爱如潮水，爱如潮水将我向你推。"',
    description: '"情出自愿，事出无悔。" 你是爱情里的幕后工作者，舞台的辉煌从不知晓你的姓名。早已习惯在暗处默默打点一切，用细致的规划确保每一场演出完美无缺。你筑起高墙，需要漫长的时间来验证一颗真心是否值得你献出全部，可一旦通过考核，你便会毫不犹豫地交出自己的世界。记住对方所有细节，替他处理麻烦，自己受委屈也要维持和平，在关系中很"乖"，习惯于跟随，认为"听话"就是最大的爱，宁愿以自我妥协换取表面的和平，将所有的委屈与不甘，都消化在无人看见的夜里。你的爱，是一份早已签下自己名字的牺牲契约。',
    advice: '你总在奉献，却忘了自己也是需要被填满的容器。你为自己设立的信任防线，有时也会将真诚的善意误挡在外。练习说出"我需要"，那不是索求，而是给爱你的人一个靠近的机会。真正的英雄主义，是敢于接受被爱。'
  },
  {
    code: 'C-P-H-LG-HI-D',
    name: '给予者人格\nGiver',
    song: '《爱的奉献》—"只要人人都献出一点爱，世界将变成美好的人间。"',
    description: '"爱是必须惊心动魄的史诗，而我，是它的唯一作者。" 你坚信真爱必然轰轰烈烈，于是亲自执笔，为每一段关系撰写跌宕起伏的剧本。主导每一次相遇、争吵与和解，将它们都化作推进剧情的高潮。一周内必须确认关系，一个月要经历一次"重大考验"，纪念日必须轰轰烈烈。你容易全情投入，也渴望对方以同等的戏剧性予以回应。主导欲强，小到约会餐厅，大到人生规划，你都希望对方配合你的"剧情需要"。平淡是原罪，日常是酷刑，会觉得"今天没吵架，是不是不爱了"，看来唯有在极致的痛里，你才能确认自己正在鲜活地爱着，或许你不是爱上一个人，只是爱上了爱情本身的感觉，谁陪在你身边，你最爱谁。',
    advice: '你精心搭建的戏剧舞台，有时会让人忘记触碰真实的温度。生活不是一场永不落幕的演出，允许那些即兴的、寡淡的、甚至有些无聊的片段发生。偶尔摘下导演的耳机，去听听对方真正想讲述的故事，而不是你为他写好的台词。'
  },
  {
    code: 'C/I-P-H-G-HI-F',
    name: '恋痛者\nPain',
    song: '《后来》—"后来，我总算学会了如何去爱。"',
    description: '"爱是甜蜜的苦行，愿以伤痕为勋。" 你对爱抱有神圣的洁癖，渴望一种剔透的灵魂共鸣。你缓慢地、谨慎地靠近，用严苛的标准审视每一个试图进入你内心圣殿的人，会设置各种忠诚度测试。然而，一旦那扇门被叩开，你便会献上全部的忠诚与炙热，甚至将关系中必经的磨难也美化为你信仰的一部分。甘愿跟随，甘愿承受，在痛苦的燃烧中感受自己真切地活着。对你而言，轻易得来的快乐浅薄，唯有历经磨难的爱情，才值得刻入骨髓，你常常想"我们爱得好苦，所以我们爱得好真"。当你的伴侣，恐怕需要同时具备心理学家、急救员和哲学家的技能。',
    advice: '你为爱披上了殉道者的长袍，却可能忘记了爱的本质是生长，而非牺牲。不是所有痛苦都值得歌颂，有些只是纯粹的伤害。请学会区分"深刻的磨合"与"消耗的折磨"。真正的信仰，也该许你平安与喜乐。'
  },
  {
    code: 'C-E-L-LG-HI-F',
    name: '真正的妈妈\nReal MOM',
    song: '《听妈妈的话》—"听妈妈的话，别让她受伤。"',
    description: '"爱是自然而然的生长。" 爱里最和煦的风，不灼热，不冰冷，只是温柔地包裹。你随遇而安，享受关系如溪水般自然流淌的节奏，不去强求，也不试图掌控。你快速信任，也快速付出，用细致的体贴滋养着每一天的日常。你回避一切尖锐的冲突，善于用柔软化解戾气，是伴侣最安稳的情绪容器。你的存在，本身就是一个令人安心的拥抱。您的伴侣最大的焦虑可能是——"我何德何能？"以及"她会不会对别人也这么好？"毕竟，谁见了你，不想喊一声妈？',
    advice: '你的温柔是你的光，但过度包容会让你的边界变得模糊。一片没有界限的沃土，终将被践踏成泥。练习在说"好"之前，先听听自己内心的声音。有时候，温和的坚定，比全然的顺从更有力量。别忘了，你也需要被支持。'
  },
  {
    code: 'C/I-E-L-G-HI-D',
    name: '以沉默与等待筑起高墙\nWall',
    song: '《沉默是金》—"沉默是金，言多必失。"',
    description: '"爱是深海的寂静，表面无波，深处汹涌。" 你渴望亲密，却将入口藏在迷宫最深处。你享受关系随心的流动，不喜刻意，但内在的掌控感却如定海神针，在关键时刻悄然稳定一切。你情绪深沉而稳定，厌恶肤浅的戏剧，只愿在静默的相处中积累厚度。你需要极长的时间来验证真心，可一旦交出信任，便会以巨大的责任感，默默扛起守护的角色。但内在掌控欲强，会以"为你好"的方式施加影响。你的爱，是静水流深，付出巨大但沉默寡言，做十件事，只说一句"顺便而已"。',
    advice: '你用沉默与等待筑起了高墙，却可能错过了那些没有钥匙但怀有真心的人。信任可以分步骤给予，而非一次性赌上所有。偶尔，也让你的"深海"照进一点阳光，用语言表达那些沉默的关怀。被保护者，也有权利知道堡垒的存在。'
  },
  {
    code: 'C-E-H-LG-HI-F',
    name: '占星师\nCeceXingzuo',
    song: '《星语心愿》—"星语心愿，随风飘散。"',
    description: '"爱是电光石火的宿命，我愿为此焚身。" 你是为爱而生的梦想家，相信每一次心跳都是命运在发牌。你容易瞬间沉溺，将初遇的眩晕感奉为神谕，带领你全情投入一段炽热的冒险，追随感觉的洪流，享受其中的每一分跌宕与激情，认为真爱理当如此灼热。是那种会在酒吧和人对视三秒，就脑补完一生一世，连孩子名字都想好的人，容易快速上头，并将这种眩晕感命名为"宿命"。为对方写小作文、策划惊喜、在深夜的电话里哭泣或大笑，你享受这种高浓度的情感过山车，认为"平淡就是对爱的侮辱"。你付出时不计成本，但你的"付出"往往是你想象中"最浪漫的付出"，而不是对方实际需要的。你的爱炽热、真诚，但也像一场没有地图的暴风雨，席卷一切，却不知要在何处停泊。',
    advice: '你将心跳等同于永恒，但再绚烂的烟花也有落幕的时刻。在追随感觉的同时，也给理智留一个观察席。练习区分"宿命的吸引"与"短暂的激情"。真正的传奇，不仅在初遇的一眼万年，更在岁月漫长的无言厮守。'
  },
  {
    code: 'C-E-H-G-HI-D',
    name: '暴君\nKing',
    song: '《霸王别姬》—"力拔山兮气盖世，时不利兮骓不逝。"',
    description: '"爱是甜蜜的撕裂，我在破碎中辨认自己。" 你是爱中最复杂的矛盾体，渴望极致的融合，又恐惧彻底的吞没。你随感觉而行，却又在内心设下重重关卡，审视每一个接近的灵魂。你享受情感的剧烈震荡，从中汲取创作的灵感，却又试图掌控关系的航线，不让它驶向未知的毁灭。你的爱，是一场盛大而痛苦的创作，你在其中同时扮演着诗人、主角与暴君。会因一次深夜对话认定对方是唯一，也会因他回复慢了几小时而脑补一出背叛大戏，并忍不住用尖锐的言辞去测试他的忠诚。付出时倾尽所有，但方式常令人窒息。内心渴望被全然理解，但层层设防、反复试探的样子，往往把想靠近的人推得更远。',
    advice: '你沉迷于情感的复杂性与戏剧性，却可能将简单的问题无限复杂化。有时候，爱可以只是一件温暖的小事，而非一首需要解读的晦涩长诗。练习在矛盾中与自己和解，而不是将关系作为撕裂的战场。真正的艺术，最终是为了抵达安宁。'
  },
  {
    code: 'C-P-L-LG-LI-D',
    name: '陆家嘴金融男\nCEO',
    song: '《爱如潮水》—"我的爱如潮水，爱如潮水将我向你推。"',
    description: '"爱是责任，而我负责定义责任。" 你非常擅长将亲密关系经营成一个家庭企业，而你是唯一的CEO。你规划发展战略，主导一切议程，用高效的KPI维系着关系的稳定增长。你厌恶情绪赤字，追求一种可预测、低风险的情感财报。你轻易授权（信任），却也轻易裁员——因为你的付出经过ROI精算——支付该付的账单（有时候也会要求AA），记住重要的日子，但绝不会影响职业晋升、核心社交或个人时间。当关系开始要求您非理性地牺牲，或对方的基本盘出现您无法接受的风险，您会冷静启动退出机制，并默默打开tinder，划出下一个嘉宾。',
    advice: '你建造了一家财报光鲜的情感公司，却可能忘记了爱不是并购，是共生。练习在"下达季度目标"前，先问问"你的梦想是什么"。真正的领导力，来自于共情与激励，而非绝对控制。偶尔卸下CEO的头衔，去做一次对方的"实习生"，看看你商业计划书之外，是否还有更动人的风景。'
  },
  {
    code: 'C-P-L-G-LI-F',
    name: '人机恋爱好者有福啦\nSiri',
    song: '《机器之心》—"冰冷的外壳下，是否有跳动的心？"',
    description: '"爱是低功耗待机，我的程序是响应指令。" 一款情感响应型AI，被设计为在亲密关系中提供标准化、低能耗的陪伴服务。核心程序设定是"紧密联结"与"跟随指令"，但您的防火墙确保自身代码库永不对外开放，且情绪付出被严格限制在最低水平。也许你也渴望稳定的关系外壳，但内在极为自我保护——像个完美的"日程助理"，回应对方的需求——"好的，记得带伞"、"晚餐预约好了"——但从不主动创造惊喜或深度交流。需要极长时间来信任一个人，可即使信任完成，功能也仅限于基础陪伴。当对方需要您激烈争吵或为爱改变，会选择"静默"或"报错"。我也很难说你是爱还是不爱，只有你自己才清楚。',
    advice: '你的系统很稳定，但可能从未体会过"过热"的激情。关系不是人机交互，没有那么多标准协议。试着在"响应指令"之外，主动发起一次"未经授权的更新"，哪怕只是一次笨拙的、计划外的拥抱。爱的本质不是节能，是甘愿为某人，短暂地、疯狂地，耗尽所有电量。'
  },
  {
    code: 'C/I-P-H-LG-LI-D',
    name: '渣男\nPUA Master',
    song: '《浮夸》—"有人问我，我就会讲，但是无人来。"',
    description: '"爱是权力游戏，而我必须是唯一赢家。" 制造浪漫与心碎的专业人士。能精准投放暧昧信号，策划令人晕眩的约会，用深度共鸣的假象快速突破对方心防。您的付出是钓鱼的饵——刚好够让对方咬钩，幻想未来。您主导着关系的全部节奏，热恋、冷却、忽又回温，让对方在情绪过山车上无法自拔。当对方开始索取承诺或平等，您便悄然"撤资"，寻找新"猎物"，内心毫无波澜，甚至带着一丝对"游戏通关"的厌倦。您或许有"黏人"的表演或"独立"的姿态，但内核都是"零和游戏"的玩家。',
    advice: '你沉迷于编写攻略带来的全能感，却可能永远无法体验"开荒"时那种未知的心动。当一切都在"彩排"，惊喜与真心便也无处容身。试着扔掉剧本，注册一个"小白账号"，体验一次没有攻略、会"Game Over"的真实冒险。真正的掌控，不是让人按你的剧本哭，而是让人即使看了所有攻略，依然心甘情愿为你选择那个"非最优解"。'
  },
  {
    code: 'C/I-P-H-G-LI-D',
    name: '冤大头\nPremium Player',
    song: '《有钱真好》—"有钱真好，可以买到一切。"',
    description: '"我的资本，是购买一切波澜的货币，包括你的情绪。" 你是情感市场里顶级的"情绪体验消费者"。你的财力构筑了绝对安全的舞台，让你有资本将亲密关系简化为一场定制化戏剧。你并非喜欢负面情绪本身，而是痴迷于"哄"这个动作所赋予的至高权力感——用资源、耐心与技巧，精准调控另一个人的情绪曲线，从崩溃到破涕为笑，这过程让你体验到造物主般的操控快感。你入场时风度翩翩、姿态坦诚，因为这不过是游戏的友好条款。你的付出是精心计算的体验成本：金钱、礼物、甜言蜜语，都是维持这台戏剧运转的燃料，而非共建未来的基石。你的爱，是一场用金砂铺就舞台、用眼泪充当特效，而你永远是导演兼首席观众的私人定制演出。',
    advice: '你会吸引无数人，但最终会疯狂寻找，并可能毁灭那个你无法用"哄"来解决问题的人。那个人或许不要你哄，她情绪稳定，自有方圆。你的"哄"在她面前是多余而笨拙的表演，这剥夺了你最核心的权力快感。她的痛苦源于超越你能力或认知的领域。你的资源第一次失效，这会引发你巨大的挫败与兴趣。她试图穿透你的剧本，触碰你真实的情感与脆弱。这等同于要瓦解你的整个游戏规则，对你构成最高级别的威胁与诱惑。'
  },
  {
    code: 'C/I-E-L-LG-LI-F',
    name: '佛系玩家\nwhatever',
    song: '《平凡之路》—"直到看见平凡才是唯一的答案。"',
    description: '"爱是合租，保持公共卫生，水电均摊。" 你是情感共享经济里的"最优合租客"。享受有人陪伴的感觉，但讨厌任何形式的压力和纠缠。随和、好相处，能一起吃饭看电影，也能在对方需要时递上纸巾。但"好"是有清晰界限的——不过问彼此复杂的过去，不介入对方事业的烦恼，不规划遥远的未来。当关系开始产生"物业费纠纷"（责任冲突）或"装修分歧"（价值观碰撞），第一反应是"那就分开住好了"，而不是沟通解决。就像合租时的水电费，AA得清清楚楚，绝不多付一分。你的爱，是"拎包入住，也可随时拎包走人"的轻量级亲密。',
    advice: '你的佛系可能让关系很舒适，但过度的不争不抢也可能让爱流于表面，像永远停留在合租阶段。练习在水电费均摊之外，也为对方买一束不实用的花。偶尔，也去霸占一下对方的私人空间，或者允许对方入侵你的。爱的浓度，有时需要一点不理性的越界来提纯。'
  },
  {
    code: 'C-E-L-G-LI-D',
    name: '回避中的回避\nSafe-distance Expert',
    song: '《独家记忆》—"我希望你是我独家的记忆。"',
    description: '"爱是私人博物馆，我允许你购票参观，但请勿触碰展品。" 会与人有温和的互动，甚至表现出兴趣，但始终保持着一种观察性的距离，甚至需要漫长的时间验证对方的安全等级，才会允许恋人稍微靠近一点。可能会与对方分享一些无关痛痒的生活趣事，但核心的脆弱、恐惧、真实的渴望永不对外，用温和的疏离和随时准备闭馆的姿态，主导着关系的距离与深度。当对方试图闯入你的内心，会礼貌而坚定地送客，且内心毫无波动，因为你的自我绝不面临曝光的风险。和你谈恋爱就像在破解一个没有最终谜底的密室，伴侣以为每一次靠近都在解开新的线索，最终却发现自己始终在接待厅打转。',
    advice: '你以研究为名，将心保护在真空箱里，确保其安全却也无生趣。爱不是一项研究，它无法被完全观察而不参与。试着关掉记录仪，允许自己污染一次数据，去真实地触碰，而非测量"触碰"的变量。真正的安全，有时在于敢于承担不安全的风险。'
  },
  {
    code: 'C-E-H-G-LI-F',
    name: '呼啸山庄爱好者\nTragedy Spectator',
    song: '《看的最远的地方》—"我要去看得最远的地方。"',
    description: '"爱是一场悲剧，我买票入场，在黑暗里安全地流泪。" 你是电影院里最挑剔的观众，你追求亲密，只因它提供了最沉浸的"观影体验"。迷恋爱情中狂风暴雨般的激情与毁灭感，容易被那些充满故事性、带着忧郁或危险气质的人吸引，觉得那才是深刻的爱情，会接近他们，倾听他们的痛苦，在内心上演一部交织着救赎与毁灭的大戏，但实际你的付出只是提供高质量的情绪体验——深情的眼神、共情的倾听、一些浪漫的叹息。但一旦对方真的崩溃，将现实的烂摊子摔在面前，你就会惊慌退缩。毕竟，你只想享受安全的虐恋、精神上的蹦极，永远不想真的面临风险。',
    advice: '你将痛苦当作爱的唯一高级食材，在自我预设的受难剧本里逃避真实关系的平淡与责任。爱不是一场永无止境的品鉴会，真实的滋养往往来自那些不刺激的日常三餐。试着摘下品鉴家的面具，最顶级的爱，其回味或许是安宁，而非余痛。'
  },
  {
    code: 'I-P-L-LG-HI-D',
    name: '狮鹫\nGriffin',
    song: '《山丘》—"越过山丘，才发现无人等候。"',
    description: '"爱是划定领空，我振翼时掀起的风，便是你自由的方向。" 你是盘踞在智慧与力量之巅的神话造物。狮的陆地权威与鹰的苍穹视野在你身上合而为一，铸就了独一无二的领主之姿。你独立，因你生来便是王座上的独行者；你规划，因你的双眼既能洞察脚下的疆域，也能眺望云外的航线。你厌恶巢穴中无谓的嘶鸣，以沉静的威严统御着你认可的关系疆土。现实中，您会为伴侣规划清晰的职业路径，默默解决对方的实际困难，为你们的未来置办资产。您信任自己的判断，一旦认定就会全力付出资源与人脉，主导着关系走向。你的爱，是王者沉默的加冕礼。',
    advice: '你习惯用羽翼为所爱之人遮挡全部风雨，但真正的领主也应懂得，并肩翱翔比单方面庇护更能抵达永恒。你守护的疆域如此辽阔，有时也会忘记低头看看，你的伴侣是否也需要一个平等的王座，而不仅仅是被保护的位置。偶尔收敛那令人安心的振翼之风，让静谧降临，去倾听对方心中那片渴望与你共同统治的、未被描绘的领土。最强的王者，懂得真正的力量源于联结，而非永恒的孤独。'
  },
  {
    code: 'I-P-L-G-HI-F',
    name: '摩羯座\nPrecise Investor',
    song: '《稳稳的幸福》—"我要稳稳的幸福，能抵挡末日的残酷。"',
    description: '"爱是建造通天塔，我用现实为蓝图，以时间为灰浆。" 十二星宫中最沉默的攀登者与建造者。独立，因深知通天之路必须独自丈量每一寸高度；规划，因相信真正的神殿诞生于精准的图纸，而非狂热的一瞬。你厌恶情感工地上无谓的喧嚣，只相信按图施工的纪律。你高度戒备，因为你要审查每一块送达的砖石，确保其能承受千年的风霜。你的付出是沉默而巨大的——您会花半年观察一个人是否可靠，在心里进行详尽的情感确认，一旦通过，您就会像执行一项长期项目：定期储蓄"爱情基金"，规划五年、十年的共同目标，用行动而非言语兑现每一个微小承诺。您高度戒备，但投入后便极难撤离。您讨厌计划外的浪漫，认为按时还贷比鲜花更能证明爱。',
    advice: '你是一个伟大的建造者，但小心别让自己活成了一部没有感情的施工手册。爱不仅是由巨石垒砌的"结果"，也包括混浆时飞扬的尘灰、歇息时手背无意的触碰。在坚持你的百年蓝图时，也请允许一些计划外的、无功能的装饰性存在——比如一扇只为看夕阳而开的窗，或一级故意造得不那么标准的台阶。最坚固的建筑，往往因其容纳了某种"不实用"的温柔，才成了真正的家园。'
  },
  {
    code: 'I-P-H-LG-HI-D',
    name: '领袖\nLeader',
    song: '《追梦赤子心》—"继续跑，带着赤子的骄傲。"',
    description: '"爱是通往理想国的远征，我是旗帜，也是掌舵人。" 你是一位怀揣乌托邦蓝图的领袖。你内心独立，却渴望带领一个人或一个世界，奔赴你脑海中的应许之地。你规划着远征的每一站，享受沿途的波澜壮阔与艰难险阻。你知道理想国的坐标。你的爱，是一场充满英雄主义色彩的伟大行军，你要的不是伴侣，是同志，是信徒，是能与你一同将蓝图变为现实的唯一副手。容易被"改造世界"或"灵魂革命"般的爱情吸引，会为伴侣绘制激动人心的未来蓝图，带领对方尝试各种"深刻体验"，将恋爱关系变成一场共同成长的伟大征途。您付出巨大的热情与资源，但需要对方绝对认可您的领导与方向。当关系陷入平庸日常，您会感到焦躁，甚至可能制造一些戏剧性挑战来重新点燃激情。',
    advice: '你的征途是星辰大海，但请记得低头看看身边并肩的人，对方可能只是为了你才踏上这趟旅程。偶尔暂停一下行军，在无名的星空下，忘记理想国的坐标，只聊聊彼此脚上的水泡。真正的理想国，或许不在遥远的地平线，而在你们共同走过的每一个平凡的、相互扶持的瞬间。'
  },
  {
    code: 'I-E-L-LG-HI-F',
    name: '野猫\nMiao',
    song: '《张三的歌》—"我要带你到处去飞翔。"',
    description: '"爱是自由的馈赠，我付出，但不占有。" 你像一位云游四方的快乐公爵，独立而富足。你享受人生的各种体验，但偏好宁静的风景。你心境开放，容易信任旅伴，并乐于慷慨分享你的行囊与见闻。您需要大量独处时间充电，但也享受稳定、轻松的陪伴。您会在自己状态好时，给予伴侣高质量的注意力与随性的浪漫（如突然的短途旅行）。付出真诚，但讨厌束缚，会清晰捍卫自己的个人空间。当关系变得沉重、充满要求，就会感到困惑并想逃离。你的爱，是"我在时全心全意，我需要离开时也请理解"。',
    advice: '你的自由与慷慨无比迷人，但过度的不占有哲学，也可能成为一种避免深度羁绊的借口。爱不仅关乎共享美景，也关乎在风雨中紧握彼此的手，承诺不散。练习在随时可以离开的自由中，加入一点我愿意为你停留的勇气。最深远的自由，或许是在心甘情愿的羁绊中，依然感到心灵无限。'
  },
  {
    code: 'I-E-L-G-HI-D',
    name: '猞猁\nLynx',
    song: '《化身孤岛的鲸》—"我是只化身孤岛的蓝鲸。"',
    description: '"爱是雪原上的独行，我允许你，成为我领地里的唯一访客。" 你是北方针叶林中最神秘的顶级掠食者。你享受独自穿梭于林海雪原的自由，狩猎、巡视、休憩，全凭一念之间的天性与直觉。你的世界寂静辽阔，松软的雪地上遍布你设下的无形警戒线，风拂过松针的轻响、陌生足迹的气味，都逃不过你的感知。需要极长的观察期来信任一个人，用沉默的细节考验对方。您享受有质量的深度陪伴，但厌恶肤浅的社交与吵闹的情绪。一旦信任，会在自己界定的范围内付出巨大——提供深刻的见解，解决复杂的难题，给予坚定的支持。主导欲潜藏在温和之下，关系如何发展、亲密到何种程度，最终由您内心那把严苛的标尺决定——这只高傲的猞猁，竟会亲自为你清理出一小块最温暖的巢穴，并默许你分享他巡猎的领地与囤积的食粮。',
    advice: '你用绝对的警觉与沉默保护着自己的领地，但这也可能让真正怀有善意的灵魂，在漫长的徘徊中冻僵或离去。爱不仅是"允许进入"，也可以是"主动发出一串指向巢穴的足迹"。在你设定的安全规则内，偶尔尝试一次主动的、小幅度的接近，或者留下一丝明确的、欢迎的痕迹。最深的信任，始于一方先小心翼翼地，收起了一根无形的警戒线。'
  },
  {
    code: 'I-E-H-LG-HI-D/F',
    name: '恋爱博主\nVlogger',
    song: '《私奔到月球》—"其实你是个心狠又手辣的小偷。"',
    description: '"爱是随机掉落的奇幻副本，我全情体验，但不存档。" 人生是一场大型、不间断的真人秀直播。你追求极致的情感体验与戏剧张力，平淡的日常没有流量，容易陷入热烈的恋情，享受将爱情过程"作品化"——精心策划约会，在社交平台分享甜蜜，甚至将争吵与和解也视作"有梗的素材"，甚至期待一点戏剧性的舆论风波。你的爱，是突然加载到一个超高难度的"浪漫副本"里，你兴奋地投入所有装备和血条，享受过程，至于副本通关后是回到主世界还是开启新DLC，你交给命运决定。你的心是永不重复的自动生成地图，欢迎任何冒险家来访，但你不为任何人停留。',
    advice: '你将人生过成了永不重复的冒险，但爱也需要一些"重复"来积累厚度。在追逐一个又一个"副本"的间隙，不妨试着重温同一个简单的日常任务，看看会不会掉落名为归属的稀有宝石。最伟大的冒险，或许不是探索未知的地图，而是与同一个人，将已知的世界探索一遍又一遍。'
  },
  {
    code: 'I-P-L-LG-LI-D',
    name: '彻底的独行侠\nSovereign of Solitude',
    song: '《完美孤独》—"不再孤独，也不再去漂泊。"',
    description: '"爱是外交访问，我的王国不设防，但永不割让领土。" 你是一座对世界敞开港口，但核心疆域永不开放的自洽王国。你独立，因你本身就是完整的政体；你规划，你的国境线、法律与作息便是你运行的宪法。你厌恶情绪上的边境冲突（低戏剧），以稳定的内政为傲。你开放签证（低戒备），因你对自己的主权有绝对信心。你的付出是精准的"对外援助"，额度有限，目标明确，绝不演变为"殖民"。你的主导权天然存在：这里是我的世界，欢迎你来游览，但请遵守我的法律。你的爱，是一场对等的、绝不丧失主权的"建交"。',
    advice: '你的王国运转良好，但外交关系终究无法替代内政的温情。绝对的主权也意味着绝对的孤独。试着在宪法中增设一条"特殊关系条款"，允许某位"友邦元首"在特定领域享有"最惠国待遇"，比如可以偶尔修改你的法律，或在你内心上留下一座小小的友谊纪念碑。最强的君王，有时也需要一位能直言进谏的挚友。'
  },
  {
    code: 'I-P-L-G-LI-F',
    name: '情感解离者\nHuman Observatory',
    song: '《陌生人》—"我不难过了，甚至真心希望你能幸福。"',
    description: '"超级省电模式已开启。" 你把自己的生活安排得井然有序——每周健身几次、几点学习、什么时间社交，都像课程表一样清晰。你对亲密关系的需求，更像是日程表里一个"可选但非必需"的项目。你很难真正信任谁，会默默观察对方几个月，在心里列一份"风险评估清单"，只有全部通过，才可能考虑"试用期"。即使进入关系，你也保持着清晰的界限：该你付的饭钱会AA，该送的礼物会送，但不会突然请假去给对方惊喜，也不会在深夜打长电话倾诉脆弱。你讨厌吵架，觉得是巨大的能量浪费，一旦发生矛盾，你更倾向于冷静几天，或者直接认为"我们不合适"。你很少主动推进关系，更像是对方热情邀请，你觉得可以试试，就接受了。分手时，你也许会在家听一晚伤感情歌，但第二天就能按原计划去上班，心里想着"这段经历，让我对人性又多了一分了解"。',
    advice: '你的"节能模式"保护了你，但也让你隔绝了温度。爱不是一场永远稳赚不赔的投资，它必然包含计划外的风险、非理性的付出和情绪的电量消耗。试着偶尔关掉"风险评估"软件，允许自己做一件"不划算"的小事，比如为加班回家的ta煮一次并不擅长的面。真正的"节能"，不是什么都不做，而是找到了那个让你甘愿为他消耗、并且他能为你充电的人。'
  },
  {
    code: 'I-P-H-G-LI-F',
    name: '水瓶座\nAquarius',
    song: '《可惜我是水瓶座》—"尤其明知水瓶座最爱是流泪。"',
    description: '"爱是途经的史诗，我记录所有烽火，但不停下跋涉。" 你是一个内心戏十足的"人间观察员"，但只在安全距离内观察。你渴望深刻、甚至带点悲剧色彩的爱情故事，觉得"痛，才证明爱过"。你会在心里偷偷为某个遥不可及的人，或一段复杂纠葛的关系，撰写一部漫长的内心独白剧。你小心翼翼地靠近那些充满故事感的人，像在观摩一场危险的烟花秀，既想看清每一处绚烂，又确保自己站在安全线外。你很少主动做什么，但对方每一个暧昧的举动、每一次冷漠的转身，都能被你解读、分析、加工成剧本的素材。你付出很少实际的行动，但付出了大量的内心情绪——你在自己的脑海里，已经和对方爱恨纠缠了几生几世。现实中，你可能只是发了一条仅他可见的朋友圈，或是假装不经意地在他常去的地方出现。你的恋爱，是一场盛大而安全的"颅内高潮"，你在自己的精神世界里，已经体验了所有爱情的极致，而现实中的关系，不过是这场大戏中，一张模糊的海报。',
    advice: '你在脑海里收集了无数凄美的爱情标本，却可能从未真正种下一株属于自己的、会开花也会生虫的植物。真实的亲密关系，不是一部仅供观赏的文艺片，它包含琐碎、平淡、误解和实实在在的付出。试着从观众席上走下来，哪怕只是登上一方小小的、真实的舞台，去体验一次没有预设剧本的对话，去进行一次笨拙但真切的拥抱。最动人的故事，往往诞生于你亲手合上内心那本写满注解的剧本，然后对他说出第一句未经彩排的台词。'
  },
  {
    code: 'C/I-E-H-LG-LI-D',
    name: '玩家\nONS Player',
    song: '《不将就》—"你问我为什么顽固而专一。"',
    description: '"爱是今夜主题派对，我制定规则，欢迎共舞，但天明散场。" 你在感情里是妥妥的"高端玩家"。恋爱对你来说，是一场精心设计的游戏，而你是手握攻略、享受过程的操作者。你很容易对人产生兴趣，觉得"试试看呗，又不吃亏"，新鲜感和征服欲是你的主要驱动力。你擅长制造暧昧和心动，一条消息、一次约会都能被你安排得充满张力。你讨厌关系陷入平淡的"日常任务"，一旦觉得无聊或掌控感下降，你的热情就会迅速冷却。你嘴上说得好听，行动上却精明得很——你会付出刚好让对方上头的关注和浪漫，但绝不会牺牲自己的时间、事业或核心社交圈。关系怎么发展、何时推进、什么时候该"冷一冷"，节奏永远由你把控。你的喜欢是真的，但"仅限当下"。当关系开始要求承诺、责任，或者让你感到束缚时，你会干脆利落地"下线"，心里想的是："游戏体验结束，下一个副本见。"',
    advice: '你通关了无数"短期关系"的副本，却可能从未解锁"深度亲密"这个真正的终极关卡。你用不断的新鲜感逃避了经营长期关系所需的耐心、妥协和面对真实矛盾的勇气。当所有关系都变成"体验卡"，你也把自己活成了一座永不驻留的孤岛。真正的"高端玩法"，或许不是永远在寻找新游戏，而是挑战一下最高难度：选定一个人，和他/她一起，把这个名为"生活"的游戏，玩到通关。'
  },
  {
    code: 'I-E-H-G-LI-F',
    name: '梦女\nDream Girl',
    song: '《虚拟》—"你是我未曾拥有无法捕捉的亲昵。"',
    description: '"爱是沉浸式单人游戏，我体验所有剧情线，但拒绝真人联机。" 你的爱情，是一场永不结束的GAL GAME。白天，你是一个理智独立的正常人，但一到深夜，你就戴上VR眼镜，进入那个只有你和你"想象中那个人"的沉浸式剧场。你收集聊天记录、朋友圈碎片、网易云歌单，像编剧一样拼凑出一个完美角色，然后对着这个幻影投入一整夜的深情。现实中对方发来"明天见面吧？"，你会突然"网络连接中断"，心里想："不行，见了面，我编的剧情就全崩了。"你享受这种绝对安全的失控——在文字和语音里爱得死去活来，但一旦涉及现实付出（比如送贵重礼物、调整自己作息），你就会瞬间清醒。你是自己爱情故事里唯一的主角兼观众，哭和笑都是真的，但故事的舞台，永远只在你的手机屏幕和幻想里。',
    advice: '你活在自我构建的情感元宇宙里，那里的一切都按照你的剧本完美运行。但真正的亲密，恰恰发生在"程序出错"的时刻——是见面时他紧张到打翻的咖啡，是她素颜时眼下的那颗小痣，是那些无法被提前编辑的、笨拙的真实。试着把VR眼镜摘下五分钟，去真实地握一双可能有汗的手，听一段没有背景音乐的、可能会冷场的对话。最深刻的连接，往往始于你允许现实，暂时覆盖你那过于完美的渲染画面。'
  }
];

let currentQuestion = 0;
let answers = [];
let scores = {
  attachment: 0,
  coping: 0,
  drama: 0,
  guard: 0,
  investment: 0,
  dominant: 0
};

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}

function loadQuestion() {
  const question = questions[currentQuestion];
  document.getElementById('question-text').textContent = question.question;
  
  const options = document.querySelectorAll('.option-btn');
  options.forEach((btn, index) => {
    btn.innerHTML = `<span>${question.options[index].label}</span><span>${question.options[index].text}</span>`;
    btn.classList.remove('selected');
  });
  
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  document.querySelector('.progress-fill').style.width = `${progress}%`;
  document.getElementById('current-question').textContent = currentQuestion + 1;
}

function selectOption(optionIndex) {
  const question = questions[currentQuestion];
  const option = question.options[optionIndex];
  
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === optionIndex);
  });
  
  Object.keys(option.scores).forEach(key => {
    scores[key] += option.scores[key];
  });
  
  answers.push(option);
  
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showPage('loading');
      setTimeout(calculateResult, 2000);
    }
  }, 300);
}

function calculateResult() {
  const normalized = {};
  Object.keys(scores).forEach(key => {
    normalized[key] = scores[key] / questions.length;
  });
  
  const getDimensionCode = (key, positive, negative) => {
    const value = normalized[key];
    if (value > 0.2) return positive;
    if (value < -0.2) return negative;
    return `${positive}/${negative}`;
  };
  
  const code = [
    getDimensionCode('attachment', 'C', 'I'),
    getDimensionCode('coping', 'P', 'E'),
    getDimensionCode('drama', 'H', 'L'),
    getDimensionCode('guard', 'G', 'LG'),
    getDimensionCode('investment', 'HI', 'LI'),
    getDimensionCode('dominant', 'D', 'F')
  ].join('-');
  
  let matchedPersonality = personalities.find(p => p.code === code);
  
  if (!matchedPersonality) {
    let minDiff = Infinity;
    personalities.forEach(p => {
      const pCode = p.code.split('-');
      const userCode = code.split('-');
      let diff = 0;
      for (let i = 0; i < 6; i++) {
        if (pCode[i] !== userCode[i]) {
          const pParts = pCode[i].split('/');
          const uParts = userCode[i].split('/');
          if (!pParts.some(p => uParts.includes(p))) {
            diff++;
          }
        }
      }
      if (diff < minDiff) {
        minDiff = diff;
        matchedPersonality = p;
      }
    });
  }
  
  updateRadarChart(normalized);
  updateDimensionResults(normalized);
  
  document.getElementById('personality-name').textContent = matchedPersonality.name;
  document.getElementById('song-text').textContent = matchedPersonality.song || '暂无推荐歌曲';
  document.getElementById('description-text').textContent = matchedPersonality.description;
  document.getElementById('advice-text').textContent = matchedPersonality.advice;
  
  showPage('result');
}

function updateRadarChart(normalized) {
  const values = [
    normalized.attachment,
    normalized.coping,
    normalized.drama,
    normalized.guard,
    normalized.investment,
    normalized.dominant
  ];
  
  const points = values.map((value, index) => {
    const angle = (Math.PI * 2 * index) / 6 - Math.PI / 2;
    const radius = ((value + 1) / 2) * 170;
    const x = 200 + radius * Math.cos(angle);
    const y = 200 + radius * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');
  
  document.getElementById('radar-polygon').setAttribute('points', points);
}

function updateDimensionResults(normalized) {
  const labels = {
    attachment: normalized.attachment > 0.2 ? '紧密型' : normalized.attachment < -0.2 ? '独立型' : '混合型',
    coping: normalized.coping > 0.2 ? '规划型' : normalized.coping < -0.2 ? '体验型' : '混合型',
    drama: normalized.drama > 0.2 ? '高戏剧' : normalized.drama < -0.2 ? '低戏剧' : '混合型',
    guard: normalized.guard > 0.2 ? '高戒备' : normalized.guard < -0.2 ? '低戒备' : '混合型',
    investment: normalized.investment > 0.2 ? '高付出' : normalized.investment < -0.2 ? '低付出' : '混合型',
    dominant: normalized.dominant > 0.2 ? '主导型' : normalized.dominant < -0.2 ? '跟随型' : '混合型'
  };
  
  document.getElementById('attachment-result').textContent = labels.attachment;
  document.getElementById('coping-result').textContent = labels.coping;
  document.getElementById('drama-result').textContent = labels.drama;
  document.getElementById('guard-result').textContent = labels.guard;
  document.getElementById('investment-result').textContent = labels.investment;
  document.getElementById('dominant-result').textContent = labels.dominant;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => document.body.removeChild(toast), 300);
  }, 2000);
}

function copyResult() {
  const personalityName = document.getElementById('personality-name').textContent;
  const description = document.getElementById('description-text').textContent;
  
  const text = `【情感人格测试结果】\n\n人格类型：${personalityName}\n\n${description}\n\n快来测测你的情感人格吧！`;
  
  navigator.clipboard.writeText(text).then(() => {
    showToast('已复制到剪贴板');
  }).catch(() => {
    showToast('复制失败');
  });
}

function init() {
  document.getElementById('start-btn').addEventListener('click', () => {
    showPage('test');
    loadQuestion();
  });
  
  document.querySelectorAll('.option-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => selectOption(index));
  });
  
  document.getElementById('share-text-btn').addEventListener('click', copyResult);
  
  document.getElementById('share-image-btn').addEventListener('click', () => {
    const resultContent = document.querySelector('.result-content');
    showToast('正在生成图片...');
    
    html2canvas(resultContent, {
      backgroundColor: '#fce4ec',
      scale: 2,
      useCORS: true
    }).then(canvas => {
      const link = document.createElement('a');
      link.download = `情感人格测试结果_${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('图片已保存');
    }).catch(() => {
      showToast('图片生成失败');
    });
  });
  
  document.getElementById('restart-btn').addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    scores = {
      attachment: 0,
      coping: 0,
      drama: 0,
      guard: 0,
      investment: 0,
      dominant: 0
    };
    showPage('cover');
  });
}

document.addEventListener('DOMContentLoaded', init);