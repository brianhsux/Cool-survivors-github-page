import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  CHAPTERS, CHAPTER_BOSSES, CHAPTER_CARD_SOURCES, CHAPTER_ENDS, CHAPTER_ENTRIES as entries, CHAPTER_GEAR_DROPS as drops,
  CHAPTER_HAZARDS, CHAPTER_MONSTERS as monsters, CHAPTER_STAGES as stages, CHAPTER_TRAITS as traits, CHAPTER_TRANSLATIONS as text,
  badgeLevel, cardSetCount, cardSetValue, chapterIndex, chapterProgress, finaleGate,
} from "../ro-survivors-frontend-2026-12-02/standalone-chapters.js";
import {
  HAZARDS, NG_RULES, NG_RULES_TRANSLATIONS, hazardSpots, ngCompanion, ngCompanionId, ngEliteLoot, ngEliteRate, ngFinalPhase,
  ngMiniSkill, ngRuleTexts, stageHazard, updateNgHazard,
} from "../ro-survivors-frontend-2026-12-02/standalone-ng-rules.js";
import { ngCardId } from "../ro-survivors-frontend-2026-12-02/standalone-ng-plus.js";
import { PARTY_STAGES } from "../ro-survivors-frontend-2026-12-02/standalone-party-protocol.js";

const root = new URL("../ro-survivors-frontend-2026-12-02/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("assets/manifest.json", root)));
const main = readFileSync(new URL("build/main-B5fPZH1M.js", root), "utf8");
const soul = readFileSync(new URL("build/soul_linker-JI7_ZzFw.js", root), "utf8");
const byId = Object.fromEntries(monsters.map(mob => [mob.id, mob]));
const zh = { ...text["zh-TW"], ...NG_RULES_TRANSLATIONS["zh-TW"] };

test("twelve stages follow the dojo, and a finale never blocks the next chapter", () => {
  assert.equal(entries.length, 12);
  entries.forEach((entry, i) => {
    assert.equal(entry.after, entries[i - 1]?.id ?? "wuling_dojo");
    assert.ok(!entries.find(other => other.id === entry.needs)?.finale, entry.id);
    assert.ok(i === 0 || entry.rebirthMin > entries[i - 1].rebirthMin && entry.gsMin >= entries[i - 1].gsMin);
    assert.ok(existsSync(new URL(`assets/stages/${entry.id}.jpg`, root)), entry.id);
    assert.ok(!PARTY_STAGES.includes(entry.id));
    assert.ok(zh[entry.name] && (zh[entry.place] || entry.place === "Prontera"), entry.id);
    assert.equal(entry.tier, i < 7 ? 4 : 5);
  });
  assert.deepEqual(entries.filter(entry => entry.finale).map(entry => entry.id), ["goblin_war", "fallen_prontera", "demon_palace"]);
  assert.equal(entries.at(-1).rebirthMin, 20);
});

test("every stage has a playable map, full waves, and ends with one MVP", () => {
  let previous = 1.3 * 1.15 * 1.1 * 1.12 ** 10;
  for (const { id } of entries) {
    const stage = stages[id];
    assert.ok(manifest.bgm[stage.bgm], id);
    assert.ok(stage.waves.every((wave, i) => wave.from === (stage.waves[i - 1]?.to ?? 0)) && stage.waves.at(-1).to === stage.runLength);
    for (const { pool } of stage.waves) for (const mob of pool) assert.ok(byId[mob] && !byId[mob].boss, mob);
    const kinds = stage.bosses.map(boss => byId[boss.id].boss);
    assert.deepEqual(kinds, [...Array(kinds.length - 1).fill("mini"), "mvp"]);
    assert.ok(stage.mobCurve.mult > previous);
    previous = stage.mobCurve.mult;
    const file = manifest.maps[stage.map], map = JSON.parse(readFileSync(new URL("assets/" + file, root)));
    const walk = readFileSync(new URL("assets/" + file.replace("map.json", map.collision.file), root));
    for (const [x, y] of [stage.start, stage.mvpAt].filter(Boolean)) assert.ok(walk[y * map.collision.w + x], id);
  }
});

test("every monster has art, traits, a Chinese name and drops, and only calls monsters that exist", () => {
  for (const mob of monsters) {
    assert.ok(manifest.sprites[mob.sprite], mob.id);
    assert.equal(traits[mob.id].length, 3);
    assert.ok(zh[mob.name], mob.name);
    assert.equal(!!drops[mob.id], !mob.fuse, mob.id);
    for (const id of mob.summons ?? []) assert.ok(byId[id], id);
  }
  for (const boss of CHAPTER_BOSSES) for (const id of Object.values(boss.swap)) assert.ok(byId[id], id);
  for (const id of main.match(/(?<=const chapterSkillSets=\{[\s\S]*)Vt\("(crypt|frost|front|palace)_\w+/g) ?? []) assert.ok(byId[id.slice(4)], id);
});

test("festival-only cards stay cycle prizes", () => {
  assert.equal(CHAPTER_CARD_SOURCES.frost_garm, undefined);
  assert.equal(byId.frost_garm.prizeCard, 4324);
  assert.equal(CHAPTER_CARD_SOURCES.abyss_kraken, "kraken");
  assert.ok(soul.includes("w0(5)]"));
});

const hero = (cycles, extra = {}) => ({
  mvpsDefeated: Object.keys(cycles).map(id => `${id}_mvp`),
  ngClears: Object.fromEntries(Object.entries(cycles).filter(([, n]) => n > 1)), ...extra,
});
const row = (id, extra) => ({ id, map: "x", mvp: { id: `${id}_mvp` }, ...extra });
const chapter = ["a", "b", "c", "d"].map(id => row(id)).concat(row("e", { finale: true }));

test("a badge follows the weakest stage of its chapter", () => {
  assert.equal(badgeLevel(hero({ a: 6, b: 6, c: 6, d: 6 }), chapter), 0);
  assert.equal(badgeLevel(hero({ a: 6, b: 4, c: 3, d: 5, e: 2 }), chapter), 2);
  assert.deepEqual(chapterProgress(hero({ a: 6, b: 4, c: 3, d: 5, e: 2 }), chapter), { level: 2, next: 3, done: 4, total: 5 });
  assert.equal(badgeLevel({}, []), 0);
  const order = ["prontera", "goblin_throne", "pyramid", "biolab_b1", "abyss_temple", "goblin_war", "moon_maple", "fallen_prontera", "sealed_lab"];
  assert.deepEqual(order.map(id => chapterIndex(order, id)), [0, 0, 1, 1, 2, 2, 3, 3, 4]);
  assert.equal(CHAPTER_ENDS.length + 1, CHAPTERS.length);
});

test("a finale needs the rest of its chapter at cycle 3", () => {
  assert.deepEqual(finaleGate(hero({ a: 3, b: 3, c: 3, d: 2 }), chapter[4], chapter), { ok: false, done: 3, total: 4 });
  assert.equal(finaleGate(hero({ a: 3, b: 6, c: 3, d: 3 }), chapter[4], chapter).ok, true);
  assert.equal(finaleGate(hero({}), chapter[0], chapter).ok, true);
});

test("a card set counts different bosses, not stars or copies", () => {
  const cards = [4525, 4131, 4137];
  assert.equal(cardSetCount([4525, ngCardId(4525, 6, 2), 4001, null], cards), 1);
  assert.equal(cardSetCount([ngCardId(4525, 3), 4131], cards), 2);
  assert.deepEqual([0, 1, 2, 3, 5].map(n => cardSetValue(0, n)), [0, 0, .05, .12, .12]);
});

test("each cycle adds one rule on top of the last", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(ng => ngRuleTexts(ng).length), [0, 1, 2, 3, 4, 5]);
  assert.equal(ngRuleTexts(6, 0).length, 3);
  assert.equal(ngEliteRate({ ng: 1 }), 1);
  assert.equal(ngEliteRate({ ng: 2 }), NG_RULES.eliteRate);
  assert.equal(ngEliteLoot({ ng: 2 }, { elite: false }), 1);
  assert.equal(ngMiniSkill({ ng: 3 }, { def: { boss: "mvp" } }), false);
  assert.equal(ngMiniSkill({ ng: 3 }, { def: { boss: "mini" } }), true);
  assert.equal(ngMiniSkill({ ng: 6, easy: 1 }, { def: { boss: "mini" } }), false);
});

test("the last phase comes after the original ones", () => {
  const phases = [{ at: .6 }, { at: .1 }], run = () => 1, mvp = { boss: "mvp" };
  assert.equal(ngFinalPhase({ difficulty: { ng: 5 } }, mvp, phases, run), phases);
  assert.deepEqual(ngFinalPhase({ difficulty: { ng: 6 } }, mvp, phases, run).map(p => p.at), [.6, .1, .05]);
  assert.equal(ngFinalPhase({ difficulty: { ng: 6 } }, mvp, [], run)[0].at, NG_RULES.phaseAt);
  assert.equal(ngFinalPhase({ difficulty: { ng: 6 }, endless: {} }, mvp, phases, run), phases);
});

test("a mini-boss brings another one from cycle 5, and groups are left alone", () => {
  const defs = { a: { boss: "mini" }, b: { boss: "mini" }, g: { boss: "mini", group: "k" }, z: { boss: "mvp" } };
  const script = { bosses: [{ id: "a" }, { id: "b" }, { id: "g" }, { id: "z" }] };
  assert.equal(ngCompanionId(script, "a", defs), "b");
  assert.equal(ngCompanionId(script, "b", defs), "a");
  assert.equal(ngCompanionId(script, "g", defs), null);
  assert.equal(ngCompanionId({ bosses: [{ id: "a" }, { id: "z" }] }, "a", defs), null);
  const game = { script, difficulty: { ng: 4 }, spawnBoss: id => ({ id, maxHp: 100 }) }, boss = { x: 0, y: 0, def: { id: "a", boss: "mini" } };
  assert.equal(ngCompanion(game, boss, defs), null);
  game.difficulty.ng = 5;
  assert.equal(ngCompanion(game, boss, defs).hp, 60);
});

test("hazards warn first, leave a way out, and hit only who stays", () => {
  for (const { shape, text: line, fx } of Object.values(HAZARDS)) {
    assert.ok(zh[line] && fx);
    // 站在原地會被打到；周圍 78 內一定有落點之外的空地。
    const spots = hazardSpots(shape);
    assert.ok(spots.some(([x, y]) => Math.hypot(x, y) < 78), shape);
    const free = Array.from({ length: 72 }, (_, i) => [Math.cos(i * Math.PI / 36) * 150, Math.sin(i * Math.PI / 36) * 150])
      .filter(([x, y]) => spots.every(([a, b]) => Math.hypot(x - a, y - b) > 78));
    assert.ok(free.length, shape);
  }
  for (const { id } of entries) assert.ok(HAZARDS[CHAPTER_HAZARDS[id]], id);
  assert.ok(stageHazard("unknown"));
  const later = [], hits = [];
  const game = {
    difficulty: { ng: 4 }, stageId: "abyss_temple", script: {}, time: 0, closeAt: -1, stats: { maxHp: 100 }, player: { x: 0, y: 0, dead: false },
    schedule: (_, run) => later.push(run), groundWarning: (x, y, r, secs, unit, run) => { assert.ok(secs >= .9); later.push(run); }, hurtPlayer: n => hits.push(n),
  };
  const run = () => updateNgHazard(game, () => {}, () => {});
  run(); assert.equal(later.length, 0);
  game.time = NG_RULES.hazardFirst; run();
  assert.ok(later.length > 0);
  game.player.x = 5000;
  while (later.length) later.shift()();
  assert.equal(hits.length, 0);
});

test("the engine calls every rule", () => {
  for (const hook of ["ngEliteRate$(this.difficulty)", "ngEliteLoot$(this.difficulty,e)", "ngMiniSkill$(this.difficulty,e)", "ngFinalPhase$(a,Xe[e]",
    "ngCompanion$(this,p,Xe)", "updateNgHazard$(this,Fe", "chapterBonuses(a)", "finaleGate(a,s,"]) assert.ok(main.includes(hook), hook);
});

test("an enraged boss does not attack while its bell keeps it hidden", () => {
  const start = main.indexOf("function nA("), end = main.indexOf("const Ep=", start), cast = main.slice(start, end);
  const run = (phase, hidden) => {
    const game = { time: 100 }, enemy = { def: { id: "bell" }, hiddenUntil: 0 };
    const skill = { name: "bell", run: () => { enemy.hiddenUntil = 100 + hidden; return 24.6; } };
    new Function("Ec", "S1", "aA", "qf", "GT", "bossAttackRate", `${cast};return nA`)({ bell: [skill] }, {}, () => [skill], () => {}, () => 0, () => 2)(game, enemy, phase, {}, 0);
    return Math.round(enemy.busyUntil * 10) / 10;
  };
  assert.equal(run(-1, 24.6), 124.6);
  assert.equal(run(-1, 0), 112.3);
  assert.equal(run(0, 24.6), 112.3);
});
