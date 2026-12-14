// Adapted from omarbhl/sea-of-sorrow-fishing, js/app.js and js/data.js.
// PC save reader only. Does not persist or write any part of the original save.
const isRecord = x => x !== null && typeof x === "object" && !Array.isArray(x);
const FISH_BY_ID = new Map(FISH.map(f => [f.id, f]));
const CODENAME_MAP = {
  "Spindle": ["spindlefin", "confident"], "Sea Slug": ["slig", "confident"],
  "Prawn Baby": ["squibble", "confident"], "Flit": ["flinnlin", "confident"],
  "Sea Crab": ["sea-criggle", "confident"], "Urchin": ["salt-urchin", "confident"],
  "Cucumber": ["cuegong", "confident"],
  "Hermit Basic": ["shell-hermit", "probable"],
  "Hermit Pod": ["pod-hermit", "uncertain"], "Pod Hermit": ["pod-hermit", "uncertain"],
  "Hermit Point": ["cone-hermit", "confident"],
  "Hermit Cone": ["cone-hermit", "uncertain"], "Cone Hermit": ["cone-hermit", "uncertain"],
  "Red Crab": ["red-grendis", "confident"],
  "Blue Prawn": ["plasmified-squibble", "confident"],
  "Blue Tock": ["watertokk", "confident"], "Deep Jelly": ["plasmella", "confident"],
  "Seahorse": ["sorsha", "confident"], "Worm": ["lydra", "confident"],
  "Kelp Jelly": ["laoma", "confident"], "Jelly": ["sea-gel", "confident"],
  "Blue Jelly": ["plasmified-gel", "confident"], "Deep Worm": ["plasmamor", "confident"],
  "Grand Jelly": ["grand-sea-gel", "confident"], "Deep Fly": ["ladys-veil", "confident"],
  "Moss": ["mosspuggle", "confident"], "Dragonfly": ["pendralin", "confident"],
  "Bone Worm Tiny": ["chask", "confident"], "Bone Basic": ["marrowmunda", "confident"],
  "Bone Worm": ["borne", "confident"], "Rock": ["chuttle", "confident"],
  "Rock Glow": ["gem-chuttle", "confident"], "Tar Slug": ["lavaslig", "confident"],
  "Bone Urchin": ["skurklin", "confident"], "Sail": ["salornia", "probable"],
  "Redleaf": ["greyleaf", "confident"], "Greyrag": ["raggle", "confident"],
  "Chunky": ["squarb", "probable"], "Wispcroak": ["ooglig", "confident"],
  "Pondskater": ["pondpollo", "confident"], "Stick Insect": ["splinterswim", "confident"],
  "Kite": ["mandara", "confident"], "Servitor": ["servitor-lis", "confident"],
  "Gold Spindle": ["gildspindle", "confident"], "Angel": ["engel", "probable"],
  "Cauldron Bug": ["smelg", "confident"], "Shardswimmer": ["shardfin", "confident"],
  "Coralnut": ["crust-urchin", "confident"], "Iceshard": ["okara-kara", "confident"],
  "Iceflake": ["mneminite", "confident"], "Grand Iceflake": ["mnemonodite", "confident"],
  "Scuttler": ["scutter", "confident"], "Mucklip": ["mucklip", "confident"],
  "Mosquito Larva": ["squittle", "confident"], "Swamp Worm": ["morg", "confident"],
  "Muckbaby": ["scradlug", "confident"], "Goldsack": ["golsac", "confident"],
  "Mosquito Spit Larva": ["spit-squittle", "confident"], "Gourd": ["gorrag", "confident"],
  "Redwing": ["whitewing", "confident"], "White Flit": ["fleur", "confident"],
  "Long Kite": ["floonid", "confident"], "Cloverleaf": ["greenleaf", "probable"],
};

const AES = (() => {
  const exp = new Uint8Array(512), log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = x; log[x] = i;
    x ^= (x << 1) ^ (x & 0x80 ? 0x1b : 0); x &= 0xff;
    // multiply by generator 3
    const x2 = ((exp[i] << 1) ^ (exp[i] & 0x80 ? 0x1b : 0)) & 0xff;
    x = x2 ^ exp[i];
  }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
  const mul = (a, b) => (a && b ? exp[log[a] + log[b]] : 0);
  const sbox = new Uint8Array(256), invSbox = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const inv = i === 0 ? 0 : exp[255 - log[i]];
    let s = inv;
    for (let r = 1; r <= 4; r++) s ^= ((inv << r) | (inv >> (8 - r))) & 0xff;
    s = (s ^ 0x63) & 0xff;
    sbox[i] = s; invSbox[s] = i;
  }
  const rcon = [1, 2, 4, 8, 16, 32, 64];
  function expandKey(key) {
    const w = new Uint8Array(240);
    w.set(key);
    for (let i = 8; i < 60; i++) {
      let t = [w[(i - 1) * 4], w[(i - 1) * 4 + 1], w[(i - 1) * 4 + 2], w[(i - 1) * 4 + 3]];
      if (i % 8 === 0) {
        t = [sbox[t[1]] ^ rcon[i / 8 - 1], sbox[t[2]], sbox[t[3]], sbox[t[0]]];
      } else if (i % 8 === 4) {
        t = t.map((b) => sbox[b]);
      }
      for (let j = 0; j < 4; j++) w[i * 4 + j] = w[(i - 8) * 4 + j] ^ t[j];
    }
    return w;
  }
  function decryptBlock(block, w) {
    const s = new Uint8Array(block);
    const addRound = (round) => {
      for (let i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
    };
    addRound(14);
    for (let round = 13; round >= 1; round--) {
      // InvShiftRows + InvSubBytes
      const t = new Uint8Array(s);
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 4; c++)
          s[c * 4 + r] = invSbox[t[((c - r + 4) % 4) * 4 + r]];
      addRound(round);
      // InvMixColumns
      for (let c = 0; c < 4; c++) {
        const a = s.slice(c * 4, c * 4 + 4);
        s[c * 4]     = mul(a[0], 14) ^ mul(a[1], 11) ^ mul(a[2], 13) ^ mul(a[3], 9);
        s[c * 4 + 1] = mul(a[0], 9)  ^ mul(a[1], 14) ^ mul(a[2], 11) ^ mul(a[3], 13);
        s[c * 4 + 2] = mul(a[0], 13) ^ mul(a[1], 9)  ^ mul(a[2], 14) ^ mul(a[3], 11);
        s[c * 4 + 3] = mul(a[0], 11) ^ mul(a[1], 13) ^ mul(a[2], 9)  ^ mul(a[3], 14);
      }
    }
    const t = new Uint8Array(s);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++)
        s[c * 4 + r] = invSbox[t[((c - r + 4) % 4) * 4 + r]];
    addRound(0);
    return s;
  }
  return {
    decryptEcb(data, keyBytes) {
      if (data.length % 16 !== 0) throw new Error("bad length");
      const w = expandKey(keyBytes);
      const out = new Uint8Array(data.length);
      for (let i = 0; i < data.length; i += 16) {
        out.set(decryptBlock(data.slice(i, i + 16), w), i);
      }
      const pad = out[out.length - 1];
      if (pad < 1 || pad > 16 || !out.slice(-pad).every((byte) => byte === pad)) throw new Error("bad padding");
      return out.slice(0, out.length - pad);
    },
  };
})();

/* ---------- Save import ----------
   PC save: 22-byte header, 7-bit length, base64 of AES-256-ECB JSON.
   Fishing state uses internal codenames in ReelbugsDeposited (delivered
   to Scratch) and Collectables Reelbug entries with Amount > 0 (in bag).
   Everything happens in this browser. Nothing is uploaded. */
const SAVE_KEY = "UKu52ePUBwetZ9wNX88o54dnfKRu0T1l";

function decryptDat(bytes) {
  let pos = 22, length = 0, shift = 0;
  for (;;) {
    if (pos >= bytes.length) throw new Error("short");
    const b = bytes[pos++];
    length |= (b & 0x7f) << shift; shift += 7;
    if ((b & 0x80) === 0) break;
    if (shift > 35) throw new Error("header");
  }
  const b64 = new TextDecoder("ascii").decode(bytes.slice(pos, pos + length));
  const encrypted = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const key = new TextEncoder().encode(SAVE_KEY);
  const plain = AES.decryptEcb(encrypted, key);
  return JSON.parse(new TextDecoder("utf-8").decode(plain));
}
function unwrapToPlayerData(root) {
  let current = root;
  for (let depth = 0; depth < 5; depth++) {
    if (!current || typeof current !== "object" || Array.isArray(current)) break;
    if (isRecord(current.playerData)) return current.playerData;
    if (typeof current.data === "string") {
      current = decryptDat(Uint8Array.from(atob(current.data), (c) => c.charCodeAt(0)));
      continue;
    }
    if (current.saveGameData !== undefined) {
      current = typeof current.saveGameData === "string"
        ? JSON.parse(current.saveGameData) : current.saveGameData;
      continue;
    }
    break;
  }
  throw new Error("缺少 playerData，请选择丝之歌存档。");
}
function parseSaveBytes(bytes, fileName, mappingCorrections = {}) {
  let root;
  const head = new TextDecoder("utf-8", { fatal: false }).decode(bytes.slice(0, 4096));
  if (head.trimStart().startsWith("{")) {
    try { root = JSON.parse(new TextDecoder("utf-8").decode(bytes)); }
    catch { throw new Error("JSON 格式错误，请确认文件完整。"); }
  } else {
    try { root = decryptDat(bytes); }
    catch {
      throw new Error("解密失败，请选择丝之歌的 user1.dat 至 user4.dat、还原点或 JSON 文件。");
    }
  }
  let pd;
  try { pd = unwrapToPlayerData(root); }
  catch { throw new Error("无法读取玩家数据，请检查存档或还原点文件。"); }
  if (!Array.isArray(pd.ReelbugsDeposited?.savedData) && !Array.isArray(pd.Collectables?.savedData)) {
    throw new Error("找不到展示板或背包数据，请检查是否选择了正确的存档。");
  }
  const warnings = [];
  const entries = [];
  const seen = new Set();
  const push = (codename, status, amount) => {
    if (seen.has(codename)) return;
    seen.add(codename);
    const corrected = Object.hasOwn(mappingCorrections, codename) ? mappingCorrections[codename] : null;
    const mapped = Object.hasOwn(CODENAME_MAP, codename) ? CODENAME_MAP[codename] : null;
    entries.push({
      codename, status, amount,
      fishId: corrected && FISH_BY_ID.has(corrected) ? corrected : mapped ? mapped[0] : null,
      confidence: corrected ? "confident" : mapped ? mapped[1] : "unmapped",
    });
  };
  const list = (container) =>
    container && Array.isArray(container.savedData) ? container.savedData : [];
  for (const e of list(pd.ReelbugsDeposited)) {
    if (!isRecord(e) || typeof e.Name !== "string") continue;
    // Only entries actually deposited count. A save can list a species
    // here with IsDeposited false (seen on the board, not delivered),
    // and counting those inflates the total.
    if (!e.Data || e.Data.IsDeposited !== true) continue;
    push(e.Name.replace(/^Reelbug\s+/, ""), "deposited", 1);
  }
  for (const e of list(pd.Collectables)) {
    if (!isRecord(e) || typeof e.Name !== "string" || !e.Name.startsWith("Reelbug ")) continue;
    // Amount is the bag count. Amount 0 means caught before, deposited
    // or not, but not in the bag now, so it must not tick anything.
    // AmountWhileHidden is not a bag count and is ignored on purpose.
    const amount = e.Data && typeof e.Data.Amount === "number" ? e.Data.Amount : 0;
    if (amount > 0) push(e.Name.replace(/^Reelbug\s+/, ""), "held", amount);
  }
  // No name-matching fallback: fish names appear in journals and quest
  // text, so matching them in the raw file ticks fish never caught.
  const version = typeof pd.version === "string" ? pd.version : null;
  if (entries.length === 0) {
    warnings.push(version && version.startsWith("1.0")
      ? "存档版本早于悲恸之海，未找到钓鱼记录。"
      : "存档中没有已上交或随身携带的水生虫。");
  }
  const slotMatch = /user(\d)/i.exec(fileName);
  return {
    slotLabel: slotMatch ? `存档 ${slotMatch[1]} (${fileName})` : fileName,
    playHours: typeof pd.playTime === "number" ? pd.playTime / 3600 : null,
    version,
    completion: typeof pd.completionPercentage === "number" ? pd.completionPercentage : null,
    hasLavaLure: pd.hasLavaLure === true,
    hasLifebloodLure: pd.HasLocketLure === true,
    entries,
    depositedCount: entries.filter((e) => e.status === "deposited").length,
    heldCount: entries.filter((e) => e.status === "held").length,
    warnings,
  };
}



