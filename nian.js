(() => {
  'use strict';
  const RANKS = [
    { id: 'pao', emoji: '🧨', name: '鞭炮' },
    { id: 'jiao', emoji: '🥟', name: '饺子' },
    { id: 'hong', emoji: '🧧', name: '红包' },
  ];
  const WILD = { id: 'wild', emoji: '🎆', name: '烟花', wild: true };
  const GHOST = { id: 'ghost', emoji: '👻', name: '年兽', ghost: true };
  const HAND_SIZE = 5;
  const ROUNDS = 5;

  function shuffle(list, random) {
    const r = [...list];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }

  function buildDeck(random) {
    const deck = [];
    for (const rank of RANKS) for (let i = 0; i < 10; i++) deck.push({ ...rank, uid: `${rank.id}-${i}` });
    for (let i = 0; i < 4; i++) deck.push({ ...WILD, uid: `wild-${i}` });
    deck.push({ ...GHOST, uid: 'ghost-0' });
    return shuffle(deck, random);
  }

  function create(names, random = Math.random) {
    if (names.length < 3 || names.length > 7) throw new RangeError('年兽牌需要 3–7 位玩家。');
    const players = names.map((s, i) => s.trim() || `玩家 ${i + 1}`);
    if (players.some(n => [...n].length > 12)) throw new RangeError('昵称最多 12 个字。');
    if (new Set(players.map(n => n.normalize('NFKC').toLowerCase())).size !== players.length) throw new RangeError('有重复昵称，改一下就能开赛。');
    const state = {
      game: 'nian', players, points: players.map(() => 0),
      round: 0, totalRounds: ROUNDS, phase: 'handoff',
      hands: [], peek: [], theme: null, pile: [],
      currentPlayer: 0, roundStarter: 0, lastPlay: null,
      revealResult: null, ghostReveals: null, selected: [],
    };
    dealRound(state, random);
    return state;
  }

  function dealRound(state, random = Math.random) {
    const deck = buildDeck(random);
    const n = state.players.length;
    state.hands = Array.from({ length: n }, () => deck.splice(0, HAND_SIZE));
    state.peek = Array.from({ length: n }, (_, i) => {
      const neighbor = (i + 1) % n;
      const hand = state.hands[neighbor];
      return { card: { ...hand[Math.floor(random() * hand.length)] }, from: neighbor };
    });
    state.theme = RANKS[Math.floor(random() * RANKS.length)];
    state.pile = [];
    state.lastPlay = null;
    state.revealResult = null;
    state.ghostReveals = null;
    state.selected = [];
    state.roundStarter = state.round % n;
    state.currentPlayer = state.roundStarter;
    state.phase = 'handoff';
  }

  function begin(state) {
    if (state.phase !== 'handoff') return;
    state.phase = 'play';
  }

  function toggleSelect(state, uid) {
    if (state.phase !== 'play') return;
    const idx = state.selected.indexOf(uid);
    if (idx >= 0) state.selected.splice(idx, 1);
    else if (state.selected.length < 3) state.selected.push(uid);
  }

  function playCards(state) {
    if (state.phase !== 'play' || !state.selected.length) return;
    const player = state.currentPlayer;
    const hand = state.hands[player];
    const uids = state.selected.filter(uid => hand.some(c => c.uid === uid));
    if (!uids.length || uids.length > 3) return;
    const played = uids.map(uid => { const i = hand.findIndex(c => c.uid === uid); return hand.splice(i, 1)[0]; });
    state.lastPlay = { cards: played, player };
    state.pile.push({ cards: played, player, claim: state.theme.id });
    state.selected = [];
    if (state.hands.every(h => h.length === 0)) {
      state.revealResult = { type: 'draw' };
      state.phase = 'reveal';
      return;
    }
    state.currentPlayer = nextPlayer(state, player);
    state.phase = 'handoff';
  }

  function challenge(state) {
    if (state.phase !== 'play' || !state.lastPlay) return;
    const challenger = state.currentPlayer;
    const { cards, player: claimer } = state.lastPlay;
    const hasGhost = cards.some(c => c.ghost);
    if (hasGhost) {
      state.ghostReveals = [];
      for (let i = 0; i < state.players.length; i++) {
        if (i !== claimer && state.hands[i].length > 0) {
          state.ghostReveals.push({ player: i, card: state.hands[i][Math.floor(Math.random() * state.hands[i].length)] });
        }
      }
      state.revealResult = { type: 'ghost', claimer, challenger, cards };
      state.phase = 'ghost';
    } else {
      const hasLie = cards.some(c => !c.wild && c.id !== state.theme.id);
      if (hasLie) { state.points[claimer] -= 2; state.points[challenger] += 2; state.revealResult = { type: 'lie', claimer, challenger, cards }; }
      else { state.points[challenger] -= 2; state.points[claimer] += 2; state.revealResult = { type: 'truth', claimer, challenger, cards }; }
      state.phase = 'reveal';
    }
  }

  function nextPlayer(state, from) {
    const n = state.players.length;
    for (let i = 1; i <= n; i++) { const idx = (from + i) % n; if (state.hands[idx].length > 0) return idx; }
    return from;
  }

  function nextRound(state, random = Math.random) {
    if (state.phase !== 'reveal' && state.phase !== 'ghost') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    dealRound(state, random);
  }

  function ranking(points) {
    const sorted = points.map((score, player) => ({ player, score })).sort((a, b) => b.score - a.score || a.player - b.player);
    return sorted.map(e => ({ ...e, place: sorted.findIndex(x => x.score === e.score) + 1 }));
  }

  globalThis.NianGame = { RANKS, WILD, GHOST, HAND_SIZE, ROUNDS, create, begin, toggleSelect, playCards, challenge, nextRound, ranking };
})();