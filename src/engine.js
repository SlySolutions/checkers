/* SlyCheckers engine: checkers (international draughts) on the dark squares of a 10 x 10 or 8 x 8 board. A Sly Solutions project (https://slysolutions.nl).
   Own work, no dependencies. Squares are numbered the draughts way: 1 at the top left ... 50 (or 32) at the bottom right,
   seen from White, who starts at the bottom and moves up. Inside the code squares count from 0.
   Rules (international): a man moves one step forward and captures forward and backward; a king flies; capturing is
   mandatory and the capture that takes the most pieces must be played; captured pieces leave the board after the whole
   move and no piece may be jumped twice; a man is crowned only when the move ends on the far row.
   The flags also allow the English rules (short kings, men capture forward only, free choice of capture). The page does
   not offer those; they are there to check the move generator against published perft numbers on the small board. */
function SlyCheckersEngine() {
'use strict';
const MATE = 30000, INF = 32000, MAXPLY = 64, MAXM = 512, MAXC = 20, STK = 4096;
let N = 10, H = 5, NS = 50, flying = true, menBack = true, majority = true, crownStop = false, giveaway = false, drawPlies = 50, KV = 300, startTot = 40;
const NB = new Int8Array(200), ROW = new Int8Array(50), COL = new Int8Array(50), CEN = new Int8Array(10), KPOS = new Int8Array(50);
const board = new Int8Array(50), cnt = new Int8Array(5);            // board: 0 empty, 1 man, 2 king, negative for Black; cnt[piece + 2]
let side = 1, half = 0, sp = 0, hLo = 0, hHi = 0;

/* Zobrist keys (two 32-bit halves), fixed seed so runs are reproducible */
let seed = 0x51F0D4A;
function rnd() { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; }
const zLo = new Int32Array(250), zHi = new Int32Array(250);
for (let i = 0; i < 250; i++) { zLo[i] = rnd(); zHi[i] = rnd(); }
const zsLo = rnd(), zsHi = rnd();
function X(p, s) { const i = (p + 2) * 50 + s; hLo ^= zLo[i]; hHi ^= zHi[i]; }
function rehash() { hLo = 0; hHi = 0; for (let s = 0; s < NS; s++) if (board[s]) X(board[s], s); if (side === -1) { hLo ^= zsLo; hHi ^= zsHi; } }

/* Undo stack: also the history of the game, used to find repetitions */
const uF = new Int8Array(STK), uT = new Int8Array(STK), uP = new Int8Array(STK), uK = new Int8Array(STK), uHalf = new Int16Array(STK);
const uLo = new Int32Array(STK), uHi = new Int32Array(STK), uCs = new Int8Array(STK * MAXC), uCp = new Int8Array(STK * MAXC);

/* Search tables */
const TTB = 18, TTM = (1 << TTB) - 1;
const ttLo = new Int32Array(1 << TTB), ttHi = new Int32Array(1 << TTB), ttMv = new Int32Array(1 << TTB), ttS = new Int16Array(1 << TTB), ttD = new Int8Array(1 << TTB), ttF = new Int8Array(1 << TTB);
const hist = new Int32Array(2 * 2500);

function startFen() { return N === 10 ? 'W:W31-50:B1-20' : 'W:W21-32:B1-12'; }
function setRules(o) {
  o = o || {};
  N = o.size === 8 ? 8 : 10; H = N >> 1; NS = N * H;
  flying = o.flying !== false; menBack = o.menBack !== false; majority = o.majority !== false; crownStop = !!o.crownStop; giveaway = !!o.giveaway;
  drawPlies = o.drawPlies || 50; KV = flying ? (N === 10 ? 300 : 260) : 160; startTot = N === 10 ? 40 : 24;
  const DV = [[-1, -1], [-1, 1], [1, -1], [1, 1]];                    // 0 up left, 1 up right, 2 down left, 3 down right
  for (let s = 0; s < NS; s++) {
    const r = (s / H) | 0, c = 2 * (s % H) + (r & 1 ? 0 : 1); ROW[s] = r; COL[s] = c;
    for (let d = 0; d < 4; d++) { const rr = r + DV[d][0], cc = c + DV[d][1]; NB[d * 50 + s] = rr < 0 || rr >= N || cc < 0 || cc >= N ? -1 : rr * H + (cc >> 1); }
  }
  for (let c = 0; c < N; c++) CEN[c] = 5 - Math.abs(2 * c - (N - 1));
  for (let s = 0; s < NS; s++) KPOS[s] = (ROW[s] + COL[s] === N - 1 ? 8 : 0) + (CEN[COL[s]] > 0 ? 2 : 0);
  ttLo.fill(0); ttHi.fill(0); hist.fill(0);
  setFen(startFen());
}
/* Position in PDN style: "W:W31-50:B1-20", kings with a K ("W:WK4,31:B1,K2"). Returns false when it cannot be read. */
function setFen(f) {
  const m = /^\s*([WB])\s*:\s*([WB])([^:]*):\s*([WB])([^:.]*)\.?\s*$/i.exec(String(f)); if (!m) return false;
  const c1 = m[2].toUpperCase(), c2 = m[4].toUpperCase(); if (c1 === c2) return false;
  const nb = new Int8Array(50), max = N === 10 ? 20 : 12; let w = 0, b = 0;
  const put = (list, sd) => {
    for (const part of list.split(',')) {
      const t = part.trim(); if (!t) continue;
      const q = /^(K?)(\d+)(?:-(\d+))?$/i.exec(t); if (!q) return false;
      const a = +q[2], e = q[3] ? +q[3] : a; if (a < 1 || e > NS || e < a) return false;
      for (let s = a; s <= e; s++) { if (nb[s - 1]) return false; nb[s - 1] = sd * (q[1] ? 2 : 1); if (sd === 1) w++; else b++; }
    }
    return true;
  };
  if (!put(m[3], c1 === 'W' ? 1 : -1) || !put(m[5], c2 === 'W' ? 1 : -1)) return false;
  if (!w || !b || w > max || b > max) return false;
  for (let s = 0; s < NS; s++) if ((nb[s] === 1 && ROW[s] === 0) || (nb[s] === -1 && ROW[s] === N - 1)) return false;   // would have been crowned
  board.set(nb); cnt.fill(0); for (let s = 0; s < NS; s++) if (board[s]) cnt[board[s] + 2]++;
  side = m[1].toUpperCase() === 'W' ? 1 : -1; half = 0; sp = 0; rehash();
  return true;
}
function fen() {
  const lst = sd => {
    const out = [];
    for (let s = 0; s < NS; s++) {
      if (board[s] * sd <= 0) continue;
      if (board[s] === 2 * sd) { out.push('K' + (s + 1)); continue; }
      let e = s; while (e + 1 < NS && board[e + 1] === sd) e++;
      if (e - s >= 2) { out.push((s + 1) + '-' + (e + 1)); s = e; } else out.push(String(s + 1));
    }
    return out.join(',');
  };
  return (side === 1 ? 'W' : 'B') + ':W' + lst(1) + ':B' + lst(-1);
}

/* ---- Move generation. A move: from, to, number of captures, the captured squares and the squares landed on ---- */
const mF = [], mT = [], mK = [], mC = [], mP = [], ms = [], mO = [], pvT = [];
for (let i = 0; i < MAXPLY + 2; i++) {
  mF.push(new Int8Array(MAXM)); mT.push(new Int8Array(MAXM)); mK.push(new Int8Array(MAXM)); mC.push(new Int8Array(MAXM * MAXC)); mP.push(new Int8Array(MAXM * MAXC));
  ms.push(new Int32Array(MAXM)); mO.push(new Int16Array(MAXM)); pvT.push(new Int32Array(MAXPLY + 2));
}
const pvLen = new Int32Array(MAXPLY + 2), k1 = new Int32Array(MAXPLY + 2), k2 = new Int32Array(MAXPLY + 2);
const capSq = new Int8Array(MAXC + 1), pathSq = new Int8Array(MAXC + 1), mark = new Uint8Array(50);
let gF, gT, gK, gC, gP, gn = 0, gmax = 0, gfrom = 0, gall = false;

function record(n) {
  if (majority) { if (n < gmax) return; if (n > gmax) { gmax = n; gn = 0; } }
  const to = pathSq[n - 1];
  if (!gall) {                                                        // the same pieces taken, ending on the same square: one move
    outer: for (let i = 0; i < gn; i++) {
      if (gF[i] !== gfrom || gT[i] !== to || gK[i] !== n) continue;
      const o = i * MAXC;
      for (let a = 0; a < n; a++) { const c = capSq[a]; let hit = false; for (let b = 0; b < n; b++) if (gC[o + b] === c) { hit = true; break; } if (!hit) continue outer; }
      return;
    }
  }
  if (gn >= MAXM) return;
  gF[gn] = gfrom; gT[gn] = to; gK[gn] = n;
  const o = gn * MAXC; for (let a = 0; a < n; a++) { gC[o + a] = capSq[a]; gP[o + a] = pathSq[a]; }
  gn++;
}
/* Captures by a man or a short king standing on s with depth pieces taken so far; d0..d1 are the directions it may use */
function capStep(s, depth, d0, d1, man) {
  let found = false;
  if (depth < MAXC) for (let d = d0; d < d1; d++) {
    const m = NB[d * 50 + s]; if (m < 0 || board[m] * side >= 0 || mark[m]) continue;
    const l = NB[d * 50 + m]; if (l < 0 || board[l] !== 0) continue;
    found = true; mark[m] = 1; capSq[depth] = m; pathSq[depth] = l;
    if (man && crownStop && ROW[l] === (side === 1 ? 0 : N - 1)) record(depth + 1); else capStep(l, depth + 1, d0, d1, man);
    mark[m] = 0;
  }
  if (!found && depth > 0) record(depth);
}
/* Captures by a flying king: slide to the first piece, jump it, land on any free square behind it */
function capKing(s, depth) {
  let found = false;
  if (depth < MAXC) for (let d = 0; d < 4; d++) {
    let m = NB[d * 50 + s];
    while (m >= 0 && board[m] === 0) m = NB[d * 50 + m];
    if (m < 0 || board[m] * side >= 0 || mark[m]) continue;           // edge, own piece, or a piece already taken (it still stands there)
    let l = NB[d * 50 + m]; if (l < 0 || board[l] !== 0) continue;
    found = true; mark[m] = 1; capSq[depth] = m;
    while (l >= 0 && board[l] === 0) { pathSq[depth] = l; capKing(l, depth + 1); l = NB[d * 50 + l]; }
    mark[m] = 0;
  }
  if (!found && depth > 0) record(depth);
}
/* all: every route separately (for the board, where the player steps through a capture); otherwise one move per result */
function gen(ply, all) {
  gF = mF[ply]; gT = mT[ply]; gK = mK[ply]; gC = mC[ply]; gP = mP[ply]; gn = 0; gmax = 0; gall = !!all;
  const f0 = side === 1 ? 0 : 2;
  for (let s = 0; s < NS; s++) {
    const p = board[s]; if (p * side <= 0) continue;
    gfrom = s; board[s] = 0;                                          // the piece has left its square while it captures
    if (p === side) { if (menBack) capStep(s, 0, 0, 4, true); else capStep(s, 0, f0, f0 + 2, true); }
    else if (flying) capKing(s, 0); else capStep(s, 0, 0, 4, false);
    board[s] = p;
  }
  if (gn) return gn;                                                  // capturing is mandatory
  for (let s = 0; s < NS; s++) {
    const p = board[s]; if (p * side <= 0) continue;
    if (p === side) {
      for (let d = f0; d < f0 + 2; d++) { const t = NB[d * 50 + s]; if (t >= 0 && board[t] === 0 && gn < MAXM) { gF[gn] = s; gT[gn] = t; gK[gn++] = 0; } }
    } else for (let d = 0; d < 4; d++) {
      let t = NB[d * 50 + s];
      while (t >= 0 && board[t] === 0) { if (gn < MAXM) { gF[gn] = s; gT[gn] = t; gK[gn++] = 0; } if (!flying) break; t = NB[d * 50 + t]; }
    }
  }
  return gn;
}
function hasCap() {
  const f0 = side === 1 ? 0 : 2;
  for (let s = 0; s < NS; s++) {
    const p = board[s]; if (p * side <= 0) continue;
    if (p === side || !flying) {
      const d0 = p === side && !menBack ? f0 : 0, d1 = p === side && !menBack ? f0 + 2 : 4;
      for (let d = d0; d < d1; d++) { const m = NB[d * 50 + s]; if (m >= 0 && board[m] * side < 0) { const l = NB[d * 50 + m]; if (l >= 0 && board[l] === 0) return true; } }
    } else for (let d = 0; d < 4; d++) {
      let m = NB[d * 50 + s]; while (m >= 0 && board[m] === 0) m = NB[d * 50 + m];
      if (m >= 0 && board[m] * side < 0) { const l = NB[d * 50 + m]; if (l >= 0 && board[l] === 0) return true; }
    }
  }
  return false;
}

function mk(from, to, C, o, n) {
  uLo[sp] = hLo; uHi[sp] = hHi; uHalf[sp] = half; uF[sp] = from; uT[sp] = to; uK[sp] = n;
  const p = board[from], b = sp * MAXC; uP[sp] = p;
  X(p, from); board[from] = 0;
  for (let i = 0; i < n; i++) { const c = C[o + i], q = board[c]; uCs[b + i] = c; uCp[b + i] = q; X(q, c); board[c] = 0; cnt[q + 2]--; }
  let np = p;
  if (p === side && ROW[to] === (side === 1 ? 0 : N - 1)) { np = 2 * side; cnt[p + 2]--; cnt[np + 2]++; }
  board[to] = np; X(np, to);
  half = n || p === side ? 0 : half + 1;
  side = -side; hLo ^= zsLo; hHi ^= zsHi; sp++;
}
function unmake() {
  sp--; side = -side;
  const from = uF[sp], to = uT[sp], n = uK[sp], p = uP[sp], b = sp * MAXC, np = board[to];
  if (np !== p) { cnt[np + 2]--; cnt[p + 2]++; }
  board[to] = 0; board[from] = p;                                     // in this order: a capture may end where it started
  for (let i = 0; i < n; i++) { const q = uCp[b + i]; board[uCs[b + i]] = q; cnt[q + 2]++; }
  half = uHalf[sp]; hLo = uLo[sp]; hHi = uHi[sp];
}
function perft(d, ply) {
  if (d <= 0) return 1;
  ply = ply | 0; const n = gen(ply, false); if (d === 1) return n;
  let t = 0; const F = mF[ply], T = mT[ply], K = mK[ply], C = mC[ply];
  for (let i = 0; i < n; i++) { mk(F[i], T[i], C, i * MAXC, K[i]); t += perft(d - 1, ply + 1); unmake(); }
  return t;
}

/* ---- Moves as objects, for the page: {from, to, caps, path, k}. k names the result (same pieces taken, same end square) ---- */
const SCR = MAXPLY + 1, tmpC = new Int8Array(MAXC);
function obj(ply, i) {
  const n = mK[ply][i], o = i * MAXC, caps = [], path = [], from = mF[ply][i], to = mT[ply][i];
  for (let a = 0; a < n; a++) { caps.push(mC[ply][o + a]); path.push(mP[ply][o + a]); }
  if (!n) path.push(to);
  return { from, to, caps, path, k: from + (n ? 'x' : '-') + to + (n ? ':' + caps.slice().sort((x, y) => x - y).join('.') : '') };
}
function list(all) { const n = gen(SCR, all), r = []; for (let i = 0; i < n; i++) r.push(obj(SCR, i)); return r; }
function legal() { return list(false); }
function routes() { return list(true); }
function make(m) { const n = m.caps.length; for (let i = 0; i < n; i++) tmpC[i] = m.caps[i]; mk(m.from, m.to, tmpC, 0, n); }
/* Notation: 32-28, 28x19, and the squares landed on (28x37x46) when two captures share start and end, or when a capture
   ends where it started */
function note(m, L) {
  if (!m.caps.length) return (m.from + 1) + '-' + (m.to + 1);
  L = L || legal();
  if (m.from !== m.to && L.filter(x => x.from === m.from && x.to === m.to).length < 2) return (m.from + 1) + 'x' + (m.to + 1);
  return (m.from + 1) + 'x' + m.path.map(q => q + 1).join('x');
}
/* Reads a move in that notation (or a list of square numbers). Returns the legal move or null. */
function find(u) {
  const a = Array.isArray(u) ? u : (String(u).match(/\d+/g) || []).map(Number); if (a.length < 2) return null;
  const from = a[0] - 1, to = a[a.length - 1] - 1, L = legal(), c = L.filter(m => m.from === from && m.to === to);
  if (c.length === 1 && (a.length === 2 || !c[0].caps.length || a.length === c[0].path.length + 1)) return c[0];
  if (c.length < 2 || a.length === 2) return null;
  const want = a.slice(1).map(q => q - 1).join(','), r = routes().find(m => m.from === from && m.path.join(',') === want);
  return r ? c.find(m => m.k === r.k) || null : null;
}
/* The pieces sd could capture if it were to move now */
function threat(sd) {
  const keep = side, r = []; side = sd;
  const n = gen(SCR, false);
  for (let i = 0; i < n; i++) for (let a = 0; a < mK[SCR][i]; a++) { const c = mC[SCR][i * MAXC + a]; if (r.indexOf(c) < 0) r.push(c); }
  side = keep; return r;
}

/* ---- Evaluation, seen from the side to move. A man is 100. ---- */
function evaluate() {
  const wm = cnt[3], wk = cnt[4], bm = cnt[1], bk = cnt[0], tot = wm + wk + bm + bk;
  if (giveaway) { const g = (bm - wm) * 100 + (bk - wk) * 170; return side === 1 ? g : -g; }
  const mat = (wm - bm) * 100 + (wk - bk) * KV, tw = tot * 10 > startTot * 6 ? 1 : tot * 10 > startTot * 3 ? 2 : 3;
  let pos = 0, lw = 0, rw = 0, lb = 0, rb = 0;
  for (let s = 0; s < NS; s++) {
    const p = board[s]; if (!p) continue;
    if (p === 1) {
      pos += (N - 1 - ROW[s]) * tw + CEN[COL[s]];
      let q = NB[100 + s]; if (q >= 0 && board[q] === 1) pos += 3;
      q = NB[150 + s]; if (q >= 0 && board[q] === 1) pos += 3;
      if (ROW[s] === N - 1 && bm > 5) pos += 6;
      if (COL[s] < H) lw++; else rw++;
    } else if (p === -1) {
      pos -= ROW[s] * tw + CEN[COL[s]];
      let q = NB[s]; if (q >= 0 && board[q] === -1) pos -= 3;
      q = NB[50 + s]; if (q >= 0 && board[q] === -1) pos -= 3;
      if (ROW[s] === 0 && wm > 5) pos -= 6;
      if (COL[s] < H) lb++; else rb++;
    } else if (p === 2) pos += KPOS[s]; else pos -= KPOS[s];
  }
  pos -= (Math.abs(lw - rw) - Math.abs(lb - rb)) * 2;
  let sc = mat + pos + ((mat * 6 / tot) | 0);                        // ahead: trading down is good
  if (flying && wk && bk && wm + wk <= 3 && bm + bk <= 3) sc >>= 2;    // few pieces with kings on both sides: mostly a draw
  return side === 1 ? sc : -sc;
}

/* ---- Search: alpha-beta (principal variation search) with iterative deepening, a transposition table, killers and history.
   A position where the side to move must capture is never judged as it stands: the capture is played out first. ---- */
let nodes = 0, stopAt = Infinity, aborted = false, boldK = 0, boldSide = 1, lastBold = 0;
function isRep() {
  let i = sp - 2; const lim = sp - half;
  while (i >= lim && i >= 0) { if (uLo[i] === hLo && uHi[i] === hHi) return true; i -= 2; }
  return false;
}
function search(d, a, b, ply) {
  if ((++nodes & 2047) === 0 && Date.now() > stopAt) aborted = true;
  if (aborted) return 0;
  pvLen[ply] = 0;
  if (half >= drawPlies || isRep()) return boldK ? (side === boldSide ? -(boldK >> 1) : boldK >> 1) : 0;   // a bold engine dislikes draws
  if (ply >= MAXPLY - 1) return evaluate();
  if (!(side === 1 ? cnt[3] + cnt[4] : cnt[0] + cnt[1])) return giveaway ? MATE - ply : -MATE + ply;
  if (d <= 0) { if (!hasCap()) return evaluate(); d = 1; }
  const pvNode = b - a > 1, idx = hLo & TTM; let ttm = -1;
  if (ttLo[idx] === hLo && ttHi[idx] === hHi) {
    ttm = ttMv[idx];
    if (!pvNode && ttD[idx] >= d) {
      let s = ttS[idx]; if (s > MATE - 200) s -= ply; else if (s < -MATE + 200) s += ply;
      const f = ttF[idx];
      if (f === 0 || (f === 1 && s >= b) || (f === 2 && s <= a)) return s;
    }
  }
  const F = mF[ply], T = mT[ply], K = mK[ply], C = mC[ply], S = ms[ply], O = mO[ply], n = gen(ply, false);
  if (!n) return giveaway ? MATE - ply : -MATE + ply;                // nothing to move: lost (or, in giveaway, won)
  if (n === 1) d++;                                                   // a forced move costs no depth
  const hs = side === 1 ? 0 : 2500, crown = side === 1 ? 0 : N - 1;
  for (let i = 0; i < n; i++) {
    const c = F[i] | T[i] << 6 | K[i] << 12; O[i] = i;
    S[i] = c === ttm ? 1e7 : K[i] ? 1e6 + K[i] : board[F[i]] === side && ROW[T[i]] === crown ? 9e5 : c === k1[ply] ? 8e5 : c === k2[ply] ? 7e5 : hist[hs + F[i] * 50 + T[i]];
  }
  let best = -INF, bestC = 0; const a0 = a;
  for (let j = 0; j < n; j++) {
    let bi = j, bs = S[O[j]];
    for (let q = j + 1; q < n; q++) if (S[O[q]] > bs) { bs = S[O[q]]; bi = q; }
    if (bi !== j) { const t = O[j]; O[j] = O[bi]; O[bi] = t; }
    const i = O[j], c = F[i] | T[i] << 6 | K[i] << 12, quiet = !K[i];
    mk(F[i], T[i], C, i * MAXC, K[i]);
    let s;
    if (j === 0) s = -search(d - 1, -b, -a, ply + 1);
    else {
      const r = d >= 3 && j > 3 && quiet ? (j > 10 ? 2 : 1) : 0;
      s = -search(d - 1 - r, -a - 1, -a, ply + 1);
      if (s > a && r) s = -search(d - 1, -a - 1, -a, ply + 1);
      if (s > a && s < b) s = -search(d - 1, -b, -a, ply + 1);
    }
    unmake();
    if (aborted) return 0;
    if (s > best) {
      best = s; bestC = c;
      if (s > a) {
        a = s;
        const P = pvT[ply], Q = pvT[ply + 1], cl = pvLen[ply + 1];
        P[0] = c; for (let x = 0; x < cl; x++) P[x + 1] = Q[x]; pvLen[ply] = cl + 1;
        if (s >= b) {
          if (quiet) {
            if (k1[ply] !== c) { k2[ply] = k1[ply]; k1[ply] = c; }
            const h = hs + F[i] * 50 + T[i]; hist[h] += d * d; if (hist[h] > 600000) for (let x = 0; x < hist.length; x++) hist[x] >>= 1;
          }
          break;
        }
      }
    }
  }
  let st = best; if (st > MATE - 200) st += ply; else if (st < -MATE + 200) st -= ply;
  ttLo[idx] = hLo; ttHi[idx] = hHi; ttMv[idx] = bestC; ttS[idx] = st; ttD[idx] = d > 127 ? 127 : d; ttF[idx] = best <= a0 ? 2 : best >= b ? 1 : 0;
  return best;
}
/* The principal variation as move objects: play the first move, then follow the stored codes as far as they are legal */
function pvObjs(first, codes) {
  const out = [first]; let k = 1; make(first);
  for (let x = 0; x < codes.length && x < 12; x++) {
    const c = codes[x], m = legal().find(q => (q.from | q.to << 6 | q.caps.length << 12) === c); if (!m) break;
    out.push(m); make(m); k++;
  }
  while (k--) unmake();
  return out;
}
/* o: {depth, time (ms), noise (hundredths of a man), cap (depth limit with noise), rand (0..1), bold, exclude: [k], onInfo, onRoot}
   -> {move, score, pv, depth, nodes, ms} or null when there is nothing to move */
function think(o) {
  const t0 = Date.now(); nodes = 0; aborted = false; stopAt = Infinity;
  boldK = Math.max(0, Math.min(100, o.bold | 0)); boldSide = side;
  if (boldK !== lastBold) { ttLo.fill(0); ttHi.fill(0); lastBold = boldK; }
  const ex = o.exclude || [], root = [], n = gen(0, false);
  for (let i = 0; i < n; i++) { const m = obj(0, i); if (ex.indexOf(m.k) < 0) root.push({ i, m }); }
  if (!root.length) return null;
  k1.fill(0); k2.fill(0);
  const play = r => mk(mF[0][r.i], mT[0][r.i], mC[0], r.i * MAXC, mK[0][r.i]);
  if (o.rand && Math.random() < o.rand) { const m = root[Math.random() * root.length | 0].m; return { move: m, score: 0, pv: [m], depth: 0, nodes: 0, ms: 0, random: true }; }
  if (o.noise) {
    const dd = Math.min(o.depth || 1, o.cap || 4); let best = null, bs = -Infinity, real = 0;
    for (const r of root) {
      play(r); const s = -search(dd - 1, -INF, INF, 1); unmake();
      if (o.onRoot) o.onRoot(dd, r.m, s, false);
      const v = s + (Math.random() * 2 - 1) * o.noise;
      if (v > bs) { bs = v; best = r.m; real = s; }
    }
    return { move: best, score: real, pv: [best], depth: dd, nodes, ms: Date.now() - t0 };
  }
  let res = { move: root[0].m, score: 0, pv: [root[0].m], depth: 0, nodes: 0, ms: 0 };
  const maxD = Math.min(o.depth || MAXPLY - 8, MAXPLY - 8);
  for (let d = 1; d <= maxD; d++) {
    if (d > 1 && o.time) stopAt = t0 + o.time;
    let a = -INF, bm = null, codes = null;
    for (let x = 0; x < root.length; x++) {
      const r = root[x]; play(r);
      let s;
      if (x === 0) s = -search(d - 1, -INF, INF, 1);
      else { s = -search(d - 1, -a - 1, -a, 1); if (s > a && !aborted) s = -search(d - 1, -INF, -a, 1); }
      unmake();
      if (aborted) break;
      if (o.onRoot) o.onRoot(d, r.m, s, s > a);
      if (s > a) { a = s; bm = r; codes = Array.prototype.slice.call(pvT[1], 0, pvLen[1]); }
    }
    if (aborted && !bm) break;
    res = { move: bm.m, score: a, pv: pvObjs(bm.m, codes), depth: d, nodes, ms: Date.now() - t0 };   // when stopped: the best of the moves finished at this depth
    if (aborted) break;
    root.splice(root.indexOf(bm), 1); root.unshift(bm);
    if (o.onInfo) o.onInfo(res);
    if (a > MATE - 200 || a < -MATE + 200) break;
    if (root.length === 1 && d >= 2) break;
    if (o.time && Date.now() - t0 > o.time * 0.55) break;
  }
  res.nodes = nodes; res.ms = Date.now() - t0;
  return res;
}

setRules({});
return {
  setRules, setFen, fen, startFen, legal, routes, make, unmake, note, find, think, perft, evaluate, threat, hasCap,
  at: s => board[s], side: () => side, half: () => half, ply: () => sp, size: () => N, squares: () => NS, row: s => ROW[s], col: s => COL[s],
  count: () => ({ wm: cnt[3], wk: cnt[4], bm: cnt[1], bk: cnt[0] }), drawPlies: () => drawPlies, giveaway: () => giveaway, MATE,
};
}
