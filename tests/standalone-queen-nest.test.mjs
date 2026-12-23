import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  QUEEN_NEST_ID as ID, QUEEN_NEST_STAGE as stage, QUEEN_NEST_ENTRY as entry, QUEEN_NEST_MONSTERS as monsters,
  QUEEN_NEST_PRIZE_CARD, QUEEN_NEST_TRAITS as traits, QUEEN_NEST_GEAR_DROPS as drops, QUEEN_NEST_TRANSLATIONS as text,
} from "../ro-survivors-frontend-2026-12-02/standalone-queen-nest.js";
import { SHADOW_PRONTERA_STAGE as shadow, stageRebirthOk } from "../ro-survivors-frontend-2026-12-02/standalone-shadow-prontera.js";
import { PARTY_STAGES } from "../ro-survivors-frontend-2026-12-02/standalone-party-protocol.js";

const root = new URL("../ro-survivors-frontend-2026-12-02/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("assets/manifest.json", root)));
const main = readFileSync(new URL("build/main-B5fPZH1M.js", root), "utf8");
const byId = new Map(monsters.map(mob => [mob.id, mob]));

test("the lair opens after two rebirths and the shadow fields", () => {
  assert.equal(stageRebirthOk({ rebirths: 1 }, entry), false);
  assert.equal(stageRebirthOk({ rebirths: 2 }, entry), true);
  assert.ok(main.includes("{...QUEEN_NEST_ENTRY,after:SHADOW_PRONTERA_ID,...sn(QUEEN_NEST_ID)},"));
  assert.ok(!PARTY_STAGES.includes(ID));
});

test("waves, bosses and difficulty follow the shadow fields", () => {
  assert.deepEqual(stage.bosses.map(({ t, id }) => [t, byId.get(id).boss]), [[180, "mini"], [360, "mini"], [540, "mvp"]]);
  for (const { pool } of stage.waves) for (const id of pool) assert.ok(byId.has(id) && !byId.get(id).boss, id);
  assert.ok(stage.waves.every((wave, i) => wave.from === (stage.waves[i - 1]?.to ?? 0)));
  assert.equal(stage.waves.at(-1).to, stage.runLength);
  assert.ok(Math.abs(stage.mobCurve.mult / shadow.mobCurve.mult - 1.12) < 1e-9);
});

test("every monster has art, traits, a Chinese name, and drops unless it is an egg", () => {
  assert.ok(manifest.bgm[stage.bgm]);
  for (const mob of monsters) {
    assert.ok(manifest.sprites[mob.sprite], mob.id);
    assert.equal(traits[mob.id]?.length, 3, mob.id);
    assert.equal(!!drops[mob.id]?.length, mob.id !== "nest_egg", mob.id);
    assert.ok(text["zh-TW"][mob.name], mob.name);
    for (const id of mob.summons ?? []) assert.ok(byId.has(id), id);
    if (mob.phaseSprite) assert.ok(manifest.sprites[mob.phaseSprite]);
    if (mob.boss) assert.ok(main.includes(`Ec.${mob.id}=[`), mob.id);
  }
});

test("the start and MVP cells are on walkable ground", () => {
  const file = manifest.maps[stage.map];
  const map = JSON.parse(readFileSync(new URL("assets/" + file, root)));
  const walk = readFileSync(new URL("assets/" + file.replace("map.json", map.collision.file), root));
  for (const [x, y] of [stage.start, stage.mvpAt]) assert.ok(walk[y * map.collision.w + x]);
});

test("the queen's card is only a cycle prize, and the lair's bosses stay out of the arena", () => {
  const cards = readFileSync(new URL("build/soul_linker-JI7_ZzFw.js", root), "utf8");
  assert.equal(byId.get("nest_maya").prizeCard, QUEEN_NEST_PRIZE_CARD);
  assert.ok(cards.includes(`de(${QUEEN_NEST_PRIZE_CARD}, "maya"`));
  assert.ok(cards.includes("registerNgCards(Df,[...Object.values(Dr),QUEEN_NEST_PRIZE_CARD],Cs)"));
  // 競技場的王名單在登記轉生關卡之前就已算好。
  assert.ok(cards.indexOf("Ub=[") < cards.indexOf("u1[QUEEN_NEST_ID]="));
  assert.ok(cards.indexOf("Ub=[") < cards.indexOf("u1[SHADOW_PRONTERA_ID]="));
});
