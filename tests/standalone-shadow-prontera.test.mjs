import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  SHADOW_PRONTERA_ID as ID, SHADOW_PRONTERA_STAGE as stage, SHADOW_PRONTERA_ENTRY as entry, SHADOW_PRONTERA_MONSTERS as monsters,
  SHADOW_PRONTERA_TRAITS as traits, SHADOW_PRONTERA_GEAR_DROPS as drops, SHADOW_PRONTERA_TRANSLATIONS as text, stageRebirthOk,
} from "../ro-survivors-frontend-2026-12-02/standalone-shadow-prontera.js";
import { PARTY_STAGES } from "../ro-survivors-frontend-2026-12-02/standalone-party-protocol.js";

const root = new URL("../ro-survivors-frontend-2026-12-02/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("assets/manifest.json", root)));
const main = readFileSync(new URL("build/main-B5fPZH1M.js", root), "utf8");
const byId = new Map(monsters.map(mob => [mob.id, mob]));

test("the stage opens after one rebirth", () => {
  assert.equal(entry.rebirthMin, 1);
  assert.equal(stageRebirthOk({}, entry), false);
  assert.equal(stageRebirthOk({ rebirths: 1 }, entry), true);
  assert.equal(stageRebirthOk({}, {}), true);
  assert.match(main, /unlocked:r&&l&&c&&rebirthOk/);
});

test("it is solo only, because other servers do not know the stage", () => assert.ok(!PARTY_STAGES.includes(ID)));

test("three kings arrive together before a single MVP", () => {
  const bosses = stage.bosses.map(({ t, id }) => [t, byId.get(id).boss]);
  assert.deepEqual(bosses, [[240, "mini"], [240, "mini"], [240, "mini"], [540, "mvp"]]);
  for (const { pool } of stage.waves) for (const id of pool) assert.ok(byId.has(id) && !byId.get(id).boss, id);
  assert.ok(stage.waves.every((wave, i) => wave.from === (stage.waves[i - 1]?.to ?? 0)));
  assert.equal(stage.waves.at(-1).to, stage.runLength);
});

test("every monster has art, traits, drops and a Chinese name", () => {
  assert.ok(manifest.bgm[stage.bgm]);
  for (const mob of monsters) {
    assert.ok(manifest.sprites[mob.sprite], mob.id);
    assert.equal(traits[mob.id]?.length, 3, mob.id);
    assert.ok(drops[mob.id]?.length, mob.id);
    assert.ok(text["zh-TW"][mob.name], mob.name);
  }
});

test("the start and MVP cells are on walkable ground", () => {
  const file = manifest.maps[stage.map];
  const map = JSON.parse(readFileSync(new URL("assets/" + file, root)));
  const walk = readFileSync(new URL("assets/" + file.replace("map.json", map.collision.file), root));
  for (const [x, y] of [stage.start, stage.mvpAt]) assert.ok(walk[y * map.collision.w + x]);
});
