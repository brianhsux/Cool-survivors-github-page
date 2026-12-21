// 轉生：Base Lv 達到門檻後回到 Lv 1，每次轉生永久多得一筆可分配的素質點數。
// 職業、Job Lv、天賦、裝備、卡片與關卡進度都保留，角色存檔只多一個 rebirths 欄位。

export const REBIRTH = Object.freeze({
  level: 70,
  statPoints: 75,
  max: 20,
  // 轉生過的角色可把素質點超過 99；超過的部分只有一半效果。
  softCap: 99,
  overCapEffect: 0.5,
  // 只用來擋壞掉的存檔，正常點數到不了。
  statMax: 999,
});

export function rebirthCount(character) {
  const count = character?.rebirths;
  return Number.isInteger(count) && count > 0 ? Math.min(count, REBIRTH.max) : 0;
}

export const rebirthStatPoints = character => rebirthCount(character) * REBIRTH.statPoints;

export const statLimit = character => rebirthCount(character) ? REBIRTH.statMax : REBIRTH.softCap;

// 分配的素質實際生效的數值。裝備與天賦的素質加成另外計算，不受影響。
export function effectiveStat(value) {
  return value > REBIRTH.softCap ? REBIRTH.softCap + (value - REBIRTH.softCap) * REBIRTH.overCapEffect : value;
}

// 不能轉生的原因：null 代表可以。未完成的遠征保存了轉生前的等級與素質，須先結束。
export function rebirthBlock(character, hasUnfinishedRun = false) {
  if (rebirthCount(character) >= REBIRTH.max) return "max";
  if (!(character?.level >= REBIRTH.level)) return "level";
  return hasUnfinishedRun ? "run" : null;
}

export function applyRebirth(character, baseStats) {
  if (rebirthBlock(character)) return false;
  character.rebirths = rebirthCount(character) + 1;
  character.level = 1;
  character.exp = 0;
  character.stats = { ...baseStats };
  return true;
}
