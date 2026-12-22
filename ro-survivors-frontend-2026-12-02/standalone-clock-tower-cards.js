// Clock Tower cards are independent. The Big Ben artwork (4626) is used
// for Angry Clock so normal Clock and its miniboss have separate albums.
export const PUNK = Object.freeze({ speed: .20, duration: 2, cooldown: 6 });
export const CLOCK = Object.freeze({ threshold: .20, reduction: .40, cooldown: 8 });
export const TIMEHOLDER = Object.freeze({ radius: 160, duration: 1.5, cooldown: 10 });

const percent = value => `${Math.round(value * 1000) / 10}%`;

// Both the equipment preview and the combat loadout use the full job line.
export function applyRidewordBonus(stats, jobs) {
  const copies = stats.ext.rideword;
  if (copies && jobs.includes("acolyte")) {
    stats.int += copies;
    stats.armor += copies;
  }
}

export function registerClockTowerCards(define, { int, vit, flee, cast, extra, text }) {
  define(4313, "punk", "garment", [
    flee(.03), extra("punkSpeed", amount => text(
      `Al esquivar, velocidad de movimiento +${percent(amount)} durante 2 s. Recarga de 6 s.`,
      `Dodging grants ${percent(amount)} movement speed for 2s. 6s cooldown.`,
      `成功迴避時，移動速度 +${percent(amount)}，持續 2 秒。冷卻 6 秒。`,
      `Ao esquivar, velocidade de movimento +${percent(amount)} por 2 s. Recarga de 6 s.`,
      `回避時、2秒間移動速度+${percent(amount)}。再使用まで6秒。`
    ))(PUNK.speed),
  ]);
  define(4185, "rideword", "headgear", [
    int(2), extra("rideword", amount => text(
      `Clases de Acólito: INT +${amount} y armadura +${amount} adicionales.`,
      `Acolyte classes gain an extra ${amount} INT and ${amount} Armor.`,
      `服事系額外獲得 INT +${amount}、護甲 +${amount}。`,
      `Classes de Noviço recebem mais ${amount} INT e ${amount} de armadura.`,
      `アコライト系はさらにINT+${amount}、装甲+${amount}。`
    ))(1),
  ]);
  define(4299, "clock", "armor", [
    extra("clockGuard", amount => text(
      `Si un golpe costaría al menos el 20% de tus PS máximos, reduce su daño un ${percent(amount)}. No afecta al daño puro. Recarga de 8 s.`,
      `Reduces hits worth at least 20% of max HP by ${percent(amount)} after shields. Excludes pure damage. 8s cooldown.`,
      `防禦與護盾結算後，單次傷害達最大 HP 的 20% 時，該次減傷 ${percent(amount)}。受減傷上限限制，無視防禦的傷害除外。冷卻 8 秒。`,
      `Reduz em ${percent(amount)} golpes de pelo menos 20% do HP máximo após escudos. Não afeta dano puro. Recarga de 8 s.`,
      `防御とシールドの適用後、最大HPの20%以上を失う攻撃のダメージを${percent(amount)}軽減。防御無視攻撃を除く。再使用まで8秒。`
    ))(CLOCK.reduction),
  ]);
  define(4244, "alarm", "shoes", [
    vit(1), extra("alarmHp", amount => text(`+${percent(amount)} de PS máximos`, `Max HP +${percent(amount)}`, `最大 HP +${percent(amount)}`, `HP máximo +${percent(amount)}`, `最大HP+${percent(amount)}`))(.05),
  ]);
  define(4251, "elder", "weapon", [
    extra("magicBossDamage", amount => text(
      `Daño mágico a minijefes y MVP +${percent(amount)}.`, `Magic damage to minibosses and MVPs +${percent(amount)}.`,
      `對小王與 MVP 的魔法傷害 +${percent(amount)}。`, `Dano mágico contra minichefes e MVPs +${percent(amount)}.`, `中ボスとMVPへの魔法ダメージ+${percent(amount)}。`
    ))(.15),
  ]);
  define(4626, "angry_clock", "weapon", [
    extra("physicalMobDamage", amount => text(
      `Daño físico a enemigos normales y de élite +${percent(amount)}.`, `Physical damage to normal and elite monsters +${percent(amount)}.`,
      `對一般怪物及菁英怪物的物理傷害 +${percent(amount)}。小王與 MVP 除外。`, `Dano físico contra monstros normais e de elite +${percent(amount)}.`,
      `一般・エリートモンスターへの物理ダメージ+${percent(amount)}。ボスを除く。`
    ))(.15),
  ]);
  define(4229, "c_tower_manager", "headgear", [int(3), cast(.05)]);
  define(4625, "timeholder", "weapon", [
    extra("timeholderMatk", amount => text(
      `MATK +${percent(amount)}.\n<strong>Al atacar a un enemigo con magia</strong>, detienes a los monstruos normales y de élite cercanos durante 1,5 s.\nRecarga de 10 s.`,
      `MATK +${percent(amount)}.\n<strong>When you attack an enemy with magic</strong>, nearby normal and elite monsters stop for 1.5 seconds.\n10-second cooldown.`,
      `MATK +${percent(amount)}。\n<strong>當你使用魔法攻擊敵人時</strong>，使附近的一般及菁英怪物暫停 1.5 秒。\n冷卻時間 10 秒。`,
      `MATK +${percent(amount)}.\n<strong>Ao atacar um inimigo com magia</strong>, você paralisa os monstros normais e de elite próximos por 1,5 s.\nRecarga de 10 s.`,
      `MATK +${percent(amount)}。\n<strong>魔法で敵を攻撃した時</strong>、付近の一般・エリートモンスターを1.5秒間停止させる。\n再使用まで10秒。`
    ))(.15),
  ]);
}

export function triggerPunk(game) {
  if (!game.stats.ext.punkSpeed || game.punkReadyAt > game.time) return false;
  game.punkUntil = game.time + PUNK.duration;
  game.punkReadyAt = game.time + PUNK.cooldown;
  return true;
}

// Damage has already passed through armor, percentage reduction and
// absorption. Only spend the cooldown when there is room under the cap.
export function clockGuardDamage(game, damage, reduction, cap) {
  const guard = game.stats.ext.clockGuard;
  if (!guard || game.clockReadyAt > game.time || damage < game.stats.maxHp * CLOCK.threshold ||
      reduction >= cap || reduction >= 1) return damage;
  const available = (cap - reduction) / (1 - reduction);
  const guarded = Math.max(1, Math.round(damage * (1 - Math.min(guard, available))));
  if (guarded >= damage) return damage;
  game.clockReadyAt = game.time + CLOCK.cooldown;
  return guarded;
}

export function clockCardDamage(ext, enemy, tags) {
  if (!tags || enemy.def.t3 || enemy.trap) return 1;
  if (enemy.def.boss) return tags.includes("magic") ? 1 + (ext.magicBossDamage ?? 0) : 1;
  return tags.includes("physical") ? 1 + (ext.physicalMobDamage ?? 0) : 1;
}

// A stopped monster still takes damage. This is independent of freeze,
// petrify and stun, so it grants none of their damage bonuses.
export function triggerTimeholder(game, target, hit, tags) {
  if (!game.stats.ext.timeholderMatk || game.timeholderReadyAt > game.time ||
      game.player.dead || game.pvp || game.timeStopUntil > game.time ||
      !tags?.includes("magic") || tags.includes("persistent") || hit.dot || hit.reflect || hit.reflected) return false;
  const {x,y} = target;
  let stopped = false;
  for (const mob of game.enemies) {
    if (mob === game.player || mob.dead || mob.removed || mob.hp <= 0 || mob.hiddenUntil > game.time ||
        mob.def.boss || mob.def.t3 || mob.trap || mob.clockStopUntil > game.time) continue;
    const dx = mob.x - x, dy = mob.y - y;
    if (dx*dx + dy*dy > TIMEHOLDER.radius ** 2) continue;
    mob.clockStopUntil = game.time + TIMEHOLDER.duration;
    mob.kx = mob.ky = 0;
    mob.view.timeStopped = true;
    stopped = true;
  }
  if (stopped) game.timeholderReadyAt = game.time + TIMEHOLDER.cooldown;
  return stopped;
}

const timers = {
  punkUntil: PUNK.duration, punkReadyAt: PUNK.cooldown,
  clockReadyAt: CLOCK.cooldown, timeholderReadyAt: TIMEHOLDER.cooldown,
};

export function captureClockCardTimers(game) {
  const left = {};
  for (const key of Object.keys(timers)) {
    if (game[key] > game.time) left[key] = game[key] - game.time;
  }
  return Object.keys(left).length ? { clockCardTimers:left } : {};
}

export function restoreClockCardTimers(game, saved) {
  if (!saved) return;
  for (const [key, max] of Object.entries(timers)) {
    if (Number.isFinite(saved[key]) && saved[key] > 0) game[key] = game.time + Math.min(saved[key],max);
  }
}
