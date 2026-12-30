(() => {
  'use strict';
  const ROUNDS = 5;
  const DICE = 5;

  function shuffle(list, random) {
    const r = [...list];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }

  function create(names, random = Math.random) {
    if (names.length < 3 || names.length > 8) throw new RangeError('大话骰需要 3–8 位玩家。');
    const players = names.map((s, i) => s.trim() || `玩家 ${i + 1}`);
    if (players.some(n => [...n].length > 12)) throw new RangeError('昵称最多 12 个字。');
    if (new Set(players.map(n => n.normalize('NFKC').toLowerCase())).size !== players.length) throw new RangeError('有重复昵称，改一下就能开赛。');
    const state = {
      game: 'dice', players, points: players.map(() => 0),
      round: 0, totalRounds: ROUNDS, phase: 'handoff',
      hands: [], bid: null, currentPlayer: 0, roundStarter: 0,
      revealResult: null, selQty: 0, selFace: 0,
    };
    dealRound(state, random);
    return state;
  }

  function dealRound(state, random = Math.random) {
    state.hands = state.players.map(() => Array.from({ length: DICE }, () => 1 + Math.floor(random() * 6)));
    state.bid = null;
    state.revealResult = null;
    state.selQty = 0;
    state.selFace = 0;
    state.roundStarter = state.round % state.players.length;
    state.currentPlayer = state.roundStarter;
    state.phase = 'handoff';
  }

  function begin(state) {
    if (state.phase !== 'handoff') return;
    state.phase = 'play';
  }

  function canRaise(bid, qty, face) {
    if (face < 2 || face > 6 || qty < 1) return false;
    if (!bid) return true;
    return qty > bid.qty || (qty === bid.qty && face > bid.face);
  }

  function setSel(state, kind, val) {
    if (state.phase !== 'play') return;
    if (kind === 'qty') state.selQty = state.selQty === val ? 0 : val;
    else state.selFace = state.selFace === val ? 0 : val;
  }

  function raise(state) {
    if (state.phase !== 'play') return;
    if (!canRaise(state.bid, state.selQty, state.selFace)) return;
    state.bid = { qty: state.selQty, face: state.selFace, player: state.currentPlayer };
    state.selQty = 0;
    state.selFace = 0;
    state.currentPlayer = (state.currentPlayer + 1) % state.players.length;
    state.phase = 'handoff';
  }

  function challenge(state) {
    if (state.phase !== 'play' || !state.bid) return;
    const challenger = state.currentPlayer;
    const { qty, face, player } = state.bid;
    const total = state.hands.flat().filter(d => d === face || d === 1).length;
    const met = total >= qty;
    if (met) { state.points[challenger] -= 2; state.points[player] += 2; }
    else { state.points[player] -= 2; state.points[challenger] += 2; }
    state.revealResult = { type: met ? 'truth' : 'lie', bidder: player, challenger, qty, face, total, hands: state.hands.map(h => [...h]) };
    state.phase = 'reveal';
  }

  function nextRound(state, random = Math.random) {
    if (state.phase !== 'reveal') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    dealRound(state, random);
  }

  function ranking(points) {
    const sorted = points.map((score, player) => ({ player, score })).sort((a, b) => b.score - a.score || a.player - b.player);
    return sorted.map(e => ({ ...e, place: sorted.findIndex(x => x.score === e.score) + 1 }));
  }

  globalThis.DiceGame = { ROUNDS, DICE, create, begin, canRaise, setSel, raise, challenge, nextRound, ranking };
})();
