// 第 3～5 章：新關卡、章節徽章、章節套卡與章末關卡的進場條件。
// 關卡全部由下方的 SPECS 產生；地圖、圖集與音樂都沿用遊戲原有的素材。
import { NG_PLUS, ngBest, ngCardBase, ngStage } from "./standalone-ng-plus.js";
import { DOJO_ID } from "./standalone-dojo.js";
import { BIOLAB_ID } from "./standalone-biolab.js";

const arrow = { range: 380, cd: 2.8, warn: 0, windup: .3, radius: 0, fx: "fx_arrow", arrow: 560 };
const fire = { range: 330, cd: 3.6, warn: 1.4, windup: .3, radius: 48, fx: "fx_firepillar" };
const water = { range: 360, cd: 3, warn: 1.3, windup: .12, radius: 48, fx: "fx_hydra_atk" };

// 怪物列：[id, 沿用的原版怪, 英文名, 中文名, 種族, 屬性, 體型, 速度, 半徑, 其他]
// 六隻一般怪由弱到強；第五隻負責遠程。頭目依序為小頭目……MVP。
const SPECS = [
  {
    id: "abyss_temple", key: "abyss", step: 1, rebirth: 4, tier: 4, gs: 635,
    name: ["Sunken Temple", "海底神殿"], place: ["Depths off Byalan", "拜揚島外海深處"],
    map: "byalan_field", bgm: "byalan", mood: "abyss", start: [140, 140], mvpAt: [140, 116], hazard: "tide",
    mobs: [
      ["phen", "phen", "Temple Phen", "神殿劍魚", "fish", "water", "medium", 134, 16],
      ["marse", "marse", "Temple Marse", "神殿烏賊", "fish", "water", "small", 112, 14],
      ["obeaune", "obeaune", "Temple Obeaune", "神殿人魚", "fish", "water", "medium", 116, 16],
      ["sword_fish", "sword_fish", "Temple Swordfish", "神殿異變魚", "fish", "water", "large", 124, 17],
      ["anemone", "penomena", "Temple Anemone", "神殿海葵", "fish", "water", "medium", 50, 16, { ranged: water }],
      ["merman", "merman", "Temple Guard", "神殿衛兵", "demihuman", "water", "medium", 112, 17],
    ],
    adds: [["tentacle", "kraken_leg", "Abyssal Tentacle", "深淵觸手", "fish", "water", "medium", 0, 22, { ranged: water }]],
    bosses: [
      ["strouf", "strouf", "Temple Keeper Strouf", "神殿守護者海神", "fish", "water", "large", 98, 28, { scale: 1.6, tune: { hp: .9, damage: .9 }, swap: { phen: "abyss_phen" } }],
      ["dramoh", "king_dramoh", "Armored King Dramoh", "鐵甲大腳龍蝦", "fish", "water", "large", 92, 32, { scale: 1.5, swap: { vadon: "abyss_merman" } }],
      ["kraken", "kraken", "Abyssal Kraken", "深淵海魔", "fish", "water", "large", 58, 48, { scale: 1.75, swap: { kraken_leg: "abyss_tentacle" } }],
    ],
  },
  {
    id: "goblin_war", key: "war", step: 2, rebirth: 5, tier: 4, gs: 640, finale: true,
    name: ["Goblin Battlefield", "哥布林戰場"], place: ["West of Geffen", "吉芬西方荒野"],
    map: "goblin_camp", bgm: "geffen", mood: "dusk", start: [136, 144], mvpAt: [136, 116], hazard: "rocks",
    mobs: [
      ["steam", "goblin_steam", "Battlefield Steam Goblin", "戰場蒸汽哥布靈", "demihuman", "wind", "medium", 136, 18],
      ["dagger", "goblin_1", "Battlefield Goblin Scout", "戰場哥布靈斥候", "demihuman", "wind", "medium", 122, 17],
      ["axe", "kobold", "Battlefield Kobold", "戰場犬妖", "demihuman", "poison", "medium", 116, 17],
      ["mace", "goblin_4", "Battlefield Goblin Raider", "戰場哥布靈突擊兵", "demihuman", "earth", "medium", 118, 17],
      ["archer", "kobold_archer", "Battlefield Kobold Archer", "戰場弓箭犬妖", "demihuman", "earth", "small", 60, 16, { ranged: arrow }],
      ["guard", "goblin_5", "Battlefield Goblin Guard", "戰場哥布靈親衛", "demihuman", "poison", "medium", 110, 18],
    ],
    adds: [["bowman", "goblin_archer", "Battlefield Goblin Archer", "戰場哥布靈弓箭手", "demihuman", "poison", "small", 60, 16, { ranged: arrow }]],
    bosses: [
      ["captain", "goblin_leader", "Goblin War Captain", "哥布靈戰隊長", "demihuman", "wind", "medium", 118, 29, { scale: 1.7, tune: { hp: .8, damage: .75 }, swap: { goblin_1: "war_dagger" } }],
      ["chief", "kobold_leader", "Kobold War Chief", "狗頭人首領", "demihuman", "poison", "medium", 112, 40, { tune: { hp: .85, damage: .8 }, scale: 1.6, swap: { kobold: "war_axe" } }],
      ["king", "goblin_king", "Goblin Warlord", "征戰哥布靈王", "demihuman", "neutral", "medium", 114, 46, { scale: 1.65, swap: { goblin_archer: "war_bowman" } }],
    ],
  },
  {
    id: "moon_maple", key: "moon", step: 3, rebirth: 6, tier: 4, gs: 640,
    name: ["Moonlit Maple Grove", "月夜楓林"], place: ["Behind Payon", "斐揚後山"],
    map: "payon_field", bgm: "payon", mood: "moon", start: [140, 144], mvpAt: [140, 116], hazard: "foxfire",
    mobs: [
      ["horong", "horong", "Grove Horong", "楓林鬼火", "formless", "fire", "small", 142, 13],
      ["nine_tail", "nine_tail", "Grove Nine Tail", "楓林九尾狐", "brute", "fire", "medium", 132, 18],
      ["munak", "munak", "Grove Munak", "楓林殭屍", "undead", "undead", "medium", 104, 16],
      ["bon_gun", "bon_gun", "Grove Bon Gun", "楓林妖道", "undead", "undead", "medium", 120, 16],
      ["archer", "skel_archer", "Grove Skeleton Archer", "楓林邪骸弓箭手", "undead", "undead", "medium", 60, 16, { ranged: arrow }],
      ["sohee", "sohee", "Grove Sohee", "楓林鬼女", "demon", "water", "medium", 114, 17],
    ],
    adds: [["bell_cat", "cat_o_nine_tail", "Bell Keeper Cat", "守鐘月夜貓", "demon", "fire", "medium", 122, 26, { scale: 1.35, boss: "mini" }]],
    bosses: [
      ["cat", "cat_o_nine_tail", "Crimson Cat o' Nine Tails", "緋紅狂暴月夜貓", "demon", "fire", "medium", 124, 30, { scale: 1.6, tune: { hp: .9, damage: .85 }, swap: { nine_tail: "moon_nine_tail" } }],
      ["hyegun", "hyegun", "Ancient Hyegun", "千年妖君", "undead", "undead", "medium", 112, 30, { tune: { hp: .85, damage: .8 }, scale: 1.6, swap: { bon_gun: "moon_bon_gun" } }],
      ["flower", "moonlight", "Full Moon Flower", "滿月月夜貓", "demon", "fire", "medium", 116, 44, { scale: 1.65, swap: { nine_tail: "moon_nine_tail" } }],
    ],
  },
  {
    id: "ghost_ship", key: "ship", step: 4, rebirth: 7, tier: 4, gs: 645,
    name: ["Ghost Ship", "幽靈船"], place: ["Fog off Alberta", "艾爾貝塔外海迷霧"],
    map: "sunken_deck", bgm: "sunken", mood: "gloom", start: [96, 100], mvpAt: [96, 72], hazard: "tide",
    mobs: [
      ["bat", "drainliar", "Ghost Ship Drainliar", "幽靈船紅蝙蝠", "brute", "shadow", "small", 136, 14],
      ["pirate", "pirate_skel", "Ghost Ship Pirate", "幽靈船海盜", "undead", "undead", "small", 114, 16],
      ["whisper", "whisper", "Ghost Ship Whisper", "幽靈船白幽靈", "demon", "ghost", "small", 122, 15],
      ["sailor", "skeleton", "Ghost Ship Sailor", "幽靈船水手", "undead", "undead", "medium", 116, 16],
      ["gunner", "skel_archer", "Ghost Ship Gunner", "幽靈船射手", "undead", "undead", "medium", 60, 16, { ranged: arrow }],
      ["marine", "skel_soldier", "Ghost Ship Marine", "幽靈船戰兵", "undead", "undead", "medium", 114, 17],
    ],
    bosses: [
      ["ghostring", "ghostring", "Drowned Ghostring", "溺水幽靈波利", "demon", "ghost", "medium", 104, 30, { scale: 2 }],
      ["mate", "skeleton_general", "Ghost Ship First Mate", "幽靈船大副", "undead", "undead", "medium", 110, 30, { scale: 1.6, swap: { skel_soldier: "ship_marine", skel_archer: "ship_gunner" } }],
      ["drake", "drake", "Undying Captain Drake", "不死船長德瑞克", "undead", "undead", "medium", 110, 45, { scale: 1.65, swap: { pirate_skel: "ship_pirate" } }],
    ],
  },
  {
    id: "pharaoh_crypt", key: "crypt", step: 5, rebirth: 8, tier: 4, gs: 650,
    name: ["Pharaoh's Secret Chamber", "法老密室"], place: ["Under the Pyramid", "金字塔地底"],
    map: "pyramid", bgm: "sewer", mood: "gloom", start: [102, 163], mvpAt: [102, 118], hazard: "poison",
    mobs: [
      ["matyr", "matyr", "Crypt Matyr", "密室黑狐", "brute", "shadow", "medium", 134, 15],
      ["mimic", "mimic", "Crypt Mimic", "密室寶箱怪", "formless", "neutral", "medium", 126, 17],
      ["mummy", "mummy", "Crypt Mummy", "密室木乃伊", "undead", "undead", "medium", 92, 18],
      ["isis", "isis", "Crypt Isis", "密室蛇女", "demon", "shadow", "large", 112, 18],
      ["archer", "skel_archer", "Crypt Archer", "密室弓箭手", "undead", "undead", "medium", 60, 16, { ranged: arrow }],
      ["priest", "ancient_mummy", "Crypt Priest", "密室祭司", "undead", "undead", "medium", 104, 18],
    ],
    bosses: [
      ["serpent", "isis", "Serpent Consort", "蛇后", "demon", "shadow", "large", 116, 32, { tune: { hp: .85, damage: .85 }, scale: 1.8, skills: "serpent" }],
      ["hierophant", "ancient_mummy", "High Priest of the Dead", "死者大祭司", "undead", "undead", "medium", 100, 32, { scale: 1.8, skills: "hierophant" }],
      ["osiris", "osiris", "Osiris Reborn", "重生的俄賽里斯", "undead", "undead", "medium", 104, 45, { scale: 1.65, swap: { zombie: "crypt_mummy" } }],
    ],
  },
  {
    id: "glast_graveyard", key: "grave", step: 6, rebirth: 9, tier: 4, gs: 655,
    name: ["Old Castle Graveyard", "古城墓園"], place: ["Behind Glast Heim", "克雷斯特漢姆後方"],
    map: "gl_chyard", bgm: "glast", mood: "void", start: [150, 238], mvpAt: [150, 214], hazard: "poison",
    mobs: [
      ["marionette", "marionette", "Graveyard Marionette", "墓園傀儡娃娃", "demon", "ghost", "small", 130, 15],
      ["zombie", "zombie", "Graveyard Zombie", "墓園腐屍", "undead", "undead", "medium", 100, 17],
      ["ghoul", "ghoul", "Graveyard Ghoul", "墓園食屍鬼", "undead", "undead", "medium", 108, 18],
      ["wraith", "wraith", "Graveyard Wraith", "墓園惡靈", "undead", "undead", "large", 122, 18],
      ["archer", "skel_archer", "Graveyard Archer", "墓園弓箭手", "undead", "undead", "medium", 60, 16, { ranged: arrow }],
      ["khalitzburg", "khalitzburg", "Graveyard Khalitzburg", "墓園卡利茲堡", "undead", "undead", "large", 110, 19],
    ],
    bosses: [
      ["nightmare", "nightmare_lord", "Gravekeeper Nightmare", "守墓夢魘", "demon", "ghost", "large", 118, 33, { tune: { hp: .8, damage: .7 }, scale: 1.45 }],
      ["knight", "abysmal_knight", "Fallen Abysmal Knight", "殞落深淵騎士", "undead", "undead", "large", 112, 33, { scale: 1.2, swap: { khalitzburg: "grave_khalitzburg" } }],
      ["lord", "dark_lord", "Dark Lord Awakened", "覺醒的黑暗之王", "demon", "undead", "large", 106, 44, { scale: 1.15, swap: { wraith: "grave_wraith", khalitzburg: "grave_khalitzburg" } }],
    ],
  },
  {
    id: "fallen_prontera", key: "fallen", step: 7, rebirth: 10, tier: 4, gs: 660, finale: true,
    name: ["Fallen Prontera", "淪陷的普隆德拉"], place: ["Prontera", "普隆德拉"],
    map: "prontera", bgm: "prontera", mood: "blood", start: [156, 166], mvpAt: [156, 142], hazard: "meteor",
    mobs: [
      ["fly", "hunter_fly", "Siege Hunter Fly", "攻城赤蒼蠅", "insect", "wind", "small", 144, 13],
      ["deviruchi", "deviruchi", "Siege Deviruchi", "攻城小惡魔", "demon", "shadow", "small", 134, 15],
      ["mantis", "killer_mantis", "Siege Mantis", "攻城狂暴螳螂", "insect", "earth", "medium", 118, 18],
      ["jr", "baphomet_jr", "Siege Baphomet Jr.", "攻城小巴風特", "demon", "shadow", "small", 122, 18],
      ["archer", "orc_archer", "Siege Orc Archer", "攻城獸人弓箭手", "demihuman", "earth", "medium", 60, 16, { ranged: arrow }],
      ["orc", "orc_warrior", "Siege Orc Warrior", "攻城獸人戰士", "demihuman", "earth", "medium", 112, 20],
    ],
    bosses: [
      ["devil", "mighty_deviruchi", "Siege Deviruchi Commander", "攻城小惡魔統帥", "demon", "shadow", "medium", 110, 30, { scale: 1.8, tune: { hp: .8, damage: .75 }, swap: { deviruchi: "fallen_deviruchi" } }],
      ["hero", "orc_hero", "Orc Hero of the Siege", "攻城獸人英雄", "demihuman", "earth", "large", 102, 42, { scale: 1.55, swap: { orc_warrior: "fallen_orc" } }],
      ["baphomet", "baphomet", "Baphomet, City Breaker", "滅城巴風特", "demon", "shadow", "large", 106, 43, { scale: 1.65, swap: { baphomet_jr: "fallen_jr" } }],
    ],
  },
  {
    id: "sealed_lab", key: "sealed", step: 8, rebirth: 12, tier: 5, gs: 660,
    name: ["Sealed Laboratory", "封鎖實驗室"], place: ["Below Lighthalzen", "里希塔樂鎮地底"],
    map: "lhz_dun01_arena", bgm: "biolab_b1", mood: null, start: [64, 68], hazard: "poison",
    mobs: [
      ["thief", "whikebain", "Sealed Whikebain", "封鎖闇●盜賊", "demihuman", "poison", "medium", 146, 15],
      ["acolyte", "erend", "Sealed Erend", "封鎖闇●服事", "demihuman", "holy", "medium", 122, 16],
      ["merchant", "armaia", "Sealed Armaia", "封鎖闇●商人", "demihuman", "earth", "medium", 116, 18],
      ["mage", "rawrel", "Sealed Rawrel", "封鎖闇●魔法師", "demihuman", "ghost", "medium", 106, 16, { ranged: fire }],
      ["archer", "kavac", "Sealed Kavac", "封鎖闇●弓箭手", "demihuman", "wind", "medium", 100, 16, { ranged: arrow }],
      ["swordsman", "ygnizem", "Sealed Ygnizem", "封鎖闇●劍士", "demihuman", "fire", "medium", 116, 18],
    ],
    // 六位二轉依序登場，每位的血量是一般小頭目的六成。
    times: [90, 180, 270, 360, 450, 560], bossHp: .6, prize: 4318,
    bosses: [
      ["assassin", "lab_assassin", "Sealed Dark Assassin", "封鎖闇●刺客", "demihuman", "poison", "medium", 150, 25, { scale: 1.5, bossMelee: { reach: 40, interval: 1.4, multiplier: .3, impact: .375 } }],
      ["hunter", "lab_hunter", "Sealed Dark Hunter", "封鎖闇●獵人", "demihuman", "wind", "medium", 126, 26, { scale: 1.5, ranged: { ...arrow, minRange: 0, range: 450, cd: 2.6, arrow: 620 } }],
      ["blacksmith", "lab_blacksmith", "Sealed Dark Blacksmith", "封鎖闇●鐵匠", "demihuman", "earth", "medium", 108, 28, { scale: 1.5, bossMelee: { reach: 40, interval: 1.4, multiplier: .3, impact: .375 } }],
      ["priest", "lab_priest", "Sealed Dark Priest", "封鎖闇●祭司", "demihuman", "holy", "medium", 106, 25, { scale: 1.5, labHealTarget: true, ranged: { minRange: 0, range: 360, cd: 3, warn: 0, windup: .3, radius: 0, fx: "fx_magicbullet", arrow: 460 } }],
      ["wizard", "lab_wizard", "Sealed Dark Wizard", "封鎖闇●巫師", "demihuman", "ghost", "medium", 104, 25, { scale: 1.5, ranged: { minRange: 0, range: 420, cd: 2.9, warn: 0, windup: .3, radius: 0, fx: "fx_fireball", arrow: 440 } }],
      ["knight", "lab_knight", "Sealed Dark Knight Commander", "封鎖闇●騎士長", "demihuman", "fire", "medium", 114, 30, { scale: 1.7, labHealTarget: true, bossMelee: { reach: 40, interval: 1.4, multiplier: .3, impact: 4 / 9 } }],
    ],
  },
  {
    id: "end_of_time", key: "eot", step: 9, rebirth: 14, tier: 5, gs: 680,
    name: ["The End of Time", "時之盡頭"], place: ["Aldebaran, below the dial", "艾爾帕蘭鐘塔底層"],
    map: "c_tower2", bgm: "clock_tower", mood: "void", start: [107, 68], mvpAt: [72, 34], hazard: "gears",
    mobs: [
      ["book", "rideword", "Timeless Rideword", "時盡飛行魔書", "formless", "neutral", "small", 142, 15],
      ["punk", "punk", "Timeless Punk", "時盡朽魔", "plant", "wind", "small", 132, 14],
      ["alarm", "alarm", "Timeless Alarm", "時盡鐘怪", "formless", "neutral", "medium", 118, 18],
      ["elder", "elder", "Timeless Elder", "時盡邪靈魔導士", "demihuman", "neutral", "large", 110, 18],
      ["cruiser", "cruiser", "Timeless Cruiser", "時盡玩具士兵", "formless", "neutral", "small", 58, 18, { ranged: arrow }],
      ["clock", "clock", "Timeless Clock", "時盡古鐘魔", "formless", "earth", "medium", 108, 20],
    ],
    bosses: [
      ["pendulum", "angry_clock", "Broken Pendulum", "崩壞古鐘魔", "formless", "neutral", "large", 112, 33, { scale: 1.5 }],
      ["warden", "c_tower_manager", "Last Tower Warden", "末代鐘塔守護者", "formless", "neutral", "large", 112, 32, { scale: 1.4, swap: { alarm: "eot_alarm" } }],
      ["holder", "timeholder", "Timeholder of the End", "終末時間支配者", "demihuman", "neutral", "large", 114, 42, { scale: 1.15 }],
    ],
  },
  {
    id: "eternal_ice", key: "frost", step: 10, rebirth: 16, tier: 5, gs: 695,
    name: ["Everfrost Plains", "永凍冰原"], place: ["North of Lutie", "姜餅城以北"],
    map: "xmas_fild01", bgm: "xmas", mood: null, start: [103, 169], mvpAt: [134, 96], hazard: "ice", eventCards: true, prize: 4324,
    mobs: [
      ["pup", "garm_baby", "Everfrost Garm Baby", "永凍卡崙寶寶", "brute", "water", "medium", 138, 17],
      ["marin", "marin", "Everfrost Marin", "永凍冰波利", "plant", "water", "medium", 128, 15],
      ["cookie", "cookie", "Everfrost Cookie", "永凍綠餅人", "demihuman", "neutral", "small", 122, 16],
      ["ginger", "cookie_xmas", "Everfrost Gingerbread", "永凍甜餅人", "demihuman", "holy", "small", 126, 16],
      ["cruiser", "cruiser", "Everfrost Cruiser", "永凍玩具士兵", "formless", "neutral", "small", 58, 18, { ranged: arrow }],
      ["box", "mystcase", "Everfrost Mystcase", "永凍邪惡禮盒", "formless", "neutral", "medium", 108, 18],
    ],
    adds: [["cub", "garm_pup", "Frost Fang Cub", "霜牙幼狼", "brute", "water", "medium", 160, 16, { scale: 1.5, fuse: { secs: 7, m: 2.2, mult: .95, touch: true }, noGear: true }]],
    bosses: [
      ["titan", "ice_titan", "Everfrost Titan", "永凍冰巨人", "formless", "water", "large", 60, 45, { scale: 2, skills: "titan" }],
      ["snowier", "snowier", "Everfrost Snowier", "永凍雪獸", "formless", "water", "large", 136, 36, { tune: { hp: .85, damage: .8 }, scale: 2 }],
      ["garm", "garm", "Garm of the Eternal Winter", "永冬卡崙", "brute", "water", "large", 114, 48, { scale: 1.7, skills: "garm" }],
    ],
  },
  {
    id: "demon_front", key: "front", step: 11, rebirth: 18, tier: 5, gs: 710,
    name: ["Demon Frontline", "魔王前線"], place: ["Ruins outside Geffen", "吉芬城外廢墟"],
    map: "geffen_field", bgm: "geffen_dungeon", mood: "blood", start: [136, 144], mvpAt: [136, 116], hazard: "meteor",
    mobs: [
      ["nightmare", "nightmare", "Frontline Nightmare", "前線夢魘", "demon", "ghost", "large", 136, 20],
      ["imp", "deviruchi", "Frontline Deviruchi", "前線小惡魔", "demon", "shadow", "small", 132, 15],
      ["soldier", "skel_soldier", "Frontline Skeleton Soldier", "前線邪骸士兵", "undead", "undead", "medium", 114, 17],
      ["wraith", "wraith", "Frontline Wraith", "前線惡靈", "undead", "undead", "large", 122, 18],
      ["archer", "skel_archer", "Frontline Skeleton Archer", "前線邪骸弓箭手", "undead", "undead", "medium", 60, 16, { ranged: arrow }],
      ["squire", "khalitzburg", "Frontline Khalitzburg", "前線卡利茲堡", "undead", "undead", "large", 112, 19],
    ],
    bosses: [
      ["steed", "nightmare_lord", "Frontline Dread Steed", "前線夢魘領主", "demon", "ghost", "large", 122, 33, { tune: { hp: .95, damage: .9 }, scale: 1.5 }],
      ["general", "skeleton_general", "Frontline Bone General", "前線邪骸將軍", "undead", "undead", "medium", 114, 31, { scale: 1.7, swap: { skel_soldier: "front_soldier", skel_archer: "front_archer" } }],
      ["commander", "abysmal_knight", "Commander of the Death Knights", "死靈騎士團長", "undead", "undead", "large", 116, 40, { scale: 1.5, swap: { khalitzburg: "front_squire" }, skills: "commander" }],
    ],
  },
  {
    id: "demon_palace", key: "palace", step: 12, rebirth: 20, tier: 5, gs: 720, finale: true,
    name: ["Demon King's Palace", "魔王殿"], place: ["Beyond the frontline", "前線的盡頭"],
    map: "endless", bgm: "endless", mood: "void", start: [80, 88], mvpAt: [80, 64], hazard: "meteor",
    mobs: [
      ["nightmare", "nightmare", "Palace Nightmare", "魔王殿夢魘", "demon", "ghost", "large", 138, 20],
      ["imp", "deviruchi", "Palace Deviruchi", "魔王殿小惡魔", "demon", "shadow", "small", 134, 15],
      ["jr", "baphomet_jr", "Palace Baphomet Jr.", "魔王殿小巴風特", "demon", "shadow", "small", 124, 18],
      ["wraith", "wraith", "Palace Wraith", "魔王殿惡靈", "undead", "undead", "large", 124, 18],
      ["mage", "rawrel", "Palace Rawrel", "魔王殿魔法師", "demihuman", "ghost", "medium", 106, 16, { ranged: fire }],
      ["guard", "khalitzburg", "Palace Khalitzburg", "魔王殿卡利茲堡", "undead", "undead", "large", 114, 19],
    ],
    // 連戰：前幾章的 MVP 依序回來，最後才是魔王。
    times: [80, 160, 250, 340, 440, 560], bossHp: 1,
    bosses: [
      ["drake", "drake", "Phantom of Drake", "德瑞克的幻影", "undead", "undead", "medium", 110, 42, { scale: 1.5, swap: { pirate_skel: "palace_wraith" } }],
      ["osiris", "osiris", "Phantom of Osiris", "俄賽里斯的幻影", "undead", "undead", "medium", 104, 42, { scale: 1.5, swap: { zombie: "palace_wraith" } }],
      ["lord", "dark_lord", "Phantom of the Dark Lord", "黑暗之王的幻影", "demon", "undead", "large", 106, 42, { swap: { wraith: "palace_wraith", khalitzburg: "palace_guard" } }],
      ["baphomet", "baphomet", "Phantom of Baphomet", "巴風特的幻影", "demon", "shadow", "large", 106, 42, { scale: 1.5, swap: { baphomet_jr: "palace_jr" } }],
      ["holder", "timeholder", "Phantom of the Timeholder", "時間支配者的幻影", "demihuman", "neutral", "large", 114, 42],
      ["king", "doppelganger", "Doppelganger, the Final Shadow", "終焉魔王．死靈", "demon", "shadow", "medium", 122, 38, { scale: 1.9, tune: { hp: 1.5, damage: 1.15 }, skills: "king", bossMelee: { reach: 40, interval: 1.4, multiplier: .3, impact: .3 } }],
    ],
  },
];

// 以武陵道院（step 0）為底，每一關乘上的倍率。達標角色的 HP 與輸出成長不快，
// 倍率再高，剛達標時就會卡在第一隻小頭目。頭目另外打折，讓每章開頭接得上前一章。
const GROWTH = { mobHp: 1.07, mobDamage: 1.03, exp: 1.06, bossHp: 1.05, bossDamage: 1.025 };
const BOSS_BASE = { hp: .85, damage: .9 };
// 開場的小頭目在第 3 分鐘出場，角色才 30 級左右，要比後面的頭目弱。招式特別密的再用 tune 個別調低。
const OPENING = { hp: .7, damage: .7 };
const MOB_HP = [3500, 3700, 4100, 4400, 4000, 5100], MOB_DMG = [46, 46, 48, 51, 49, 54], MOB_EXP = [24, 24, 25, 27, 27, 28];
const grow = (value, rate, step) => value * rate ** step;
const round = (value, unit) => Math.round(value / unit) * unit;
const levelAt = (step, add) => Math.round(82 + 1.5 * step) - 4 + add;

const GEAR = [
  [[2418, 20], [2679, 10]], [[2507, 20], [2678, 10]], [[2353, 20], [2614, 10]],
  [[2515, 20], [2678, 10]], [[2419, 20], [2614, 10]], [[2367, 20], [2679, 10]],
];
const MINI_GEAR = [[[1528, 150], [1557, 100], [1648, 100]], [[1813, 150], [1377, 100], [1166, 100]], [[1254, 150], [1722, 100], [2507, 100]]];
const MVP_GEAR = [[2986, 250], [2615, 200], [2509, 200], [2234, 200], [1254, 150], [1722, 150]];
// 原版怪物的 ID 與圖集不同名時的對照。
const SPRITES = { goblin_steam: "steam_goblin", goblin_1: "goblin", garm_pup: "garm_baby", nightmare_lord: "nightmare", mighty_deviruchi: "deviruchi", angry_clock: "clock" };
const drops = rows => rows.map(([id, rate]) => ({ id, rate }));

export const CHAPTER_MONSTERS = [], CHAPTER_TRAITS = {}, CHAPTER_GEAR_DROPS = {}, CHAPTER_STAGES = {};
export const CHAPTER_ENTRIES = [], CHAPTER_TRANSLATIONS = { "zh-TW": {} };
// 頭目招式的來源：main 依此複製原版招式，並把召喚的怪換成本關的怪。
export const CHAPTER_BOSSES = [];
// 卡片沿用原版怪物的掉落；活動限定的卡只當週目首通獎勵。
export const CHAPTER_CARD_SOURCES = {};
export const CHAPTER_HAZARDS = {};
const zh = CHAPTER_TRANSLATIONS["zh-TW"];

let after = DOJO_ID, gate = DOJO_ID;
for (const spec of SPECS) {
  const { key, step, bosses } = spec, ids = spec.mobs.map(([id]) => `${key}_${id}`);
  const add = ([id, like, en, name, race, element, size, speed, radius, extra = {}], stats) => {
    const { swap, skills, noGear, tune, ...fields } = extra, monster = `${key}_${id}`;
    CHAPTER_MONSTERS.push({ id: monster, name: en, like, sprite: SPRITES[like] ?? like, speed, radius, scale: 1.1, ...stats, ...fields });
    CHAPTER_TRAITS[monster] = [race, element, size];
    zh[en] = name;
    if (!spec.eventCards && !stats.boss) CHAPTER_CARD_SOURCES[monster] = like;
    return { monster, swap, skills, noGear };
  };
  const mobStats = i => ({
    level: levelAt(step, Math.floor(i * .6)), hp: round(grow(MOB_HP[i], GROWTH.mobHp, step), 50),
    damage: Math.round(grow(MOB_DMG[i], GROWTH.mobDamage, step)), exp: Math.round(grow(MOB_EXP[i], GROWTH.exp, step)),
  });
  spec.mobs.forEach((row, i) => { CHAPTER_GEAR_DROPS[add(row, mobStats(i)).monster] = drops(GEAR[i]); });
  for (const row of spec.adds ?? []) {
    const { monster, noGear } = add(row, mobStats(3));
    if (!noGear) CHAPTER_GEAR_DROPS[monster] = drops(GEAR[3]);
    if (row[9]?.boss) CHAPTER_BOSSES.push({ id: monster, like: row[1], swap: { nine_tail: `${key}_nine_tail` } });
  }
  bosses.forEach((row, i) => {
    const mvp = i === bosses.length - 1, late = i > 0, tune = row[9]?.tune ?? {}, opening = i === 0 ? OPENING : { hp: 1, damage: 1 };
    const { monster, swap, skills } = add(row, {
      boss: mvp ? "mvp" : "mini", level: levelAt(step, mvp ? 4 : late ? 3 : 2),
      hp: round(grow((mvp ? 8.5e6 : (late ? 3.6e6 : 3e6) * (spec.bossHp ?? 1)) * BOSS_BASE.hp * opening.hp * (tune.hp ?? 1), GROWTH.bossHp, step), 10000),
      damage: Math.round(grow((mvp ? 184 : late ? 150 : 142) * BOSS_BASE.damage * opening.damage * (tune.damage ?? 1), GROWTH.bossDamage, step)),
      exp: round(grow(mvp ? 6200 : late ? 2300 : 1950, GROWTH.exp, step), 10), ...mvp ? { lootRolls: 2 } : {},
      ...mvp && spec.prize ? { prizeCard: spec.prize } : {},
    });
    const def = CHAPTER_MONSTERS.at(-1);
    // summons 只用來預先載入圖集。
    if (swap) def.summons = Object.values(swap);
    CHAPTER_BOSSES.push({ id: monster, like: row[1], swap: swap ?? {}, skills });
    CHAPTER_GEAR_DROPS[monster] = drops(mvp ? MVP_GEAR : MINI_GEAR[i % MINI_GEAR.length]);
    if (!spec.eventCards && !(mvp && spec.prize)) CHAPTER_CARD_SOURCES[monster] = row[1];
  });
  const pool = (...list) => list.map(i => ids[i]), times = spec.times ?? [180, 360, 540];
  CHAPTER_STAGES[spec.id] = {
    map: spec.map, bgm: spec.bgm, ...spec.mood ? { mood: spec.mood } : {}, mapLabel: spec.name[0],
    start: spec.start, ...spec.mvpAt ? { mvpAt: spec.mvpAt } : {},
    runLength: 720, mvpTime: 180, jobCap: 100, jobExp: 4, mobExp: 3.7,
    waves: [
      { from: 0, to: 90, pool: pool(0, 1), perSecond: 1.4, maxAlive: 65 },
      { from: 90, to: 180, pool: pool(0, 1, 2), perSecond: 2.1, maxAlive: 100 },
      { from: 180, to: 360, pool: pool(1, 2, 3, 4), perSecond: 2.8, maxAlive: 140 },
      { from: 360, to: 540, pool: pool(2, 3, 4, 5), perSecond: 3.6, maxAlive: 190 },
      { from: 540, to: 720, pool: pool(3, 5, 1, 0), perSecond: 4.2, maxAlive: 220 },
    ],
    bosses: bosses.map(([id], i) => ({ t: times[i], id: `${key}_${id}` })),
    // mult 同時管血量與傷害，hpMult 補上血量多出來的部分。
    mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 * 1.12 ** 10 * GROWTH.mobDamage ** step, hpMult: 1.1 * (GROWTH.mobHp / GROWTH.mobDamage) ** step },
    ramp: { hp: .104, damage: .3, gems: .25, full: 450, early: { hp: .24, until: 60 } },
    climb: 2.059, hpClimb: 2.091, mobHp: .791, mobAtk: .857, mobDmg: .75, gemExp: 1.38,
  };
  CHAPTER_ENTRIES.push(Object.freeze({
    id: spec.id, name: spec.name[0], place: spec.place[0], levels: `${levelAt(step, 0)}–${levelAt(step, 4)}`,
    tier: spec.tier, gsMin: spec.gs, rebirthMin: spec.rebirth, after, needs: gate, ...spec.finale ? { finale: true } : {},
  }));
  CHAPTER_HAZARDS[spec.id] = spec.hazard;
  zh[spec.name[0]] = spec.name[1];
  zh[spec.place[0]] ??= spec.place[1];
  after = spec.id;
  // 章末關卡是額外挑戰：下一章只要求打完它的前一關。
  if (!spec.finale) gate = spec.id;
}
// 「普隆德拉」等共用詞已由原版翻譯。
delete zh.Prontera;
Object.assign(zh, {
  "Coiling Strike": "蛇尾纏擊", "Venom Rain": "毒液雨", "Serpent's Lunge": "蛇襲",
  "Funeral Curse": "葬儀詛咒", "Shroud Wave": "裹屍布波動", "Rise, embalmed ones!": "起來吧，木乃伊！",
  "Frozen Stomp": "冰凍踐踏", "Frost Breath": "寒霜吐息", "Eternal Winter": "永恆寒冬", "The pack is here": "狼群來襲",
  "Death Knights, charge!": "死靈騎士團，衝鋒！", "Legion's March": "軍團行進", "Abyssal Verdict": "深淵裁決",
  "Shadow Legion": "暗影軍團", "Severing Shadows": "斷影連斬", "Curtain Call": "終焉之幕", "Sealed Moon Bell": "滿月封印之鐘",
});

export const chapterEntry = id => CHAPTER_ENTRIES.find(entry => entry.id === id);

// 章節分頁：以每章最後一關為界，隊伍篩選掉部分關卡時邊界不變。
export const CHAPTER_ENDS = Object.freeze(["goblin_throne", BIOLAB_ID, "goblin_war", "fallen_prontera"]);
export const chapterIndex = (order, id) => {
  let chapter = 0;
  for (const stage of order) {
    if (stage === id) return chapter;
    if (stage === CHAPTER_ENDS[chapter]) chapter++;
  }
  return -1;
};

const pct = value => `${Number((value * 100).toFixed(1))}%`;
// 徽章每級的加成，與同章頭目卡 2 張／3 張的套卡效果。
export const CHAPTERS = Object.freeze([
  {
    name: ["Setting Out", "冒險啟程"],
    badge: { value: .03, text: v => [`+${pct(v)} EXP`, `經驗 +${pct(v)}`], apply: (s, v) => { s.expMult += v; } },
    set: { values: [.05, .12], text: v => [`+${pct(v)} EXP`, `經驗 +${pct(v)}`], apply: (s, v) => { s.expMult += v; } },
  },
  {
    name: ["Ancient Ruins", "古城迷蹤"],
    badge: { value: .02, text: v => [`+${pct(v)} discovery`, `掉寶品質 +${pct(v)}`], apply: (s, v) => { s.discovery += v; } },
    set: { values: [.03, .06], text: v => [`+${pct(v)} crit chance`, `爆擊率 +${pct(v)}`], apply: (s, v) => { s.critChance += v; } },
  },
  {
    name: ["Road of Rebirth", "轉生之路"],
    badge: { value: .04, text: v => [`+${pct(v)} pickup radius`, `撿取範圍 +${pct(v)}`], apply: (s, v) => { s.pickupRadius *= 1 + v; } },
    set: { values: [.05, .12], text: v => [`+${pct(v)} max HP`, `最大 HP +${pct(v)}`], apply: (s, v) => { s.maxHpPct += v; } },
  },
  {
    name: ["Land of the Dead", "亡者國度"],
    badge: { value: .015, text: v => [`+${pct(v)} max HP`, `最大 HP +${pct(v)}`], apply: (s, v) => { s.maxHpPct += v; } },
    set: { values: [.03, .06], text: v => [`+${pct(v)} damage reduction`, `受到傷害 -${pct(v)}`], apply: (s, v) => { s.damageReduction += v; } },
  },
  {
    name: ["The End", "終焉"],
    badge: { value: .015, text: v => [`+${pct(v)} damage`, `傷害 +${pct(v)}`], apply: (s, v) => { s.damageMult += v; } },
    set: { values: [.06, .15], text: v => [`+${pct(v)} damage`, `傷害 +${pct(v)}`], apply: (s, v) => { s.damageMult += v; } },
  },
]);

// 每關的最高通關週目；沒打贏過是 0。ngBest 對沒打過的關卡也回傳 1，所以要另外看擊敗紀錄。
export const clearedCycle = (character, stage) =>
  (character?.mvpsDefeated ?? []).includes(stage.mvp.id) ? ngBest(character, stage.id) : 0;

// 整章都通關第 N 週目，徽章就是 N 級。由紀錄推算，不另外存檔。
export function badgeLevel(character, stages) {
  const list = stages.filter(ngStage);
  return list.length ? Math.min(...list.map(stage => clearedCycle(character, stage))) : 0;
}

export function chapterProgress(character, stages) {
  const list = stages.filter(ngStage), level = badgeLevel(character, stages);
  const next = level < NG_PLUS.max ? level + 1 : null;
  return { level, next, done: list.filter(stage => clearedCycle(character, stage) >= (next ?? level)).length, total: list.length };
}

// 章末關卡：同章其他關卡都通關第 3 週目才開放。
export const FINALE_CYCLE = 3;
export function finaleGate(character, stage, stages) {
  if (!stage.finale) return { ok: true, done: 0, total: 0 };
  const others = stages.filter(entry => entry.id !== stage.id && ngStage(entry));
  const done = others.filter(entry => clearedCycle(character, entry) >= FINALE_CYCLE).length;
  return { ok: done === others.length, done, total: others.length };
}

// 身上不同的同章頭目卡（不分星數與合成等級）。
export function cardSetCount(worn, chapterCards) {
  const bases = new Set(worn.filter(Boolean).map(ngCardBase));
  return chapterCards.filter(id => bases.has(id)).length;
}
export const cardSetValue = (chapter, count) => CHAPTERS[chapter].set.values[Math.min(count, 3) - 2] ?? 0;
