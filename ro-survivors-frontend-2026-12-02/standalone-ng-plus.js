// 週目：同一關的加強版，只限單人遠征，共 6 週目；第 1 週目就是原本的關卡。
// 每關各自計算：打贏第 n 週目就開放第 n+1 週目，與轉生無關。
// 週目存在該場難度的 ng 欄位，角色只多一個 ngClears（每關最高通關週目，從 2 起記）。
import { rebirthStatPoints } from "./standalone-rebirth.js";

export const NG_PLUS = Object.freeze({
  max: 6,
  // 每多一週目增加的比例。
  hp: .2,
  damage: .08,
  exp: .3,
  loot: .15,
  // 高品質裝備的權重；品質越高，乘的次數越多。
  quality: .08,
  // 掉卡時變成強化卡片的機率，每多一週目增加這麼多：第 2 週目 20%，第 6 週目必定。
  cardChance: .2,
  // 強化卡片的屬性倍率。
  cardPower: 1.5,
  // 首次通關：素質點數；Kafra = 100 × 關卡階級 × 週目。
  statPoints: 2,
  kafra: 100,
  // 這兩個週目首次通關另外送該關 MVP 的強化卡片。
  cardAt: Object.freeze([3, 6]),
});

const clamp = value => {
  const ng = Number(value);
  return Number.isInteger(ng) && ng > 1 ? Math.min(ng, NG_PLUS.max) : 1;
};
const scale = (difficulty, step) => 1 + step * (ngLevel(difficulty) - 1);

export const ngLevel = difficulty => difficulty?.easy === 1 ? 1 : clamp(difficulty?.ng);
// 季節關卡、劇情、競技場、無盡塔與螞蟻地獄不在一般遠征清單內，沒有週目。
export const ngStage = stage => !!stage?.map && !stage.season && !stage.storyOnly;

export const ngHp = difficulty => scale(difficulty, NG_PLUS.hp);
export const ngDamage = difficulty => scale(difficulty, NG_PLUS.damage);
export const ngExp = difficulty => scale(difficulty, NG_PLUS.exp);
export const ngLoot = difficulty => scale(difficulty, NG_PLUS.loot);
export const ngQuality = difficulty => scale(difficulty, NG_PLUS.quality);
export const ngCardChance = difficulty => Math.min(1, NG_PLUS.cardChance * (ngLevel(difficulty) - 1));

export function ngBest(character, stageId) {
  const clears = character?.ngClears;
  return clears && Object.hasOwn(clears, stageId) ? clamp(clears[stageId]) : 1;
}
// cleared：原本的關卡（第 1 週目）是否已通關。
export const ngUnlocked = (character, stageId, cleared) =>
  cleared ? Math.min(NG_PLUS.max, ngBest(character, stageId) + 1) : 1;

// 首次通關拿到的點數由紀錄推算，不另外存，轉生重置素質後也不會遺失。
export function ngStatPoints(character) {
  return Object.keys(character?.ngClears ?? {})
    .reduce((sum, id) => sum + (ngBest(character, id) - 1) * NG_PLUS.statPoints, 0);
}
export const bonusStatPoints = character => rebirthStatPoints(character) + ngStatPoints(character);

// 這次通關能拿的首通獎勵；已經打過這個週目時回傳 null。
export function ngReward(character, stage, ng) {
  const to = clamp(ng);
  if (!ngStage(stage) || to !== ngBest(character, stage.id) + 1) return null;
  return { ng: to, statPoints: NG_PLUS.statPoints, kafra: NG_PLUS.kafra * stage.tier * to, card: NG_PLUS.cardAt.includes(to) };
}

export function recordNgClear(character, stage, ng) {
  const reward = ngReward(character, stage, ng);
  if (reward) character.ngClears = { ...character.ngClears, [stage.id]: reward.ng };
  return reward;
}

// 強化卡片：原卡 ID 加上固定位移，沿用原卡的圖、部位與效果，正面數值乘上 cardPower。
const CARD_OFFSET = 1_000_000;
export const ngCardId = id => id < CARD_OFFSET ? id + CARD_OFFSET : id;
export const ngCardBase = id => id >= CARD_OFFSET ? id - CARD_OFFSET : id;

function strongerBonus(bonus) {
  // 卡片的代價（負值、多受傷害）不跟著放大。
  const probe = { ext: {} };
  bonus.apply(probe, 1);
  const power = bonus.group?.value < 0 || probe.ext.extraDamageTaken ? 1 : NG_PLUS.cardPower;
  return {
    apply: (stats, n) => bonus.apply(stats, n * power),
    text: n => bonus.text(n * power),
    ...bonus.group ? { group: { ...bonus.group, value: bonus.group.value * power } } : {},
  };
}

export function registerNgCards(cards, dropIds) {
  for (const id of new Set(dropIds)) {
    const base = cards[id];
    // 不可列舉：只能從週目取得，不會混進以全部卡片為範圍的清單。
    Object.defineProperty(cards, ngCardId(id), { value: { ...base, id: ngCardId(id), bonuses: base.bonuses.map(strongerBonus) } });
  }
}
