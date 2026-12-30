(() => {
  'use strict';
  const modes = {
    rush: { name: '5 秒三连', category: '反应赛', icon: 'bolt', theme: 'lime', desc: '5 秒说出三个答案。想太久，这分就没了。', rule: '每人一次机会，5 秒内说出 3 个有效答案得 2 分，由其他玩家判定。' },
    vote: { name: '默契站队', category: '默契赛', icon: 'split', theme: 'purple', desc: '全员秘密选边，看看谁最懂这桌朋友。', rule: '每人秘密选 A 或 B。票多的一边每人得 2 分；平票时投过票的人各得 1 分。' },
    clue: { name: '禁词传声', category: '猜词赛', icon: 'chat', theme: 'peach', desc: '不说禁用词，让全桌在 25 秒内猜中。', rule: '每人轮流描述一次，不能说目标词里的字或任何禁词。25 秒内，第一个猜中者和出题人各得 1 分。' },
    truth: { name: '真心话大冒险', category: '酒桌经典', icon: 'flame', theme: 'peach', desc: '真心话还是大冒险？全桌围观你表演。', rule: '每人轮流选真心话或大冒险，抽到题目当场执行。全桌判定完成 +2 分，认怂不得分。' },
    likely: { name: '谁最有可能', category: '派对经典', icon: 'people', theme: 'pink', desc: '一二三，一起指向那个人。', rule: '主持人念题，数一二三，全员同时指人。被指最多的人 +2 分，由主持人点选。积分最高的是今晚显眼包。' },
  };
  const rush = [
    '新年想吃的东西','跨年夜可能听到的声音','适合派对的零食','会发光的东西','冬天会穿的东西','可以碰杯的饮品',
    'KTV 里常见的东西','聚会迟到的理由','一年里让人开心的小事','可以买来当礼物的东西','圆形的食物','带颜色的水果',
    '早起的坏处','适合散步的地方','能放进口袋的东西','朋友聚会的合影姿势','不想在新年做的事','家里找不到遥控器时会翻的地方',
    '带「大」字的词','有翅膀的动物','适合火锅的食材','发消息不回的借口','常见的手机铃声来源','适合团建的游戏',
    '去旅行会带的东西','橙色的东西','需要排队的地方','带「火」字的词','值得庆祝的小事','小时候爱看的动画',
    '粗细不同的长条形食物','不需要用电的东西','可以发出响声的乐器','新年可以许的愿','冰箱里常见的东西','海边能看到的东西',
  ];
  const vote = [
    ['如果现在可以选，你更想怎么跨年？','在外面热闹到零点','和熟人宅家跨年'],
    ['明年免费学一项技能，你选？','学会做大餐','学会弹乐器'],
    ['临时收到一天假，你会？','立刻出门玩','在家睡到自然醒'],
    ['聚会快结束了，你更可能说？','再玩一局','拍张合照吧'],
    ['新年礼物只选一个？','一张旅行票','一笔购物金'],
    ['朋友发来一个离谱故事，你先？','追问后续','发一个表情包'],
    ['如果要挑一个年度纪念品？','一页手写日记','一张拍立得'],
    ['跨年夜吃什么更合适？','热气腾腾的火锅','好看好吃的甜点'],
    ['如果派对有个隐藏任务，你愿意？','偷偷让三个人笑','偷偷把三个人叫来合影'],
    ['你更想听到哪句新年祝福？','心想事成','天天开心'],
    ['只能挑一种背景音乐？','跟着点头的节拍','能全员大合唱的歌'],
    ['你更想让下一年多一点什么？','突如其来的惊喜','安安稳稳的闲暇'],
  ];
  const clue = [
    ['烟花','天空','爆炸'],['红包','压岁钱','微信'],['火锅','涮','蘸料'],['闹钟','起床','铃声'],['拍立得','相机','照片'],['麦克风','唱歌','话筒'],
    ['奶茶','珍珠','吸管'],['滑雪','雪山','滑板'],['围巾','脖子','保暖'],['泡面','热水','方便面'],['雨伞','下雨','遮'],['手机','电话','屏幕'],
    ['大头贴','拍照','机器'],['纸牌','扑克','斗地主'],['爆米花','电影院','玉米'],['牙刷','牙膏','刷牙'],['口罩','耳朵','遮脸'],['遥控器','电视','按钮'],
    ['圣诞树','礼物','十二月'],['自行车','车轮','骑'],['生日蛋糕','许愿','蜡烛'],['饺子','包','馅'],['投影仪','幕布','电影'],['手套','手指','冬天'],
    ['海豚','海洋','跳'],['快递','包裹','送'],['电梯','楼层','上下'],['气球','吹','橡胶'],['羽毛球','球拍','运动'],['太阳镜','眼睛','墨镜'],
    ['扩音器','声音','喇叭'],['扑克牌','黑桃','红桃'],['行李箱','旅行','轮子'],['火车票','铁路','车站'],['保温杯','热水','泡茶'],['仙人掌','刺','沙漠'],
  ];
  const truthBank = [
    '你手机相册里最新的自拍是什么时候拍的？给不给看？','在场的人里，你觉得谁酒量最差？','你最近一次说谎是为什么？','你暗恋过在场的人吗？',
    '你干过最丢人的酒后糗事是什么？','你现在手机电量多少？为什么不多带个充电宝？','你给在场谁的聊天置顶了？','你最近一笔冲动消费买了什么？',
    '你还偷偷关注前任的社交账号吗？','你最不想让父母知道的一件事是什么？','你觉得在场谁最可能先脱单？','你睡前最后一件事刷的是什么？',
    '你小时候干过最坏的一件事？','你最嫉妒在场谁的一点？','你遇到过最离谱的相亲对象是什么样的？','如果明天世界末日，你今晚最想干什么？',
    '你手机里最舍不得删的一张照片是什么？','你最怕被在场的谁看到什么？','你有什么从不告诉别人的怪癖？','你上次哭是什么时候？',
    '你觉得在场谁最会装醉？','你最长坚持过多久不洗头？','你做过最奇怪的梦是什么？','你偷偷给谁备注了特别的外号？',
    '如果能隐身一天，你最想干什么？','你最近撒过最幼稚的谎是什么？','在场的谁最像你的亲兄弟姐妹？为什么？','你最戒不掉的东西是什么？',
    '你给自己的颜值在今晚这桌排第几？','你手机里有什么不敢让大家翻的东西？',
  ];
  const dareBank = [
    '模仿在场一个人的语气说话，直到有人猜出是谁','用屁股写自己的名字，一笔一划写清楚','给通讯录第 5 个人打电话说「新年快乐」，挂断前不许解释',
    '站起来跳一段你现在能想起来的舞，至少 10 秒','让右边的人在你脸上画一笔，保留到下一轮结束','学猫叫三声，声音要够嗲',
    '对着窗外大喊「我是今晚最靓的仔」','和左边的人十指相扣，坚持到下一个人完成挑战','说十遍「红鲤鱼与绿鲤鱼与驴」，说错重来',
    '表演一种动物，直到有人猜中','用最撒娇的语气说「人家真的不能再喝了嘛」','当人肉手机支架，让对面的人自拍一张',
    '把你现在的签名或状态改成全桌指定的内容，保持一小时','模仿一段广告或短视频梗，全桌没人笑就算失败','给在场的某个人一个真诚的夸奖，不许重复别人夸过的',
    '闭着眼睛让别人喂一口饮料，然后猜是什么','用唱歌的方式回答接下来的三个问题','脱掉一只鞋，用袜子当手套跟对面握手',
    '发一条内容由全桌决定的朋友圈（可以分组可见）','背出在场所有人的全名，说错一个罚一口','让全桌任一人翻看你的相册最近 10 张照片',
    '做 10 个深蹲，边做边大声报数','用播音腔朗读你手机里最近的一条聊天记录','扮演服务生，给在场每个人续一次杯',
    '保持大笑 15 秒，中途停了就重来','把「喝不完，根本喝不完」用四种情绪各说一遍','跟对面的人猜拳，输了被刮十下鼻子',
    '站到椅子上宣布你的新年愿望','让左右两边的人一起给你做个新发型','模仿在场某个人喝酒的样子，被模仿的人点头才算过',
  ];
  const likelyBank = [
    '谁最可能第二天不记得今晚发生了什么？','谁最可能酒后给前任发消息？','谁最可能在 KTV 抢麦克风不撒手？','谁最可能今晚第一个断片？',
    '谁最可能半夜偷偷点外卖？','谁最可能成为在场第一个当老板的？','谁最可能第一个结婚？','谁最可能一直单身到四十岁？',
    '谁最可能半夜三点还在刷手机？','谁最可能把一个秘密憋一辈子？','谁最可能在群里发错消息还撤回失败？','谁最可能喝醉了开始跳舞？',
    '谁最可能连续加班一个月还乐在其中？','谁最可能中了彩票第二天照常上班？','谁最可能是隐藏的富二代？','谁最可能一个人养五只猫？',
    '谁最可能去蹦极不带一点犹豫？','谁最可能旅行时丢了护照？','谁最可能跟出租车司机聊一路？','谁最可能在电影院睡着还打呼？',
    '谁最可能把手机掉进火锅里？','谁最可能成为网红？','谁最可能悄悄健身三个月惊艳所有人？','谁最可能过年被催婚催到崩溃？',
    '谁最可能在超市试吃到饱？','谁最可能记得在场所有人的生日？','谁最可能迷路了还嘴硬说认得路？','谁最可能喝完这顿又偷偷去撸串？',
    '谁最可能明年突然宣布恋爱了？','谁最可能点「微辣」结果被辣哭？','谁最可能半夜看恐怖片吓得开灯睡？','谁最可能把年终奖一天花完？',
    '谁最可能在麻将桌上赢走所有人的钱？','谁最可能迟到还能编出最离谱的借口？','谁最可能是在场最后一个脱单的？',
  ];
  const banks = { rush, vote, clue, truth: truthBank, dare: dareBank, likely: likelyBank };
  const presets = [3, 5, 7];
  function shuffle(list, random) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function buildNames(input) {
    if (input.length < 3 || input.length > 10) throw new RangeError('需要 3–10 位玩家。');
    const names = input.map((s, i) => s.trim() || `玩家 ${i + 1}`);
    if (names.some(name => [...name].length > 12)) throw new RangeError('昵称最多 12 个字。');
    if (new Set(names.map(name => name.normalize('NFKC').toLowerCase())).size !== names.length) throw new RangeError('有重复昵称，改一下就能开赛。');
    return names;
  }
  function create(names, mode, count, random = Math.random) {
    const players = buildNames(names);
    if (!Object.hasOwn(modes, mode) && mode !== 'mix') throw new RangeError('请选择游戏模式。');
    if (!presets.includes(count)) throw new RangeError('请选择场次。');
    const first = shuffle(players.map((_, i) => i), random);
    const decks = Object.fromEntries(Object.entries(banks).map(([key, cards]) => [key, { remaining: shuffle(cards.map((_, i) => i), random), last: -1 }]));
    const modeKeys = Object.keys(modes);
    const rounds = Array.from({ length: count }, (_, round) => {
      const type = mode === 'mix' ? modeKeys[round % modeKeys.length] : mode;
      const rotate = round % first.length;
      const order = first.slice(rotate).concat(first.slice(0, rotate));
      const deck = decks[type];
      const questions = Array.from({ length: type === 'vote' ? 1 : players.length }, () => {
        if (!deck.remaining.length) {
          deck.remaining = shuffle(banks[type].map((_, i) => i), random);
          if (deck.remaining.at(-1) === deck.last) [deck.remaining[0], deck.remaining[deck.remaining.length - 1]] = [deck.remaining.at(-1), deck.remaining[0]];
        }
        deck.last = deck.remaining.pop();
        return deck.last;
      });
      return { type, order, questions };
    });
    const base = { players, mode, count, rounds, points: players.map(() => 0), round: 0, turn: 0, votes: [], phase: 'handoff', deadline: null };
    if (mode === 'truth') {
      base.stage = 'pick';
      base.prompt = null;
      base.promptDecks = { truth: { remaining: shuffle(truthBank.map((_, i) => i), random), last: -1 }, dare: { remaining: shuffle(dareBank.map((_, i) => i), random), last: -1 } };
    }
    return base;
  }
  const roundOf = g => g.rounds[g.round];
  const playerOf = g => roundOf(g).order[g.turn];
  const questionOf = g => { const r = roundOf(g); return banks[r.type][r.questions[r.type === 'vote' ? 0 : g.turn]]; };
  function ranking(points) {
    const sorted = points.map((score, player) => ({ player, score })).sort((a, b) => b.score - a.score || a.player - b.player);
    return sorted.map(entry => ({ ...entry, place: sorted.findIndex(e => e.score === entry.score) + 1 }));
  }
  function begin(g, now = Date.now()) {
    if (g.phase !== 'handoff') return;
    const type = roundOf(g).type;
    g.deadline = type === 'vote' ? null : now + (type === 'rush' ? 5000 : 25000);
    g.phase = 'play';
  }
  function nextTurn(g, lastPhase) {
    g.deadline = null;
    g.stage = 'pick';
    g.prompt = null;
    if (g.turn + 1 < g.players.length) { g.turn++; g.phase = 'handoff'; }
    else g.phase = lastPhase;
  }
  function resolve(g, value) {
    if (g.phase !== 'play') return;
    const player = playerOf(g);
    switch (roundOf(g).type) {
      case 'rush':
        if (typeof value !== 'boolean') return;
        if (value) g.points[player] += 2;
        nextTurn(g, 'board');
        break;
      case 'clue':
        if (value !== null && (!Number.isInteger(value) || value < 0 || value >= g.players.length || player === value)) return;
        if (value !== null) { g.points[player]++; g.points[value]++; }
        nextTurn(g, 'board');
        break;
      case 'vote':
        if (value !== 'A' && value !== 'B' && value !== 'skip') return;
        if (value !== 'skip') g.votes.push({ player, choice: value });
        nextTurn(g, 'reveal');
        if (g.phase === 'reveal') {
          const a = g.votes.filter(v => v.choice === 'A').length;
          const b = g.votes.length - a;
          for (const v of g.votes) g.points[v.player] += a === b ? 1 : (v.choice === (a > b ? 'A' : 'B') ? 2 : 0);
        }
        break;
      case 'truth':
        if (g.stage === 'pick') {
          if (value !== 'truth' && value !== 'dare') return;
          const deck = g.promptDecks[value];
          if (!deck.remaining.length) deck.remaining = shuffle(banks[value].map((_, i) => i), Math.random);
          deck.last = deck.remaining.pop();
          g.prompt = { type: value, idx: deck.last };
          g.stage = 'prompt';
        } else {
          if (typeof value !== 'boolean') return;
          if (value) g.points[player] += 2;
          nextTurn(g, 'board');
        }
        break;
      case 'likely':
        if (!Number.isInteger(value) || value < 0 || value >= g.players.length) return;
        g.points[value] += 2;
        nextTurn(g, 'board');
        break;
    }
  }
  function nextRound(g) {
    if (g.phase !== 'board') return;
    if (g.round + 1 === g.count) { g.phase = 'final'; return; }
    g.round++;
    g.turn = 0;
    g.votes = [];
    g.phase = 'handoff';
  }
  function countdown(now = new Date()) {
    const midnightToday = now.getMonth() === 0 && now.getDate() === 1;
    const year = now.getFullYear() + (midnightToday ? 0 : 1);
    const total = Math.max(0, Math.ceil((new Date(year, 0, 1) - now) / 1000));
    return { year, total, days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
  }
  globalThis.PartyGame = { modes, presets, banks, buildNames, create, roundOf, playerOf, questionOf, ranking, begin, resolve, nextRound, countdown };
})();
