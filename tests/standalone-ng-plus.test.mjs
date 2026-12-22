import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import * as ng from "../ro-survivors-frontend-2026-12-02/standalone-ng-plus.js";

const { NG_PLUS, ngLevel, ngUnlocked, ngStage, ngHp, ngDamage, ngExp, ngLoot, ngBest, ngReward, recordNgClear, bonusStatPoints, ngCardChance, ngCardId, ngCardBase, registerNgCards } = ng;
const main = readFileSync(new URL("../ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js", import.meta.url), "utf8");
const stage = { id: "geffen", map: "geffen_field", tier: 3 };

test("six cycles, each opened by clearing the one before it, whatever the rebirths", () => {
  assert.equal(NG_PLUS.max, 6);
  const hero = {};
  assert.equal(ngUnlocked(hero, "geffen", false), 1);
  for (let next = 2; next <= 6; next++) {
    assert.equal(ngUnlocked(hero, "geffen", true), next);
    assert.ok(recordNgClear(hero, stage, next));
  }
  assert.equal(ngUnlocked(hero, "geffen", true), 6);
  assert.equal(ngUnlocked(hero, "pyramid", true), 2);
  assert.equal(ngUnlocked({ rebirths: 20 }, "geffen", false), 1);
});

test("cycle 1 is the original stage; bad values and easy mode fall back to it", () => {
  for (const value of [undefined, 0, 1, -3, 2.5, NaN, "x"]) assert.equal(ngLevel({ ng: value }), 1);
  assert.equal(ngLevel({ ng: 99 }), 6);
  assert.equal(ngLevel({ ng: 5, easy: 1 }), 1);
  for (const f of [ngHp, ngDamage, ngExp, ngLoot]) assert.equal(f({}), 1);
  assert.deepEqual([ngHp, ngDamage, ngExp, ngLoot].map(f => +f({ ng: 6 }).toFixed(2)), [2, 1.4, 2.5, 1.75]);
  assert.deepEqual([1, 2, 6].map(n => ngCardChance({ ng: n })), [0, .2, 1]);
});

test("each cycle pays once per stage and cannot be skipped", () => {
  const hero = { rebirths: 5 };
  assert.equal(recordNgClear(hero, stage, 1), null);
  assert.equal(recordNgClear(hero, stage, 3), null);
  assert.equal(hero.ngClears, undefined);
  assert.deepEqual(recordNgClear(hero, stage, 2), { ng: 2, statPoints: 2, kafra: 600, card: false });
  assert.equal(recordNgClear(hero, stage, 2), null);
  assert.deepEqual(recordNgClear(hero, stage, 3), { ng: 3, statPoints: 2, kafra: 900, card: true });
  assert.equal(ngBest(hero, "geffen"), 3);
  assert.equal(ngBest(hero, "constructor"), 1);
  assert.equal(bonusStatPoints(hero), 5 * 75 + 4);
});

test("upgraded cards have 1.5x effects, keep their drawbacks and stay out of card lists", () => {
  const bonus = (key, value) => ({ apply: (s, n) => { s[key] = (s[key] ?? 0) + value * n; }, text: n => String(value * n), group: { id: 1, value } });
  const cards = { 4047: { id: 4047, compound: "armor", bonuses: [bonus("flee", .12), bonus("regen", -.5)] } };
  registerNgCards(cards, [4047, 4047]);
  const up = cards[ngCardId(4047)], stats = {};
  for (const b of up.bonuses) b.apply(stats, 1);
  assert.ok(Math.abs(stats.flee - .18) < 1e-9);
  assert.equal(stats.regen, -.5);
  assert.equal(up.compound, "armor");
  assert.deepEqual(Object.keys(cards), ["4047"]);
  assert.equal(ngCardBase(ngCardId(4047)), 4047);
  assert.equal(ngCardBase(4047), 4047);
});

test("season, story and missing stages have no cycles", () => {
  assert.equal(ngStage(stage), true);
  for (const other of [undefined, {}, { ...stage, season: true }, { ...stage, storyOnly: true }]) {
    assert.equal(ngStage(other), false);
    assert.equal(recordNgClear({}, other, 5), null);
  }
});

test("the saved difficulty keeps the cycle only for solo runs", () => {
  const from = main.indexOf("function Sn("), to = main.indexOf("const hn=78", from);
  const Sn = vm.runInNewContext(`${main.slice(from, to)};Sn`, { Fi: [], RT: () => 1, $c: {}, hh: [1], Br: [], ngLevel$: ngLevel });
  assert.equal(Sn({ ng: 4 }, true).ng, 4);
  assert.equal("ng" in Sn({ ng: 4 }, false), false);
  assert.equal("ng" in Sn({ ng: 4, easy: 1 }, true), false);
  assert.equal("ng" in Sn({}, true), false);
});
