export const DOJO_ID = "wuling_dojo";
export const DOJO_NAME = "Wuling Dojo";
// 轉生專用關卡，至少轉生三次才能進場。
export const DOJO_REBIRTHS = 3;
// 蛇王卡片。平時只從元宵燈會的墨蛇君球取得。
export const DOJO_PRIZE_CARD = 4330;

const tint = 0xcfe6d8, guardTint = 0xa8dcc0;
// 沿用元宵燈會的圖集，用獨立 ID 區分數值、掉落與通關紀錄，不影響燈會活動。
export const DOJO_MONSTERS = [
  { id: "dojo_cat", name: "Dojo Leaf Cat", sprite: "leaf_cat", level: 78, hp: 3500, speed: 140, damage: 46, exp: 24, radius: 15, scale: 1.1, tint },
  { id: "dojo_paper", name: "Talisman Paper", sprite: "the_paper", level: 78, hp: 3700, speed: 132, damage: 46, exp: 24, radius: 15, scale: 1.1, tint },
  { id: "dojo_kapha", name: "Moat Kapha", sprite: "kapha", level: 79, hp: 4100, speed: 128, damage: 48, exp: 25, radius: 17, scale: 1.1, tint },
  { id: "dojo_disciple", name: "Dojo Disciple", sprite: "chung_e", level: 80, hp: 4400, speed: 124, damage: 51, exp: 27, radius: 16, scale: 1.1, tint },
  { id: "dojo_shooter", name: "Dojo Stone Shooter", sprite: "stone_shooter", level: 80, hp: 3800, speed: 55, damage: 48, exp: 27, radius: 18, scale: 1.1, tint,
    ranged: { range: 380, cd: 2.6, warn: 0, windup: .3, radius: 0, fx: "fx_fireball", arrow: 299 } },
  { id: "dojo_fist", name: "Dojo Iron Fist", sprite: "iron_fist", level: 81, hp: 5100, speed: 112, damage: 54, exp: 28, radius: 18, scale: 1.1, tint },
  // 機關木人只由頭目召喚：走得慢，但很耐打。
  { id: "dojo_dummy", name: "Training Dummy", sprite: "wooden_golem", level: 80, hp: 9500, speed: 78, damage: 60, exp: 30, radius: 24, tint },
  { id: "dojo_peach", name: "Immortal Peach Tree", sprite: "live_peach_tree", level: 80, hp: 3000000, speed: 55, damage: 142, exp: 1950, radius: 45, scale: 2.1, boss: "mini", tint: guardTint, summons: ["dojo_cat"] },
  { id: "dojo_golem", name: "Grandmaster Golem", sprite: "wooden_golem", level: 81, hp: 3600000, speed: 104, damage: 150, exp: 2300, radius: 50, scale: 2.1, boss: "mini", tint: guardTint, summons: ["dojo_dummy"] },
  // prizeCard：平時不掉卡，只有第 3、6 週目的首通獎勵會給強化的蛇王卡片。
  { id: "dojo_snake_lord", name: "Ink Serpent Sage", sprite: "dark_snake_lord", level: 82, hp: 8500000, speed: 110, damage: 184, exp: 6200, radius: 48, scale: 1.7, boss: "mvp", lootRolls: 2,
    summons: ["dojo_ink_snake", "dojo_ink_serpent"], prizeCard: DOJO_PRIZE_CARD },
  // 墨蛇君畫出來的蛇：小蛇貼近會爆成墨水，大蛇要打倒。
  { id: "dojo_ink_snake", name: "Sage's Ink Snake", sprite: "snake", level: 80, hp: 11000, speed: 160, damage: 105, exp: 0, radius: 16, scale: 1.5, tint: 10124480,
    fuse: { secs: 7, m: 2.2, mult: .95, touch: true, ink: true } },
  { id: "dojo_ink_serpent", name: "Sage's Ink Serpent", sprite: "snake", level: 81, hp: 85000, speed: 120, damage: 98, exp: 60, radius: 30, scale: 2.6, tint: 9071280 },
];
// 畫出來的蛇不掉裝備。
export const DOJO_INK = Object.freeze(["dojo_ink_snake", "dojo_ink_serpent"]);

export const DOJO_TRAITS = {
  dojo_cat: ["brute", "earth", "small"], dojo_paper: ["formless", "neutral", "medium"], dojo_kapha: ["fish", "water", "medium"],
  dojo_disciple: ["demihuman", "neutral", "medium"], dojo_shooter: ["plant", "fire", "medium"], dojo_fist: ["insect", "neutral", "medium"],
  dojo_dummy: ["plant", "neutral", "medium"], dojo_peach: ["plant", "earth", "large"], dojo_golem: ["plant", "neutral", "large"],
  dojo_snake_lord: ["brute", "ghost", "large"], dojo_ink_snake: ["brute", "poison", "small"], dojo_ink_serpent: ["brute", "poison", "medium"],
};

export const DOJO_STAGE = {
  // 燈會廣場：護城河圍住的石板庭院，正中央有石像。
  // 用山間的白霧和燈會的夜景區分。
  map: "festival", bgm: "payon", mood: "mist", mapLabel: DOJO_NAME, start: [136, 164], mvpAt: [136, 108],
  runLength: 720, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.7,
  waves: [
    { from: 0, to: 90, pool: ["dojo_cat", "dojo_paper"], perSecond: 1.4, maxAlive: 65 },
    { from: 90, to: 180, pool: ["dojo_cat", "dojo_paper", "dojo_kapha"], perSecond: 2.1, maxAlive: 100 },
    { from: 180, to: 360, pool: ["dojo_paper", "dojo_kapha", "dojo_disciple", "dojo_shooter"], perSecond: 2.8, maxAlive: 140 },
    { from: 360, to: 540, pool: ["dojo_kapha", "dojo_disciple", "dojo_shooter", "dojo_fist"], perSecond: 3.6, maxAlive: 190 },
    { from: 540, to: 720, pool: ["dojo_disciple", "dojo_fist", "dojo_paper", "dojo_cat"], perSecond: 4.2, maxAlive: 220 },
  ],
  bosses: [{ t: 180, id: "dojo_peach" }, { t: 360, id: "dojo_golem" }, { t: 540, id: "dojo_snake_lord" }],
  // 比蟻后巢穴的曲線再高一級（12%）。
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 10, hpMult: 1.1 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

export const DOJO_ENTRY = Object.freeze({
  id: DOJO_ID, name: DOJO_NAME, place: "Mountains of Kunlun", levels: "78–82",
  tier: 4, gsMin: 630, rebirthMin: DOJO_REBIRTHS,
});

// 沿用第 4 階裝備；墨蛇君另外掉牠在燈會的首飾。
export const DOJO_GEAR_DROPS = Object.freeze({
  dojo_cat: [{ id: 2418, rate: 20 }, { id: 2679, rate: 10 }],
  dojo_paper: [{ id: 2507, rate: 20 }, { id: 2678, rate: 10 }],
  dojo_kapha: [{ id: 2353, rate: 20 }, { id: 2614, rate: 10 }],
  dojo_disciple: [{ id: 2515, rate: 20 }, { id: 2678, rate: 10 }],
  dojo_shooter: [{ id: 2419, rate: 20 }, { id: 2614, rate: 10 }],
  dojo_fist: [{ id: 2367, rate: 20 }, { id: 2679, rate: 10 }],
  dojo_dummy: [{ id: 2353, rate: 20 }, { id: 2419, rate: 20 }],
  dojo_peach: [{ id: 1528, rate: 150 }, { id: 1557, rate: 100 }, { id: 1648, rate: 100 }],
  dojo_golem: [{ id: 1813, rate: 150 }, { id: 1377, rate: 100 }, { id: 1166, rate: 100 }],
  dojo_snake_lord: [{ id: 2986, rate: 250 }, { id: 1813, rate: 200 }, { id: 2509, rate: 200 }, { id: 1254, rate: 150 }, { id: 1722, rate: 150 }],
});

export const DOJO_TRANSLATIONS = { "zh-TW": {
  [DOJO_NAME]: "武陵道院", "Mountains of Kunlun": "崑崙山中",
  "Dojo Leaf Cat": "道院群葉貓", "Talisman Paper": "符咒紙妖", "Moat Kapha": "護城河河童", "Dojo Disciple": "道院女弟子",
  "Dojo Stone Shooter": "道院石砲火樹", "Dojo Iron Fist": "道院鐵蠍", "Training Dummy": "練功木人",
  "Immortal Peach Tree": "千年仙桃樹", "Grandmaster Golem": "木人掌門", "Ink Serpent Sage": "墨蛇君",
  "Sage's Ink Snake": "墨畫小蛇", "Sage's Ink Serpent": "墨畫大蛇",
  "Wooden Dummies, form up!": "木人陣，列隊！", "Peach Blossom Rain": "桃花雨", "Thousand-Pound Drop": "千斤墜", "Ink Tempest": "潑墨狂瀾",
} };
