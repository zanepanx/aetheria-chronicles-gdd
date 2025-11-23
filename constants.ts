import { ElementType, GameRegion, Character, Boss, Mission, GenPrompt, CombatAction, ElementalReaction, EnemyCategory, BossPhase, DetailedBoss, ReactionSystemData, Creature, NPC, StoryChapter, GameItem, Trial, Encounter } from './types';

export const GAME_TITLE_EN = "Aetheria Chronicles";
export const GAME_TITLE_CN = "元素灵界";

export const WORLD_BACKGROUND = {
  name: "Aurelia (奥瑞利亚)",
  description: "A vibrant, floating world suspended in a sea of clouds, sustained by the Great Elemental Core. Long ago, the core shattered into five shards, creating distinct biomes. Now, young 'Harmonizers' (mages) attend the Sky Academy to learn how to balance these energies and prevent the chaos of Elemental Dissonance.",
  tone: "Bright, colorful, imaginative, teen-friendly. A mix of ancient ruins and magitech aesthetics."
};

export const REGIONS: GameRegion[] = [
  {
    id: 'r1',
    nameEn: 'Ignis Peak',
    nameCn: '火之山脉',
    element: ElementType.Fire,
    description: "A volcanic range with floating lava rocks and eternal warm sunsets.",
    features: ["Magma waterfalls", "Obsidian bridges", "Geysers"],
    creatures: ["Ember Foxes", "Phoenix Hatchlings"],
    landmark: "The Eternal Torch Tower",
    funFactor: "Sliding down cooling lava flows and using heat updrafts for gliding."
  },
  {
    id: 'r2',
    nameEn: 'Aqualis Bay',
    nameCn: '水之海湾',
    element: ElementType.Water,
    description: "A gravity-defying archipelago of water bubbles and coral reefs floating in the sky.",
    features: ["Floating rivers", "Bubble elevators", "Coral castles"],
    creatures: ["Bubble Turtles", "Hydro Jellyfish"],
    landmark: "The Sapphire Falls",
    funFactor: "Swimming through floating water spheres and surfing on summoned waves."
  },
  {
    id: 'r3',
    nameEn: 'Sylva Grove',
    nameCn: '自然森林',
    element: ElementType.Wind,
    description: "A dense canopy of giant floating islands connected by massive vines and wind currents.",
    features: ["Bouncing mushroom pads", "Hollow tree tunnels", "Wind tunnels"],
    creatures: ["Leaf Gliders", "Bark Golems"],
    landmark: "The Whispering Tree",
    funFactor: "Using wind currents to fly super fast between islands."
  },
  {
    id: 'r4',
    nameEn: 'Voltaria Heights',
    nameCn: '雷霆天空岛',
    element: ElementType.Lightning,
    description: "A stormy, high-altitude region with charged magnetic stones and ancient tech ruins.",
    features: ["Magnetic rails", "Static clouds", "Conductive pillars"],
    creatures: ["Spark Wisps", "Thunder Birds"],
    landmark: "The Tesla Spire",
    funFactor: "Grinding on magnetic rails and solving circuit puzzles."
  },
  {
    id: 'r5',
    nameEn: 'Glacia Tundra',
    nameCn: '冰霜雪原',
    element: ElementType.Ice,
    description: "A pristine, crystalline frozen land with aurora skies and reflective ice mirrors.",
    features: ["Ice slides", "Crystal caverns", "Frozen lakes"],
    creatures: ["Snow Sprites", "Crystal Wolves"],
    landmark: "The Prism Palace",
    funFactor: "Sliding on ice tracks and creating ice platforms."
  }
];

export const CHARACTERS: Character[] = [
  {
    id: 'c1',
    nameEn: 'Aiden',
    nameCn: '艾登',
    roleEn: 'Wind Mage',
    roleCn: '风系法师',
    age: 15,
    element: ElementType.Wind,
    descriptionEn: "An optimistic student at Sky Academy who dreams of mastering flight. He wields the Windspire Staff and specializes in mobility magic.",
    descriptionCn: "一名乐观的天空学院学生，梦想掌握飞行魔法。他手持风语法杖，擅长高机动性魔法。",
    abilities: ["Wind Step", "Gliding", "Air Burst"],
    visualEn: "Short messy brown hair, green hooded cloak, aviator goggles, dynamic pose.",
    visualCn: "凌乱的棕色短发，绿色连帽斗篷，飞行护目镜，充满活力的姿势。",
    appealEn: "Relatable underdog hero with cool movement skills.",
    appealCn: "容易引起共鸣的成长型主角，拥有酷炫的移动技能。"
  },
  {
    id: 'c2',
    nameEn: 'Lira',
    nameCn: '莉拉',
    roleEn: 'Water Healer',
    roleCn: '水系治愈者',
    age: 15,
    element: ElementType.Water,
    descriptionEn: "A calm and intelligent perfectionist. She uses fluid movements to control water for both defense and healing.",
    descriptionCn: "冷静且聪慧的完美主义者。她运用流畅的动作操控水流，兼顾防御与治愈。",
    abilities: ["Bubble Shield", "Healing Rain", "Tidal Wave"],
    visualEn: "Blue bob cut hair, elegant ocean-blue robes, glowing water droplets around her.",
    visualCn: "蓝色波波头，优雅的海蓝长袍，周围环绕着发光的水滴。",
    appealEn: "Graceful strategist who keeps the team alive.",
    appealCn: "优雅的战术家，团队生存的保障。"
  },
  {
    id: 'c3',
    nameEn: 'Flint',
    nameCn: '弗林特',
    roleEn: 'Fire Brawler',
    roleCn: '火系格斗家',
    age: 16,
    element: ElementType.Fire,
    descriptionEn: "Energetic and impulsive, Flint prefers close-combat magic, infusing his fists with flames.",
    descriptionCn: "充满活力且冲动，弗林特偏爱近战魔法，将火焰注入双拳。",
    abilities: ["Flame Punch", "Rocket Dash", "Inferno Ring"],
    visualEn: "Spiky red-orange hair, lightweight armor, flame-patterned gloves.",
    visualCn: "刺猬头红橙发，轻型护甲，带有火焰纹路的手套。",
    appealEn: "High-energy action hero style.",
    appealCn: "高能量的动作英雄风格。"
  },
  {
    id: 'c4',
    nameEn: 'Nova',
    nameCn: '诺娃',
    roleEn: 'Lightning Fairy',
    roleCn: '雷霆精灵',
    element: ElementType.Lightning,
    descriptionEn: "Aiden's small, mischievous companion. She provides hints and can zap small mechanisms.",
    descriptionCn: "艾登的小巧淘气伙伴。她提供提示，并能电击小型机关。",
    abilities: ["Spark Hint", "Circuit Overload", "Flash"],
    visualEn: "Tiny glowing humanoid with butterfly-like electrical wings.",
    visualCn: "发光的微型人形生物，拥有蝴蝶般的电流翅膀。",
    appealEn: "Cute mascot with attitude.",
    appealCn: "有个性的可爱吉祥物。"
  }
];

export const BOSSES: Boss[] = [
  {
    id: 'b1',
    nameEn: 'Frost Colossus',
    nameCn: '冰霜巨像',
    typeEn: 'Construct',
    typeCn: '构造体',
    mechanicsEn: "Stomps create ice waves. Player must melt its armor with Fire before dealing damage.",
    mechanicsCn: "践踏会产生冰波。玩家必须先用火融化护甲才能造成伤害。",
    defeatStyleEn: "Crumbles into a pile of snow and harmless ice cubes.",
    defeatStyleCn: "崩塌成一堆雪和无害的冰块。"
  },
  {
    id: 'b2',
    nameEn: 'Flare Fang',
    nameCn: '烈焰獠牙',
    typeEn: 'Beast',
    typeCn: '野兽',
    mechanicsEn: "Charges wildly leaving fire trails. Lure it into water puddles to cool it down/stun it.",
    mechanicsCn: "疯狂冲撞并留下火焰路径。将其引诱至水坑中以冷却/眩晕它。",
    defeatStyleEn: "Sneezes out a puff of smoke and shrinks into a cute puppy size.",
    defeatStyleCn: "打个喷嚏喷出烟圈，缩小成可爱的小狗大小。"
  },
  {
    id: 'b3',
    nameEn: 'Volt Serpent',
    nameCn: '雷霆巨蛇',
    typeEn: 'Spirit',
    typeCn: '灵体',
    mechanicsEn: "Flies between conductive pillars. Destroy pillars to ground it.",
    mechanicsCn: "在导电柱之间飞行。摧毁柱子使其落地。",
    defeatStyleEn: "Dissipates into sparkling static glitter.",
    defeatStyleCn: "消散成闪烁的静电光粉。"
  }
];

export const MISSIONS: Mission[] = [
  {
    id: 'm1',
    titleEn: 'The First Resonance',
    titleCn: '初次共鸣',
    type: 'Main',
    region: 'Sky Academy',
    descriptionEn: 'Learn to sync your wind magic with the environment to open the Academy Gates.',
    descriptionCn: '学习将风魔法与环境同步以打开学院大门。',
    objectives: ['Find the Resonance Stone', 'Cast Wind Breeze', 'Open the Gate'],
    reward: 'Academy Access',
    difficulty: 1
  },
  {
    id: 'q1',
    titleEn: 'Lost Ember Pup',
    titleCn: '走失的小火狐',
    type: 'Side',
    region: 'Ignis Peak',
    descriptionEn: 'A young Ember Fox has wandered off into the lava vents.',
    descriptionCn: '帮助一只小火狐返回火族营地。',
    objectives: ['Search the lava caves', 'Calm it with Wind Cooling Powder', 'Escort it safely back'],
    reward: 'Fire Shard × 5',
    difficulty: 2
  },
  {
    id: 'q2',
    titleEn: 'Coral Song Resonance',
    titleCn: '珊瑚之歌共鸣',
    type: 'Side',
    region: 'Aqualis Bay',
    descriptionEn: 'The Bubble Dolphins lost their harmonizing shell.',
    descriptionCn: '找到海豚族的“共鸣贝壳”。',
    objectives: ['Dive into the floating reefs', 'Retrieve the glowing Resonance Shell', 'Return it to the dolphins'],
    reward: 'Water Essence × 3',
    difficulty: 2
  },
  {
    id: 'q3',
    titleEn: 'Whispering Leaves',
    titleCn: '树心的呢喃',
    type: 'Side',
    region: 'Sylva Grove',
    descriptionEn: 'A giant wind tree is murmuring warnings.',
    descriptionCn: '解读风之树的“风语”。',
    objectives: ['Collect 3 Whisper Leaves', 'Use them at the Wind Shrine', 'Decode the message'],
    reward: 'Wind Crystal × 4',
    difficulty: 3
  },
  {
    id: 'q4',
    titleEn: 'Static Relay Run',
    titleCn: '雷鸣试炼跑',
    type: 'Puzzle',
    region: 'Voltaria Heights',
    descriptionEn: 'A Lightning Sprite asks you to repair broken conductor nodes.',
    descriptionCn: '修复雷导石节点，让雷能流动恢复。',
    objectives: ['Activate 4 conductor stones', 'Avoid static shock traps', 'Report back to the Sprite'],
    reward: 'Lightning Core × 3',
    difficulty: 3
  },
  {
    id: 'q5',
    titleEn: 'The Gentle Yeti',
    titleCn: '温柔的雪怪',
    type: 'Social',
    region: 'Glacia Tundra',
    descriptionEn: 'A misunderstood Yeti needs help removing frozen crystals from its fur.',
    descriptionCn: '帮助雪怪清理身上的冰晶。',
    objectives: ['Gather Warm Moss', 'Melt the crystals safely', 'Calm the Yeti with warm tea'],
    reward: 'Ice Lotus × 2',
    difficulty: 2
  },
  {
    id: 'q6',
    titleEn: 'The Broken Skybridge',
    titleCn: '断裂的天桥',
    type: 'Side',
    region: 'Sky Academy',
    descriptionEn: 'A student accidentally collapsed the floating skybridge.',
    descriptionCn: '修复学院上空的“浮空天桥”。',
    objectives: ['Collect floating stone fragments', 'Use Wind Binding Magic', 'Stabilize the bridge'],
    reward: 'Academy Merit × 10',
    difficulty: 3
  },
  {
    id: 'q7',
    titleEn: 'Fire-Glider Race',
    titleCn: '火翼滑翔赛',
    type: 'Trial',
    region: 'Ignis Peak',
    descriptionEn: 'A local teen challenges you to a lava-glider race.',
    descriptionCn: '参与一次“火流滑翔”竞速。',
    objectives: ['Beat the race record', 'Avoid lava geysers', 'Cross finish line first'],
    reward: 'Fireflight Badge',
    difficulty: 4
  },
  {
    id: 'q8',
    titleEn: 'Bubble Mail Delivery',
    titleCn: '泡泡快递任务',
    type: 'Side',
    region: 'Aqualis Bay',
    descriptionEn: 'Magical bubble letters need delivery to floating islands.',
    descriptionCn: '用“魔法泡泡”送信件。',
    objectives: ['Deliver 5 bubble mails', 'Avoid sky currents', 'Return to mailbox sprite'],
    reward: 'Water Pearl × 5',
    difficulty: 2
  },
  {
    id: 'q9',
    titleEn: 'The Moss Golem’s Friend',
    titleCn: '苔藓巨灵的朋友',
    type: 'Social',
    region: 'Sylva Grove',
    descriptionEn: 'A Moss Golem wants help creating a gift for forest animals.',
    descriptionCn: '帮助苔藓巨灵制作森林礼物。',
    objectives: ['Gather Mushroom Lumina', 'Craft glowing forest charm', 'Present it to the animals'],
    reward: 'Windwood Token',
    difficulty: 1
  },
  {
    id: 'q10',
    titleEn: 'Charging the Storm Bell',
    titleCn: '风暴之钟',
    type: 'Puzzle',
    region: 'Voltaria Heights',
    descriptionEn: 'The Storm Bell that protects islands has lost power.',
    descriptionCn: '为“风暴之钟”重新充能。',
    objectives: ['Absorb static from 3 clouds', 'Channel lightning into the bell', 'Test its protection field'],
    reward: 'Lightning Rune × 4',
    difficulty: 3
  },
  {
    id: 'q11',
    titleEn: 'Frozen Memory Shards',
    titleCn: '冰封记忆碎片',
    type: 'Side',
    region: 'Glacia Tundra',
    descriptionEn: 'Memory shards are trapped inside frozen waterfalls.',
    descriptionCn: '从冰瀑中取出记忆碎片。',
    objectives: ['Melt the ice safely', 'Collect 6 shards', 'Deliver to Historian NPC'],
    reward: 'Ice Memory Crystal',
    difficulty: 3
  },
  {
    id: 'q12',
    titleEn: 'The Missing Broom',
    titleCn: '丢失的飞天扫帚',
    type: 'Side',
    region: 'Sky Academy',
    descriptionEn: 'A first-year student lost their flying broom during practice.',
    descriptionCn: '寻找学生丢失的扫帚。',
    objectives: ['Track its flight path', 'Retrieve it from a high cliff', 'Repair broken bristles'],
    reward: 'Academy Voucher × 2',
    difficulty: 2
  },
  {
    id: 'q13',
    titleEn: 'Volcano Egg Rescue',
    titleCn: '火山蛋救援',
    type: 'Side',
    region: 'Ignis Peak',
    descriptionEn: 'A Phoenix nest is unstable.',
    descriptionCn: '保护火凤凰蛋不被熔岩吞没。',
    objectives: ['Stabilize magma cracks', 'Move the egg to safe ground', 'Calm the Phoenix guardian'],
    reward: 'Fire Feather',
    difficulty: 4
  },
  {
    id: 'q14',
    titleEn: 'The Wandering Jellyfish',
    titleCn: '漂浮水母团乱入',
    type: 'Side',
    region: 'Aqualis Bay',
    descriptionEn: 'Hydro Jellyfish drift too close to the docks.',
    descriptionCn: '把发光水母赶回海底珊瑚区。',
    objectives: ['Herd jellyfish using water magic', 'Avoid stings', 'Lead them to coral gardens'],
    reward: 'Water Bubble Gem',
    difficulty: 2
  },
  {
    id: 'q15',
    titleEn: 'Echoes of the Old Wind',
    titleCn: '古风回响',
    type: 'Puzzle',
    region: 'Sylva Grove',
    descriptionEn: 'Ancient wind stones emit mysterious voices.',
    descriptionCn: '调查发声的风石。',
    objectives: ['Activate 3 stones', 'Solve wind resonance puzzle', 'Record the echo'],
    reward: 'Ancient Wind Script',
    difficulty: 3
  },
  {
    id: 'q16',
    titleEn: 'Thunderbird Nest Watch',
    titleCn: '雷鸟巢护卫',
    type: 'Side',
    region: 'Voltaria Heights',
    descriptionEn: 'Young Thunderbirds are nesting near unstable cliffs.',
    descriptionCn: '守护雷鸟幼崽。',
    objectives: ['Drive away sky-bandits', 'Gather insulating feathers', 'Reinforce nest platform'],
    reward: 'Lightning Feather × 3',
    difficulty: 4
  },
  {
    id: 'q17',
    titleEn: 'The Frozen Tea Ceremony',
    titleCn: '冰茶仪式',
    type: 'Social',
    region: 'Glacia Tundra',
    descriptionEn: 'An elder invites you to prepare ceremonial snow tea.',
    descriptionCn: '准备“冰雪茶仪式”。',
    objectives: ['Find Snowleaf herb', 'Heat with controlled fire magic', 'Serve without spilling'],
    reward: 'Frost Tea Charm',
    difficulty: 1
  },
  {
    id: 'q18',
    titleEn: 'Lost Academy Notes',
    titleCn: '遗失的学院手稿',
    type: 'Side',
    region: 'Sky Academy',
    descriptionEn: 'A professor dropped scattered research notes.',
    descriptionCn: '寻找散落的魔法手稿。',
    objectives: ['Collect 12 pages', 'Reassemble them in order', 'Return quietly'],
    reward: 'Merit Points × 8',
    difficulty: 2
  },
  {
    id: 'q19',
    titleEn: 'The Firefly Parade',
    titleCn: '萤火游行之夜',
    type: 'Social',
    region: 'Sylva Grove',
    descriptionEn: 'Forest spirits prepare a light parade.',
    descriptionCn: '协助森林精灵准备游行灯光。',
    objectives: ['Collect luminescent seeds', 'Set up floating lanterns', 'Escort the parade'],
    reward: 'Nature Harmony Badge',
    difficulty: 2
  },
  {
    id: 'q20',
    titleEn: 'Ocean’s Whisper Trial',
    titleCn: '海语试炼',
    type: 'Trial',
    region: 'Aqualis Bay',
    descriptionEn: 'A mystical water shrine appears only at sunset.',
    descriptionCn: '通过“海语试炼”。',
    objectives: ['Enter shrine before it disappears', 'Solve 3 water-flow puzzles', 'Claim the Water Spirit Blessing'],
    reward: 'Ocean’s Whisper Sigil',
    difficulty: 4
  }
];

export const BOSS_DETAILS: DetailedBoss[] = [
  {
    id: 'bd1',
    element: ElementType.Fire,
    nameEn: 'Pyroclast Rex',
    nameCn: '熔岩暴龙·雷克斯',
    titleEn: 'The Walking Volcano',
    titleCn: '行走的火山',
    loreEn: "A massive, ancient lizard fused with volcanic rock. It sleeps in the crater of Ignis Peak, waking only when the magma flow is disturbed. It's grumpy but not evil.",
    loreCn: "一只与火山岩融合的远古巨蜥。它在火之山脉的火山口沉睡，只有当岩浆流动受阻时才会醒来。脾气暴躁但并非邪恶。",
    arenaEn: "A circular obsidian platform inside a volcano. Magma rises and falls, changing the playable area.",
    arenaCn: "火山口内的圆形黑曜石平台。岩浆会涨落，改变可活动的区域。",
    abilities: [
      { nameEn: "Magma Spit", nameCn: "岩浆吐息", descEn: "Spits blobs of lava that create hazardous puddles.", descCn: "喷吐岩浆球，在地面形成危险的熔岩坑。", telegraphEn: "Throat glows bright orange for 2s.", telegraphCn: "喉咙发亮橙光持续2秒。" },
      { nameEn: "Tail Sweep", nameCn: "扫尾重击", descEn: "Wide 180-degree knockback attack.", descCn: "大范围180度击退攻击。", telegraphEn: "Looks over shoulder and winds up tail.", telegraphCn: "回头并蓄力尾巴。" },
      { nameEn: "Eruption Roar", nameCn: "喷发咆哮", descEn: "Summons falling rocks from the sky.", descCn: "召唤落石从天而降。", telegraphEn: "Roars at the sky, red circles appear on floor.", telegraphCn: "对天咆哮，地面出现红圈。" },
      { nameEn: "Heatwave", nameCn: "热浪冲击", descEn: "A shockwave that pushes players away.", descCn: "一道将玩家推开的冲击波。", telegraphEn: "Stomps ground twice.", telegraphCn: "践踏地面两次。" }
    ],
    phases: [
      { phase: 1, nameEn: "Dormant State", nameCn: "休眠态", mechanicsEn: "Slow attacks, high defense rock armor.", mechanicsCn: "攻击缓慢，拥有高防御岩石护甲。" },
      { phase: 2, nameEn: "Molten Core", nameCn: "熔核态", mechanicsEn: "Armor breaks, speed increases, leaves fire trails.", mechanicsCn: "护甲破碎，速度提升，移动留下火焰路径。" },
      { phase: 3, nameEn: "Cataclysm", nameCn: "灾厄态", mechanicsEn: "Arena shrinks due to rising lava. Infinite falling rocks.", mechanicsCn: "岩浆上涨导致场地缩小。落石不断。" }
    ],
    strategyEn: "Use Wind magic to cool its magma skin, turning it to brittle stone (Break State). Avoid standing in puddles.",
    strategyCn: "使用风系魔法冷却它的岩浆皮肤，使其变成脆弱的岩石（破防状态）。避免站在熔岩坑中。",
    ultimateEn: "Supernova Dive: Jumps high and crashes down, creating a massive ring of fire.",
    ultimateCn: "超新星俯冲：跳至高空并坠落，制造巨大的火焰环。"
  },
  {
    id: 'bd2',
    element: ElementType.Water,
    nameEn: 'Hydravia',
    nameCn: '海德拉维亚',
    titleEn: 'Serpent of the Sky Sea',
    titleCn: '天海之蛇',
    loreEn: "A majestic three-headed hydro serpent that guards the Aqualis Bay source. It tests adventurers with riddles and bubble mazes.",
    loreCn: "一条守护水之海湾源头的威严三头水蛇。它用谜题和气泡迷宫来考验冒险者。",
    arenaEn: "A large floating lake surface. Players can walk on water but will sink if they stand still too long.",
    arenaCn: "巨大的浮空湖面。玩家可以在水面上行走，但站立太久会下沉。",
    abilities: [
      { nameEn: "Bubble Prison", nameCn: "水牢气泡", descEn: "Traps player in a bubble, disabling attacks.", descCn: "将玩家困在气泡中，无法攻击。", telegraphEn: "Heads spin and shoot blue orbs.", telegraphCn: "蛇头旋转并射出蓝色光球。" },
      { nameEn: "Tidal Crash", nameCn: "潮汐猛击", descEn: "Giant wave sweeps across the arena.", descCn: "巨浪横扫整个场地。", telegraphEn: "Dives underwater completely.", telegraphCn: "完全潜入水中。" },
      { nameEn: "Hydro Pump", nameCn: "高压水炮", descEn: "Focused beam of high-pressure water.", descCn: "聚焦的高压水柱射束。", telegraphEn: "Mouth gathers sparkling water energy.", telegraphCn: "口中聚集闪亮的水能量。" },
      { nameEn: "Mist Cloak", nameCn: "迷雾隐匿", descEn: "Becomes invisible and spawns decoys.", descCn: "变得隐形并生成分身。", telegraphEn: "The arena becomes covered in thick mist.", telegraphCn: "场地被浓雾覆盖。" }
    ],
    phases: [
      { phase: 1, nameEn: "Surface Flow", nameCn: "水面流", mechanicsEn: "Standard attacks from the central lake.", mechanicsCn: "来自湖中心的标准攻击。" },
      { phase: 2, nameEn: "Submerge", nameCn: "潜航", mechanicsEn: "Attacks from below. Players must watch shadows.", mechanicsCn: "从下方攻击。玩家必须观察阴影。" },
      { phase: 3, nameEn: "Tsunami", nameCn: "海啸", mechanicsEn: "Summons a permanent rainstorm, slippery floor.", mechanicsCn: "召唤永久暴雨，地面湿滑。" }
    ],
    strategyEn: "Use Lightning to electrocute the water when heads submerge. Freeze the water to create safe platforms.",
    strategyCn: "当蛇头潜入水中时使用雷电进行感电攻击。冻结水面创造安全的站立平台。",
    ultimateEn: "Whirlpool Vortex: Drags players to center. Must jump across floating debris to escape.",
    ultimateCn: "漩涡引力：将玩家拖向中心。必须跳过漂浮的残骸来逃脱。"
  },
  {
    id: 'bd3',
    element: ElementType.Wind,
    nameEn: 'Galeon',
    nameCn: '迦雷翁',
    titleEn: 'The Storm Griffin',
    titleCn: '风暴狮鹫',
    loreEn: "A proud guardian of the Sylva Grove upper canopy. It loves racing and will only respect mages who can keep up with its speed.",
    loreCn: "自然森林上层树冠的骄傲守护者。它热爱竞速，只会尊重那些能跟上它速度的法师。",
    arenaEn: "Five pillars connected by strong updrafts. Falling resets you to the start pillar with damage.",
    arenaCn: "五根由强上升气流连接的石柱。掉落会受到伤害并重置回起始石柱。",
    abilities: [
      { nameEn: "Wing Blade", nameCn: "风刃翼", descEn: "Shoots sharp wind crescents.", descCn: "发射锋利的风之新月刃。", telegraphEn: "Flares wings vertically.", telegraphCn: "垂直展开双翼。" },
      { nameEn: "Dive Bomb", nameCn: "俯冲轰炸", descEn: "High speed crash onto a pillar.", descCn: "高速撞击某一根石柱。", telegraphEn: "Hovers high and targets a player with a green reticle.", telegraphCn: "高空悬停并用绿色准星锁定玩家。" },
      { nameEn: "Tornado Trap", nameCn: "龙卷陷阱", descEn: "Summons tornados on 2 random pillars.", descCn: "在随机两根石柱上召唤龙卷风。", telegraphEn: "Flaps wings rhythmically.", telegraphCn: "有节奏地扇动翅膀。" },
      { nameEn: "Gust Push", nameCn: "强风推射", descEn: "Pushes players off the edge.", descCn: "将玩家推下边缘。", telegraphEn: "Inhales deeply.", telegraphCn: "深吸气。" }
    ],
    phases: [
      { phase: 1, nameEn: "Roosting", nameCn: "栖息", mechanicsEn: "Lands frequently. Melee combat possible.", mechanicsCn: "频繁降落。可进行近战。" },
      { phase: 2, nameEn: "Flight", nameCn: "飞翔", mechanicsEn: "Stays airborne. Requires ranged magic or gliding attacks.", mechanicsCn: "保持滞空。需要远程魔法或滑翔攻击。" },
      { phase: 3, nameEn: "Hurricane", nameCn: "飓风", mechanicsEn: "Destroys 2 pillars, limiting movement space.", mechanicsCn: "摧毁两根石柱，限制移动空间。" }
    ],
    strategyEn: "Use 'Heavy' attacks (Earth/Ice) to weigh it down when it tries to fly. Glide between pillars to dodge dives.",
    strategyCn: "当它试图飞行时，使用“重型”攻击（土/冰）将其压制。在石柱间滑翔以躲避俯冲。",
    ultimateEn: "Skyfall Tempest: Creates a massive tornado covering the arena. Players must glide in the eye of the storm to survive.",
    ultimateCn: "天坠风暴：制造覆盖全场的巨大龙卷风。玩家必须在风眼中滑翔以生存。"
  },
  {
    id: 'bd4',
    element: ElementType.Lightning,
    nameEn: 'Volt-Automaton Omega',
    nameCn: '欧米茄·雷霆机甲',
    titleEn: 'Ancient Sentry',
    titleCn: '远古哨兵',
    loreEn: "A remnant of a lost civilization in Voltaria Heights. It operates on logic and defends the Tesla Spire from intruders.",
    loreCn: "雷霆天空岛失落文明的遗迹。它依靠逻辑运作，保卫特斯拉尖塔免受入侵。",
    arenaEn: "A metallic grid floor where sections can become electrified hazards.",
    arenaCn: "金属网格地板，部分区域会通电成为危险区。",
    abilities: [
      { nameEn: "Laser Sweep", nameCn: "激光横扫", descEn: "Horizontal beam across the floor. Must jump over.", descCn: "横扫地面的激光束。必须跳跃躲避。", telegraphEn: "Eye charges red.", telegraphCn: "眼睛充能变红。" },
      { nameEn: "Static Mine", nameCn: "静电地雷", descEn: "Drops floating mines that explode on proximity.", descCn: "投放漂浮地雷，接近时爆炸。", telegraphEn: "Opens chest missile silos.", telegraphCn: "打开胸部导弹发射井。" },
      { nameEn: "Magnet Pull", nameCn: "磁力牵引", descEn: "Pulls all metal (and players) to its body, then shocks.", descCn: "将所有金属（及玩家）吸向身体，然后释放电击。", telegraphEn: "Blue magnetic field expands.", telegraphCn: "蓝色磁场扩散。" },
      { nameEn: "Overcharge", nameCn: "过载", descEn: "AOE electrical burst around self.", descCn: "自身的范围电击爆发。", telegraphEn: "Sparks fly wildly from joints.", telegraphCn: "关节处火花乱飞。" }
    ],
    phases: [
      { phase: 1, nameEn: "Sentry Mode", nameCn: "哨兵模式", mechanicsEn: "Stationary in center, rotating attacks.", mechanicsCn: "固定在中心，旋转攻击。" },
      { phase: 2, nameEn: "Mobile Mode", nameCn: "机动模式", mechanicsEn: "Detaches from base, chases players.", mechanicsCn: "脱离基座，追逐玩家。" },
      { phase: 3, nameEn: "Protocol: Erase", nameCn: "协议：抹除", mechanicsEn: "Floor grids electrify in checkerboard patterns.", mechanicsCn: "地面网格呈棋盘状通电。" }
    ],
    strategyEn: "Use Water to short-circuit its shield generators. Fire causes Overheat (stun).",
    strategyCn: "用水系魔法短路其护盾发生器。火系攻击导致过热（眩晕）。",
    ultimateEn: "Orbital Railgun: Locks onto player, 3s countdown, massive beam from sky.",
    ultimateCn: "轨道电磁炮：锁定玩家，3秒倒计时，来自天空的巨大光束。"
  },
  {
    id: 'bd5',
    element: ElementType.Ice,
    nameEn: 'Empress Crysta',
    nameCn: '克里斯塔女皇',
    titleEn: 'The Mirror Spirit',
    titleCn: '镜之灵',
    loreEn: "A lonely spirit formed from the purest glacial ice. She creates mirrors to talk to herself and traps intruders in reflections.",
    loreCn: "由最纯净的冰川形成的孤独灵体。她制造镜子与自己对话，并将入侵者困在倒影中。",
    arenaEn: "A frozen lake surrounded by giant ice mirrors. Reflections can attack you.",
    arenaCn: "被巨大冰镜环绕的冰湖。倒影可以攻击你。",
    abilities: [
      { nameEn: "Icicle Rain", nameCn: "冰锥雨", descEn: "Sharp icicles fall from above.", descCn: "锋利的冰锥从上方落下。", telegraphEn: "Points staff upwards.", telegraphCn: "法杖指向天空。" },
      { nameEn: "Mirror Image", nameCn: "镜像分身", descEn: "Creates 3 clones. Only the one with a shadow is real.", descCn: "制造3个分身。只有有影子的那个是真身。", telegraphEn: "Shatters into glass particles.", telegraphCn: "破碎成玻璃颗粒。" },
      { nameEn: "Frost Breath", nameCn: "寒霜吐息", descEn: "Cone of cold that slows movement.", descCn: "锥形寒气，减缓移动速度。", telegraphEn: "Inhales blue mist.", telegraphCn: "吸入蓝色雾气。" },
      { nameEn: "Flash Freeze", nameCn: "瞬间冻结", descEn: "Freezes the ground, making players slip.", descCn: "冻结地面，使玩家打滑。", telegraphEn: "Slams staff on ground.", telegraphCn: "法杖重击地面。" }
    ],
    phases: [
      { phase: 1, nameEn: "Elegant Waltz", nameCn: "优雅华尔兹", mechanicsEn: "Slow, dance-like attacks.", mechanicsCn: "缓慢、如舞蹈般的攻击。" },
      { phase: 2, nameEn: "Shattered Glass", nameCn: "碎镜", mechanicsEn: "Mirrors break, shards fly everywhere.", mechanicsCn: "镜子破碎，碎片飞溅。" },
      { phase: 3, nameEn: "Absolute Zero", nameCn: "绝对零度", mechanicsEn: "Continuous damage aura (DoT). Must stay near fire lamps.", mechanicsCn: "持续伤害光环。必须待在火灯附近。" }
    ],
    strategyEn: "Fire melts her clones instantly. Lightning reflects off mirrors to hit her behind cover.",
    strategyCn: "火系瞬间融化分身。雷电可以经过镜面反射击中掩体后的她。",
    ultimateEn: "Diamond Dust: Screen goes white. Players must find the glowing warmth spot to survive the freeze.",
    ultimateCn: "钻石星尘：屏幕变白。玩家必须找到发光的温暖点以在冻结中生存。"
  }
];

export const COMBAT_DATA = {
    overview: {
        titleEn: "Elemental Flow Combat",
        titleCn: "元素流转战斗系统",
        descEn: "Fast-paced third-person action focused on fluidity and creativity. Violence is minimal—enemies turn into leaves, bubbles, or sparks when defeated. The core loop revolves around swapping elements to create 'Reactions'.",
        descCn: "快节奏的第三人称动作战斗，强调流畅性和创造力。极简暴力元素——敌人在被击败时会化作树叶、气泡或火花。核心循环围绕切换元素以产生“元素反应”。"
    },
    controls: [
        { nameEn: "Basic Attack", nameCn: "普通攻击", input: "LMB / X", descriptionEn: "3-hit combo. Restores small Mana.", descriptionCn: "三连击。回复少量魔力。" },
        { nameEn: "Elemental Skill", nameCn: "元素战技", input: "E / Triangle", descriptionEn: "Cooldown-based magical attack.", descriptionCn: "基于冷却时间的魔法攻击。" },
        { nameEn: "Dodge / Dash", nameCn: "闪避/冲刺", input: "Shift / Circle", descriptionEn: "Provides short invulnerability frames.", descriptionCn: "提供短暂的无敌帧。" },
        { nameEn: "Element Burst", nameCn: "元素爆发", input: "Q / Square", descriptionEn: "Ultimate move. Requires full Energy.", descriptionCn: "终极技能。需要满能量。" },
        { nameEn: "Swap Element", nameCn: "切换元素", input: "1-4 / D-Pad", descriptionEn: "Instantly change magic type.", descriptionCn: "瞬间切换魔法属性。" },
    ] as CombatAction[],
    reactions: [
        { element1: ElementType.Fire, element2: ElementType.Wind, nameEn: "Scorch", nameCn: "扩散/灼烧", effectEn: "Spreads fire to nearby enemies.", effectCn: "将火势扩散到附近的敌人。" },
        { element1: ElementType.Water, element2: ElementType.Lightning, nameEn: "Electro-Charge", nameCn: "感电", effectEn: "Chain damage continuously stuns enemies.", effectCn: "连锁伤害并持续麻痹敌人。" },
        { element1: ElementType.Water, element2: ElementType.Ice, nameEn: "Deep Freeze", nameCn: "冻结", effectEn: "Immobilizes enemy. Next hit shatters for 2x DMG.", effectCn: "定身敌人。下一次攻击造成2倍碎冰伤害。" },
        { element1: ElementType.Fire, element2: ElementType.Ice, nameEn: "Melt", nameCn: "融化", effectEn: "Instant high burst damage.", effectCn: "瞬间造成巨额爆发伤害。" },
    ] as ElementalReaction[],
    enemies: [
        { tier: "Mobs", tierCn: "小怪", descriptionEn: "Cute corrupted spirits. Attack in groups.", descriptionCn: "可爱的受侵蚀精灵。成群攻击。", examples: "Slimes, Wisps" },
        { tier: "Elites", tierCn: "精英", descriptionEn: "Have elemental shields. Requires counter-element.", descriptionCn: "拥有元素护盾。需要克制属性。", examples: "Armored Beetles, Mages" },
        { tier: "Bosses", tierCn: "首领", descriptionEn: "Multi-phase fights with cinematic transitions.", descriptionCn: "具有电影化转场的多阶段战斗。", examples: "Colossus, Guardians" },
    ] as EnemyCategory[],
    bossPhases: [
        { phase: 1, nameEn: "Observation", nameCn: "观察阶段", mechanicsEn: "Boss uses basic pattern. Teaches player dodge timing.", mechanicsCn: "Boss使用基本招式。教导玩家闪避时机。" },
        { phase: 2, nameEn: "Elemental Armor", nameCn: "元素护甲", mechanicsEn: "Boss gains shield. Player must use reaction to break it.", mechanicsCn: "Boss获得护盾。玩家必须利用元素反应破盾。" },
        { phase: 3, nameEn: "Desperation", nameCn: "狂暴阶段", mechanicsEn: "Faster attacks, AOE spam. Survival is key.", mechanicsCn: "攻击加速，范围技能连发。生存是关键。" }
    ] as BossPhase[]
};

export const REACTION_DATA: ReactionSystemData = {
  reactions: [
    {
      id: 'er1',
      nameEn: 'Steam Burst',
      nameCn: '蒸汽爆裂',
      elements: [ElementType.Fire, ElementType.Water],
      category: 'Damage',
      conditionEn: 'Hit a Wet enemy with Fire (or vice versa).',
      conditionCn: '用火攻击潮湿的敌人（或反之）。',
      effectEn: 'Explodes for AOE damage and blinds enemies with steam.',
      effectCn: '造成范围爆炸伤害，并用蒸汽致盲敌人。',
      vfxEn: 'Thick white clouds expand rapidly with a soft "pop".',
      vfxCn: '浓厚的白云迅速膨胀，伴随轻柔的爆裂声。',
      tipsEn: 'Great for crowd control and escaping.',
      tipsCn: '非常适合人群控制和逃跑。'
    },
    {
      id: 'er2',
      nameEn: 'Thunder Gale',
      nameCn: '雷暴气流',
      elements: [ElementType.Wind, ElementType.Lightning],
      category: 'Mobility',
      conditionEn: 'Cast Wind on Electrified surfaces.',
      conditionCn: '在带电表面施放风系魔法。',
      effectEn: 'Creates a magnetic updraft that boosts player jump height.',
      effectCn: '产生磁力上升气流，提升玩家跳跃高度。',
      vfxEn: 'Green wind spiral with yellow sparks.',
      vfxCn: '带有黄色火花的绿色螺旋风。',
      tipsEn: 'Use this to reach high platforms or dodge ground attacks.',
      tipsCn: '用来到达高处平台或躲避地面攻击。'
    },
    {
      id: 'er3',
      nameEn: 'Crystal Freeze',
      nameCn: '水晶冻结',
      elements: [ElementType.Water, ElementType.Ice],
      category: 'Control',
      conditionEn: 'Combine Water and Ice instantly.',
      conditionCn: '瞬间结合水与冰。',
      effectEn: 'Solidifies enemy for 3s. Heavy attacks shatter them for bonus DMG.',
      effectCn: '冻结敌人3秒。重攻击会粉碎冰冻造成额外伤害。',
      vfxEn: 'Enemy turns into a shiny, transparent ice sculpture.',
      vfxCn: '敌人变成闪亮透明的冰雕。',
      tipsEn: 'The best opener against fast elites.',
      tipsCn: '对付快速精英怪的最佳起手技。'
    },
    {
      id: 'er4',
      nameEn: 'Flame Gust',
      nameCn: '火焰旋风',
      elements: [ElementType.Fire, ElementType.Wind],
      category: 'Damage',
      conditionEn: 'Wind skill hits a Burning target.',
      conditionCn: '风系技能击中燃烧的目标。',
      effectEn: 'Spreads burn DoT (Damage over Time) to all nearby enemies.',
      effectCn: '将燃烧持续伤害扩散到附近所有敌人。',
      vfxEn: 'A tornado made of orange fire swirling violently.',
      vfxCn: '由橙色火焰构成的剧烈旋转龙卷风。',
      tipsEn: 'Use on groups of small enemies.',
      tipsCn: '对付成群的小怪时使用。'
    },
    {
      id: 'er5',
      nameEn: 'Superconduct',
      nameCn: '超导',
      elements: [ElementType.Ice, ElementType.Lightning],
      category: 'Buff/Debuff',
      conditionEn: 'Lightning hits Frozen or Iced targets.',
      conditionCn: '雷电击中冻结或附冰的目标。',
      effectEn: 'Lowers enemy defense by 40% for 8 seconds.',
      effectCn: '降低敌人40%的防御力，持续8秒。',
      vfxEn: 'Ice cracks with purple electrical arcs.',
      vfxCn: '冰块碎裂并伴有紫色电弧。',
      tipsEn: 'Always use this before your Ultimate burst.',
      tipsCn: '务必在释放终极技能前使用此反应。'
    },
    {
      id: 'er6',
      nameEn: 'Mist Veil',
      nameCn: '迷雾面纱',
      elements: [ElementType.Wind, ElementType.Water],
      category: 'Defense',
      conditionEn: 'Wind disperses Water pools.',
      conditionCn: '风吹散积水。',
      effectEn: 'Creates a fog area where players are invisible to enemies.',
      effectCn: '制造迷雾区域，玩家在其中对敌人隐形。',
      vfxEn: 'Soft blue-grey fog covering the ground.',
      vfxCn: '覆盖地面的柔和蓝灰色雾气。',
      tipsEn: 'Use to lose aggro or revive teammates safely.',
      tipsCn: '用来消除仇恨或安全复活队友。'
    },
    {
      id: 'er7',
      nameEn: 'Meltdown',
      nameCn: '融化',
      elements: [ElementType.Fire, ElementType.Ice],
      category: 'Damage',
      conditionEn: 'Fire hits Ice (2x DMG) or Ice hits Fire (1.5x DMG).',
      conditionCn: '火击中冰（2倍伤害）或冰击中火（1.5倍伤害）。',
      effectEn: 'Massive single-hit burst damage. Removes the element aura.',
      effectCn: '巨大的单次爆发伤害。移除元素附着。',
      vfxEn: 'Bright flash of light and water droplets evaporating.',
      vfxCn: '明亮的闪光和蒸发的水滴。',
      tipsEn: 'Save your strongest skill for this trigger.',
      tipsCn: '将你最强的技能留给此触发时机。'
    },
    {
      id: 'er8',
      nameEn: 'Plasma Arc',
      nameCn: '等离子弧',
      elements: [ElementType.Fire, ElementType.Lightning],
      category: 'Control',
      conditionEn: 'Fire and Lightning collide.',
      conditionCn: '火与雷碰撞。',
      effectEn: 'Knocks enemies backward with an explosion.',
      effectCn: '通过爆炸将敌人向后击退。',
      vfxEn: 'Purple and orange shockwave ring.',
      vfxCn: '紫色与橙色的冲击波环。',
      tipsEn: 'Keep distance from dangerous melee enemies.',
      tipsCn: '与危险的近战敌人保持距离。'
    },
    {
      id: 'er9',
      nameEn: 'Frost Storm',
      nameCn: '暴风雪',
      elements: [ElementType.Ice, ElementType.Wind],
      category: 'Control',
      conditionEn: 'Wind expands Ice area.',
      conditionCn: '风扩散冰冻区域。',
      effectEn: 'Slows enemy movement speed by 50%.',
      effectCn: '降低敌人50%的移动速度。',
      vfxEn: 'Sparkling snowflakes swirling in the wind.',
      vfxCn: '在风中旋转的闪亮雪花。',
      tipsEn: 'Kiting strategy for tanky enemies.',
      tipsCn: '针对肉盾型敌人的风筝战术。'
    },
    {
      id: 'er10',
      nameEn: 'Electro-Charge',
      nameCn: '感电',
      elements: [ElementType.Water, ElementType.Lightning],
      category: 'Damage',
      conditionEn: 'Lightning hits Wet enemies.',
      conditionCn: '雷电击中潮湿的敌人。',
      effectEn: 'Damage jumps between nearby wet enemies over time.',
      effectCn: '伤害随时间在附近潮湿的敌人之间跳跃。',
      vfxEn: 'Chain lightning connecting targets.',
      vfxCn: '连接目标的连锁闪电。',
      tipsEn: 'Best used in rain or water levels.',
      tipsCn: '最适合在雨天或水关卡中使用。'
    }
  ],
  bossInteractionEn: "Bosses have 'Elemental Phases'. During a Fire Phase, a boss is immune to Fire but takes 200% damage from Water (Vaporize) or can be Stunned by Lightning (Overload). Players must read the boss's color change to swap characters.",
  bossInteractionCn: "Boss拥有“元素阶段”。在火焰阶段，Boss免疫火伤，但受到水系（蒸发）200%伤害，或被雷系（超载）击晕。玩家必须通过Boss的颜色变化来切换角色。",
  progressionEn: "As players level up, Reactions gain new properties. Level 1 'Freeze' just stops enemies. Level 10 'Freeze' makes enemies brittle, taking critical damage from physical attacks.",
  progressionCn: "随着玩家升级，元素反应会获得新特性。1级“冻结”仅定身敌人。10级“冻结”使敌人变脆，受到物理攻击时必定暴击。"
};

export const CREATURES: Creature[] = [
  // Ignis Peak
  { id: 'cr1', regionId: 'r1', nameEn: 'Magma Slime', nameCn: '岩浆史莱姆', ecologyEn: 'Born from cooling lava pools.', ecologyCn: '诞生于冷却的熔岩池。', behaviorEn: 'Jumps and leaves fire puddles.', behaviorCn: '跳跃并留下火焰坑。', attacks: ['Fire Splash', 'Heat Headbutt'], drops: { common: 'Obsidian Shard', rare: 'Liquid Fire' }, difficulty: 1, modelPrompt: 'Cute blob of orange magma with big eyes, glowing core, stylized low poly.' },
  { id: 'cr2', regionId: 'r1', nameEn: 'Cinder Bat', nameCn: '灰烬蝙蝠', ecologyEn: 'Nests in chimney-like vents.', ecologyCn: '筑巢于烟囱般的通风口。', behaviorEn: 'Swoops down in swarms.', behaviorCn: '成群俯冲攻击。', attacks: ['Ash Cloud', 'Dive Bite'], drops: { common: 'Bat Wing', rare: 'Ember Dust' }, difficulty: 2, modelPrompt: 'Stylized bat made of dark ash with glowing orange eyes and wing tips.' },
  { id: 'cr3', regionId: 'r1', nameEn: 'Lava Lizard', nameCn: '熔岩蜥蜴', ecologyEn: 'Basks on hot rocks.', ecologyCn: '在热岩石上晒太阳。', behaviorEn: 'Spits fireballs from distance.', behaviorCn: '从远处喷吐火球。', attacks: ['Fire Spit', 'Tail Whip'], drops: { common: 'Lizard Scale', rare: 'Flame Sac' }, difficulty: 3, modelPrompt: 'Red scaled lizard with rock-like spikes on back, cartoonish features.' },
  { id: 'cr4', regionId: 'r1', nameEn: 'Ash Wraith', nameCn: '余烬幽灵', ecologyEn: 'Spirit of burnt trees.', ecologyCn: '烧焦树木的怨灵。', behaviorEn: 'Teleports through smoke.', behaviorCn: '通过烟雾传送。', attacks: ['Smoke Screen', 'Searing Touch'], drops: { common: 'Spirit Residue', rare: 'Eternal Spark' }, difficulty: 4, modelPrompt: 'Floating cloaked figure made of grey smoke and floating embers.' },

  // Aqualis Bay
  { id: 'cr5', regionId: 'r2', nameEn: 'Bubble Crab', nameCn: '泡泡蟹', ecologyEn: 'Hides in giant floating bubbles.', ecologyCn: '躲藏在巨大的漂浮气泡中。', behaviorEn: 'Traps players in bubbles.', behaviorCn: '将玩家困在气泡中。', attacks: ['Bubble Beam', 'Claw Pinch'], drops: { common: 'Crab Shell', rare: 'Pearl' }, difficulty: 1, modelPrompt: 'Round blue crab with a transparent bubble shell, cute face.' },
  { id: 'cr6', regionId: 'r2', nameEn: 'Hydro Ray', nameCn: '水光鳐', ecologyEn: 'Glides through the humid air.', ecologyCn: '在潮湿的空气中滑翔。', behaviorEn: 'Shoots water cutters.', behaviorCn: '发射水刃。', attacks: ['Hydro Slash', 'Splash Dash'], drops: { common: 'Fish Fin', rare: 'Bioluminescent Gel' }, difficulty: 2, modelPrompt: 'Flat manta ray with glowing blue patterns, swimming in air.' },
  { id: 'cr7', regionId: 'r2', nameEn: 'Coral Golem', nameCn: '珊瑚巨像', ecologyEn: 'Guardian of the reefs.', ecologyCn: '礁石的守护者。', behaviorEn: 'High defense, heals in water.', behaviorCn: '高防御，在水中回血。', attacks: ['Reef Smash', 'Regenerate'], drops: { common: 'Coral Chunk', rare: 'Living Sponge' }, difficulty: 4, modelPrompt: 'Humanoid construct made of colorful coral and starfish.' },
  { id: 'cr8', regionId: 'r2', nameEn: 'Mist Wisp', nameCn: '迷雾精灵', ecologyEn: 'Manifestation of sea fog.', ecologyCn: '海雾的具象化。', behaviorEn: 'Confuses players with illusions.', behaviorCn: '用幻象迷惑玩家。', attacks: ['Fog Blind', 'Cold Touch'], drops: { common: 'Dew Drop', rare: 'Fog Essence' }, difficulty: 3, modelPrompt: 'Small semi-transparent blue ghost with a lantern.' },

  // Sylva Grove
  { id: 'cr9', regionId: 'r3', nameEn: 'Moss Boar', nameCn: '苔藓野猪', ecologyEn: 'Forages for magic truffles.', ecologyCn: '寻找魔法松露。', behaviorEn: 'Charges in straight lines.', behaviorCn: '直线冲撞。', attacks: ['Tusk Charge', 'Earth Tremor'], drops: { common: 'Boar Tusk', rare: 'Magic Truffle' }, difficulty: 2, modelPrompt: 'Round green boar covered in moss and flowers, stylized fur.' },
  { id: 'cr10', regionId: 'r3', nameEn: 'Wind Sprite', nameCn: '风之精', ecologyEn: 'Plays in the canopy updrafts.', ecologyCn: '在树冠上升气流中嬉戏。', behaviorEn: 'Dodges attacks quickly.', behaviorCn: '快速闪避攻击。', attacks: ['Wind Blade', 'Gust Push'], drops: { common: 'Wind Feather', rare: 'Aero Gem' }, difficulty: 2, modelPrompt: 'Tiny pixie-like creature with leaf wings and green glow.' },
  { id: 'cr11', regionId: 'r3', nameEn: 'Vine Snake', nameCn: '藤蔓蛇', ecologyEn: 'Camouflaged as hanging vines.', ecologyCn: '伪装成垂下的藤蔓。', behaviorEn: 'Grabs and pulls players.', behaviorCn: '抓住并拉扯玩家。', attacks: ['Constrict', 'Poison Spit'], drops: { common: 'Plant Fiber', rare: 'Snake Venom' }, difficulty: 3, modelPrompt: 'Green snake with leaves resembling a creeper vine.' },
  { id: 'cr12', regionId: 'r3', nameEn: 'Spore Puff', nameCn: '孢子球', ecologyEn: 'Floats near giant mushrooms.', ecologyCn: '漂浮在巨型蘑菇附近。', behaviorEn: 'Explodes on contact.', behaviorCn: '接触时爆炸。', attacks: ['Spore Burst', 'Sleep Powder'], drops: { common: 'Mushroom Cap', rare: 'Explosive Spore' }, difficulty: 1, modelPrompt: 'Floating round mushroom with a cute angry face.' },

  // Voltaria Heights
  { id: 'cr13', regionId: 'r4', nameEn: 'Static Beetle', nameCn: '静电甲虫', ecologyEn: 'Eats copper wiring.', ecologyCn: '以铜线为食。', behaviorEn: 'Reflects projectile magic.', behaviorCn: '反射投射物魔法。', attacks: ['Zap Horn', 'Shell Reflect'], drops: { common: 'Beetle Shell', rare: 'Copper Wire' }, difficulty: 2, modelPrompt: 'Metallic purple beetle with sparking antennas.' },
  { id: 'cr14', regionId: 'r4', nameEn: 'Magnetic Drone', nameCn: '磁力无人机', ecologyEn: 'Ancient security system.', ecologyCn: '远古安保系统。', behaviorEn: 'Fires lasers.', behaviorCn: '发射激光。', attacks: ['Laser Beam', 'Lock On'], drops: { common: 'Scrap Metal', rare: 'Power Core' }, difficulty: 3, modelPrompt: 'Floating brass sphere with a single glowing red eye.' },
  { id: 'cr15', regionId: 'r4', nameEn: 'Thunder Hawk', nameCn: '雷鹰', ecologyEn: 'Nests on lightning rods.', ecologyCn: '在避雷针上筑巢。', behaviorEn: 'High speed aerial dives.', behaviorCn: '高速空中俯冲。', attacks: ['Thunder Dive', 'Wing Flap'], drops: { common: 'Feather', rare: 'Storm Talon' }, difficulty: 4, modelPrompt: 'Angular bird with yellow glowing feathers and sparks.' },
  { id: 'cr16', regionId: 'r4', nameEn: 'Circuit Spider', nameCn: '电路蜘蛛', ecologyEn: 'Weaves electric webs.', ecologyCn: '编织电网。', behaviorEn: 'Slows players with webs.', behaviorCn: '用网减速玩家。', attacks: ['Web Shot', 'Bite'], drops: { common: 'Spider Silk', rare: 'Circuit Board' }, difficulty: 3, modelPrompt: 'Robotic spider with neon blue glowing legs.' },

  // Glacia Tundra
  { id: 'cr17', regionId: 'r5', nameEn: 'Frost Slime', nameCn: '霜冻史莱姆', ecologyEn: 'Found in frozen lakes.', ecologyCn: '发现于冰冻湖泊中。', behaviorEn: 'Freezes ground it touches.', behaviorCn: '冻结接触的地面。', attacks: ['Ice Spike', 'Slide Attack'], drops: { common: 'Ice Shard', rare: 'Cryo Gel' }, difficulty: 1, modelPrompt: 'Light blue slime with ice crystals inside, chilly vapor effect.' },
  { id: 'cr18', regionId: 'r5', nameEn: 'Crystal Bear', nameCn: '水晶熊', ecologyEn: 'Top predator of the tundra.', ecologyCn: '苔原的顶级掠食者。', behaviorEn: 'Tanky and heavy hitting.', behaviorCn: '肉盾且攻击沉重。', attacks: ['Paw Smash', 'Roar'], drops: { common: 'Bear Fur', rare: 'Crystal Claw' }, difficulty: 4, modelPrompt: 'Large white bear with translucent crystal armor plating.' },
  { id: 'cr19', regionId: 'r5', nameEn: 'Ice Shard', nameCn: '冰棱怪', ecologyEn: 'Animated icicles.', ecologyCn: '活化的冰柱。', behaviorEn: 'Stationary turret.', behaviorCn: '固定炮台。', attacks: ['Shard Volley', 'Spin'], drops: { common: 'Ice Chunk', rare: 'Pure Water' }, difficulty: 2, modelPrompt: 'Floating cluster of sharp jagged ice crystals.' },
  { id: 'cr20', regionId: 'r5', nameEn: 'Snow Owl', nameCn: '雪鸮', ecologyEn: 'Silent night hunter.', ecologyCn: '寂静的夜间猎手。', behaviorEn: 'Silent ambush from above.', behaviorCn: '从上方无声伏击。', attacks: ['Silent Swoop', 'Ice Wind'], drops: { common: 'White Feather', rare: 'Owl Eye' }, difficulty: 3, modelPrompt: 'Fluffy white owl with large blue eyes, wearing a tiny scarf.' }
];

export const NPCS: NPC[] = [
  // Academy
  { id: 'n1', region: 'Academy', nameEn: 'Headmistress Aria', nameCn: '艾莉亚校长', roleEn: 'Leader', roleCn: '校长', personalityEn: 'Wise, mysterious', personalityCn: '睿智，神秘', backgroundEn: 'Former hero who saved the world once.', backgroundCn: '曾经拯救过世界的前英雄。', services: ['Main Quest'], dialogue: ["Welcome to Sky Academy.", "Balance is key."] },
  { id: 'n2', region: 'Academy', nameEn: 'Professor Tock', nameCn: '托克教授', roleEn: 'Historian', roleCn: '历史学家', personalityEn: 'Absent-minded, fast talker', personalityCn: '健忘，语速快', backgroundEn: 'Obsessed with pre-shatter era.', backgroundCn: '痴迷于破碎前的时代。', services: ['Lore', 'Identify Items'], dialogue: ["Where did I put my glasses?", "History repeats!"] },
  { id: 'n3', region: 'Academy', nameEn: 'Instructor Blaze', nameCn: '布雷兹教官', roleEn: 'Combat Trainer', roleCn: '战斗教官', personalityEn: 'Strict but caring', personalityCn: '严厉但关怀', backgroundEn: 'Retired Fire General.', backgroundCn: '退役的火系将军。', services: ['Skill Upgrades'], dialogue: ["Form is everything!", "Again!"] },
  { id: 'n4', region: 'Academy', nameEn: 'Librarian Scribe', nameCn: '斯克莱布', roleEn: 'Librarian', roleCn: '图书管理员', personalityEn: 'Quiet, stern', personalityCn: '安静，严厉', backgroundEn: 'Guardian of forbidden tomes.', backgroundCn: '禁书的守护者。', services: ['Books'], dialogue: ["Shh!", "Knowledge is power."] },
  { id: 'n5', region: 'Academy', nameEn: 'Janitor Sweeps', nameCn: '斯威普斯', roleEn: 'Cleaner', roleCn: '清洁工', personalityEn: 'Humble, observant', personalityCn: '谦逊，观察力强', backgroundEn: 'Secretly a grandmaster mage.', backgroundCn: '秘密的大魔导师。', services: ['Rumors'], dialogue: ["Just cleaning up.", "Missed a spot."] },
  { id: 'n6', region: 'Academy', nameEn: 'Student Kael', nameCn: '凯尔', roleEn: 'Rival', roleCn: '劲敌', personalityEn: 'Arrogant, talented', personalityCn: '傲慢，有天赋', backgroundEn: 'Top of the class.', backgroundCn: '班级第一。', services: ['Duel'], dialogue: ["Try to keep up.", "Too slow."] },
  { id: 'n7', region: 'Academy', nameEn: 'Student Milo', nameCn: '米洛', roleEn: 'Tech Geek', roleCn: '技术宅', personalityEn: 'Nervous, smart', personalityCn: '紧张，聪明', backgroundEn: 'Invents gadgets.', backgroundCn: '发明小道具。', services: ['Gadgets'], dialogue: ["It might explode...", "Look at this!"] },
  { id: 'n8', region: 'Academy', nameEn: 'Student Hana', nameCn: '哈娜', roleEn: 'Gardener', roleCn: '园丁', personalityEn: 'Sweet, nature-lover', personalityCn: '甜美，热爱自然', backgroundEn: 'Talks to plants.', backgroundCn: '与植物对话。', services: ['Herbs'], dialogue: ["The flowers are singing.", "Hello there."] },
  { id: 'n9', region: 'Academy', nameEn: 'Nurse Joya', nameCn: '乔雅护士', roleEn: 'Healer', roleCn: '护士', personalityEn: 'Motherly', personalityCn: '慈母般', backgroundEn: 'Never sleeps.', backgroundCn: '从不睡觉。', services: ['Heal'], dialogue: ["Are you hurt?", "Take this."] },
  { id: 'n10', region: 'Academy', nameEn: 'Chef Gordy', nameCn: '戈迪大厨', roleEn: 'Cook', roleCn: '厨师', personalityEn: 'Loud, passionate', personalityCn: '大声，充满激情', backgroundEn: 'Uses fire magic to grill.', backgroundCn: '用火魔法烧烤。', services: ['Food'], dialogue: ["Order up!", "Spicy!"] },
  
  // Regional
  { id: 'n11', region: 'Ignis Peak', nameEn: 'Elder Pyra', nameCn: '派拉长老', roleEn: 'Village Elder', roleCn: '村长', personalityEn: 'Traditional', personalityCn: '传统', backgroundEn: 'Keeper of the flame.', backgroundCn: '圣火守护者。', services: ['Quest'], dialogue: ["The volcano is restless.", "Respect the fire."] },
  { id: 'n12', region: 'Ignis Peak', nameEn: 'Smithy Hammer', nameCn: '哈默铁匠', roleEn: 'Blacksmith', roleCn: '铁匠', personalityEn: 'Gruff', personalityCn: '粗鲁', backgroundEn: 'Best weaponsmith.', backgroundCn: '最好的武器匠。', services: ['Weapon Crafting'], dialogue: ["Steel needs heat.", "What do you need?"] },
  { id: 'n13', region: 'Ignis Peak', nameEn: 'Scout Ember', nameCn: '艾然斥候', roleEn: 'Explorer', roleCn: '探险家', personalityEn: 'Adventurous', personalityCn: '爱冒险', backgroundEn: 'Maps the lava tubes.', backgroundCn: '绘制熔岩管道地图。', services: ['Map Update'], dialogue: ["Found a new path.", "Watch your step."] },
  { id: 'n14', region: 'Aqualis Bay', nameEn: 'Captain Tide', nameCn: '泰德船长', roleEn: 'Sailor', roleCn: '水手', personalityEn: 'Jolly', personalityCn: '快活', backgroundEn: 'Sails the sky ocean.', backgroundCn: '航行于天空之海。', services: ['Transport'], dialogue: ["Ahoy!", "Hoisting the sails!"] },
  { id: 'n15', region: 'Aqualis Bay', nameEn: 'Healer Coral', nameCn: '珊瑚医师', roleEn: 'Doctor', roleCn: '医生', personalityEn: 'Calm', personalityCn: '冷静', backgroundEn: 'Uses water to cure.', backgroundCn: '用水治疗。', services: ['Potions'], dialogue: ["Breathe deep.", "The water heals."] },
  { id: 'n16', region: 'Aqualis Bay', nameEn: 'Fisher Fin', nameCn: '芬恩渔夫', roleEn: 'Fisherman', roleCn: '渔夫', personalityEn: 'Patient', personalityCn: '耐心', backgroundEn: 'Catches sky fish.', backgroundCn: '捕捉天空鱼。', services: ['Fish Shop'], dialogue: ["Big catch today.", "Patience."] },
  { id: 'n17', region: 'Sylva Grove', nameEn: 'Ranger Leaf', nameCn: '利夫游侠', roleEn: 'Guard', roleCn: '守卫', personalityEn: 'Vigilant', personalityCn: '警惕', backgroundEn: 'Protects the forest.', backgroundCn: '保护森林。', services: ['Bounties'], dialogue: ["Nature watches.", "Be quiet."] },
  { id: 'n18', region: 'Sylva Grove', nameEn: 'Druid Root', nameCn: '鲁特德鲁伊', roleEn: 'Sage', roleCn: '贤者', personalityEn: 'Ancient', personalityCn: '古老', backgroundEn: 'Speak for the trees.', backgroundCn: '为树木代言。', services: ['Magic Info'], dialogue: ["Feel the roots.", "Grow strong."] },
  { id: 'n19', region: 'Sylva Grove', nameEn: 'Gatherer Berry', nameCn: '贝瑞采集者', roleEn: 'Merchant', roleCn: '商人', personalityEn: 'Cheerful', personalityCn: '快乐', backgroundEn: 'Loves fruit.', backgroundCn: '喜爱水果。', services: ['Ingredients'], dialogue: ["Sweet berries!", "Try this."] },
  { id: 'n20', region: 'Voltaria Heights', nameEn: 'Engineer Spark', nameCn: '斯帕克工程师', roleEn: 'Inventor', roleCn: '发明家', personalityEn: 'Hyper', personalityCn: '亢奋', backgroundEn: 'Builds robots.', backgroundCn: '建造机器人。', services: ['Upgrades'], dialogue: ["More power!", "It works!"] },
  { id: 'n21', region: 'Voltaria Heights', nameEn: 'Pilot Ace', nameCn: '艾斯飞行员', roleEn: 'Courier', roleCn: '信使', personalityEn: 'Cool', personalityCn: '酷', backgroundEn: 'Fastest flyer.', backgroundCn: '最快的飞行员。', services: ['Fast Travel'], dialogue: ["Need a lift?", "Speed is life."] },
  { id: 'n22', region: 'Voltaria Heights', nameEn: 'Researcher Volt', nameCn: '沃尔特研究员', roleEn: 'Scientist', roleCn: '科学家', personalityEn: 'Curious', personalityCn: '好奇', backgroundEn: 'Studies lightning.', backgroundCn: '研究雷电。', services: ['Data Log'], dialogue: ["Fascinating.", "Look at the data."] },
  { id: 'n23', region: 'Glacia Tundra', nameEn: 'Carver Frost', nameCn: '弗罗斯特雕刻家', roleEn: 'Artist', roleCn: '艺术家', personalityEn: 'Perfectionist', personalityCn: '完美主义', backgroundEn: 'Makes ice statues.', backgroundCn: '制作冰雕。', services: ['Decorations'], dialogue: ["Steady hand.", "Art is eternal."] },
  { id: 'n24', region: 'Glacia Tundra', nameEn: 'Guide Snow', nameCn: '斯诺向导', roleEn: 'Sherpa', roleCn: '向导', personalityEn: 'Reliable', personalityCn: '可靠', backgroundEn: 'Knows the paths.', backgroundCn: '熟悉道路。', services: ['Map'], dialogue: ["Follow me.", "Storm coming."] },
  { id: 'n25', region: 'Glacia Tundra', nameEn: 'Hermit Ice', nameCn: '艾斯隐士', roleEn: 'Monk', roleCn: '僧侣', personalityEn: 'Silent', personalityCn: '沉默', backgroundEn: 'Meditates in cold.', backgroundCn: '在寒冷中冥想。', services: ['Training'], dialogue: ["...", "Focus."] }
];

export const MAIN_STORY: StoryChapter[] = [
  { id: 1, titleEn: "The Awakening", titleCn: "觉醒", summaryEn: "Aiden discovers his wind powers during a sudden storm at the orphanage.", summaryCn: "艾登在孤儿院的一场突发风暴中发现了他的风系能力。", objectives: ["Survive the storm", "Save the cat", "Meet Headmistress Aria"], keyCharacters: ["Aiden", "Aria"], bossOrPuzzle: "Wind Tunnel Puzzle", reward: "Invitation Letter", hook: "You are invited to Sky Academy." },
  { id: 2, titleEn: "Wings of Wind", titleCn: "风之翼", summaryEn: "First day at Academy. Aiden meets Lira and Flint. Learns to glide.", summaryCn: "学院第一天。艾登遇到了莉拉和弗林特。学习滑翔。", objectives: ["Attend Orientation", "Pass Gliding Exam", "Race Kael"], keyCharacters: ["Aiden", "Lira", "Flint", "Kael"], bossOrPuzzle: "Gliding Race", reward: "Windspire Staff", hook: "A mysterious tremor shakes the school." },
  { id: 3, titleEn: "The Tides Turn", titleCn: "潮汐逆转", summaryEn: "Aqualis Bay is flooding. The team investigates a blocked drain.", summaryCn: "水之海湾正在泛滥。团队调查堵塞的排水口。", objectives: ["Travel to Aqualis", "Clear debris", "Calm the Hydro Ray"], keyCharacters: ["Lira", "Captain Tide"], bossOrPuzzle: "Mini-Boss: Giant Crab", reward: "Water Amulet", hook: "The debris was artificial." },
  { id: 4, titleEn: "Heart of Fire", titleCn: "火之心", summaryEn: "Ignis Peak is cooling down rapidly. Someone stole the Eternal Spark.", summaryCn: "火之山脉正在迅速冷却。有人偷走了永恒火种。", objectives: ["Climb the volcano", "Find the thief", "Relight the torch"], keyCharacters: ["Flint", "Elder Pyra"], bossOrPuzzle: "Boss: Pyroclast Rex", reward: "Flame Gloves", hook: "The thief mentioned 'The Void'." },
  { id: 5, titleEn: "Stormy Ascent", titleCn: "风暴攀升", summaryEn: "Voltaria's power grid is corrupted. Nova malfunctions.", summaryCn: "雷霆岛的电网被腐蚀。诺娃发生故障。", objectives: ["Fix the pylons", "Reboot Nova", "Climb Tesla Spire"], keyCharacters: ["Nova", "Engineer Spark"], bossOrPuzzle: "Boss: Volt-Automaton", reward: "Lightning Badge", hook: "A dark crystal was found in the machine." },
  { id: 6, titleEn: "Frozen Reflections", titleCn: "冰封倒影", summaryEn: "Mirrors in Glacia are showing distorted truths. Team conflict.", summaryCn: "冰原的镜子显示出扭曲的真相。团队爆发冲突。", objectives: ["Navigate Mirror Maze", "Reconcile with friends", "Shatter the dark mirror"], keyCharacters: ["Aiden", "Empress Crysta"], bossOrPuzzle: "Boss: Empress Crysta", reward: "Ice Prism", hook: "The shards are reacting to each other." },
  { id: 7, titleEn: "The Shattering", titleCn: "破碎", summaryEn: "The Academy is attacked by Void Beings. The Core cracks.", summaryCn: "学院遭到虚空生物袭击。核心破裂。", objectives: ["Defend the Plaza", "Evacuate students", "Protect Headmistress"], keyCharacters: ["All Heroes"], bossOrPuzzle: "Horde Survival", reward: "Hero's Cape", hook: "The world begins to fall apart." },
  { id: 8, titleEn: "Gathering the Shards", titleCn: "收集碎片", summaryEn: "Travel to all regions to collect Ancient Elemental Essences.", summaryCn: "前往所有区域收集远古元素精华。", objectives: ["Revisit all regions", "Pass Elder Trials", "Unify the Essences"], keyCharacters: ["All NPCs"], bossOrPuzzle: "Elemental Gauntlet", reward: "Mastery Skill", hook: "One final shard remains in the Void." },
  { id: 9, titleEn: "The Void's Core", titleCn: "虚空核心", summaryEn: "Enter the Void dimension. Physics are broken.", summaryCn: "进入虚空维度。物理法则破碎。", objectives: ["Navigate Void Space", "Defeat Shadow Clones", "Reach the Center"], keyCharacters: ["Aiden", "Shadow Aiden"], bossOrPuzzle: "Shadow Doppelgangers", reward: "Void Resistance", hook: "The true enemy reveals itself." },
  { id: 10, titleEn: "A New Dawn", titleCn: "崭新的黎明", summaryEn: "Final Battle to restore the Great Core. Harmony is achieved.", summaryCn: "恢复大核心的最终决战。实现和谐。", objectives: ["Defeat Void Lord", "Channel all elements", "Stabilize the World"], keyCharacters: ["All Heroes"], bossOrPuzzle: "Final Boss: Void Entity", reward: "Savior of Aurelia Title", hook: "Credits roll." }
];

export const ITEMS: GameItem[] = [
  // Weapons
  { id: 'i1', nameEn: 'Training Staff', nameCn: '训练法杖', category: 'Weapon', rarity: 'Common', effectEn: 'Basic magic damage.', effectCn: '基础魔法伤害。', source: 'Shop', iconPrompt: 'Simple wooden staff' },
  { id: 'i2', nameEn: 'Windspire', nameCn: '风语者', category: 'Weapon', rarity: 'Epic', effectEn: '+20% Wind Dmg.', effectCn: '+20%风系伤害。', source: 'Story Ch2', iconPrompt: 'Glowing green crystal staff' },
  { id: 'i3', nameEn: 'Flame Knuckles', nameCn: '烈焰拳套', category: 'Weapon', rarity: 'Rare', effectEn: 'Adds burn effect.', effectCn: '增加燃烧效果。', source: 'Crafting', iconPrompt: 'Metal gloves with fire vents' },
  { id: 'i4', nameEn: 'Tide Grimoire', nameCn: '潮汐魔导书', category: 'Weapon', rarity: 'Rare', effectEn: 'Faster water casting.', effectCn: '更快的水系施法。', source: 'Aqualis Quest', iconPrompt: 'Book with water cover' },
  { id: 'i5', nameEn: 'Storm Rod', nameCn: '风暴棒', category: 'Weapon', rarity: 'Uncommon', effectEn: 'Stuns enemies.', effectCn: '击晕敌人。', source: 'Loot', iconPrompt: 'Metal rod with sparks' },
  { id: 'i6', nameEn: 'Frost Bow', nameCn: '霜冻弓', category: 'Weapon', rarity: 'Rare', effectEn: 'Slows targets.', effectCn: '减速目标。', source: 'Glacia Chest', iconPrompt: 'Bow made of ice' },
  { id: 'i7', nameEn: 'Terra Shield', nameCn: '大地盾', category: 'Weapon', rarity: 'Uncommon', effectEn: 'Blocks damage.', effectCn: '格挡伤害。', source: 'Shop', iconPrompt: 'Stone shield' },
  { id: 'i8', nameEn: 'Void Blade', nameCn: '虚空刃', category: 'Weapon', rarity: 'Legendary', effectEn: 'Life steal.', effectCn: '生命偷取。', source: 'Endgame', iconPrompt: 'Dark purple sword' },
  { id: 'i9', nameEn: 'Light Wand', nameCn: '光之杖', category: 'Weapon', rarity: 'Uncommon', effectEn: 'Heals allies.', effectCn: '治疗盟友。', source: 'Shop', iconPrompt: 'White glowing wand' },
  { id: 'i10', nameEn: 'Meteor Hammer', nameCn: '流星锤', category: 'Weapon', rarity: 'Epic', effectEn: 'Huge impact area.', effectCn: '巨大冲击范围。', source: 'Ignis Boss', iconPrompt: 'Burning rock hammer' },
  
  // Armor
  { id: 'i11', nameEn: 'Novice Robes', nameCn: '学徒长袍', category: 'Armor', rarity: 'Common', effectEn: '+10 HP', effectCn: '+10 生命值', source: 'Start', iconPrompt: 'Plain grey robe' },
  { id: 'i12', nameEn: 'Academy Uniform', nameCn: '学院制服', category: 'Armor', rarity: 'Uncommon', effectEn: '+5% XP Gain', effectCn: '+5% 经验获取', source: 'Story Ch1', iconPrompt: 'Blue blazer with gold trim' },
  { id: 'i13', nameEn: 'Magma Boots', nameCn: '熔岩靴', category: 'Armor', rarity: 'Rare', effectEn: 'Walk on lava briefly.', effectCn: '短暂行走于岩浆。', source: 'Ignis Shop', iconPrompt: 'Red glowing boots' },
  { id: 'i14', nameEn: 'Aero Cloak', nameCn: '风之斗篷', category: 'Armor', rarity: 'Rare', effectEn: 'Double jump height.', effectCn: '双倍跳跃高度。', source: 'Sylva Quest', iconPrompt: 'Green cape feather pattern' },
  { id: 'i15', nameEn: 'Diver Helmet', nameCn: '潜水头盔', category: 'Armor', rarity: 'Uncommon', effectEn: 'Breath underwater.', effectCn: '水下呼吸。', source: 'Aqualis Shop', iconPrompt: 'Glass bowl helmet' },
  { id: 'i16', nameEn: 'Rubber Suit', nameCn: '橡胶服', category: 'Armor', rarity: 'Rare', effectEn: 'Resist electricity.', effectCn: '抵抗电流。', source: 'Voltaria Quest', iconPrompt: 'Yellow tight suit' },
  { id: 'i17', nameEn: 'Fur Coat', nameCn: '皮草大衣', category: 'Armor', rarity: 'Uncommon', effectEn: 'Resist cold.', effectCn: '抵抗寒冷。', source: 'Glacia Shop', iconPrompt: 'White fluffy coat' },
  { id: 'i18', nameEn: 'Guardian Plate', nameCn: '守护板甲', category: 'Armor', rarity: 'Epic', effectEn: 'High defense.', effectCn: '高防御。', source: 'Boss Drop', iconPrompt: 'Silver chestplate' },
  { id: 'i19', nameEn: 'Shadow Hood', nameCn: '暗影兜帽', category: 'Armor', rarity: 'Epic', effectEn: 'Stealth +20%.', effectCn: '潜行 +20%。', source: 'Void Chest', iconPrompt: 'Black hood purple eyes' },
  { id: 'i20', nameEn: 'Harmonizer Hat', nameCn: '共鸣者之帽', category: 'Armor', rarity: 'Legendary', effectEn: 'All stats +10%.', effectCn: '全属性 +10%。', source: 'Achievement', iconPrompt: 'Wizard hat with stars' },

  // Consumables
  { id: 'i21', nameEn: 'Apple', nameCn: '苹果', category: 'Consumable', rarity: 'Common', effectEn: 'Heal 50 HP.', effectCn: '恢复50生命。', source: 'Tree', iconPrompt: 'Red apple' },
  { id: 'i22', nameEn: 'Health Potion', nameCn: '生命药水', category: 'Consumable', rarity: 'Common', effectEn: 'Heal 200 HP.', effectCn: '恢复200生命。', source: 'Shop', iconPrompt: 'Red potion bottle' },
  { id: 'i23', nameEn: 'Mana Potion', nameCn: '魔力药水', category: 'Consumable', rarity: 'Common', effectEn: 'Restore 50 Mana.', effectCn: '恢复50魔力。', source: 'Shop', iconPrompt: 'Blue potion bottle' },
  { id: 'i24', nameEn: 'Stamina Fruit', nameCn: '耐力果', category: 'Consumable', rarity: 'Uncommon', effectEn: 'Restore Stamina.', effectCn: '恢复耐力。', source: 'Sylva', iconPrompt: 'Yellow spiky fruit' },
  { id: 'i25', nameEn: 'Spicy Burger', nameCn: '香辣汉堡', category: 'Consumable', rarity: 'Uncommon', effectEn: 'Attack Up.', effectCn: '攻击力提升。', source: 'Cooking', iconPrompt: 'Burger with chili' },
  { id: 'i26', nameEn: 'Cool Mint', nameCn: '清凉薄荷', category: 'Consumable', rarity: 'Uncommon', effectEn: 'Cooldown reduction.', effectCn: '冷却缩减。', source: 'Glacia', iconPrompt: 'Blue leaf' },
  { id: 'i27', nameEn: 'Iron Skin Elixir', nameCn: '铁皮药剂', category: 'Consumable', rarity: 'Rare', effectEn: 'Defense Up.', effectCn: '防御力提升。', source: 'Alchemy', iconPrompt: 'Grey square bottle' },
  { id: 'i28', nameEn: 'Swift Feather', nameCn: '迅捷之羽', category: 'Consumable', rarity: 'Rare', effectEn: 'Speed Up.', effectCn: '速度提升。', source: 'Drop', iconPrompt: 'White glowing feather' },
  { id: 'i29', nameEn: 'Revive Candy', nameCn: '复活糖果', category: 'Consumable', rarity: 'Epic', effectEn: 'Revive ally.', effectCn: '复活盟友。', source: 'Shop', iconPrompt: 'Rainbow candy' },
  { id: 'i30', nameEn: 'Ambrosia', nameCn: '仙馔密酒', category: 'Consumable', rarity: 'Legendary', effectEn: 'Full Heal + Buffs.', effectCn: '全回复 + 增益。', source: 'Rare Chest', iconPrompt: 'Golden goblet' },

  // Scrolls
  { id: 'i31', nameEn: 'Fireball Scroll', nameCn: '火球术卷轴', category: 'Scroll', rarity: 'Common', effectEn: 'Learn Fireball.', effectCn: '学习火球术。', source: 'Shop', iconPrompt: 'Paper with fire rune' },
  { id: 'i32', nameEn: 'Heal Scroll', nameCn: '治疗术卷轴', category: 'Scroll', rarity: 'Common', effectEn: 'Learn Heal.', effectCn: '学习治疗术。', source: 'Shop', iconPrompt: 'Paper with cross rune' },
  { id: 'i33', nameEn: 'Gust Scroll', nameCn: '狂风卷轴', category: 'Scroll', rarity: 'Common', effectEn: 'Learn Gust.', effectCn: '学习狂风术。', source: 'Shop', iconPrompt: 'Paper with swirl rune' },
  { id: 'i34', nameEn: 'Zap Scroll', nameCn: '电击卷轴', category: 'Scroll', rarity: 'Common', effectEn: 'Learn Zap.', effectCn: '学习电击术。', source: 'Shop', iconPrompt: 'Paper with bolt rune' },
  { id: 'i35', nameEn: 'Ice Wall Scroll', nameCn: '冰墙卷轴', category: 'Scroll', rarity: 'Uncommon', effectEn: 'Learn Ice Wall.', effectCn: '学习冰墙术。', source: 'Loot', iconPrompt: 'Paper with block rune' },
  { id: 'i36', nameEn: 'Teleport Scroll', nameCn: '传送卷轴', category: 'Scroll', rarity: 'Rare', effectEn: 'Learn Blink.', effectCn: '学习闪现。', source: 'Boss', iconPrompt: 'Paper with eye rune' },
  { id: 'i37', nameEn: 'Meteor Scroll', nameCn: '流星卷轴', category: 'Scroll', rarity: 'Epic', effectEn: 'Learn Meteor.', effectCn: '学习流星。', source: 'Boss', iconPrompt: 'Paper with rock rune' },
  { id: 'i38', nameEn: 'Tsunami Scroll', nameCn: '海啸卷轴', category: 'Scroll', rarity: 'Epic', effectEn: 'Learn Tsunami.', effectCn: '学习海啸。', source: 'Boss', iconPrompt: 'Paper with wave rune' },
  { id: 'i39', nameEn: 'Storm Scroll', nameCn: '风暴卷轴', category: 'Scroll', rarity: 'Epic', effectEn: 'Learn Storm.', effectCn: '学习风暴。', source: 'Boss', iconPrompt: 'Paper with cloud rune' },
  { id: 'i40', nameEn: 'Time Stop Scroll', nameCn: '时停卷轴', category: 'Scroll', rarity: 'Legendary', effectEn: 'Learn Stasis.', effectCn: '学习停滞。', source: 'Secret', iconPrompt: 'Paper with clock rune' },

  // Materials
  { id: 'i41', nameEn: 'Wood', nameCn: '木材', category: 'Material', rarity: 'Common', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Tree', iconPrompt: 'Logs' },
  { id: 'i42', nameEn: 'Stone', nameCn: '石头', category: 'Material', rarity: 'Common', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Rock', iconPrompt: 'Grey rocks' },
  { id: 'i43', nameEn: 'Iron Ore', nameCn: '铁矿', category: 'Material', rarity: 'Common', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Mine', iconPrompt: 'Black rock' },
  { id: 'i44', nameEn: 'Crystal', nameCn: '水晶', category: 'Material', rarity: 'Uncommon', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Cave', iconPrompt: 'Blue crystal shard' },
  { id: 'i45', nameEn: 'Cloth', nameCn: '布料', category: 'Material', rarity: 'Common', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Drop', iconPrompt: 'White fabric' },
  { id: 'i46', nameEn: 'Leather', nameCn: '皮革', category: 'Material', rarity: 'Common', effectEn: 'Crafting.', effectCn: '制作材料。', source: 'Drop', iconPrompt: 'Brown hide' },
  { id: 'i47', nameEn: 'Gold Dust', nameCn: '金粉', category: 'Material', rarity: 'Rare', effectEn: 'Valuable.', effectCn: '贵重物品。', source: 'River', iconPrompt: 'Yellow powder' },
  { id: 'i48', nameEn: 'Magic Sap', nameCn: '魔法树液', category: 'Material', rarity: 'Rare', effectEn: 'Alchemy.', effectCn: '炼金材料。', source: 'Sylva', iconPrompt: 'Purple goo' },
  { id: 'i49', nameEn: 'Dragon Scale', nameCn: '龙鳞', category: 'Material', rarity: 'Epic', effectEn: 'High-end Crafting.', effectCn: '高级制作。', source: 'Boss', iconPrompt: 'Red scale' },
  { id: 'i50', nameEn: 'Star Shard', nameCn: '星之碎片', category: 'Material', rarity: 'Legendary', effectEn: 'Ultimate Crafting.', effectCn: '终极制作。', source: 'Event', iconPrompt: 'Glowing star' },

  // Quest Items
  { id: 'i51', nameEn: 'Resonance Stone', nameCn: '共鸣石', category: 'Quest', rarity: 'Rare', effectEn: 'Opens Gates.', effectCn: '打开大门。', source: 'Story', iconPrompt: 'Glowing rune stone' },
  { id: 'i52', nameEn: 'Old Key', nameCn: '旧钥匙', category: 'Quest', rarity: 'Common', effectEn: 'Opens chest.', effectCn: '打开箱子。', source: 'Loot', iconPrompt: 'Rusty key' },
  { id: 'i53', nameEn: 'Letter', nameCn: '信件', category: 'Quest', rarity: 'Common', effectEn: 'Read lore.', effectCn: '阅读传说。', source: 'NPC', iconPrompt: 'Envelope' },
  { id: 'i54', nameEn: 'Map Fragment', nameCn: '地图碎片', category: 'Quest', rarity: 'Uncommon', effectEn: 'Reveals area.', effectCn: '显示区域。', source: 'Chest', iconPrompt: 'Torn paper' },
  { id: 'i55', nameEn: 'Blue Pearl', nameCn: '蓝珍珠', category: 'Quest', rarity: 'Rare', effectEn: 'For dolphins.', effectCn: '给海豚。', source: 'Ocean', iconPrompt: 'Shiny pearl' },
  { id: 'i56', nameEn: 'Ember Core', nameCn: '余烬核心', category: 'Quest', rarity: 'Epic', effectEn: 'Heat source.', effectCn: '热源。', source: 'Boss', iconPrompt: 'Burning orb' },
  { id: 'i57', nameEn: 'Wind Flute', nameCn: '风之笛', category: 'Quest', rarity: 'Rare', effectEn: 'Call bird.', effectCn: '召唤鸟。', source: 'Sylva', iconPrompt: 'Wooden flute' },
  { id: 'i58', nameEn: 'Battery', nameCn: '电池', category: 'Quest', rarity: 'Common', effectEn: 'Power machine.', effectCn: '给机器供电。', source: 'Voltaria', iconPrompt: 'Square battery' },
  { id: 'i59', nameEn: 'Ice Rose', nameCn: '冰玫瑰', category: 'Quest', rarity: 'Epic', effectEn: 'Gift.', effectCn: '礼物。', source: 'Glacia', iconPrompt: 'Crystal flower' },
  { id: 'i60', nameEn: 'Academy ID', nameCn: '学院证', category: 'Quest', rarity: 'Common', effectEn: 'Access.', effectCn: '通行证。', source: 'Story', iconPrompt: 'Card with photo' }
];

export const TRIALS: Trial[] = [
  { id: 't1', nameEn: 'Trial of Flame', nameCn: '烈焰试炼', element: ElementType.Fire, recommendedLevel: 10, mechanicsEn: 'Dodge rising lava and fire waves. Keep moving.', mechanicsCn: '躲避上涨的岩浆和火浪。保持移动。', bossOrElite: 'Magma Golem', reward: 'Fire Essence', uiPrompt: 'Red UI timer with lava background' },
  { id: 't2', nameEn: 'Trial of Tides', nameCn: '潮汐试炼', element: ElementType.Water, recommendedLevel: 15, mechanicsEn: 'Solve water flow puzzles to lower water levels.', mechanicsCn: '解开水流谜题以降低水位。', bossOrElite: 'Deep Hydro Mimic', reward: 'Water Essence', uiPrompt: 'Blue UI bubbles and timer' },
  { id: 't3', nameEn: 'Trial of Gales', nameCn: '狂风试炼', element: ElementType.Wind, recommendedLevel: 20, mechanicsEn: 'Gliding race through floating rings. Don\'t touch the ground.', mechanicsCn: '穿过漂浮圆环的滑翔竞速。不要落地。', bossOrElite: 'Wind Serpent', reward: 'Wind Essence', uiPrompt: 'Green UI wind speed lines' },
  { id: 't4', nameEn: 'Trial of Sparks', nameCn: '火花试炼', element: ElementType.Lightning, recommendedLevel: 25, mechanicsEn: 'Connect circuits within time limit while dodging lightning.', mechanicsCn: '在时限内连接电路，同时躲避雷电。', bossOrElite: 'Tesla Construct', reward: 'Lightning Essence', uiPrompt: 'Yellow UI circuit board overlay' },
  { id: 't5', nameEn: 'Trial of Frost', nameCn: '冰霜试炼', element: ElementType.Ice, recommendedLevel: 30, mechanicsEn: 'Survive on slippery ice platform that tilts.', mechanicsCn: '在倾斜的湿滑冰平台上生存。', bossOrElite: 'Yeti King', reward: 'Ice Essence', uiPrompt: 'Cyan UI frozen borders' }
];

export const ENCOUNTERS: Encounter[] = [
  { id: 'e1', region: 'Ignis Peak', nameEn: 'Lava Ambush', nameCn: '熔岩伏击', enemies: ['Magma Slime x3', 'Lava Lizard x1'], terrainEn: 'Narrow bridge over lava.', terrainCn: '岩浆上的狭窄桥梁。', recommendedLevel: 5, strategyEn: 'Knock lizards into lava.', strategyCn: '将蜥蜴击落岩浆。' },
  { id: 'e2', region: 'Aqualis Bay', nameEn: 'Bubble Trap', nameCn: '气泡陷阱', enemies: ['Bubble Crab x4', 'Hydro Ray x1'], terrainEn: 'Floating water bubbles.', terrainCn: '漂浮的水泡。', recommendedLevel: 8, strategyEn: 'Pop bubbles to drop enemies.', strategyCn: '戳破气泡让敌人掉落。' },
  { id: 'e3', region: 'Sylva Grove', nameEn: 'Canopy Swarm', nameCn: '树冠虫群', enemies: ['Wind Sprite x5', 'Vine Snake x2'], terrainEn: 'Bouncing mushroom pads.', terrainCn: '弹跳蘑菇垫。', recommendedLevel: 12, strategyEn: 'Use jump pads for aerial attacks.', strategyCn: '利用跳垫进行空中攻击。' },
  { id: 'e4', region: 'Voltaria Heights', nameEn: 'Magnetic Room', nameCn: '磁力室', enemies: ['Static Beetle x3', 'Magnetic Drone x2'], terrainEn: 'Electrified floor tiles.', terrainCn: '带电地板砖。', recommendedLevel: 15, strategyEn: 'Stand on safe rubber mats.', strategyCn: '站在安全的橡胶垫上。' },
  { id: 'e5', region: 'Glacia Tundra', nameEn: 'Slippery Slope', nameCn: '湿滑斜坡', enemies: ['Frost Slime x4', 'Ice Shard x2'], terrainEn: 'Angled ice slide.', terrainCn: '倾斜的冰滑道。', recommendedLevel: 18, strategyEn: 'Maintain balance while fighting.', strategyCn: '战斗时保持平衡。' },
  { id: 'e6', region: 'Ignis Peak', nameEn: 'Ember Nest', nameCn: '余烬巢穴', enemies: ['Cinder Bat x6', 'Ash Wraith x1'], terrainEn: 'Vertical chimney shaft.', terrainCn: '垂直烟囱井。', recommendedLevel: 22, strategyEn: 'Wall run to dodge.', strategyCn: '飞檐走壁以躲避。' },
  { id: 'e7', region: 'Aqualis Bay', nameEn: 'Coral Defense', nameCn: '珊瑚防御', enemies: ['Coral Golem x1', 'Mist Wisp x3'], terrainEn: 'Regenerating coral reef.', terrainCn: '再生的珊瑚礁。', recommendedLevel: 25, strategyEn: 'Destroy healing corals first.', strategyCn: '先摧毁治疗珊瑚。' },
  { id: 'e8', region: 'Sylva Grove', nameEn: 'Spore Field', nameCn: '孢子场', enemies: ['Spore Puff x5', 'Moss Boar x2'], terrainEn: 'Poisonous gas clouds.', terrainCn: '毒气云。', recommendedLevel: 28, strategyEn: 'Use Wind to clear gas.', strategyCn: '使用风系魔法吹散毒气。' },
  { id: 'e9', region: 'Voltaria Heights', nameEn: 'Thunder Storm', nameCn: '雷暴', enemies: ['Thunder Hawk x2', 'Circuit Spider x3'], terrainEn: 'Rain and lightning strikes.', terrainCn: '雨和雷击。', recommendedLevel: 30, strategyEn: 'Watch for red target circles.', strategyCn: '注意红色的锁定圈。' },
  { id: 'e10', region: 'Glacia Tundra', nameEn: 'Crystal Cave', nameCn: '水晶洞穴', enemies: ['Crystal Bear x1', 'Snow Owl x2'], terrainEn: 'Reflective mirrors.', terrainCn: '反射镜面。', recommendedLevel: 35, strategyEn: 'Don\'t hit mirrors.', strategyCn: '不要打碎镜子。' },
  { id: 'e11', region: 'Sky Academy', nameEn: 'Training Dummy', nameCn: '训练假人', enemies: ['Wooden Dummy x5'], terrainEn: 'Safe dojo mat.', terrainCn: '安全的道场垫子。', recommendedLevel: 1, strategyEn: 'Practice combos.', strategyCn: '练习连招。' },
  { id: 'e12', region: 'Void Rift', nameEn: 'Void Incursion', nameCn: '虚空入侵', enemies: ['Void Slime x10', 'Shadow Knight x1'], terrainEn: 'Desintegrating platforms.', terrainCn: '正在瓦解的平台。', recommendedLevel: 40, strategyEn: 'Finish quickly before floor breaks.', strategyCn: '在地板破碎前快速解决。' }
];

export const ASSET_PROMPTS: GenPrompt[] = [
  {
    id: 'p1',
    title: 'Main Hero (Aiden)',
    category: 'Asset',
    prompt: "Ultra detailed stylized 3D model of a 15-year-old boy mage, wind element, short messy brown hair, green hooded cloak, holding a runic wind staff, Pixar + Genshin Impact style, high poly, soft PBR materials, teen-friendly, glowing particle effects, 4K, white background."
  },
  {
    id: 'p2',
    title: 'Sidekick (Nova)',
    category: 'Asset',
    prompt: "Ultra detailed stylized 3D model of a lightning fairy companion, small cute proportions, glowing metallic butterfly wings, floating, bright yellow and purple electrical particles, Pixar style, high detail, 4K."
  },
  {
    id: 'p3',
    title: 'Weapon (Windspire)',
    category: 'Asset',
    prompt: "Ultra detailed stylized 3D model of a magical wooden staff with a floating emerald crystal at the top, swirling wind effects, runic carvings, fantasy prop, Pixar + Genshin style, 4K."
  },
  {
    id: 'p4',
    title: 'Heroine (Lira)',
    category: 'Asset',
    prompt: "Ultra detailed stylized 3D model of a teenage girl water mage, short blue bob hair, elegant ocean-blue robes with gold trim, holding a water orb, serene expression, Pixar + Genshin Impact style, soft lighting, 4K."
  },
  {
    id: 'p5',
    title: 'Hero (Flint)',
    category: 'Asset',
    prompt: "Ultra detailed stylized 3D model of a teenage fire fighter boy, spiky red-orange hair, wearing lightweight fantasy armor and flame gauntlets, confident smirk, dynamic pose, Fortnite + Pixar style, 4K."
  },
  {
    id: 'p8',
    title: 'Boss Lineup',
    category: 'Asset',
    prompt: "Stylized 3D boss lineup of a Frost Colossus, a lava-beast Flare Fang, an electric serpent, a giant jellyfish, and a treant, teen-friendly, Pixar + Genshin style, no gore, bright elemental VFX, high-detail PBR, white background."
  },
  {
    id: 'p9',
    title: 'Cute Monsters',
    category: 'Asset',
    prompt: "Cute stylized 3D monsters collection: ember foxes with glowing tails, bubble turtles inside floating water spheres, gliding leaf creatures, tiny storm wisps, and ice sprites, teen-friendly, vibrant colors, Pixar-style rendering."
  },
  {
    id: 'p10',
    title: 'Icon: Fire',
    category: 'Asset',
    prompt: "Stylized elemental fire skill icon, glowing orange flames swirling in a circular emblem, high contrast, bright VFX, fantasy RPG UI style."
  },
  {
    id: 'p11',
    title: 'Icon: Water',
    category: 'Asset',
    prompt: "Blue water droplet crest with ripples, stylized fantasy UI, soft glow and transparent highlights, icon design."
  },
  {
    id: 'p12',
    title: 'Icon: Wind',
    category: 'Asset',
    prompt: "Green swirling wind spiral icon, leaf-like curves, soft magical glow, RPG skill UI design."
  },
  {
    id: 'p13',
    title: 'Icon: Lightning',
    category: 'Asset',
    prompt: "Bright yellow lightning bolt inside circuit ring, glowing edges, electric particles, fantasy UI icon."
  },
  {
    id: 'p14',
    title: 'Icon: Ice',
    category: 'Asset',
    prompt: "Crystal snowflake emblem with blue-white frost glow, stylized fantasy UI icon."
  },
  {
    id: 'p15',
    title: 'UI: Skill Bar',
    category: 'Asset',
    prompt: "Close-up UI mockup of a magical skill bar with five elemental ability icons (fire, water, wind, lightning, ice), soft glowing borders, cooldown overlays, stylized fantasy HUD design."
  },
  {
    id: 'p16',
    title: 'UI: Minimap',
    category: 'Asset',
    prompt: "Stylized circular minimap UI with a floating island environment, quest markers, compass, and party icons, clean fantasy HUD style, bright and readable."
  },
  {
    id: 'p17',
    title: 'UI: World Map',
    category: 'Asset',
    prompt: "Clean UI world map with circular layout, central hub, color-coded regions (fire=orange, water=blue, wind=green, lightning=yellow, ice=cyan), soft shadows, simple icons, fantasy RPG style."
  },
  {
    id: 'p18',
    title: 'Reaction Chart UI',
    category: 'Asset',
    prompt: "Stylized infographic chart of elemental reactions in a video game, circular layout connecting Fire, Water, Wind, Lightning, Ice icons with glowing colorful lines, clean flat UI design, bright colors, readable text labels, 4K."
  },
  {
    id: 'p19',
    title: 'Item Icons Set',
    category: 'Asset',
    prompt: "Game icon set of 9 fantasy items: a potion, a sword, a shield, a scroll, a gem, a herb, a key, a boot, and a cloak. Pixar style, colorful, square rounded corners, high quality UI assets."
  },
  {
    id: 'p20',
    title: 'NPC Headmistress',
    category: 'Asset',
    prompt: "Portrait of a wise fantasy headmistress, older woman with silver hair in a bun, purple robes, holding a book, warm smile, Pixar style, soft lighting, 3D render."
  },
  {
    id: 'p21',
    title: 'Creature: Magma Slime',
    category: 'Asset',
    prompt: "Cute 3D magma slime monster, orange glowing lava body, big innocent eyes, small rocks floating inside, stylized PBR, white background."
  },
  {
    id: 'p22',
    title: 'Creature: Bubble Crab',
    category: 'Asset',
    prompt: "Stylized 3D blue crab with a transparent water bubble as a shell, cute pincers, floating in air, fantasy creature design, Pixar style."
  }
];

export const SCENE_PROMPTS: GenPrompt[] = [
  {
    id: 's1',
    title: 'Academy Courtyard',
    category: 'Scene',
    prompt: "Wide shot of a magical academy courtyard on a floating island, students practicing magic, cherry blossom trees, bright blue sky with clouds, Pixar + Genshin Impact style, vibrant colors, cinematic lighting."
  },
  {
    id: 's2',
    title: 'Ignis Peak Battle',
    category: 'Scene',
    prompt: "Action shot of a mage fighting a lava golem on a volcanic bridge, magma flowing below, bright orange and red lighting, stylized magical effects, dynamic camera angle, 4K render."
  },
  {
    id: 's3',
    title: 'Glacia Crystal Cave',
    category: 'Scene',
    prompt: "Interior view of a massive ice cavern with glowing blue crystals, reflective icy floor, magical aurora light shining through ceiling cracks, soft and mysterious atmosphere, stylized 3D."
  },
  {
    id: 's4',
    title: 'Floating Islands',
    category: 'Scene',
    prompt: "Beautiful vista of multiple floating islands connected by wind streams, waterfalls falling into clouds, lush greenery, fantasy adventure game environment, bright and inspiring."
  },
  {
    id: 's5',
    title: 'Team Adventure',
    category: 'Scene',
    prompt: "Group shot of the three main characters (Wind, Water, Fire) standing on a cliff edge looking out at the world, sunset lighting, heroic and heartwarming mood, Pixar style character rendering."
  },
  {
    id: 's6',
    title: 'Elemental Combat',
    category: 'Scene',
    prompt: "Stylized 3D magic combat between young elemental mages, bright VFX, non-violent knockback, Pixar + Genshin style, lava field with wind and fire effects."
  },
  {
    id: 's7',
    title: 'Puzzle Shrine',
    category: 'Scene',
    prompt: "Elemental puzzle room with wind tunnels, glowing runes, movable magnetic rails, stylized fantasy environment."
  },
  {
    id: 's8',
    title: 'Aerial Gliding',
    category: 'Scene',
    prompt: "A young mage gliding across floating islands with air currents, bright lighting, stylized PBR textures."
  },
  {
    id: 's9',
    title: 'Game HUD',
    category: 'Scene',
    prompt: "Stylized fantasy game HUD overlay showing a teen-friendly mage in third-person view, with a bottom skill bar, HP and elemental energy wheel on the left, a circular minimap on the top-right, and a quest tracker on the top-left, clean rounded UI, semi-transparent panels, Pixar + Genshin style."
  },
  {
    id: 's10',
    title: 'Menu Screen',
    category: 'Scene',
    prompt: "Fantasy RPG character menu screen for a young mage, showing a 3D character render on the left and tabs for attributes, elemental skill tree, and equipment on the right, dark semi-transparent panels, glowing elemental icons, clean teen-friendly UI."
  },
  {
    id: 's11',
    title: 'Final Battle',
    category: 'Scene',
    prompt: "Epic elemental battlefield floating above the shattered Core, five glowing elemental colors spiraling, young mages combining powers, giant void entity looming, stylized 3D, Pixar + Genshin, bright, teen-friendly, heroic energy."
  },
  {
    id: 's12',
    title: 'Global World Map',
    category: 'Scene',
    prompt: "Stylized top-down 3D fantasy world map of a floating elemental realm, with a central magic academy island and five surrounding regions: a volcanic magma ridge, an anti-gravity ocean archipelago, a giant forest canopy, floating storm islands, and an icy tundra. Soft pastel colors, clean labels, Pixar + Genshin style."
  },
  {
    id: 's13',
    title: 'World Aerial View',
    category: 'Scene',
    prompt: "Cinematic 3D aerial view of a floating multi-biome world with five elemental regions arranged around a central academy, glowing elemental towers, sky-bridges, gliding currents, storm clouds, and floating ruins, stylized 3D, high detail, teen-friendly."
  },
  {
    id: 's14',
    title: 'Academy Sunset',
    category: 'Scene',
    prompt: "Warm sunset scene over a floating magic academy, students walking in the central plaza, elemental banners waving in the wind, cozy dorms and a tall headmistress tower in the background, stylized 3D, teen-friendly."
  },
  {
    id: 's17',
    title: 'Quest Log UI',
    category: 'Scene',
    prompt: "Stylized fantasy quest log UI screen with categorized tabs for Main, Side, Daily, Trials, and Academy quests, clean rounded panels, teen-friendly fonts, element-colored tags, and a detailed quest description panel on the right, Pixar + Genshin style."
  },
  {
    id: 's18',
    title: 'Inventory UI',
    category: 'Scene',
    prompt: "Stylized fantasy inventory UI screen showing a young mage’s equipment slots on the left (weapon, head, chest, legs, boots, accessories) and a grid of items on the right, color-coded rarity borders, elemental icons, clean rounded panels, teen-friendly fonts, Pixar + Genshin style."
  },
  {
    id: 's19',
    title: 'Dialogue UI',
    category: 'Scene',
    prompt: "Stylized fantasy NPC dialogue UI with a portrait on the left, clean rounded text box, character nameplate, dialogue options at the bottom, element-themed color accents, Pixar + Genshin style, teen-friendly."
  },
  {
    id: 's20',
    title: 'UI: Quest Cards',
    category: 'Scene',
    prompt: "Stylized fantasy quest card UI showing icons, objectives, difficulty stars, and region tags for 20 side quests, clean rounded panels, Pixar + Genshin style."
  },
  {
    id: 's21',
    title: 'Combat VFX',
    category: 'Scene',
    prompt: "Stylized 3D combat visual effects freeze-frame, bright magical explosions, swirl of fire and wind particles, light beams instead of blood, soft smoke, Pixar + Genshin Impact style, high contrast."
  },
  {
    id: 's22',
    title: 'Combat HUD',
    category: 'Scene',
    prompt: "Dynamic 3D combat HUD overlay for a fantasy game, showing HP bar with heart icons, circular elemental energy meter, glowing skill cooldown icons at bottom right, and a stylized enemy health bar at top center, clean UI, modern RPG style."
  },
  {
    id: 's23',
    title: 'Boss Cinematic',
    category: 'Scene',
    prompt: "Cinematic cutscene still of a giant elemental boss roaring before battle, dynamic camera angle looking up, glowing weak points, intense lighting, particle effects, Pixar + Genshin Impact style, 4K."
  },
  {
    id: 's24',
    title: 'Boss Ability VFX',
    category: 'Scene',
    prompt: "Visual effect concept for a boss ultimate attack: a massive ring of fire and lava erupting from the ground, bright orange and yellow emission, stylized smoke, distortion waves, high-quality game art."
  },
  {
    id: 's25',
    title: 'Multi-Element Combo',
    category: 'Scene',
    prompt: "Cinematic combat shot of a fire mage and wind mage combining attacks to create a fire tornado, bright orange and green spiraling energy, dynamic lighting, particle effects, Pixar + Genshin style action scene."
  },
  {
    id: 's26',
    title: 'Trial UI Screen',
    category: 'Scene',
    prompt: "UI screen for a Time Trial challenge: timer at top, objective list on left, score counter, and a 'Start' button, overlaid on a blurred background of a lava obstacle course, arcade style game UI."
  }
];