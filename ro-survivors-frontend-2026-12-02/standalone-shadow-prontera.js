import { rebirthCount } from "./standalone-rebirth.js";

export const SHADOW_PRONTERA_ID = "shadow_prontera";
export const SHADOW_PRONTERA_NAME = "Shadow Prontera Fields";
// 轉生專用關卡，至少轉生一次才能進場。
export const SHADOW_PRONTERA_REBIRTHS = 1;

const tint = 0xd2c0ff, kingTint = 0xc79bff;
// 沿用原野怪物與三隻波利王的圖集，用獨立 ID 區分數值、掉落與通關紀錄。
export const SHADOW_PRONTERA_MONSTERS = [
  { id: "shadow_poring", name: "Shadow Poring", sprite: "poring", level: 70, hp: 3400, speed: 104, damage: 38, exp: 20, radius: 16, scale: 1.15, tint },
  { id: "shadow_drops", name: "Shadow Drops", sprite: "drops", level: 71, hp: 3000, speed: 126, damage: 40, exp: 20, radius: 16, scale: 1.15, tint },
  { id: "shadow_lunatic", name: "Shadow Lunatic", sprite: "lunatic", level: 71, hp: 2600, speed: 148, damage: 37, exp: 19, radius: 14, scale: 1.15, tint },
  { id: "shadow_picky", name: "Shadow Picky", sprite: "picky", level: 72, hp: 2900, speed: 140, damage: 39, exp: 20, radius: 14, scale: 1.15, tint },
  { id: "shadow_poporing", name: "Shadow Poporing", sprite: "poporing", level: 73, hp: 4600, speed: 96, damage: 44, exp: 23, radius: 18, scale: 1.25, tint },
  // 三王同時出現，單隻血量約為第 4 階小頭目的一半，合計略高於一隻。
  { id: "shadow_angeling", name: "Shadow Angeling", sprite: "angeling", level: 72, hp: 1100000, speed: 100, damage: 104, exp: 900, radius: 26, scale: 1.6, boss: "mini", tint: kingTint },
  { id: "shadow_deviling", name: "Shadow Deviling", sprite: "deviling", level: 73, hp: 1200000, speed: 112, damage: 112, exp: 1000, radius: 26, scale: 1.6, boss: "mini", tint: kingTint },
  { id: "shadow_ghostring", name: "Shadow Ghostring", sprite: "ghostring", level: 73, hp: 1000000, speed: 108, damage: 108, exp: 900, radius: 26, scale: 1.6, boss: "mini", undead: true, tint: kingTint },
  { id: "shadow_mastering", name: "Shadow Mastering", sprite: "mastering", level: 74, hp: 6200000, speed: 106, damage: 160, exp: 4600, radius: 46, scale: 1.8, boss: "mvp", lootRolls: 2, tint: kingTint },
];

export const SHADOW_PRONTERA_TRAITS = {
  shadow_poring: ["plant", "shadow", "medium"], shadow_drops: ["plant", "shadow", "medium"],
  shadow_lunatic: ["brute", "shadow", "small"], shadow_picky: ["brute", "shadow", "small"],
  shadow_poporing: ["plant", "poison", "medium"],
  shadow_angeling: ["angel", "holy", "medium"], shadow_deviling: ["demon", "shadow", "medium"],
  shadow_ghostring: ["demon", "ghost", "medium"], shadow_mastering: ["plant", "shadow", "large"],
};

const kingsAt = 240;
export const SHADOW_PRONTERA_STAGE = {
  // 下水道的藍色調最亮，像夜晚，遠處的怪仍看得清楚。
  map: "prontera_field", bgm: "glast_heim", mood: "sewer", runLength: 720, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.1,
  start: [140, 140], mvpAt: [140, 112],
  waves: [
    { from: 0, to: 90, pool: ["shadow_poring", "shadow_lunatic"], perSecond: 1.4, maxAlive: 65 },
    { from: 90, to: 240, pool: ["shadow_poring", "shadow_drops", "shadow_lunatic", "shadow_picky"], perSecond: 2.1, maxAlive: 100 },
    { from: 240, to: 360, pool: ["shadow_drops", "shadow_picky", "shadow_poring"], perSecond: 2.7, maxAlive: 135 },
    { from: 360, to: 540, pool: ["shadow_poporing", "shadow_drops", "shadow_picky", "shadow_lunatic"], perSecond: 3.6, maxAlive: 190 },
    { from: 540, to: 720, pool: ["shadow_poporing", "shadow_poring", "shadow_drops", "shadow_picky"], perSecond: 4.3, maxAlive: 225 },
  ],
  bosses: [
    { t: kingsAt, id: "shadow_angeling" }, { t: kingsAt, id: "shadow_deviling" }, { t: kingsAt, id: "shadow_ghostring" },
    { t: 540, id: "shadow_mastering" },
  ],
  // 比生體研究所的曲線再高一級（12%）。
  mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 8, hpMult: 1.1 },
  ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
  climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
};

export const SHADOW_PRONTERA_ENTRY = Object.freeze({
  id: SHADOW_PRONTERA_ID, name: SHADOW_PRONTERA_NAME, place: "Beyond the South Gate", levels: "70–74",
  tier: 4, gsMin: 580, rebirthMin: SHADOW_PRONTERA_REBIRTHS,
});

export function stageRebirthOk(character, stage) {
  return !stage.rebirthMin || rebirthCount(character) >= stage.rebirthMin;
}

// 全部沿用既有的第 4 階裝備與掉落率。
export const SHADOW_PRONTERA_GEAR_DROPS = Object.freeze({
  shadow_poring: [{ id: 2353, rate: 20 }, { id: 2614, rate: 10 }],
  shadow_drops: [{ id: 2507, rate: 20 }, { id: 2678, rate: 10 }],
  shadow_lunatic: [{ id: 2418, rate: 20 }, { id: 2679, rate: 10 }],
  shadow_picky: [{ id: 2419, rate: 20 }, { id: 2614, rate: 10 }],
  shadow_poporing: [{ id: 2515, rate: 20 }, { id: 2367, rate: 20 }],
  shadow_angeling: [{ id: 1528, rate: 150 }, { id: 1557, rate: 100 }, { id: 1813, rate: 100 }],
  shadow_deviling: [{ id: 1377, rate: 150 }, { id: 1254, rate: 100 }, { id: 1718, rate: 100 }],
  shadow_ghostring: [{ id: 1613, rate: 150 }, { id: 1648, rate: 100 }, { id: 2246, rate: 100 }],
  shadow_mastering: [{ id: 2235, rate: 250 }, { id: 2509, rate: 200 }, { id: 1166, rate: 150 }, { id: 1722, rate: 150 }, { id: 2616, rate: 100 }],
});

const zh = {
  [SHADOW_PRONTERA_NAME]: "暗影普隆德拉原野", "Beyond the South Gate": "南門之外",
  "Shadow Poring": "暗影波利", "Shadow Drops": "暗影土波利", "Shadow Lunatic": "暗影瘋兔", "Shadow Picky": "暗影小雞",
  "Shadow Poporing": "暗影波波利", "Shadow Angeling": "暗影天使波利", "Shadow Deviling": "暗影惡魔波利",
  "Shadow Ghostring": "暗影幽靈波利", "Shadow Mastering": "暗影波利之王", "Shadow Ripples": "暗影波紋",
};
export const SHADOW_PRONTERA_TRANSLATIONS = { "zh-TW": zh };
