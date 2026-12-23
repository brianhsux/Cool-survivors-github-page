// 週目規則：第 2～6 週目逐一加上的新規則，新舊關卡共用，只在單人的一般遠征生效。
import { ngLevel } from "./standalone-ng-plus.js";
import { CHAPTER_HAZARDS } from "./standalone-chapters.js";

export const NG_RULES = Object.freeze({
  elite: 2, skill: 3, hazard: 4, pair: 5, phase: 6,
  // 菁英怪出現間隔縮短為 1/1.6，掉寶 1.5 倍。
  eliteRate: 1.6, eliteLoot: 1.5,
  // 每 18 秒一次機關，傷害依最大 HP 計算，還會再被防禦減輕。
  hazardEvery: 18, hazardFirst: 30, hazardDamage: .28,
  // 陪同登場的小頭目血量。
  pairHp: .6,
  phaseAt: .15,
});

const on = (difficulty, rule) => ngLevel(difficulty) >= NG_RULES[rule];
export const ngEliteRate = difficulty => on(difficulty, "elite") ? NG_RULES.eliteRate : 1;
export const ngEliteLoot = (difficulty, enemy) => enemy.elite && on(difficulty, "elite") ? NG_RULES.eliteLoot : 1;
export const ngMiniSkill = (difficulty, enemy) => enemy.def.boss === "mini" && on(difficulty, "skill");

const RULE_TEXT = [
  ["elite", ["Elite monsters appear more often and drop more loot.", "菁英怪更常出現，掉寶更多"]],
  ["skill", ["Mini-bosses learn an extra skill.", "小頭目多一個招式"]],
  ["hazard", ["Field hazards strike the area around you.", "場地會出現機關，看到紅圈就離開"]],
  ["pair", ["Mini-bosses bring a second mini-boss.", "小頭目會兩隻一起出現"]],
  ["phase", ["The MVP enters a final phase at low HP.", "MVP 血量見底時進入最終階段"]],
];
// 只有 MVP 的關卡沒有小頭目，不列小頭目的規則。
export const ngRuleTexts = (ng, minis = 2) => RULE_TEXT
  .filter(([rule]) => ng >= NG_RULES[rule] && (rule !== "skill" || minis > 0) && (rule !== "pair" || minis > 1))
  .map(([, text]) => text);

// 第 6 週目：在原有階段之後補一段；階段必須依血量由高到低排列。
export function ngFinalPhase(game, def, phases, run) {
  if (def?.boss !== "mvp" || game.endless || !run || !on(game.difficulty, "phase")) return phases;
  const last = phases.at(-1)?.at ?? 1;
  return [...phases, { at: Math.min(NG_RULES.phaseAt, last / 2), name: "Last Stand", run, haste: .5 }];
}

// 第 5 週目：小頭目登場時帶另一隻同關的小頭目。成對出場的關卡（群組、實驗室雙人）不加。
export function ngCompanionId(script, bossId, monsters) {
  const minis = [...new Set(script.bosses.map(boss => boss.id))].filter(id => monsters[id].boss === "mini" && !monsters[id].group);
  const at = minis.indexOf(bossId);
  return at < 0 || minis.length < 2 ? null : minis[(at + 1) % minis.length];
}
export function ngCompanion(game, boss, monsters) {
  if (!boss || boss.def.boss !== "mini" || game.coop || game.isStory || game.script.arena || !on(game.difficulty, "pair")) return null;
  const id = ngCompanionId(game.script, boss.def.id, monsters);
  if (!id) return null;
  const angle = Math.random() * Math.PI * 2;
  let x = boss.x + Math.cos(angle) * 180, y = boss.y + Math.sin(angle) * 180;
  if (game.walk) [x, y] = game.walk.nearestWalkable(x, y);
  const mate = game.spawnBoss(id, x, y, false);
  if (mate) mate.maxHp = mate.hp = Math.max(1, Math.round(mate.maxHp * NG_RULES.pairHp));
  return mate;
}

// 機關主題：特效、排列方式與提示。舊關卡依地形挑一種。
export const HAZARDS = Object.freeze({
  tide: { fx: "water", shape: "line", text: "The tide is rising! Leave the marked line." },
  poison: { fx: "venom", shape: "pool", text: "Poison mist is spreading! Leave the marked ground." },
  rocks: { fx: "dust", shape: "rain", text: "Rocks are falling! Watch the ground." },
  foxfire: { fx: "blaze", shape: "ring", text: "Foxfire is closing in! Slip through the gap." },
  meteor: { fx: "fire", shape: "rain", text: "Meteors are falling! Watch the ground." },
  gears: { fx: "gold", shape: "line", text: "The gears are turning! Leave the marked line." },
  ice: { fx: "flour", shape: "ring", text: "Ice is closing in! Slip through the gap." },
  thunder: { fx: "thunder", shape: "rain", text: "Lightning is about to strike! Watch the ground." },
});
const OLD_STAGES = {
  prontera: "rocks", sewer: "poison", sunken: "tide", byalan: "tide", payon: "rocks", payon_cave: "foxfire",
  geffen: "thunder", goblin_camp: "rocks", goblin_throne: "meteor", pyramid: "poison", orc_village: "rocks",
  labyrinth: "poison", glast_heim: "meteor", geffen_dungeon: "thunder", clock_tower: "gears", biolab_b1: "poison",
  shadow_prontera: "meteor", queen_nest: "rocks", wuling_dojo: "thunder",
};
export const stageHazard = id => HAZARDS[CHAPTER_HAZARDS[id] ?? OLD_STAGES[id] ?? "rocks"];

// 回傳相對玩家的落點：[x, y, 延遲秒數]。每種排列都留得下走位的空間。
export function hazardSpots(shape, random = Math.random) {
  const turn = random() * Math.PI * 2;
  if (shape === "line") {
    return Array.from({ length: 7 }, (_, i) => [Math.cos(turn) * (i - 3) * 130, Math.sin(turn) * (i - 3) * 130, i * .12]);
  }
  if (shape === "ring") {
    // 八等分留兩格缺口。
    return Array.from({ length: 6 }, (_, i) => [Math.cos(turn + i * Math.PI / 4) * 190, Math.sin(turn + i * Math.PI / 4) * 190, 0]).concat([[0, 0, .5]]);
  }
  const count = shape === "pool" ? 4 : 7, reach = shape === "pool" ? 200 : 280;
  return Array.from({ length: count }, (_, i) => {
    const angle = turn + i * 2.4, r = i ? reach * Math.sqrt((i + random()) / count) : 0;
    return [Math.cos(angle) * r, Math.sin(angle) * r, shape === "pool" ? 0 : i * .2];
  });
}

const nextAt = new WeakMap(), told = new WeakSet();
export function updateNgHazard(game, showFx, announce) {
  if (game.coop || game.endless || game.isStory || game.script.arena || !on(game.difficulty, "hazard")) return;
  if (game.player.dead || game.closeAt >= 0) return;
  if (!nextAt.has(game)) nextAt.set(game, Math.max(NG_RULES.hazardFirst, game.time + 6));
  if (game.time < nextAt.get(game)) return;
  nextAt.set(game, game.time + NG_RULES.hazardEvery);
  const hazard = stageHazard(game.stageId), radius = 78, { x: px, y: py } = game.player;
  if (!told.has(game)) { told.add(game); announce(hazard.text); }
  const strike = (x, y, warn, again) => game.groundWarning(x, y, radius, warn, { dead: false }, () => {
    showFx(game, hazard.fx, x, y, radius);
    if (!game.player.dead && Math.hypot(game.player.x - x, game.player.y - y) < radius) {
      game.hurtPlayer(game.stats.maxHp * NG_RULES.hazardDamage);
    }
    // 毒霧在原地再發作一次。
    if (again) game.schedule(.6, () => strike(x, y, .9, false));
  });
  for (const [dx, dy, delay] of hazardSpots(hazard.shape)) {
    const x = px + dx, y = py + dy;
    if (game.walk && !game.walk.walkable(x, y)) continue;
    if (delay) game.schedule(delay, () => strike(x, y, 1.4, hazard.shape === "pool"));
    else strike(x, y, 1.4, hazard.shape === "pool");
  }
}

export const NG_RULES_TRANSLATIONS = { "zh-TW": {
  "Last Stand": "背水一戰", "Rampage": "暴走",
  [HAZARDS.tide.text]: "漲潮了！離開標示的水線", [HAZARDS.poison.text]: "毒霧擴散！離開標示的地面",
  [HAZARDS.rocks.text]: "落石！注意腳下", [HAZARDS.foxfire.text]: "狐火包圍！從缺口衝出去",
  [HAZARDS.meteor.text]: "隕石落下！注意腳下", [HAZARDS.gears.text]: "齒輪轉動！離開標示的直線",
  [HAZARDS.ice.text]: "寒冰包圍！從缺口衝出去", [HAZARDS.thunder.text]: "落雷！注意腳下",
} };
