import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  DOJO_ID as ID, DOJO_STAGE as stage, DOJO_ENTRY as entry, DOJO_MONSTERS as monsters, DOJO_INK,
  DOJO_PRIZE_CARD, DOJO_TRAITS as traits, DOJO_GEAR_DROPS as drops, DOJO_TRANSLATIONS as text,
} from "../ro-survivors-frontend-2026-12-02/standalone-dojo.js";
import { QUEEN_NEST_STAGE as nest } from "../ro-survivors-frontend-2026-12-02/standalone-queen-nest.js";
import { stageRebirthOk } from "../ro-survivors-frontend-2026-12-02/standalone-shadow-prontera.js";
import { PARTY_STAGES } from "../ro-survivors-frontend-2026-12-02/standalone-party-protocol.js";

const root = new URL("../ro-survivors-frontend-2026-12-02/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("assets/manifest.json", root)));
const main = readFileSync(new URL("build/main-B5fPZH1M.js", root), "utf8");
const cards = readFileSync(new URL("build/soul_linker-JI7_ZzFw.js", root), "utf8");
const byId = new Map(monsters.map(mob => [mob.id, mob]));

test("the dojo opens after three rebirths and the queen's lair", () => {
  assert.equal(stageRebirthOk({ rebirths: 2 }, entry), false);
  assert.equal(stageRebirthOk({ rebirths: 3 }, entry), true);
  assert.ok(main.includes("{...DOJO_ENTRY,after:QUEEN_NEST_ID,...sn(DOJO_ID)}];"));
  assert.ok(existsSync(new URL(`assets/stages/${ID}.jpg`, root)));
  assert.ok(!PARTY_STAGES.includes(ID));
});

test("waves, bosses and difficulty follow the queen's lair", () => {
  assert.deepEqual(stage.bosses.map(({ t, id }) => [t, byId.get(id).boss]), [[180, "mini"], [360, "mini"], [540, "mvp"]]);
  for (const { pool } of stage.waves) for (const id of pool) assert.ok(byId.has(id) && !byId.get(id).boss, id);
  assert.ok(stage.waves.every((wave, i) => wave.from === (stage.waves[i - 1]?.to ?? 0)));
  assert.equal(stage.waves.at(-1).to, stage.runLength);
  assert.ok(Math.abs(stage.mobCurve.mult / nest.mobCurve.mult - 1.12) < 1e-9);
});

test("every monster has art, traits, a Chinese name, and drops unless it is painted", () => {
  assert.ok(manifest.bgm[stage.bgm]);
  for (const mob of monsters) {
    assert.ok(manifest.sprites[mob.sprite], mob.id);
    assert.equal(traits[mob.id]?.length, 3, mob.id);
    assert.equal(!!drops[mob.id]?.length, !DOJO_INK.includes(mob.id), mob.id);
    assert.ok(text["zh-TW"][mob.name], mob.name);
    for (const id of mob.summons ?? []) assert.ok(byId.has(id), id);
    if (mob.boss) assert.ok(main.includes(`Ec.${mob.id}=`) && main.includes(`QF.${mob.id}=`), mob.id);
  }
});

test("the sage paints the dojo's own snakes and the festival keeps its own", () => {
  assert.ok(main.includes('XO(3,220,"dojo_ink_snake")') && main.includes('ZO(2,"dojo_ink_serpent")'));
  assert.ok(main.includes('function XO(a,e,snake="ink_snake")') && main.includes('function ZO(a,serpent="ink_serpent")'));
  assert.ok(main.includes('K("Pintura viviente",16,800,XO(3,220))') && main.includes('name:"Obra maestra",run:ZO(2)'));
});

test("the start and MVP cells are on walkable ground", () => {
  const file = manifest.maps[stage.map];
  const map = JSON.parse(readFileSync(new URL("assets/" + file, root)));
  const walk = readFileSync(new URL("assets/" + file.replace("map.json", map.collision.file), root));
  for (const [x, y] of [stage.start, stage.mvpAt]) assert.ok(walk[y * map.collision.w + x]);
});

test("the sage's card is only a cycle prize, and the dojo's bosses stay out of the arena", () => {
  assert.equal(byId.get("dojo_snake_lord").prizeCard, DOJO_PRIZE_CARD);
  assert.ok(cards.includes(`de(${DOJO_PRIZE_CARD},"dark_snake_lord"`));
  assert.ok(cards.indexOf("Ub=[") < cards.indexOf("u1[DOJO_ID]="));
});
