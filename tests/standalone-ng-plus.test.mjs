import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import * as ng from "../ro-survivors-frontend-2026-12-02/standalone-ng-plus.js";

const { NG_PLUS, ngLevel, ngUnlocked, ngStage, ngHp, ngDamage, ngExp, ngLoot, ngBest, ngReward, recordNgClear, bonusStatPoints, ngCardPower, ngCardId, ngCardBase, ngCardLevel, ngCardPlus, ngCardSuffix, cardFusion, fuseCard, registerNgCards } = ng;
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
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(ngCardPower), [1, 1.5, 1.65, 1.8, 1.95, 2.1]);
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

test("cards get stronger with every cycle, keep their drawbacks and stay out of card lists", () => {
  const bonus = (key, value) => ({ apply: (s, n) => { s[key] = (s[key] ?? 0) + value * n; }, text: n => String(value * n), group: { id: 1, value } });
  const cards = { 4047: { id: 4047, compound: "armor", bonuses: [bonus("flee", .12), bonus("regen", -.5)] } };
  registerNgCards(cards, [4047, 4047]);
  const flee = [1, 2, 3, 4, 5, 6].map(cycle => {
    const id = ngCardId(4047, cycle), stats = {};
    for (const b of cards[id].bonuses) b.apply(stats, 1);
    assert.equal(stats.regen, -.5);
    assert.equal(cards[id].compound, "armor");
    assert.deepEqual([ngCardBase(id), ngCardLevel(id)], [4047, cycle]);
    return +stats.flee.toFixed(3);
  });
  assert.deepEqual(flee, [.12, .18, .198, .216, .234, .252]);
  assert.deepEqual(Object.keys(cards), ["4047"]);
  // 分級前拿到的 ★ 沿用同一個 ID 與數值。
  assert.equal(ngCardId(4047, 2), 1004047);
  assert.equal(ngCardId(ngCardId(4047, 5), 3), ngCardId(4047, 3));
});

test("whole-number stats still grow every cycle and resistances stop at 100%", () => {
  const card = (id, apply, value) => ({ id, bonuses: [{ apply, text: String, group: { id: 1, value } }] });
  const cards = {
    1: card(1, (s, n) => { s.str += Math.round(2 * n); }, 2),
    2: card(2, (s, n) => { s.ext.silenceResist = (s.ext.silenceResist ?? 0) + .5 * n; }, .5),
  };
  registerNgCards(cards, [1, 2]);
  const at = (id, cycle) => {
    const stats = { str: 0, ext: {} };
    cards[ngCardId(id, cycle)].bonuses[0].apply(stats, 1);
    return id === 1 ? stats.str : stats.ext.silenceResist;
  };
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(n => at(1, n)), [2, 3, 4, 5, 6, 7]);
  assert.equal(at(2, 2), .75);
  assert.equal(at(2, 6), 1);
});

test("six copies fuse to +1, then six more per step up to +3, for 2x, 3x and 4x", () => {
  const make = (apply, value) => ({ apply, text: String, group: { id: 1, value } });
  const cards = { 7: { id: 7, bonuses: [make((s, n) => { s.dmg = (s.dmg ?? 0) + .1 * n; }, .1), make((s, n) => { s.str += Math.round(2 * n); }, 2), make((s, n) => { s.ext.mayaCounter = .1 * n; }, .1)] } };
  registerNgCards(cards, [7]);
  const read = id => { const s = { str: 0, ext: {} }; for (const b of cards[id].bonuses) b.apply(s, 1); return [s.dmg, s.str, s.ext.mayaCounter].map(n => +n.toFixed(3)); };
  assert.deepEqual([0, 1, 2, 3].map(p => read(ngCardId(7, 1, p))), [[.1, 2, .1], [.2, 4, .2], [.3, 6, .3], [.4, 8, .4]]);
  assert.deepEqual([0, 1, 2, 3].map(p => read(ngCardId(7, 6, p))), [[.21, 7, .21], [.42, 14, .42], [.63, 21, .5], [.84, 28, .5]]);

  const star = ngCardId(7, 3), owned = { 7: 9, [star]: 19 };
  let id = star;
  for (const plus of [1, 2, 3]) {
    id = fuseCard(cards, owned, id);
    assert.deepEqual([ngCardBase(id), ngCardLevel(id), ngCardPlus(id)], [7, 3, plus]);
    assert.deepEqual(owned, { 7: 9, [star]: 19 - 6 * plus, [id]: 1 });
  }
  assert.equal(ngCardSuffix(id), " ★3 +3");
  assert.equal(ngCardSuffix(ngCardId(7, 1, 1)), " +1");
  assert.equal(ngCardSuffix(7), "");
  assert.equal(cardFusion(cards, owned, id), null);

  // 不足 6 張、星數不同或沒有該卡時不動庫存。
  const few = { [star]: 5, [ngCardId(7, 4)]: 6 };
  assert.equal(fuseCard(cards, few, star), null);
  assert.equal(fuseCard(cards, few, ngCardId(7, 4, 1)), null);
  assert.deepEqual(few, { [star]: 5, [ngCardId(7, 4)]: 6 });
  const exact = { 7: 6 };
  assert.equal(fuseCard(cards, exact, 7), ngCardId(7, 1, 1));
  assert.deepEqual(exact, { [ngCardId(7, 1, 1)]: 1 });
  assert.equal(cardFusion({ 8: { id: 8, bonuses: [] } }, { 8: 9 }, 8), null);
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

test("a revive card revives once per star, and every fusion adds two revives and max HP", () => {
  const maxHp = value => ({ apply: (s, n) => { s.maxHpPct += value * n; }, text: String });
  const cards = { 4144: { id: 4144, bonuses: [{ apply: (s, n) => { s.revives += Math.round(n); }, text: String, group: { id: 1, value: 1 } }] } };
  registerNgCards(cards, [4144], maxHp);
  const read = (cycle, plus) => {
    const s = { revives: 0, maxHpPct: 0 };
    for (const b of cards[ngCardId(4144, cycle, plus)].bonuses) b.apply(s, 1);
    return [s.revives, Math.round(s.maxHpPct * 100)];
  };
  for (const cycle of [1, 2, 3, 4, 5, 6]) for (const plus of [0, 1, 2, 3]) {
    assert.deepEqual(read(cycle, plus), [cycle + plus * 2, plus * 10]);
  }
  // 不設上限：兩張 ★6 +3 直接相加。
  const both = { revives: 0, maxHpPct: 0 };
  for (let i = 0; i < 2; i++) for (const b of cards[ngCardId(4144, 6, 3)].bonuses) b.apply(both, 1);
  assert.deepEqual([both.revives, Math.round(both.maxHpPct * 100)], [24, 60]);
});
