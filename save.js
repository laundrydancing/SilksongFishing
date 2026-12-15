"use strict";

// Only game data is kept here. All file decoding and counting run locally.
const FISH_BY_ID = new Map(FISH.map(fish => [fish.id, fish]));
const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);

// Hollow Knight Wiki, Reelbugs/Names in Other Languages, revision 203977.
// https://hollowknight.wiki/w/Reelbugs/Names_in_Other_Languages
const WIKI_CODES = {
  RB_SPINDLE: "spindlefin",
  RB_SEASLUG: "slig",
  RB_PRAWNBABY: "squibble",
  RB_FLIT: "flinnlin",
  RB_SEA_CRAB: "sea-criggle",
  RB_URCHIN: "salt-urchin",
  RB_CUCUMBER: "cuegong",
  RB_HERMITBASIC: "shell-hermit",
  RB_HERMITPOD: "pod-hermit",
  RB_HERMITPOINT: "cone-hermit",
  RB_RED_CRAB: "red-grendis",
  RB_BLUEPRAWN: "plasmified-squibble",
  RB_BLUETOCK: "watertokk",
  RB_DEEPJELLY: "plasmella",
  RB_SEAHORSE: "sorsha",
  RB_WORM: "lydra",
  RB_KELP_JELLY: "laoma",
  RB_JELLY: "sea-gel",
  RB_BLUEJELLY: "plasmified-gel",
  RB_DEEPWORM: "plasmamor",
  RB_JELLYGRAND: "grand-sea-gel",
  RB_DEEPFLY: "ladys-veil",
  RB_MOSS: "mosspuggle",
  RB_DRAGONFLY: "pendralin",
  RB_BONEWORM_TINY: "chask",
  RB_BONEBASIC: "marrowmunda",
  RB_BONEWORM: "borne",
  RB_ROCK: "chuttle",
  RB_ROCKGLOW: "gem-chuttle",
  RB_TARSLUG: "lavaslig",
  RB_BONEURCHIN: "skurklin",
  RB_SAIL: "salornia",
  RB_REDLEAF: "greyleaf",
  RB_GREYRAG: "raggle",
  RB_CHUNKY: "squarb",
  RB_WISPCROAK: "ooglig",
  RB_PONDSKATER: "pondpollo",
  RB_STICKINSECT: "splinterswim",
  RB_KITE: "mandara",
  RB_SERVITOR: "servitor-lis",
  RB_GOLDSPINDLE: "gildspindle",
  RB_ANGEL: "engel",
  RB_CAULDRONBUG: "smelg",
  RB_SHARDSWIMMER: "shardfin",
  RB_CORALNUT: "crust-urchin",
  RB_ICESHARD: "okara-kara",
  RB_ICEFLAKE: "mneminite",
  RB_ICEFLAKEGRAND: "mnemonodite",
  RB_SCUTTLER: "scutter",
  RB_MUCKLIP: "mucklip",
  RB_MOSQUITO: "squittle",
  RB_SWAMPWORM: "morg",
  RB_MUCKBABY: "scradlug",
  RB_GOLDSACK: "golsac",
  RB_MOSQUITO_SPIT: "spit-squittle",
  RB_GOURD: "gorrag",
  RB_REDWING: "whitewing",
  RB_WHITEFLIT: "fleur",
  RB_LONGKITE: "floonid",
  RB_CLOVERLEAF: "greenleaf",
};

// The save and the Wiki sometimes use different word order or suffixes.
const saveNames = {
  GRANDJELLY: "RB_JELLYGRAND",
  GRANDICEFLAKE: "RB_ICEFLAKEGRAND",
  MOSQUITOLARVA: "RB_MOSQUITO",
  MOSQUITOSPITLARVA: "RB_MOSQUITO_SPIT",
  PODHERMIT: "RB_HERMITPOD",
  HERMITCONE: "RB_HERMITPOINT",
  CONEHERMIT: "RB_HERMITPOINT"
};

function nameKey(text) {
  return text.toUpperCase().replace(/^RB_/, "").replace(/[_\s]/g, "");
}
const fishIds = new Map();
for (const [code, id] of Object.entries(WIKI_CODES)) fishIds.set(nameKey(code), id);
for (const [name, code] of Object.entries(saveNames)) fishIds.set(name, WIKI_CODES[code]);

// PC .dat stores one length-prefixed Base64 string after the 22-byte header.
function base64Bytes(text) {
  return Uint8Array.from(atob(text), ch => ch.charCodeAt(0));
}

const utf8 = new TextDecoder("utf-8", {fatal:true});
function readDat(bytes) {
  let cursor = 22;
  let length = 0;
  for (let factor = 1; factor <= 2 ** 28; factor *= 128) {
    if (cursor >= bytes.length) break;
    const octet = bytes[cursor++];
    length += (octet & 127) * factor;
    if (octet >= 128) continue;
    if (!length || cursor + length > bytes.length) break;
    const payload = base64Bytes(utf8.decode(bytes.subarray(cursor, cursor + length)));
    const key = new TextEncoder().encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
    const cipher = new aesjs.ModeOfOperation.ecb(key);
    const plain = aesjs.padding.pkcs7.strip(cipher.decrypt(payload));
    return JSON.parse(utf8.decode(plain));
  }
  throw new Error("存档长度无效。");
}

function readPlayer(bytes) {
  let node;
  try {
    node = bytes[0] === 0
      ? readDat(bytes)
      : JSON.parse(utf8.decode(bytes));
    // Restore points may contain another save or an exported JSON document.
    for (let depth = 0; depth < 6 && isRecord(node); depth++) {
      if (isRecord(node.playerData)) return node.playerData;
      if (node.saveGameData != null) {
        const nested = node.saveGameData;
        node = typeof nested === "string" ? JSON.parse(nested) : nested;
      } else if (typeof node.data === "string") {
        node = readDat(base64Bytes(node.data));
      } else break;
    }
  } catch {
    throw new Error("无法解码存档，请检查文件是否完整。");
  }
  throw new Error("未找到玩家数据，请选择丝之歌存档或还原点。");
}

// Produce a separate contribution for EVERY inventory row, including
// identical rows. The board contributes a flag, never a stack size.
function* fishingRows(player) {
  const board = player.ReelbugsDeposited?.savedData;
  const inventory = player.Collectables?.savedData;
  if (!Array.isArray(board) && !Array.isArray(inventory)) {
    throw new Error("存档中未找到展示板或背包数据。");
  }
  if (Array.isArray(board)) {
    for (const item of board) {
      if (typeof item?.Name === "string" && item.Data?.IsDeposited === true) {
        yield {name:item.Name, bag:0, deposited:true};
      }
    }
  }
  if (Array.isArray(inventory)) {
    for (const item of inventory) {
      if (typeof item?.Name !== "string" || !/^\s*(Reelbug[\s_]+|RB_)/i.test(item.Name)) continue;
      const bag = item.Data?.Amount;
      if (Number.isSafeInteger(bag) && bag > 0) {
        yield {name:item.Name, bag, deposited:false};
      }
    }
  }
}

function addCatch(tally, row) {
  tally.bag += row.bag;
  tally.deposited ||= row.deposited;
  if (!Number.isSafeInteger(tally.bag)) {
    throw new Error("背包数量超出有效范围，请检查存档。");
  }
}

function importEntries(player, corrections) {
  const totals = new Map();
  for (const row of fishingRows(player)) {
    const codename = row.name.trim().replace(/^Reelbug[\s_]+/i, "");
    const key = nameKey(codename);
    if (!key) continue;
    const corrected = Object.hasOwn(corrections, codename) ? corrections[codename] : null;
    const fishId = FISH_BY_ID.has(corrected) ? corrected : fishIds.get(key) ?? null;
    const group = fishId ?? "unknown:" + key;
    if (!totals.has(group)) totals.set(group, {fishId, codename, bag:0, deposited:false});
    addCatch(totals.get(group), row);
  }
  return [...totals.values()];
}

// Rebuild from the original amounts on every preview change. Two names
// assigned to one species contribute both bags but only one board flag.
function mapCatches(entries) {
  const totals = new Map();
  for (const entry of entries) {
    const id = entry.fishId;
    if (!FISH_BY_ID.has(id)) continue;
    if (!totals.has(id)) totals.set(id, {bag:0, deposited:false});
    addCatch(totals.get(id), entry);
  }
  const progress = {};
  for (const [id, {bag, deposited}] of totals) {
    progress[id] = {status:deposited ? "deposited" : "held", bag};
  }
  return progress;
}

function parseSaveBytes(bytes, fileName = "", corrections = {}) {
  const player = readPlayer(bytes);
  const entries = importEntries(player, corrections);
  const slot = /user([1-4])/i.exec(fileName)?.[1];
  const version = typeof player.version === "string" ? player.version : null;
  const warnings = [];
  if (!entries.length) {
    warnings.push(version?.startsWith("1.0")
      ? "存档版本早于悲恸之海，未找到钓鱼记录。"
      : "存档中没有已上交或随身携带的水生虫。");
  }
  return {
    slotLabel:slot ? "存档 " + slot + " (" + fileName + ")" : fileName,
    version,
    playHours:Number.isFinite(player.playTime) ? player.playTime / 3600 : null,
    completion:Number.isFinite(player.completionPercentage) ? player.completionPercentage : null,
    hasLavaLure:player.hasLavaLure === true,
    hasLifebloodLure:player.HasLocketLure === true,
    entries,
    heldCount:entries.reduce((sum, row) => sum + row.bag, 0),
    depositedCount:entries.filter(row => row.deposited).length,
    warnings
  };
}



