export const QUEEN_NEST_ID = "queen_nest";
export const QUEEN_NEST_NAME = "Maya's Lair";
// 轉生專用關卡，至少轉生兩次才能進場。
export const QUEEN_NEST_REBIRTHS = 2;
// 蟻后卡片。原卡仍只能從線上的世界王取得。
export const QUEEN_NEST_PRIZE_CARD = 4146;

const tint = 0xffd2b0, guardTint = 0xffa878;
// 沿用螞蟻地獄的圖集，用獨立 ID 區分數值、掉落與通關紀錄，不影響線上的世界王蟻后。
export const QUEEN_NEST_MONSTERS = [
  { id: "nest_andre", name: "Lair Andre", sprite: "andre", level: 74, hp: 3300, speed: 112, damage: 42, exp: 21, radius: 15, scale: 1.1, tint },
  { id: "nest_piere", name: "Lair Piere", sprite: "piere", level: 75, hp: 3200, speed: 122, damage: 42, exp: 21, radius: 15, scale: 1.1, tint },
  { id: "nest_deniro", name: "Lair Deniro", sprite: "deniro", level: 75, hp: 3500, speed: 112, damage: 44, exp: 22, radius: 15, scale: 1.1, tint },
  { id: "nest_vitata", name: "Lair Vitata", sprite: "vitata", level: 76, hp: 3100, speed: 96, damage: 40, exp: 22, radius: 16, scale: 1.1, tint },
  { id: "nest_giearth", name: "Lair Giearth", sprite: "giearth", level: 76, hp: 3900, speed: 106, damage: 46, exp: 23, radius: 16, scale: 1.1, tint },
  { id: "nest_soldier", name: "Royal Soldier Andre", sprite: "soldier_andre", level: 77, hp: 4500, speed: 118, damage: 48, exp: 25, radius: 17, scale: 1.1, tint },
  // 蟻蛋不會移動也不會攻擊，孵化前可以打破。
  { id: "nest_egg", name: "Royal Ant Egg", sprite: "ant_egg", level: 74, hp: 2600, speed: 0, damage: 0, exp: 6, radius: 15, tint },
  { id: "nest_captain", name: "Soldier Captain", sprite: "soldier_andre", level: 76, hp: 2600000, speed: 118, damage: 128, exp: 1700, radius: 34, scale: 2.1, boss: "mini", tint: guardTint, summons: ["nest_andre"] },
  { id: "nest_digger", name: "Giearth Foreman", sprite: "giearth", level: 77, hp: 3100000, speed: 108, damage: 136, exp: 2000, radius: 34, scale: 2.1, boss: "mini", tint: guardTint },
  // prizeCard：平時不掉卡，只有第 3、6 週目的首通獎勵會給強化的蟻后卡片。
  { id: "nest_maya", name: "Maya, Queen of the Lair", sprite: "maya", level: 78, hp: 7400000, speed: 104, damage: 168, exp: 5400, radius: 72, scale: 2, boss: "mvp", lootRolls: 2,
    phaseSprite: "maya_enraged", summons: ["nest_egg", "nest_soldier"], prizeCard: QUEEN_NEST_PRIZE_CARD },
];

export const QUEEN_NEST_TRAITS = {
  nest_andre: ["insect", "earth", "small"], nest_piere: ["insect", "earth", "small"], nest_deniro: ["insect", "earth", "small"],
  nest_vitata: ["insect", "earth", "small"], nest_giearth: ["demon", "earth", "small"], nest_soldier: ["insect", "earth", "medium"],
  nest_egg: ["formless", "neutral", "small"], nest_captain: ["insect", "earth", "large"], nest_digger: ["demon", "earth", "large"],
  nest_maya: ["insect", "earth", "large"],
};

export const QUEEN_NEST_STAGE = {
  // 從最寬的中央洞室開始，蟻后也在這裡現身。
  map: "anthell02", bgm: "ant_hell", start: [150, 136], mvpAt: [162, 135],
  runLength: 720, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.4,
  waves: [
    { from: 0, to: 90, pool: ["nest_andre", "nest_piere"], perSecond: 1.4, maxAlive: 65 },
    { from: 90, to: 180, pool: ["nest_andre", "nest_piere", "nest_deniro"], perSecond: 2.1, maxAlive: 100 },
    { from: 180, to: 360, pool: ["nest_deniro", "nest_vitata", "nest_giearth", "nest_andre"], perSecond: 2.8, maxAlive: 140 },
    { from: 360, to: 540, pool: ["nest_soldier", "nest_giearth", "nest_piere", "nest_vitata"], perSecond: 3.6, maxAlive: 190 },
    { from: 540, to: 720, pool: ["nest_soldier", "nest_deniro", "nest_giearth", "nest_andre"], perSecond: 4.2, maxAlive: 220 },
  ],
  bosses: [{ t: 180, id: "nest_captain" }, { t: 360, id: "nest_digger" }, { t: 540, id: "nest_maya" }],
  // 比暗影普隆德拉原野的曲線再高一級（12%）。
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 9, hpMult: 1.1 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

export const QUEEN_NEST_ENTRY = Object.freeze({
  id: QUEEN_NEST_ID, name: QUEEN_NEST_NAME, place: "Deep below Ant Hell", levels: "74–78",
  tier: 4, gsMin: 610, rebirthMin: QUEEN_NEST_REBIRTHS,
});

// 沿用第 4 階裝備；蟻后另外掉她在原作的后冠與防禦戒指。
export const QUEEN_NEST_GEAR_DROPS = Object.freeze({
  nest_andre: [{ id: 2353, rate: 20 }, { id: 2614, rate: 10 }],
  nest_piere: [{ id: 2507, rate: 20 }, { id: 2678, rate: 10 }],
  nest_deniro: [{ id: 2418, rate: 20 }, { id: 2679, rate: 10 }],
  nest_vitata: [{ id: 2515, rate: 20 }, { id: 2614, rate: 10 }],
  nest_giearth: [{ id: 2419, rate: 20 }, { id: 2367, rate: 20 }],
  nest_soldier: [{ id: 2367, rate: 20 }, { id: 2515, rate: 20 }],
  nest_captain: [{ id: 1166, rate: 150 }, { id: 1377, rate: 100 }, { id: 1254, rate: 100 }],
  nest_digger: [{ id: 1557, rate: 150 }, { id: 1528, rate: 100 }, { id: 1813, rate: 100 }],
  nest_maya: [{ id: 2234, rate: 250 }, { id: 2615, rate: 200 }, { id: 2509, rate: 200 }, { id: 1648, rate: 150 }, { id: 1722, rate: 150 }],
});

export const QUEEN_NEST_TRANSLATIONS = { "zh-TW": {
  [QUEEN_NEST_NAME]: "蟻后巢穴", "Deep below Ant Hell": "螞蟻地獄深處",
  "Lair Andre": "巢穴工蟻", "Lair Piere": "巢穴皮爾", "Lair Deniro": "巢穴迪尼羅", "Lair Vitata": "巢穴維塔塔",
  "Lair Giearth": "巢穴吉爾斯", "Royal Soldier Andre": "皇家兵蟻", "Royal Ant Egg": "皇家蟻蛋",
  "Soldier Captain": "兵蟻隊長", "Giearth Foreman": "吉爾斯工頭", "Maya, Queen of the Lair": "巢穴蟻后",
  "Captain's Jaws": "隊長之顎", "Captain's Charge": "隊長衝鋒", "Workers, to me!": "工蟻，集合！",
  "Cave-in": "洞頂崩落", "Tunnel Ambush": "坑道伏擊", "Ground Slam": "重擊地面", "Lair Collapse": "巢穴崩塌",
} };
