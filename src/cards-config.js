/**
 * 卡池、稀有度概率与包装配置文件（唯一数据入口）
 *
 * 自定义卡面说明：
 * 1. 仅替换角色图：修改 `character.image` 指向你的透明 PNG/WebP；不需要表情绑定时设 `character.rigged = false`。
 * 2. 整张卡面直出：在卡片对象上增加 `fullArtImage: 'assets/your-card.png'`，保留全息闪膜、卡背悬念翻牌与厚度。
 */

export const PACK_BRAND = {
  logo: '熊有熊的忙',
  seriesCode: '熊啾啾 · 第一弹',
  tearHint: '沿这里拆熊',
  footerLeft: '熊啾啾 · 第一弹',
  footerRight: '内含 5 张',
  microSpec: '12 张生活小卡',
  backHeadline: '熊啾啾的 12 格生活照\n每包含一张闪卡或更高稀有度卡',
  backSpec: '熊啾啾典藏 · 第一弹',
};

export const PACK_THEMES = [
  { name: '奶油', code: 'S01', color: '#b49a7c', highlight: '#fff2d9', shadow: '#5b4a3f' },
];

// 稀有度视觉与悬念光环定义
export const RARITY_META = {
  common: { rank: 1, aura: 'rgba(180, 195, 220, 0.0)', shockColor: '#ffffff', autoFlip: true },
  rare: { rank: 2, aura: '#7c6bff', shockColor: '#9b8cff', autoFlip: false },
  holo: { rank: 3, aura: '#3ad8ff', shockColor: '#5ce6ff', autoFlip: false },
  ultra: { rank: 4, aura: '#ffbe2e', shockColor: '#ffd454', autoFlip: false },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false },
};

export const MASCOT_CONFIG = {
  image: 'assets/characters/mascot.png',
  eyeLeft: { x: 37.5, y: 45.5, size: 7.4 },
  eyeRight: { x: 54.5, y: 44.5, size: 7.4 },
  mouth: { x: 46.2, y: 52.5, width: 7.2 },
  sweat: { x: 63.0, y: 34.0, width: 6.2 },
};

// 12 张完整图鉴卡池（4 Common · 3 Rare · 2 Holo · 2 Ultra · 1 Secret）
const CARD_ART = [
  [
    "tea",
    "奶茶先喝",
    "珍珠算不算晚饭？",
    "奶茶"
  ],
  [
    "quilt",
    "被窝续费",
    "今天先续五分钟。",
    "赖床"
  ],
  [
    "coffee",
    "咖啡胡子",
    "熊喝得很干净。",
    "咖啡"
  ],
  [
    "lift",
    "到了吗",
    "刚才是不是又停了？",
    "电梯"
  ],
  [
    "banana",
    "喂，香蕉吗",
    "你怎么不说话？",
    "电话"
  ],
  [
    "notes",
    "会议纪要",
    "有在认真记。",
    "会议"
  ],
  [
    "mouse",
    "鼠标睡着了",
    "这鼠标怎么不动了？",
    "摸鱼"
  ],
  [
    "bath",
    "泡到不想走",
    "再泡五分钟。",
    "泡澡"
  ],
  [
    "snow",
    "雪夜末班车",
    "到站了记得喊熊。",
    "雪夜"
  ],
  [
    "fortune",
    "熊上班只想发财",
    "这三个都归熊吗？",
    "发财"
  ],
  [
    "home",
    "今天准时下班",
    "原来下班还能看到太阳。",
    "下班"
  ],
  [
    "winter",
    "小熊冬眠了",
    "有事春天说。",
    "冬眠"
  ]
];
const TIERS = {
  common: { label: '普通', mark: '◆', edge: '#d8c7ab' },
  rare: { label: '稀有', mark: '◆◆', edge: '#c2c9df' },
  holo: { label: '闪卡', mark: '◆◆◆', edge: '#a7dedb' },
  ultra: { label: '金卡', mark: '★★★', edge: '#f0c87a' },
  secret: { label: '隐藏', mark: '✦✦✦', edge: '#d7c6fb' },
};
const RARITIES = ['common', 'common', 'common', 'common', 'rare', 'rare', 'rare', 'holo', 'holo', 'ultra', 'ultra', 'secret'];

const REVISED_ART = new Set(['quilt', 'coffee', 'lift', 'banana', 'notes', 'bath']);

export const CARD_POOL = CARD_ART.map(([id, name, trait, tag], index) => {
  const rarity = RARITIES[index];
  const tier = TIERS[rarity];
  const image = 'assets/jiujiu/' + id + (REVISED_ART.has(id) ? '-v2.webp' : '.webp');
  return {
    id, name, trait, tag, rarity,
    fullArtImage: image,
    awakeImage: id === 'winter' ? 'assets/jiujiu/winter-awake.webp' : null,
    character: { image, rigged: false },
    serial: String(index + 1).padStart(2, '0') + '/12',
    rarityLabel: tier.label,
    rarityMark: tier.mark,
    edgeColor: tier.edge,
    frameBg: '#232532',
    plaqueBg: '#242532',
    textColor: '#fff3dd',
    windowBg: '#171823',
  };
});
