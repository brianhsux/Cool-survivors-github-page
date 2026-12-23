import { PYRAMID_MONSTERS, PYRAMID_NAMES_ZH, PYRAMID_GEAR_SOURCES } from "../standalone-pyramid.js";
import { ORC_VILLAGE_MONSTERS, ORC_VILLAGE_NAMES_ZH, ORC_VILLAGE_GEAR_SOURCES } from "../standalone-orc-village.js";
import { LABYRINTH_MONSTERS, LABYRINTH_NAMES_ZH, LABYRINTH_GEAR_SOURCES } from "../standalone-labyrinth.js";
import {
  GEFFEN_DUNGEON_MONSTERS, GEFFEN_DUNGEON_NAMES_ZH, GEFFEN_DUNGEON_GEAR_SOURCES, GEFFEN_DUNGEON_GEAR_DROPS, GEFFEN_DUNGEON_GEAR_EXTRAS,
} from "../standalone-geffen-dungeon.js";
import { ANT_HELL_MONSTERS, ANT_HELL_TEXT } from "../standalone-ant-hell.js";
import { XMAS_MONSTERS, XMAS_TRANSLATIONS, XMAS_GEAR_DROPS } from "../standalone-xmas.js";
import {
  SHADOW_PRONTERA_MONSTERS, SHADOW_PRONTERA_TRANSLATIONS, SHADOW_PRONTERA_GEAR_DROPS,
} from "../standalone-shadow-prontera.js";
import { QUEEN_NEST_MONSTERS, QUEEN_NEST_TRANSLATIONS, QUEEN_NEST_GEAR_DROPS } from "../standalone-queen-nest.js";
import { DOJO_MONSTERS, DOJO_TRANSLATIONS, DOJO_GEAR_DROPS } from "../standalone-dojo.js";
import { CHAPTER_MONSTERS, CHAPTER_TRANSLATIONS, CHAPTER_GEAR_DROPS } from "../standalone-chapters.js";
import { NG_RULES_TRANSLATIONS } from "../standalone-ng-rules.js";

export const builtins = [
  {
    id: "pyramid", apiVersion: 1, monsters: PYRAMID_MONSTERS,
    translations: { "zh-TW": PYRAMID_NAMES_ZH }, gearSources: PYRAMID_GEAR_SOURCES,
  },
  {
    id: "orc-village", apiVersion: 1, monsters: ORC_VILLAGE_MONSTERS,
    translations: { "zh-TW": ORC_VILLAGE_NAMES_ZH }, gearSources: ORC_VILLAGE_GEAR_SOURCES,
  },
  {
    id: "labyrinth", apiVersion: 1, monsters: LABYRINTH_MONSTERS,
    translations: { "zh-TW": LABYRINTH_NAMES_ZH }, gearSources: LABYRINTH_GEAR_SOURCES,
  },
  {
    id: "geffen-dungeon", apiVersion: 1, requires: ["labyrinth"],
    monsters: GEFFEN_DUNGEON_MONSTERS, translations: { "zh-TW": GEFFEN_DUNGEON_NAMES_ZH },
    gearSources: GEFFEN_DUNGEON_GEAR_SOURCES, gearDrops: GEFFEN_DUNGEON_GEAR_DROPS,
    gearExtras: GEFFEN_DUNGEON_GEAR_EXTRAS,
  },
  { id: "ant-hell", apiVersion: 1, monsters: ANT_HELL_MONSTERS, translations: ANT_HELL_TEXT },
  // Snow Festival (Lutie Field): monsters, their tier 4 (Biolab) gear drops, texts and zh-TW names.
  { id: "snow-festival", apiVersion: 1, monsters: XMAS_MONSTERS, translations: XMAS_TRANSLATIONS, gearDrops: XMAS_GEAR_DROPS },
  // 轉生關卡：暗影普隆德拉原野。
  { id: "shadow-prontera", apiVersion: 1, monsters: SHADOW_PRONTERA_MONSTERS, translations: SHADOW_PRONTERA_TRANSLATIONS, gearDrops: SHADOW_PRONTERA_GEAR_DROPS },
  // 轉生關卡：蟻后巢穴。
  { id: "queen-nest", apiVersion: 1, monsters: QUEEN_NEST_MONSTERS, translations: QUEEN_NEST_TRANSLATIONS, gearDrops: QUEEN_NEST_GEAR_DROPS },
  // 轉生關卡：武陵道院。
  { id: "wuling-dojo", apiVersion: 1, monsters: DOJO_MONSTERS, translations: DOJO_TRANSLATIONS, gearDrops: DOJO_GEAR_DROPS },
  // 第 3～5 章的新關卡，與第 2～6 週目的規則文字。
  { id: "chapters", apiVersion: 1, monsters: CHAPTER_MONSTERS, translations: CHAPTER_TRANSLATIONS, gearDrops: CHAPTER_GEAR_DROPS },
  { id: "cycle-rules", apiVersion: 1, monsters: [], translations: NG_RULES_TRANSLATIONS },
];
