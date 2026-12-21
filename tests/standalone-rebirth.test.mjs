import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { REBIRTH, rebirthCount, rebirthStatPoints, rebirthBlock, applyRebirth, statLimit, effectiveStat } from "../ro-survivors-frontend-2026-12-02/standalone-rebirth.js";

const build = new URL("../ro-survivors-frontend-2026-12-02/build/", import.meta.url);
const main = readFileSync(new URL("main-B5fPZH1M.js", build), "utf8");
const base = { str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1 };

test("each rebirth returns to Base Lv 1 and adds 75 stat points, keeping everything else", () => {
  const hero = { level: 70, exp: 5, jobLevel: 80, job: "wizard", talents: { a: 3 }, stats: { ...base, int: 99 }, stagesCleared: ["prt_castle"] };
  assert.equal(rebirthStatPoints(hero), 0);
  assert.equal(applyRebirth(hero, base), true);
  assert.deepEqual(hero, { level: 1, exp: 0, jobLevel: 80, job: "wizard", talents: { a: 3 }, stats: base, stagesCleared: ["prt_castle"], rebirths: 1 });
  assert.equal(rebirthStatPoints(hero), 75);
  assert.equal(applyRebirth(hero, base), false);
  hero.level = 70;
  applyRebirth(hero, base);
  assert.equal(rebirthStatPoints(hero), 150);
});

test("rebirth is blocked below Lv 70, during an unfinished run and at the maximum", () => {
  assert.equal(rebirthBlock({ level: 69 }), "level");
  assert.equal(rebirthBlock({ level: 70 }, true), "run");
  assert.equal(rebirthBlock({ level: 70, rebirths: REBIRTH.max }), "max");
  assert.equal(rebirthBlock({ level: 70 }), null);
  for (const rebirths of [undefined, -1, 1.5, "3", NaN]) assert.equal(rebirthCount({ rebirths }), 0);
  assert.equal(rebirthCount({ rebirths: 999 }), REBIRTH.max);
});

test("the agreed numbers", () => {
  assert.equal(REBIRTH.level, 70);
  assert.equal(REBIRTH.max, 20);
  assert.equal(REBIRTH.statPoints, 75);
});

test("only reborn characters pass 99, and points above it count half", () => {
  assert.equal(statLimit({}), 99);
  assert.ok(statLimit({ rebirths: 1 }) > 99);
  for (const [value, effect] of [[1, 1], [99, 99], [100, 99.5], [119, 109], [199, 149]]) assert.equal(effectiveStat(value), effect);
  assert.ok(main.includes("v[x]+=effStat$(a.stats[x])-1;v.intPoints=effStat$(a.stats.int)"));
});

test("every remaining-point check of a saved character counts the rebirth points", () => {
  assert.equal(main.split("+rebirthPoints$(").length - 1, 5);
  assert.ok(!main.includes("bu(t.level,t.stats"));
});
