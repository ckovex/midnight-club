(() => {
  'use strict';
  const G = globalThis.PartyGame;
  const N = globalThis.NianGame;
  const D = globalThis.DiceGame;
  const main = document.querySelector('#main');
  const overlay = document.querySelector('#overlay');
  const icons = {
    brand: '<circle cx="11" cy="13" r="6.5"/><path d="M11 9.5v3.6l2.3 1.4M17.5 2.5v5m-2.5-2.5h5M4.5 4.5 6 6m12.9 13 1.1 1.1M4.5 20l1.2-1.2"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    left: '<path d="M20 12H5m6 6-6-6 6-6"/>',
    'up-right': '<path d="M6 18 18 6M7 6h11v11"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3 1.8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.1a2.75 2.75 0 0 1 5.3 1.1c0 1.75-2.7 1.8-2.7 3.8m0 2.4v.1"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M2.5 20v-2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v2m.5-14.8a3 3 0 0 1 0 5.6m2 3.4a3.8 3.8 0 0 1 3.5 3.8v2"/>',
    bolt: '<path d="m13.5 2-9 12h7L10.5 22l9-12h-7l1-8Z"/>',
    split: '<path d="M4 7h15m-4-4 4 4-4 4m5 6H5m4-4-4 4 4 4"/>',
    chat: '<path d="M20 11.5a7.7 7.7 0 0 1-8 7.5H6l-3 2v-4.4a7.1 7.1 0 0 1-1-3.7A7.8 7.8 0 0 1 10 5h3m3.5 1 2 2 3.5-4M7 12h.1m3.5 0h.1m3.5 0h.1"/>',
    spark: '<path d="M12 2 9.6 9.6 2 12l7.6 2.4L12 22l2.4-7.6L22 12l-7.6-2.4L12 2Z"/>',
    plus: '<path d="M12 5v14m-7-7h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    trophy: '<path d="M8 3h8v8a4 4 0 0 1-8 0V3Zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 3v5m-4 1h8"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6v.1M4 12v.1M4 18v.1"/>',
    rotate: '<path d="M4 11a8 8 0 1 1 2.4 6.5M4 4v7h7"/>',
    mask: '<path d="M12 3c-4.5 0-8 2.5-8 6.5 0 2.5 1.5 4.5 3.5 5.5L9 21l3-2 3 2 1.5-6c2-1 3.5-3 3.5-5.5C20 5.5 16.5 3 12 3Z"/><circle cx="9" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/>',
    flame: '<path d="M12 2c1.2 4-4 5.8-4 9.5a6.5 6.5 0 0 0 13 0c0-2.4-1.4-4.4-3-6.1-.3 1.6-1.3 2.7-2.6 3.2C13.6 7.4 12.9 5 12 2Z"/><path d="M12 22a4 4 0 0 1-4-4c0-2 1.6-3 2.4-4.6.6 1.2 1.6 1.6 1.6 3a2 2 0 1 0 4 0c1.5 1 2 2.4 2 3.6a4 4 0 0 1-4 4Z" />',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01"/>',
  };
  const modes = { mix: { name: '混合派对', icon: 'spark', theme: 'lime', category: '三种轮换' }, ...G.modes, nian: { name: '年兽牌', icon: 'mask', theme: 'red', category: 'bluff 对决', desc: '暗扣牌声称是饺子，谁在骗人？偷看邻座一张牌，质疑还是跟牌。', rule: '3–7 人，每人 5 张牌。每轮随机一个主题（🧨鞭炮/🥟饺子/🧧红包）。出牌时暗扣 1–3 张声称全是主题牌，下家选择跟牌或质疑。质疑成功（有假牌）出牌者 −2 质疑者 +2；质疑失败（全真）反过来。🎆烟花算任何牌。👻年兽被质疑时不扣分，但除出牌者外全员亮一张手牌。发牌时每人偷看左手边邻座一张牌。5 轮比总分。' }, dice: { name: '大话骰', icon: 'dice', theme: 'blue', category: '骰盅对决', desc: '桌上传说的吹牛骰。一部手机当骰盅。', rule: '3–8 人，每人 5 颗骰子，1 是癞子算任意点数。轮流叫价「N 个 X 点」，数量或点数必须加码，否则只能质疑。质疑后全桌亮骰：总数够叫价则质疑者 −2 叫价者 +2，不够则反过来。5 轮比总分。' } };
  const key = 'midnight-club-match-v1';
  const palette = ['lime', 'purple', 'peach', 'blue', 'pink'];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const icon = name => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const pad = n => String(n).padStart(2, '0');
  const button = (label, action, opts = {}) => `<button type="button" class="button ${opts.variant || 'primary'}" data-action="${action}"${opts.data == null ? '' : ` data-value="${escape(opts.data)}"`}${opts.disabled ? ' disabled' : ''}>${label}${opts.icon ? icon(opts.icon) : ''}</button>`;
  const avatar = (player, name, size = '') => `<span class="avatar tint-${palette[player % palette.length]} ${size}" aria-hidden="true">${escape([...name][0])}</span>`;
  let g = null;
  try { g = JSON.parse(localStorage.getItem(key)); } catch { /* Storage may be disabled. */ }
  let screen = 'home';
  let draft = { mode: 'mix', count: 3, names: ['', '', '', ''] };
  let pendingMode = null;
  let restoreFocus = null;
  let wasExpired = false;
  const active = () => g && g.phase !== 'final';
  function persist() { try { if (g) localStorage.setItem(key, JSON.stringify(g)); else localStorage.removeItem(key); } catch { /* The current match remains in memory. */ } }
  function fillIcons(root) { root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); }); }
  function modeCard([id, m], i) {
    return `<button class="mode-card tint-${m.theme}" data-action="mode" data-value="${id}" type="button">
      <span class="card-top"><span class="mode-icon">${icon(m.icon)}</span><span class="card-num">/ 0${i + 1}</span></span>
      <span class="mode-info"><span class="mode-category">${m.category}</span><strong>${m.name}</strong><span class="mode-desc">${m.desc}</span></span>
      <span class="card-arrow">${icon('up-right')}</span></button>`;
  }
  function home() {
    main.replaceChildren(document.querySelector('#home-template').content.cloneNode(true));
    document.querySelector('#mode-grid').innerHTML = [...Object.entries(G.modes).map(modeCard), modeCard(['nian', modes.nian], Object.keys(G.modes).length), modeCard(['dice', modes.dice], Object.keys(G.modes).length + 1)].join('');
    if (active()) {
      const btn = document.querySelector('#party-cta');
      btn.dataset.action = 'resume';
      btn.innerHTML = `继续派对${icon('arrow')}`;
    }
    fillIcons(main);
    drawLanterns(document.querySelector('.hero-art'));
  }
  function nameRows() {
    return draft.names.map((name, i) => `<div class="name-row">
      <label for="player-${i}"><span class="player-number tint-${palette[i % palette.length]}">${pad(i + 1)}</span><span class="sr-only">玩家 ${i + 1} 昵称</span></label>
      <input id="player-${i}" name="player-${i}" data-name="${i}" value="${escape(name)}" maxlength="24" placeholder="玩家 ${i + 1}" autocomplete="off" autocapitalize="off" enterkeyhint="next">
      <button type="button" title="移除玩家 ${i + 1}" class="icon-button remove" data-action="remove-player" data-value="${i}" aria-label="移除玩家 ${i + 1}" ${draft.names.length <= 3 ? 'disabled' : ''}>${icon('close')}</button></div>`).join('');
  }
  function setup() {
    const cap = { nian: 7, dice: 8 }[draft.mode] || 10;
    const fixedRounds = draft.mode === 'nian' || draft.mode === 'dice';
    main.innerHTML = `<div class="flow setup"><button type="button" class="back-link" data-action="home">${icon('left')} 返回首页</button>
      <div class="page-intro"><h1>谁来上场？</h1><p>把名字填好，手机在桌上轮流传。留空也能开赛。</p></div>
      <form id="setup-form" class="setup-grid">
        <section class="panel players-panel" aria-labelledby="players-title"><div class="panel-heading"><h2 id="players-title">今晚的玩家</h2><span class="tiny-tag">${draft.names.length} / ${cap} 人</span></div><div id="name-list">${nameRows()}</div>
          <button type="button" class="add-player" data-action="add-player" ${draft.names.length >= cap ? 'disabled' : ''}>${icon('plus')} 添加玩家</button></section>
        <section class="panel settings-panel" aria-labelledby="settings-title"><div class="panel-heading"><h2 id="settings-title">开场设置</h2></div>
          <fieldset><legend>玩法</legend><div class="option-grid">${Object.entries(modes).map(([id, m]) => `<label class="option tint-${m.theme}"><input type="radio" name="mode" value="${id}" ${id === draft.mode ? 'checked' : ''}><span>${icon(m.icon)} ${m.name}</span></label>`).join('')}</div></fieldset>
          ${fixedRounds ? `<fieldset><legend>轮数</legend><div class="option-grid round-options"><label class="option tint-lime"><input type="radio" name="count" value="5" checked><span>5 轮</span></label></div></fieldset>` : `<fieldset><legend>轮数 <span>每轮全员都玩</span></legend><div class="option-grid round-options">${G.presets.map(n => `<label class="option tint-lime"><input type="radio" name="count" value="${n}" ${n === draft.count ? 'checked' : ''}><span>${n} 轮</span></label>`).join('')}</div></fieldset>`}
          <p class="form-error" id="setup-error" role="alert" hidden></p><button class="button primary wide" type="submit">开始比赛 ${icon('arrow')}</button>
        </section>
      </form></div>`;
  }
  function matchHeader() {
    const m = modes[G.roundOf(g).type];
    return `<div class="match-top"><button class="back-link" type="button" data-action="home">${icon('left')} 首页</button><button class="back-link score-link" type="button" data-action="score">${icon('list')} 积分榜</button></div>
      <div class="match-meta"><span class="tiny-tag tint-${m.theme}">${icon(m.icon)} ${m.name}</span><span class="round-count">第 <strong>${pad(g.round + 1)}</strong> / ${pad(g.count)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${g.rounds.map((_, i) => `<i class="${i <= g.round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function turnHeader(player) {
    return `<div class="turn-header">${avatar(player, g.players[player])}<div><strong>${escape(g.players[player])}</strong><small>本轮 ${g.turn + 1} / ${g.players.length} 位</small></div></div>`;
  }
  function timer() {
    return `<div class="timer"><span id="timer-label">剩余时间</span><strong id="timer-value"></strong><div class="time-track" aria-hidden="true"><i id="time-progress"></i></div><span class="sr-only" id="timer-alert" role="status"></span></div>`;
  }
  function handoff(type, player) {
    const name = escape(g.players[player]);
    const hints = { rush: '接到手机再开始。题目一出现，计时就开始。', vote: '接到手机再打开题目。选项在全员投完前不会公开。', clue: '出题人自己看屏幕，其他人先别偷看。', truth: '接到手机的人来选：真心话还是大冒险。其他人准备围观。', likely: '接到手机的人当主持人：念题、数一二三。' };
    return `<div class="game-card handoff">
      ${avatar(player, g.players[player], 'large')}<h1>传给 ${name}</h1><p>${hints[type]}</p>
      <span class="turn-step">本轮 ${g.turn + 1} / ${g.players.length} 位</span>
      ${button(`我是 ${name}，${type === 'vote' ? '打开题目' : '准备好了'}`, 'begin', { icon: 'arrow' })}</div>`;
  }
  function play(type, player) {
    const q = G.questionOf(g);
    if (type === 'vote') return `<div class="game-card play-card">${turnHeader(player)}
      <div class="prompt"><span class="eyebrow accent-text">秘密投票</span><h1>${escape(q[0])}</h1><p>选好就传手机，别说出你的选择。</p></div>
      <div class="vote-choices">${['A', 'B'].map((letter, i) => `<button type="button" class="vote-choice tint-${i ? 'peach' : 'purple'}" data-action="vote" data-value="${letter}"><span>${letter}</span><strong>${escape(q[i+1])}</strong>${icon('arrow')}</button>`).join('')}</div><button class="back-link" type="button" data-action="vote" data-value="skip">跳过本次投票</button></div>`;
    if (type === 'rush') return `<div class="game-card play-card">${turnHeader(player)}${timer()}
      <div class="prompt"><span class="eyebrow accent-text">说出三个</span><h1>${escape(q)}</h1><p>大声说出答案，其他玩家一起判定。</p></div>
      <div class="play-actions">${button('没过 / 跳过', 'rush-result', { variant: 'secondary', data: 'no' })}${button('通过 · +2 分', 'rush-result', { icon: 'check', data: 'yes' })}</div></div>`;
    if (type === 'likely') return `<div class="game-card play-card">${turnHeader(player)}
      <div class="prompt"><span class="eyebrow accent-text">主持人念题</span><h1>${escape(q)}</h1><p>大声念题，数「一、二、三」，全员同时指人。被指最多的，就点下面。</p></div>
      <div class="guess-list">${g.players.map((name, i) => `<button type="button" class="guess-button" data-action="likely-result" data-value="${i}">${avatar(i, name)}<strong>${escape(name)}</strong>${icon('arrow')}</button>`).join('')}</div></div>`;
    if (type === 'truth') {
      if (g.stage === 'pick') return `<div class="game-card play-card">${turnHeader(player)}
        <div class="prompt"><span class="eyebrow accent-text">轮到你了</span><h1>真心话，还是大冒险？</h1><p>选完别反悔。全桌围观，完成 +2 分。</p></div>
        <div class="vote-choices">
          <button type="button" class="vote-choice tint-peach" data-action="truth-pick" data-value="truth"><span>心</span><strong>真心话</strong>${icon('arrow')}</button>
          <button type="button" class="vote-choice tint-pink" data-action="truth-pick" data-value="dare"><span>险</span><strong>大冒险</strong>${icon('arrow')}</button>
        </div></div>`;
      const text = G.banks[g.prompt.type][g.prompt.idx];
      return `<div class="game-card play-card">${turnHeader(player)}
        <div class="prompt"><span class="eyebrow accent-text">${g.prompt.type === 'truth' ? '真心话' : '大冒险'}</span><h1>${escape(text)}</h1><p>全桌判定：完成 +2，认怂 0 分。</p></div>
        <div class="play-actions">${button('认怂 · 没完成', 'truth-result', { variant: 'secondary', data: 'no' })}${button('完成 · +2 分', 'truth-result', { icon: 'check', data: 'yes' })}</div></div>`;
    }
    if (g.claimed) return `<div class="game-card play-card">${turnHeader(player)}<div class="prompt"><span class="eyebrow accent-text">停止计时</span><h1>第一个猜中的是？</h1><p>猜中者和出题人各得 1 分。</p></div><div class="guess-list">${g.players.map((name, i) => i === player ? '' : `<button type="button" class="guess-button" data-action="clue-result" data-value="${i}">${avatar(i, name)}<strong>${escape(name)}</strong>${icon('arrow')}</button>`).join('')}</div>${button('改判为没人猜中', 'clue-result', { variant: 'secondary', data: 'none' })}</div>`;
    return `<div class="game-card play-card">${turnHeader(player)}${timer()}<div class="prompt"><span class="eyebrow accent-text">给队友描述这个词</span><h1>${escape(q[0])}</h1><p>不能说目标词里的字，也不能说：</p><div class="forbidden">${q.slice(1).map(word => `<span>${escape(word)}</span>`).join('')}</div></div>
      <div class="play-actions">${button('没人猜中 / 跳过', 'clue-result', { variant: 'secondary', data: 'none' })}${button('有人猜中', 'claim', { icon: 'check' })}</div></div>`;
  }
  function reveal() {
    const q = G.questionOf(g);
    const a = g.votes.filter(v => v.choice === 'A').length;
    const b = g.votes.length - a;
    return `<div class="game-card play-card"><div class="prompt reveal-prompt"><span class="eyebrow accent-text">本轮投票结束</span><h1>${!g.votes.length ? '无人投票' : a === b ? '打成平手' : `${a > b ? 'A' : 'B'} 队胜出`}</h1><p>${!g.votes.length ? '所有人都跳过，本轮不计分。' : a === b ? '两边票数相同，投过票的人各 +1 分。' : '票多的一队每人 +2 分。'}</p></div>
      <div class="vote-results">${[a,b].map((count, i) => `<div class="vote-result tint-${i ? 'peach' : 'purple'}"><span class="result-letter">${i ? 'B' : 'A'}</span><span><strong>${escape(q[i+1])}</strong><small>${g.votes.filter(v => v.choice === (i ? 'B' : 'A')).map(v => escape(g.players[v.player])).join('、') || '无人选择'}</small></span><b>${count} 票</b></div>`).join('')}</div>
      ${button('查看积分榜', 'reveal-next', { icon: 'arrow' })}</div>`;
  }
  function ranking() {
    return `<ol class="ranking">${G.ranking(g.points).map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number" aria-label="第 ${place} 名">${pad(place)}</span>${avatar(player, g.players[player])}<strong>${escape(g.players[player])}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>`;
  }
  function board() {
    const final = g.phase === 'final';
    const sorted = G.ranking(g.points);
    const winners = sorted.filter(entry => entry.place === 1).map(entry => escape(g.players[entry.player]));
    return `<div class="game-card board-card ${final ? 'final-card' : ''}"><div class="board-intro"><span class="mode-icon tint-lime">${icon(final ? 'trophy' : 'list')}</span><div><h1>${final ? '今晚冠军' : `第 ${g.round + 1} 轮积分榜`}</h1></div></div>
      ${final ? `<p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>` : ''}${ranking()}
      ${!final && g.round + 1 < g.count ? '<p class="score-note">中场歇口气：碰杯、喝水，或直接下一轮。</p>' : ''}
      <div class="play-actions">${final ? `${button('回到首页', 'home', { variant: 'secondary' })}${button('原班人马再来一局', 'replay', { icon: 'rotate' })}` : button(g.round + 1 === g.count ? '公布冠军' : '下一轮', 'next-round', { icon: 'arrow' })}</div></div>`;
  }
  function nianCard(card, opts = {}) {
    const sel = opts.selected ? ' selected' : '';
    const face = opts.faceDown ? ' face-down' : '';
    const action = opts.action ? ` data-action="${opts.action}" data-value="${escape(card.uid)}"` : '';
    const tag = opts.action ? 'button' : 'span';
    return `<${tag} class="nian-card${sel}${face}"${action}${opts.action ? ' type="button"' : ''}>${opts.faceDown ? '<span class="card-back">🎴</span>' : `<span class="card-emoji">${card.emoji}</span><span class="card-name">${card.name}</span>`}</${tag}>`;
  }
  function nianHeader() {
    return `<div class="match-top"><button class="back-link" type="button" data-action="home">${icon('left')} 首页</button><button class="back-link score-link" type="button" data-action="score">${icon('list')} 积分榜</button></div>
      <div class="match-meta"><span class="tiny-tag tint-red">${icon('mask')} 年兽牌</span><span class="round-count">第 <strong>${pad(Math.min(g.round + 1, g.totalRounds))}</strong> / ${pad(g.totalRounds)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${Array.from({ length: g.totalRounds }, (_, i) => `<i class="${i <= g.round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function nianHandoff() {
    const p = g.currentPlayer;
    const name = escape(g.players[p]);
    const pileCount = g.pile.reduce((s, e) => s + e.cards.length, 0);
    return `<div class="game-card handoff">
      ${avatar(p, g.players[p], 'large')}<h1>传给 ${name}</h1><p>接到手机再看牌。其他人别偷看屏幕。</p>
      <span class="turn-step">${g.theme.emoji} 本轮声称「${g.theme.name}」${pileCount ? ` · 桌面已扣 ${pileCount} 张` : ' · 你是第一个出牌的'}</span>
      ${button(`我是 ${name}，看牌`, 'nian-begin', { icon: 'arrow' })}</div>`;
  }
  function nianPlay() {
    const p = g.currentPlayer;
    const hand = g.hands[p];
    const peek = g.peek[p];
    const pileCount = g.pile.reduce((s, e) => s + e.cards.length, 0);
    const canChallenge = !!g.lastPlay;
    const selCount = g.selected.length;
    return `<div class="game-card play-card nian-play">${turnHeaderNian(p)}
      <div class="prompt"><span class="eyebrow accent-text">本轮主题</span><h1>${g.theme.emoji} ${g.theme.name}</h1><p>出牌时声称「全是${g.theme.name}」。🎆烟花算任何牌。👻年兽是侦察弹。</p></div>
      <div class="nian-peek"><span class="peek-label">${icon('eye')} 你偷看到 ${escape(g.players[peek.from])} 的一张牌：</span>${nianCard(peek.card)}</div>
      <div class="nian-hand-label">你的手牌 <small>选 1–3 张暗扣出牌</small></div>
      <div class="nian-hand">${hand.map(c => nianCard(c, { action: 'nian-select', selected: g.selected.includes(c.uid) })).join('')}</div>
      <div class="nian-pile-info">桌面暗牌：${pileCount} 张${canChallenge ? ` · 上家 ${escape(g.players[g.lastPlay.player])} 扣了 ${g.lastPlay.cards.length} 张` : ''}</div>
      <div class="play-actions">
        ${canChallenge ? button('质疑上家！', 'nian-challenge', { variant: 'secondary', icon: 'eye' }) : ''}
        ${button(`出牌 · 声称全是${g.theme.name}${selCount ? ` (${selCount})` : ''}`, 'nian-play', { disabled: !selCount, icon: 'arrow' })}
      </div></div>`;
  }
  function turnHeaderNian(player) {
    return `<div class="turn-header">${avatar(player, g.players[player])}<div><strong>${escape(g.players[player])}</strong><small>手牌 ${g.hands[player].length} 张</small></div></div>`;
  }
  function nianReveal() {
    const r = g.revealResult;
    if (r.type === 'draw') {
      return `<div class="game-card play-card"><div class="nian-result-banner draw"><h1>全员出完，无人质疑</h1><p>所有牌都暗扣完了，本轮不计分。</p></div>
        <div class="play-actions">${button(g.round + 1 >= g.totalRounds ? '公布冠军' : '下一轮', 'nian-next', { icon: 'arrow' })}</div></div>`;
    }
    const claimer = escape(g.players[r.claimer]);
    const challenger = escape(g.players[r.challenger]);
    const isLie = r.type === 'lie';
    const title = isLie ? '抓到骗子！' : '全是真的';
    const desc = isLie ? `${claimer} 说了谎` : `${challenger} 看走眼了`;
    const delta = isLie
      ? `<span class="minus">${claimer} −2</span><span class="plus">${challenger} +2</span>`
      : `<span class="minus">${challenger} −2</span><span class="plus">${claimer} +2</span>`;
    return `<div class="game-card play-card"><div class="nian-result-banner ${r.type}"><h1>${title}</h1><p>${desc}</p><div class="nian-score-delta">${delta}</div></div>
      <div class="nian-reveal-cards"><span class="reveal-label">${claimer} 暗扣的牌翻开：</span><div class="nian-hand">${r.cards.map(c => nianCard(c)).join('')}</div></div>
      <div class="play-actions">${button(g.round + 1 >= g.totalRounds ? '公布冠军' : '下一轮', 'nian-next', { icon: 'arrow' })}</div></div>`;
  }
  function nianGhost() {
    const r = g.revealResult;
    const claimer = escape(g.players[r.claimer]);
    return `<div class="game-card play-card nian-ghost-card"><div class="nian-result-banner draw" style="border-color:#8a5a2444;background:linear-gradient(160deg,#332013,#241810)"><h1 style="color:var(--gold-bright)">年兽现身！</h1><p>${claimer} 打出了年兽牌。不扣分——但情报泄露了。</p></div>
      <div class="nian-reveal-cards"><span class="reveal-label">翻开的牌：</span><div class="nian-hand">${r.cards.map(c => nianCard(c)).join('')}</div></div>
      <div class="nian-ghost-reveals">${g.ghostReveals.map(({ player, card }) => `<div class="ghost-reveal-row">${avatar(player, g.players[player])}<strong>${escape(g.players[player])}</strong>${nianCard(card)}</div>`).join('')}</div>
      <div class="play-actions">${button(g.round + 1 >= g.totalRounds ? '公布冠军' : '下一轮', 'nian-next', { icon: 'arrow' })}</div></div>`;
  }
  function nianFinal() {
    const sorted = N.ranking(g.points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(g.players[e.player]));
    return `<div class="game-card board-card final-card"><div class="board-intro"><span class="mode-icon tint-red">${icon('trophy')}</span><div><h1>今晚冠军</h1></div></div>
      <p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>
      <ol class="ranking">${sorted.map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number">${pad(place)}</span>${avatar(player, g.players[player])}<strong>${escape(g.players[player])}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>
      <div class="play-actions">${button('回到首页', 'home', { variant: 'secondary' })}${button('原班人马再来一局', 'nian-replay', { icon: 'rotate' })}</div></div>`;
  }
  const PIP_MAP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function die(v, cls = '') {
    return `<span class="die${v === 1 ? ' wild' : ''}${cls ? ` ${cls}` : ''}" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => PIP_MAP[v].includes(i) ? '<i class="pip"></i>' : '<i></i>').join('')}</span>`;
  }
  function diceHeader() {
    return `<div class="match-top"><button class="back-link" type="button" data-action="home">${icon('left')} 首页</button><button class="back-link score-link" type="button" data-action="score">${icon('list')} 积分榜</button></div>
      <div class="match-meta"><span class="tiny-tag tint-blue">${icon('dice')} 大话骰</span><span class="round-count">第 <strong>${pad(Math.min(g.round + 1, g.totalRounds))}</strong> / ${pad(g.totalRounds)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${Array.from({ length: g.totalRounds }, (_, i) => `<i class="${i <= g.round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function diceHandoff() {
    const p = g.currentPlayer;
    const name = escape(g.players[p]);
    const bidInfo = g.bid ? `当前叫价：「${g.bid.qty} 个 ${g.bid.face}」` : '你是第一个叫价的';
    return `<div class="game-card handoff">
      ${avatar(p, g.players[p], 'large')}<h1>传给 ${name}</h1><p>只有你能看这屏。看看自己的骰子，跟价或质疑。</p>
      <span class="turn-step">${bidInfo} · 1 是癞子</span>
      ${button(`我是 ${name}，看骰子`, 'dice-begin', { icon: 'arrow' })}</div>`;
  }
  function dicePlay() {
    const p = g.currentPlayer;
    const hand = g.hands[p];
    const bid = g.bid;
    const maxQty = g.players.length * D.DICE;
    const myCount = hand.filter(d => bid && (d === bid.face || d === 1)).length;
    const qtyButtons = Array.from({ length: maxQty }, (_, i) => i + 1).map(q => {
      const qtyOk = !bid || q > bid.qty || (q === bid.qty && bid.face < 6);
      return `<button type="button" class="bid-pill${g.selQty === q ? ' selected' : ''}" data-action="dice-sel-qty" data-value="${q}" ${qtyOk ? '' : 'disabled'}>${q}</button>`;
    }).join('');
    const faceButtons = [2, 3, 4, 5, 6].map(f => {
      const faceOk = g.selQty > 0 && D.canRaise(bid, g.selQty, f);
      return `<button type="button" class="bid-pill face${g.selFace === f ? ' selected' : ''}" data-action="dice-sel-face" data-value="${f}" ${faceOk ? '' : 'disabled'}>${f}</button>`;
    }).join('');
    const ready = g.selQty > 0 && g.selFace > 0 && D.canRaise(bid, g.selQty, g.selFace);
    return `<div class="game-card play-card dice-play">${turnHeaderNian(p)}
      ${bid ? `<div class="dice-bid-banner"><span>当前叫价</span><strong>${bid.qty} 个 ${bid.face}</strong><small>叫价人：${escape(g.players[bid.player])} · 你手里${bid.face === 1 ? '癞子' : `${bid.face} 点和癞子`}共 ${myCount} 个</small></div>` : `<div class="dice-bid-banner"><span>当前叫价</span><strong>还没有</strong><small>你开价，怎么吹都行</small></div>`}
      <div class="nian-hand-label">你的骰子 <small>只有你能看到</small></div>
      <div class="dice-row">${hand.map(v => die(v)).join('')}</div>
      <div class="nian-hand-label">加码叫价 <small>数量或点数必须比现在高</small></div>
      <div class="bid-label">数量（个）</div>
      <div class="bid-row">${qtyButtons}</div>
      <div class="bid-label">点数</div>
      <div class="bid-row">${faceButtons}</div>
      <div class="play-actions">
        ${bid ? button('开盅质疑！', 'dice-challenge', { variant: 'secondary', icon: 'eye' }) : ''}
        ${button(`叫「${g.selQty && g.selFace ? `${g.selQty} 个 ${g.selFace}` : '价'}」`, 'dice-raise', { disabled: !ready, icon: 'arrow' })}
      </div></div>`;
  }
  function diceReveal() {
    const r = g.revealResult;
    const bidder = escape(g.players[r.bidder]);
    const challenger = escape(g.players[r.challenger]);
    const met = r.type === 'truth';
    const title = met ? '叫价成立！' : '吹牛被抓！';
    const delta = met
      ? `<span class="minus">${challenger} −2</span><span class="plus">${bidder} +2</span>`
      : `<span class="minus">${bidder} −2</span><span class="plus">${challenger} +2</span>`;
    return `<div class="game-card play-card"><div class="nian-result-banner ${r.type}"><h1>${title}</h1><p>叫价「${r.qty} 个 ${r.face}」，全桌实际 ${r.total} 个（癞子算数）</p><div class="nian-score-delta">${delta}</div></div>
      <div class="nian-ghost-reveals">${r.hands.map((hand, i) => `<div class="ghost-reveal-row">${avatar(i, g.players[i])}<strong>${escape(g.players[i])}</strong><span class="dice-row small">${hand.map(v => die(v)).join('')}</span></div>`).join('')}</div>
      <div class="play-actions">${button(g.round + 1 >= g.totalRounds ? '公布冠军' : '下一轮', 'dice-next', { icon: 'arrow' })}</div></div>`;
  }
  function diceFinal() {
    const sorted = D.ranking(g.points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(g.players[e.player]));
    return `<div class="game-card board-card final-card tint-blue"><div class="board-intro"><span class="mode-icon tint-blue">${icon('trophy')}</span><div><h1>今晚冠军</h1></div></div>
      <p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>
      <ol class="ranking">${sorted.map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number">${pad(place)}</span>${avatar(player, g.players[player])}<strong>${escape(g.players[player])}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>
      <div class="play-actions">${button('回到首页', 'home', { variant: 'secondary' })}${button('原班人马再来一局', 'dice-replay', { icon: 'rotate' })}</div></div>`;
  }
  function diceMatch() {
    const content = g.phase === 'handoff' ? diceHandoff() : g.phase === 'play' ? dicePlay() : g.phase === 'reveal' ? diceReveal() : diceFinal();
    main.innerHTML = `<div class="flow match tint-blue">${diceHeader()}${content}</div>`;
  }
  function nianMatch() {
    const content = g.phase === 'handoff' ? nianHandoff() : g.phase === 'play' ? nianPlay() : g.phase === 'reveal' ? nianReveal() : g.phase === 'ghost' ? nianGhost() : nianFinal();
    main.innerHTML = `<div class="flow match tint-red">${nianHeader()}${content}</div>`;
  }
  function match() {
    if (g.game === 'nian') { nianMatch(); return; }
    if (g.game === 'dice') { diceMatch(); return; }
    const type = G.roundOf(g).type;
    const player = G.playerOf(g);
    const content = g.phase === 'handoff' ? handoff(type, player) : g.phase === 'play' ? play(type, player) : g.phase === 'reveal' ? reveal() : board();
    main.innerHTML = `<div class="flow match tint-${modes[type].theme}">${matchHeader()}${content}</div>`;
  }
  function render(next = screen, focus = true) {
    screen = next;
    const y = window.scrollY;
    if (screen === 'setup') setup();
    else if (screen === 'match') match();
    else home();
    wasExpired = false;
    paintTimers();
    if (focus) {
      const heading = main.querySelector('h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else window.scrollTo(0, y);
  }
  function paintTimers() {
    const { year, days, hours, minutes, seconds, total } = G.countdown();
    const clockMini = document.querySelector('#clock-mini');
    if (clockMini) {
      document.querySelector('#edition').textContent = `跨年派对 · ${year}`;
      clockMini.textContent = total ? `${days ? `${days} 天 ` : ''}${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : '新年快乐';
    }
    const clockFull = document.querySelector('#clock-full');
    if (clockFull) {
      clockFull.querySelectorAll('strong').forEach((el, i) => { el.textContent = pad([days, hours, minutes, seconds][i]); });
      document.querySelector('#clock-caption').textContent = total ? `以本机时间为准 · 迎接 ${year} 年` : `${year}，新年快乐！`;
    }
    const timerValue = document.querySelector('#timer-value');
    if (!timerValue) return;
    const remaining = Math.max(0, g.deadline - Date.now());
    const base = G.roundOf(g).type === 'rush' ? 5000 : 25000;
    timerValue.textContent = `${pad(Math.ceil(remaining / 1000))} 秒`;
    document.querySelector('#time-progress').style.transform = `scaleX(${remaining / base})`;
    if (!remaining && !wasExpired) {
      wasExpired = true;
      document.querySelector('#timer-label').textContent = '时间到';
      document.querySelector('#timer-alert').textContent = '时间到';
      timerValue.closest('.timer').classList.add('expired');
      const claim = document.querySelector('[data-action="claim"]');
      if (claim) { claim.disabled = true; claim.textContent = '时间到 · 未猜中'; }
    }
  }
  function dialog(title, content) {
    if (!overlay.open) restoreFocus = document.activeElement;
    overlay.innerHTML = `<div class="dialog-frame"><div class="dialog-head"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close" type="button" aria-label="关闭" autofocus>${icon('close')}</button></div>${content}</div>`;
    if (!overlay.open) overlay.showModal();
    else overlay.querySelector('[autofocus]').focus();
    paintTimers();
  }
  function openSetup(mode) {
    draft.mode = mode;
    if (active()) {
      pendingMode = mode;
      dialog('开始新的派对？', `<p class="dialog-copy">现在的比赛还没结束。新建会清空这场比赛的进度。</p><div class="play-actions">${button('保留比赛', 'close', { variant: 'secondary' })}${button('新建派对', 'confirm-new', { icon: 'arrow' })}</div>`);
      return;
    }
    render('setup');
  }
  function start(names, mode, count) {
    g = mode === 'nian' ? N.create(names) : mode === 'dice' ? D.create(names) : G.create(names, mode, count);
    persist();
    render('match');
  }
  function changeMatch(mutator) { mutator(); persist(); render('match'); }
  function editNames(action, index) {
    const cap = { nian: 7, dice: 8 }[draft.mode] || 10;
    if (action === 'add-player' && draft.names.length < cap) { draft.names.push(''); index = draft.names.length - 1; }
    if (action === 'remove-player' && draft.names.length > 3) { draft.names.splice(index, 1); index = Math.min(index, draft.names.length - 1); }
    render('setup', false);
    main.querySelector(`#player-${index}`)?.focus();
  }
  document.addEventListener('input', event => {
    const el = event.target;
    if (el.matches('[data-name]')) draft.names[Number(el.dataset.name)] = el.value;
    else if (el.matches('input[name="mode"]')) {
      draft.mode = el.value;
      const cap = { nian: 7, dice: 8 }[el.value] || 10;
      if (draft.names.length > cap) draft.names = draft.names.slice(0, cap);
      render('setup', false);
    }
    else if (el.matches('input[name="count"]')) draft.count = Number(el.value);
    if (el.closest('#setup-form')) document.querySelector('#setup-error').hidden = true;
  });
  main.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing || !event.target.matches('[data-name]')) return;
    const next = document.querySelector(`#player-${Number(event.target.dataset.name) + 1}`);
    if (next) { event.preventDefault(); next.focus(); }
  });
  main.addEventListener('submit', event => {
    if (event.target.id !== 'setup-form') return;
    event.preventDefault();
    try { start(draft.names, draft.mode, draft.count); }
    catch (error) {
      if (!(error instanceof RangeError)) throw error;
      const output = document.querySelector('#setup-error');
      output.textContent = error.message;
      output.hidden = false;
    }
  });
  overlay.addEventListener('close', () => {
    const target = restoreFocus;
    restoreFocus = null;
    if (target?.isConnected && document.activeElement === document.body) target.focus({ preventScroll: true });
  });
  overlay.addEventListener('click', event => { if (event.target === overlay) overlay.close(); });
  document.addEventListener('click', event => {
    const el = event.target.closest('button[data-action]');
    if (!el || el.disabled) return;
    const { action, value } = el.dataset;
    switch (action) {
      case 'home': render('home'); break;
      case 'setup': openSetup('mix'); break;
      case 'mode': openSetup(value); break;
      case 'resume': render('match'); break;
      case 'close': overlay.close(); break;
      case 'confirm-new': overlay.close(); g = null; persist(); draft.mode = pendingMode; render('setup'); break;
      case 'add-player': case 'remove-player': editNames(action, Number(value)); break;
      case 'begin': changeMatch(() => G.begin(g)); break;
      case 'rush-result': changeMatch(() => G.resolve(g, value === 'yes')); break;
      case 'vote': changeMatch(() => G.resolve(g, value)); break;
      case 'claim':
        if (Date.now() < g.deadline) changeMatch(() => { g.claimed = true; g.deadline = null; });
        else paintTimers();
        break;
      case 'clue-result': changeMatch(() => { g.claimed = false; G.resolve(g, value === 'none' ? null : Number(value)); }); break;
      case 'reveal-next': changeMatch(() => { g.phase = 'board'; }); break;
      case 'next-round': changeMatch(() => G.nextRound(g)); break;
      case 'replay': start(g.players, g.mode, g.count); break;
      case 'nian-begin': changeMatch(() => N.begin(g)); break;
      case 'nian-select': changeMatch(() => N.toggleSelect(g, value)); break;
      case 'nian-play': changeMatch(() => N.playCards(g)); break;
      case 'nian-challenge': changeMatch(() => N.challenge(g)); break;
      case 'nian-next': changeMatch(() => N.nextRound(g)); break;
      case 'nian-replay': start(g.players, 'nian', 5); break;
      case 'truth-pick': changeMatch(() => G.resolve(g, value)); break;
      case 'truth-result': changeMatch(() => G.resolve(g, value === 'yes')); break;
      case 'likely-result': changeMatch(() => G.resolve(g, Number(value))); break;
      case 'dice-begin': changeMatch(() => D.begin(g)); break;
      case 'dice-sel-qty': changeMatch(() => D.setSel(g, 'qty', Number(value))); break;
      case 'dice-sel-face': changeMatch(() => D.setSel(g, 'face', Number(value))); break;
      case 'dice-raise': changeMatch(() => D.raise(g)); break;
      case 'dice-challenge': changeMatch(() => D.challenge(g)); break;
      case 'dice-next': changeMatch(() => D.nextRound(g)); break;
      case 'dice-replay': start(g.players, 'dice', 5); break;
      case 'score': dialog('实时积分榜', `${ranking()}<p class="dialog-copy">排名相同表示当前同分。</p>`); break;
      case 'rules': dialog('这桌怎么玩？', `<p class="dialog-copy">3–10 人围桌共用一部手机。每轮每人都有机会，累计积分最高的人赢。同分并列。</p><div class="rule-list">${Object.values(G.modes).map(m => `<div class="rule tint-${m.theme}"><span class="mode-icon">${icon(m.icon)}</span><div><strong>${m.name}</strong><p>${m.rule}</p></div></div>`).join('')}<div class="rule tint-red"><span class="mode-icon">${icon('mask')}</span><div><strong>年兽牌</strong><p>${modes.nian.rule}</p></div></div><div class="rule tint-blue"><span class="mode-icon">${icon('dice')}</span><div><strong>大话骰</strong><p>${modes.dice.rule}</p></div></div></div><p class="dialog-copy">喝什么自选，不喝也能拿冠军；任何回合都可跳过不强迫。</p>`); break;
      case 'clock': dialog('跨年倒计时', `<div class="clock-full" id="clock-full" role="timer">${['天','时','分','秒'].map(unit => `<div><strong>00</strong><span>${unit}</span></div>`).join('')}</div><p class="dialog-copy" id="clock-caption"></p>`); break;
    }
  });
  fillIcons(document.querySelector('.masthead'));
  render('home', false);
  setInterval(paintTimers, 140);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) paintTimers(); });
  if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();
