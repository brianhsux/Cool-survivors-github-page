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
  // 第 2 週目起掉的卡片都是該週目的強化卡片（★2～★6）：
  // 第 2 週目屬性 1.5 倍，之後每週目再加 0.15，第 6 週目 2.1 倍。
  cardPower: 1.5,
  cardStep: .15,
  // 首次通關：素質點數；Kafra = 100 × 關卡階級 × 週目。
  statPoints: 2,
  kafra: 100,
  // 這兩個週目首次通關另外送該關 MVP 的強化卡片。
  cardAt: Object.freeze([3, 6]),
});

// 合成：同名、同星數的卡片。每升一級多用 6 張 +0 的同款卡，+1／+2／+3 為 2／3／4 倍。
export const CARD_FUSE = Object.freeze({ cost: 6, max: 3 });

// 復活卡：復活次數等於星數（★6 為 6 次），每 +1 再加 2 次復活與 10% 最大 HP。
// 不設每局上限：多張卡片、天賦與道具的次數直接相加。
const REVIVE_PLUS = 2;
const REVIVE_HP = .1;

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
export const ngCardPower = ng =>
  clamp(ng) === 1 ? 1 : Number((NG_PLUS.cardPower + NG_PLUS.cardStep * (clamp(ng) - 2)).toFixed(2));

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

// 強化卡片：原卡 ID +（週目 − 1）× 1,000,000 + 合成等級 × 10,000,000，
// 沿用原卡的圖、部位與效果，正面數值乘上倍率。分級前發出的 ★ 就是第 2 週目的 ID，數值不變。
const CARD_OFFSET = 1_000_000;
const PLUS_OFFSET = 10_000_000;
export const ngCardBase = id => id >= CARD_OFFSET ? id % CARD_OFFSET : id;
export const ngCardLevel = id => Math.floor(id % PLUS_OFFSET / CARD_OFFSET) + 1;
export const ngCardPlus = id => Math.floor(id / PLUS_OFFSET);
export const ngCardId = (id, ng, plus = 0) => ngCardBase(id) + CARD_OFFSET * (clamp(ng) - 1) + PLUS_OFFSET * plus;
export function ngCardSuffix(id) {
  const level = ngCardLevel(id), plus = ngCardPlus(id);
  return `${level > 1 ? ` ★${level}` : ""}${plus ? ` +${plus}` : ""}`;
}

// 下一級合成：+0 用掉 6 張自己；+1 以上用掉 1 張自己和 6 張 +0。不能再升時回傳 null。
export function cardFusion(cards, owned, id) {
  const plus = ngCardPlus(id), material = id - plus * PLUS_OFFSET, to = id + PLUS_OFFSET;
  if (plus >= CARD_FUSE.max || !cards[to]) return null;
  const have = owned[material] ?? 0;
  return { to, material, have, need: CARD_FUSE.cost, ready: have >= CARD_FUSE.cost && (owned[id] ?? 0) > 0 };
}

export function fuseCard(cards, owned, id) {
  const fusion = cardFusion(cards, owned, id);
  if (!fusion?.ready) return null;
  const use = (card, count) => { if (!(owned[card] -= count)) delete owned[card]; };
  use(fusion.material, fusion.need);
  if (fusion.material !== id) use(id, 1);
  owned[fusion.to] = (owned[fusion.to] ?? 0) + 1;
  return fusion.to;
}

const STATS = ["str", "agi", "vit", "int", "dex", "luk"];
// 素質只能是整數，照倍率四捨五入會有好幾級相同，所以每級至少比上一級多 1。
function statAt(value, ng) {
  let total = value;
  for (let level = 2; level <= ng; level++) total = Math.max(Math.round(value * ngCardPower(level)), total + 1);
  return total;
}

// 縮短異常狀態最多 100%；免傷與大幅減傷不能疊到無敵。
const EFFECT_CAPS = { silenceResist: 1, nightmareSlowResist: 1, mayaCounter: .5, xmasIceGuard: .5, clockGuard: .75 };

const powered = (bonus, power) => ({
  apply: (stats, n) => bonus.apply(stats, n * power),
  text: n => bonus.text(n * power),
  ...bonus.group ? { group: { ...bonus.group, value: bonus.group.value * power } } : {},
});

// maxHp(比例)：產生一條「最大 HP +%」效果，由卡片資料那邊提供。
function strongerBonus(bonus, ng, plus, maxHp) {
  // 卡片的代價（負值、多受傷害）不跟著放大。
  const probe = { ext: {}, revives: 0, ...Object.fromEntries(STATS.map(id => [id, 0])) };
  bonus.apply(probe, 1);
  const raised = STATS.filter(id => probe[id]), stat = probe[raised[0]];
  let cardPower = ngCardPower(ng);
  if (bonus.group && raised.length === 1 && stat > 0) cardPower = statAt(stat, ng) / stat;
  cardPower *= plus + 1;
  for (const [key, cap] of Object.entries(EFFECT_CAPS)) {
    if (probe.ext[key] > 0) cardPower = Math.min(cardPower, cap / probe.ext[key]);
  }
  if (probe.revives > 0) {
    const revive = powered(bonus, ng + REVIVE_PLUS * plus / probe.revives);
    return plus ? [revive, maxHp(Number((REVIVE_HP * plus).toFixed(2)))] : [revive];
  }
  const power = bonus.group?.value < 0 || probe.ext.extraDamageTaken ? 1 : cardPower;
  return [powered(bonus, power)];
}

export function registerNgCards(cards, dropIds, maxHp) {
  for (const id of new Set(dropIds)) {
    const base = cards[id];
    // 不可列舉：只能從週目或合成取得，不會混進以全部卡片為範圍的清單。
    for (let plus = 0; plus <= CARD_FUSE.max; plus++) for (let ng = 1; ng <= NG_PLUS.max; ng++) {
      const up = ngCardId(id, ng, plus);
      if (up !== id) Object.defineProperty(cards, up, { value: { ...base, id: up, bonuses: base.bonuses.flatMap(b => strongerBonus(b, ng, plus, maxHp)) } });
    }
  }
}
