(() => {
  'use strict';
  function noise(i) { return ((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1; }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function lantern(ctx, cx, top, w, h, alpha, glyph) {
    const capH = Math.max(7, h * .085);
    const bodyCy = top + capH + h * .37;
    const bodyRy = h * .37, bodyRx = w * .5;
    const halo = ctx.createRadialGradient(cx, bodyCy, bodyRx * .4, cx, bodyCy, bodyRx * 2.6);
    halo.addColorStop(0, `rgba(242,98,74,${.32 * alpha})`);
    halo.addColorStop(1, 'rgba(242,98,74,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - bodyRx * 2.8, bodyCy - bodyRx * 2.8, bodyRx * 5.6, bodyRx * 5.6);
    ctx.strokeStyle = `rgba(217,164,65,${.5 * alpha})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, top + 2); ctx.stroke();
    ctx.fillStyle = `rgba(217,164,65,${.95 * alpha})`;
    roundRect(ctx, cx - w * .3, top, w * .6, capH, 3); ctx.fill();
    const g = ctx.createRadialGradient(cx - bodyRx * .35, bodyCy - bodyRy * .3, 6, cx, bodyCy, bodyRx * 1.25);
    g.addColorStop(0, `rgba(250,128,96,${alpha})`);
    g.addColorStop(.55, `rgba(216,60,48,${alpha})`);
    g.addColorStop(1, `rgba(142,32,30,${alpha})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, bodyCy, bodyRx, bodyRy, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = `rgba(118,24,22,${.45 * alpha})`;
    ctx.lineWidth = 1.3;
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      ctx.beginPath();
      ctx.ellipse(cx, bodyCy, bodyRx * t, bodyRy, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(cx, bodyCy, bodyRx, bodyRy * .4, 0, 0, 2 * Math.PI);
    ctx.strokeStyle = `rgba(118,24,22,${.35 * alpha})`;
    ctx.stroke();
    if (glyph) {
      const s = bodyRx * .68;
      ctx.save();
      ctx.translate(cx, bodyCy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = `rgba(217,164,65,${.95 * alpha})`;
      roundRect(ctx, -s * .62, -s * .62, s * 1.24, s * 1.24, s * .1);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = `rgba(120,28,26,${alpha})`;
      ctx.font = `900 ${s * .92}px 'Songti SC', 'STSong', serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(glyph, cx, bodyCy + 2);
    }
    ctx.fillStyle = `rgba(217,164,65,${.95 * alpha})`;
    roundRect(ctx, cx - w * .24, bodyCy + bodyRy - capH * .5, w * .48, capH * .75, 3); ctx.fill();
    const tasselTop = bodyCy + bodyRy + capH * .28;
    ctx.strokeStyle = `rgba(240,194,104,${.85 * alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, tasselTop);
    ctx.quadraticCurveTo(cx - 3, tasselTop + h * .07, cx, tasselTop + h * .12);
    ctx.stroke();
    ctx.lineWidth = 1.1;
    for (const dx of [-5, -2, 1, 4]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, tasselTop + h * .11);
      ctx.lineTo(cx + dx, tasselTop + h * .17);
      ctx.stroke();
    }
  }
  function spark(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = s * .5;
    ctx.beginPath();
    [[0, -s], [s * .16, 0], [0, s], [-s * .16, 0]].forEach(([px, py], k) => k ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function draw(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(490, 290, 50, 490, 290, 430);
    glow.addColorStop(0, '#451d19');
    glow.addColorStop(.52, '#291312');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    for (let k = 0; k < 120; k++) {
      const x = 30 + noise(k + 100) * 820, y = 8 + noise(k + 900) * 700;
      const t = noise(k + 500);
      ctx.fillStyle = k % 6 === 0 ? `rgba(240,194,104,${.2 + t * .45})` : `rgba(224,86,66,${.08 + t * .26})`;
      ctx.beginPath();
      ctx.arc(x, y, t < .88 ? .6 + t * .8 : 1.9, 0, 2 * Math.PI);
      ctx.fill();
    }
    lantern(ctx, 250, 180, 78, 100, .5);
    lantern(ctx, 770, 120, 96, 124, .72);
    lantern(ctx, 497, 70, 224, 292, 1, '福');
    spark(ctx, 390, 150, 15, 'rgba(240,194,104,.75)');
    spark(ctx, 660, 470, 12, 'rgba(240,194,104,.55)');
    spark(ctx, 200, 430, 9, 'rgba(224,86,66,.5)');
    spark(ctx, 730, 620, 10, 'rgba(240,194,104,.45)');
    spark(ctx, 600, 130, 7, 'rgba(242,229,207,.5)');
    ctx.fillStyle = 'rgba(240,194,104,.8)';
    ctx.beginPath(); ctx.arc(150, 260, 3, 0, 2 * Math.PI); ctx.fill();
    ctx.beginPath(); ctx.arc(830, 380, 3.5, 0, 2 * Math.PI); ctx.fill();
  }
  globalThis.drawLanterns = draw;
})();
