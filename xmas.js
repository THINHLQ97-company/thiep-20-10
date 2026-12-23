/* =====================================================================
   THIỆP GIÁNG SINH (và các thiệp sau này)
   Nội dung thiệp (lời thư, phiếu quà) nằm trong bảng `cards` của Supabase,
   không nằm trong code: repo công khai nên viết ở đây ai cũng đọc trước được.
   - Duyên: lần đầu mở app từ giờ mở khoá (unlock_at) sẽ tự chạy 3 màn,
     xong thì thiệp được cất vào "Hộp thiệp" và phiếu quà vào Checklist.
   - Thịnh: thấy thiệp trong Hộp thiệp từ trước để xem thử, xem không làm mất lần đầu của Duyên.
   ===================================================================== */
window.XMAS = (() => {
  const SIG = `<svg class="signature" viewBox="0 0 766 308" role="img" aria-label="Chữ ký của anh"><path fill="currentColor" fill-rule="evenodd" d="M254 300 C251 299 250 295 253 292 C257 286 265 284 300 274 C304 273 312 271 318 270 C323 270 330 269 333 268 C336 268 345 266 353 265 C361 265 372 263 378 262 C384 262 397 261 407 260 C417 259 429 258 434 257 C440 257 452 256 462 255 C472 255 485 254 490 253 C495 253 513 251 528 251 C569 250 620 246 646 242 C653 241 662 240 666 240 C691 237 703 236 707 234 C709 234 713 233 714 233 C716 233 719 232 720 232 C725 229 733 230 731 234 C730 237 715 242 706 242 C704 242 695 244 688 246 C678 248 669 250 658 251 C649 251 635 253 626 254 C599 257 578 259 543 260 C524 261 507 262 505 262 C503 263 495 264 488 264 C469 266 457 267 454 267 C452 268 445 268 438 268 C420 269 404 270 370 275 C354 277 335 279 328 280 C317 281 308 282 296 285 C294 286 287 288 282 289 C276 291 270 293 268 293 C266 294 264 295 262 297 C260 301 258 301 254 300 Z M281 240 C275 234 273 228 275 212 C276 204 278 197 278 195 C279 192 281 182 283 172 C284 162 287 152 288 149 C289 147 290 142 291 138 C292 131 296 118 300 109 C301 105 303 98 305 94 C306 90 308 85 308 84 C312 72 311 72 282 71 C269 70 253 69 246 69 C237 68 225 68 206 69 C191 69 174 69 168 69 C161 69 132 69 102 69 C34 68 14 67 12 67 C8 67 7 59 9 53 C13 47 23 47 32 54 C35 56 36 56 53 57 C83 57 159 58 176 58 C222 57 240 58 270 59 C288 60 304 62 307 62 C309 63 313 63 316 63 C325 63 329 68 324 74 C322 77 319 83 317 94 C315 99 312 109 310 116 C307 123 304 132 303 137 C302 142 300 150 298 156 C297 162 295 169 295 172 C293 179 291 189 288 198 C288 202 287 209 286 216 C286 226 286 227 288 229 C291 232 294 232 300 225 C305 220 306 219 309 219 C312 219 314 218 324 208 C331 202 337 195 338 194 C340 191 353 175 364 164 C373 154 384 141 389 134 C391 131 396 125 398 122 C411 107 410 112 410 77 C411 44 411 39 407 32 C404 25 404 24 408 19 C410 16 412 13 412 12 C413 8 417 7 420 9 C425 12 435 35 436 45 C439 68 437 79 428 93 C423 100 420 111 421 115 C421 117 421 127 421 137 C422 152 422 157 424 162 C425 165 426 169 426 171 C426 178 431 179 435 173 C439 166 440 165 446 162 C450 160 452 158 454 156 C455 154 456 152 457 152 C457 152 459 150 461 148 C462 145 465 142 466 141 C467 139 469 136 470 133 C473 128 475 126 479 128 C481 130 481 130 481 139 C481 145 482 146 484 149 C487 151 487 151 493 149 C500 146 514 137 515 133 C515 132 516 129 517 127 C517 123 519 121 522 121 C527 121 528 123 527 131 C527 137 527 138 529 140 C532 143 532 143 542 137 C554 130 564 122 577 108 C591 93 591 92 592 80 C592 75 592 68 592 65 C593 62 593 58 591 53 C589 43 590 42 598 39 C607 36 610 37 613 48 C616 57 614 66 607 75 C602 83 603 85 615 88 C637 93 649 93 718 80 C724 79 732 77 736 77 C740 76 745 75 746 74 C751 72 754 73 757 76 C760 78 760 78 757 80 C756 81 750 82 744 84 C731 86 714 90 706 92 C703 93 695 95 688 96 C682 97 675 99 672 99 C667 100 645 102 636 102 C629 102 615 100 605 97 C598 95 596 97 592 105 C588 114 569 132 551 144 C532 156 531 156 522 150 C516 146 516 147 506 154 C499 158 492 161 486 161 C480 161 478 160 475 156 C474 153 472 152 471 152 C468 152 460 159 460 161 C460 161 459 163 457 164 C455 165 453 168 451 171 C447 177 430 194 427 194 C421 194 417 186 414 171 C414 166 413 162 413 161 C412 159 409 135 410 134 C410 133 409 129 407 129 C406 128 399 134 399 137 C399 137 396 141 392 146 C384 154 370 171 366 176 C365 178 361 183 357 188 C353 192 349 197 348 198 C343 205 311 233 298 241 C291 245 286 245 281 240 Z M426 79 C428 75 427 73 424 73 C422 73 421 74 420 76 C419 80 424 83 426 79 Z M429 62 C429 60 428 51 426 43 C426 41 424 40 422 41 C419 41 419 43 420 47 C421 49 422 53 422 56 C423 63 427 67 429 62 Z"/></svg>`;
  const SWEATER = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M17 7l-9 5-5 12 7 3 3-6v22h22V21l3 6 7-3-5-12-9-5c-1 3-4 5-7 5s-6-2-7-5z" fill="currentColor" fill-opacity=".25"/><path d="M17 31h14M17 36h14"/></svg>';
  const FLAKE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2"/></svg>';
  const BOW = '<svg viewBox="0 0 40 24" fill="currentColor"><path d="M20 22C12 6 2 4 2 12s10 8 18 10zM20 22c8-16 18-18 18-10s-10 8-18 10z"/><circle cx="20" cy="21" r="3"/></svg>';
  const GIFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M2 9h20M12 9v12M12 9C9 3 5 5 7 8M12 9c3-6 7-4 5-1"/></svg>';
  const CAPTION = {
    chat: 'Ngày anh lấy hết can đảm nhắn tin cho vợ.',
    talk: 'Từ hôm đó, ngày nào cũng có chuyện để kể nhau nghe.',
    date: 'Lần đầu đi chơi, anh nhớ hoài nụ cười của vợ.',
    card: 'Tấm thiệp 20/10, cây cầu đầu tiên anh bắc sang vợ.',
    heart: 'Ngày vợ gật đầu làm người yêu của anh.'
  };
  const ORN_COLORS = [['#ff6b7f','#c22a45'],['#ffd27a','#c9922a'],['#7fd0ff','#2a78c2'],['#8ee0b5','#2a8e5c'],['#c9a7ff','#7a4ccf']];
  // chỗ treo trên cây (toạ độ trong khung 300×460), treo theo thứ tự này
  const SLOTS = [[150,92],[126,130],[174,130],[100,172],[150,172],[200,172],[80,214],[127,214],[173,214],[220,214],[100,258],[150,258],[200,258],[75,296],[125,296],[175,296],[225,296]];
  const TRAY = (i, n) => { const row = i < 6 ? 0 : 1, inRow = row ? n - 6 : Math.min(n, 6), k = row ? i - 6 : i; return [150 + (k - (inRow - 1) / 2) * 48, row ? 464 : 392]; };
  /* ---------- nhạc nền: "Jingle Bells" (James Lord Pierpont, 1857, phạm vi công cộng)
     phối lo-fi chill: chậm, swing, piano điện + hợp âm jazz, bass, trống lo-fi khẽ, tiếng đĩa than.
     Tạo ngay trong trình duyệt. Nếu thiệp có content.music (file trong kho riêng tư) thì phát file đó thay. ---------- */
  const Music = (() => {
    let ctx, out, crackle, timer, on = false, u = 0, t0 = 0, noise, audio;
    const N = m => 440 * Math.pow(2, (m - 69) / 12);
    const C = 72, D = 74, E = 76, F = 77, G = 79;
    // giai điệu điệp khúc, độ dài tính theo móc đơn; 16 ô nhịp × 8 móc đơn
    const MEL = [[E,2],[E,2],[E,4],[E,2],[E,2],[E,4],[E,2],[G,2],[C,3],[D,1],[E,8],
      [F,2],[F,2],[F,3],[F,1],[F,2],[E,2],[E,2],[E,1],[E,1],[E,2],[D,2],[D,2],[E,2],[D,4],[G,4],
      [E,2],[E,2],[E,4],[E,2],[E,2],[E,4],[E,2],[G,2],[C,3],[D,1],[E,8],
      [F,2],[F,2],[F,3],[F,1],[F,2],[E,2],[E,2],[E,1],[E,1],[G,2],[G,2],[F,2],[D,2],[C,8]];
    const starts = []; { let t = 0; MEL.forEach(([n, d]) => { starts[t] = [n, d]; t += d; }); }
    // hợp âm jazz theo nửa ô nhịp: [bass, các nốt]
    const CH = { Cmaj9:[36,[52,55,59,62]], Am9:[45,[48,52,55,59]], Dm9:[38,[53,57,60,64]], G13:[43,[53,57,59,64]],
      A7b9:[45,[55,58,61,64]], Fmaj9:[41,[52,55,57,60]], Em7:[40,[50,55,59,62]], Am7:[45,[48,52,55,60]], D9:[38,[54,57,60,64]] };
    const PROG = ['Cmaj9','Cmaj9','Am9','Am9','Dm9','G13','Cmaj9','A7b9','Dm9','G13','Fmaj9','Em7','Am7','D9','Dm9','G13',
                  'Cmaj9','Cmaj9','Am9','Am9','Dm9','G13','Cmaj9','A7b9','Dm9','G13','Fmaj9','Em7','Dm9','G13','Cmaj9','Cmaj9'];
    const Q = .74, SWING = .62, INTRO = 16, LEN = 128;          // ~81 nhịp/phút
    const at = k => t0 + Math.floor(k / 2) * Q + (k % 2 ? Q * SWING : 0);
    const rnd = (a = 1) => (Math.random() - .5) * a;

    function ep(m, t, g, d){            // piano điện kiểu Rhodes: FM nhẹ, tiếng ấm
      const f = N(m), c = ctx.createOscillator(), mo = ctx.createOscillator(), mg = ctx.createGain(), v = ctx.createGain();
      c.frequency.value = f; mo.frequency.value = f; mg.gain.setValueAtTime(f * .9, t); mg.gain.exponentialRampToValueAtTime(f * .05, t + .35);
      mo.connect(mg); mg.connect(c.frequency); c.connect(v); v.connect(out);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .012); v.gain.exponentialRampToValueAtTime(g * .35, t + .4); v.gain.exponentialRampToValueAtTime(.0001, t + d);
      c.start(t); mo.start(t); c.stop(t + d + .05); mo.stop(t + d + .05);
    }
    function bass(m, t, d){ const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = N(m); o.connect(v); v.connect(out);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.2, t + .03); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.start(t); o.stop(t + d + .05); }
    function kick(t){ const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + .18);
      o.connect(v); v.connect(out); v.gain.setValueAtTime(.32, t); v.gain.exponentialRampToValueAtTime(.0001, t + .3); o.start(t); o.stop(t + .32); }
    function hit(t, g, type, freq, d){ const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), v = ctx.createGain(); s.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = .8;
      s.connect(f); f.connect(v); v.connect(out); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + d); s.start(t, Math.random()); s.stop(t + d + .02); }

    function step(k){
      const t = at(k), half = k >> 2, beat = k % 8;
      if(k < INTRO){                                   // vào bài: hai hợp âm, chưa có giai điệu
        if(k % 8 === 0){ const [b, notes] = CH[k ? 'Am9' : 'Cmaj9']; bass(b, t, Q * 3.6); notes.forEach((m, i) => ep(m, t + i * .025, .05, Q * 4)); }
        return;
      }
      const j = (k - INTRO) % LEN, h = j >> 2, b8 = j % 8;
      if(j % 4 === 0){ const [b, notes] = CH[PROG[h]]; notes.forEach((m, i) => ep(m, t + i * .022 + Math.abs(rnd(.01)), .045 + rnd(.01), Q * 2.4)); if(j % 8 === 0) bass(b, t, Q * 1.8); else bass(b + 7 > 50 ? b - 5 : b + 7, t, Q * 1.4); }
      const n = starts[j]; if(n) ep(n[0], t + rnd(.012), .075 + rnd(.015), Math.max(.9, n[1] * Q * .7));
      if(b8 === 0 || b8 === 5) kick(t);
      if(b8 === 2 || b8 === 6) hit(t, .05, 'bandpass', 1800, .12);
      hit(t, b8 % 2 ? .012 : .02, 'highpass', 7500, .05);
    }
    function tick(){ while(at(u) < ctx.currentTime + .6){ step(u); u++; if(u >= INTRO + LEN * 50) u = INTRO; } }
    function build(){
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const master = ctx.createGain(); master.gain.value = 1.4;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
      const rev = ctx.createConvolver(), ir = ctx.createBuffer(2, ctx.sampleRate * 2.4, ctx.sampleRate);
      for(let c = 0; c < 2; c++){ const d = ir.getChannelData(c); for(let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
      rev.buffer = ir; const wet = ctx.createGain(); wet.gain.value = .3;
      out = ctx.createGain(); out.connect(lp); lp.connect(master); lp.connect(rev); rev.connect(wet); wet.connect(master); master.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const ch = noise.getChannelData(0); for(let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
      // tiếng đĩa than: rè rất nhỏ + vài tiếng lách tách
      const vb = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), vd = vb.getChannelData(0);
      for(let i = 0; i < vd.length; i++) vd[i] = (Math.random() * 2 - 1) * .012 + (Math.random() < .0004 ? (Math.random() - .5) * .5 : 0);
      crackle = ctx.createBufferSource(); crackle.buffer = vb; crackle.loop = true; const cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 3000;
      const cg = ctx.createGain(); cg.gain.value = .5; crackle.connect(cf); cf.connect(cg); cg.connect(master); crackle.start();
    }
    return {
      // chuẩn bị sẵn file nhạc (link ký từ kho riêng tư) trước khi người xem chạm
      prepare(url){ if(!url) return; audio = new Audio(); audio.preload = 'auto'; audio.loop = true; audio.src = url; },
      start(){ try{
        try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){}   // iPhone: vẫn phát khi gạt im lặng
        if(audio){ audio.play().catch(() => {}); on = true; return; }
        if(!ctx) build(); ctx.resume(); if(on) return;
        u = 0; t0 = ctx.currentTime + .2; clearInterval(timer); timer = setInterval(tick, 120); on = true; }catch(e){} },
      stop(){ clearInterval(timer); on = false; try{ audio && audio.pause(); ctx && ctx.suspend(); }catch(e){} },
      reset(){ this.stop(); if(audio){ audio.removeAttribute('src'); audio.load(); } audio = null; },
      get on(){ return on; }
    };
  })();

  const isThinh = () => S.nick === 'Thịnh';
  const isDuyen = () => S.nick === 'Duyên';
  const unlocked = c => new Date(c.unlock_at).getTime() <= Date.now();
  const cards = () => S.cards || [];

  /* ---------- tuyết rơi trên nền và trong quả cầu ---------- */
  function snowBg(cv){
    const cx = cv.getContext('2d'); let W, H, flakes = [], alive = true;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d,0,0,d,0,0); };
    size(); addEventListener('resize', size);
    for(let i = 0; i < 70; i++) flakes.push({ x:Math.random()*W, y:Math.random()*H, r:Math.random()*2+.6, v:Math.random()*.5+.25, w:Math.random()*6.28 });
    (function loop(){ if(!alive || !cv.isConnected) return; cx.clearRect(0,0,W,H); cx.fillStyle = '#ffffffb0';
      for(const f of flakes){ f.y += f.v; f.w += .015; f.x += Math.sin(f.w) * .3; if(f.y > H + 4){ f.y = -4; f.x = Math.random()*W; } cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill(); }
      if(!reduce) requestAnimationFrame(loop); })();
    return () => { alive = false; };
  }
  function globeSnow(cv){
    const cx = cv.getContext('2d'); let S2 = 0; const P = [];
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); S2 = cv.clientWidth; cv.width = S2 * d; cv.height = S2 * d; cx.setTransform(d,0,0,d,0,0); };
    size();
    for(let i = 0; i < 150; i++) P.push({ x:.2 + Math.random()*.6, y:.78 + Math.random()*.08, vx:0, vy:0, r:Math.random()*1.6+.8 });
    const floorY = x => .8 + Math.pow((x - .5) * 2, 2) * .1;
    (function loop(){
      if(!cv.isConnected) return;
      cx.clearRect(0,0,S2,S2); cx.fillStyle = '#ffffff';
      for(const p of P){
        p.vy += .00012; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.x += Math.sin(p.y * 30) * .0004;
        const dx = p.x - .5, dy = p.y - .5, d = Math.hypot(dx, dy);
        if(d > .47){ p.x = .5 + dx / d * .47; p.y = .5 + dy / d * .47; p.vx *= -.4; p.vy *= -.4; }
        const fy = floorY(p.x); if(p.y > fy){ p.y = fy; p.vy = 0; p.vx *= .8; }
        cx.globalAlpha = .9; cx.beginPath(); cx.arc(p.x*S2, p.y*S2, p.r, 0, 6.283); cx.fill();
      }
      requestAnimationFrame(loop);
    })();
    return { kick(power){ for(const p of P){ p.vy -= Math.random() * .012 * power; p.vx += (Math.random() - .5) * .012 * power; } } };
  }

  /* ---------- dựng giao diện ---------- */
  function globeSVG(){
    const wins = [];
    for(let y = 70; y < 150; y += 7) for(const x of [122,127,132,137]) if(y > 70 + (x === 122 || x === 137 ? 18 : 0)) wins.push(`<rect class="win" x="${x}" y="${y}" width="2.6" height="3.4"/>`);
    for(let y = 112; y < 150; y += 7) for(const x of [148,153,158,163,170,175]) wins.push(`<rect class="win" x="${x}" y="${y}" width="2.6" height="3.4"/>`);
    for(let y = 118; y < 150; y += 7) for(const x of [30,35,42,47,52]) wins.push(`<rect class="win" x="${x}" y="${y}" width="2.6" height="3.4"/>`);
    return `<svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><radialGradient id="gsky" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#3b3a8a"/><stop offset="1" stop-color="#14143a"/></radialGradient>
        <radialGradient id="gglow" cx="50%" cy="80%" r="60%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
      <rect width="200" height="200" fill="url(#gsky)"/>
      <circle cx="150" cy="44" r="10" fill="#fff6d8" opacity=".9"/><circle cx="154" cy="41" r="9" fill="#2a2a6e"/>
      <rect class="glow" width="200" height="200" fill="url(#gglow)"/>
      <g fill="#1c1d4a"><rect x="26" y="112" width="32" height="50"/><rect x="144" y="104" width="36" height="58"/>
        <rect x="119" y="88" width="22" height="74"/><rect x="122" y="72" width="16" height="20"/><rect x="125" y="58" width="10" height="16"/><rect x="128" y="46" width="4" height="14"/></g>
      <path d="M129.5 46V36" stroke="#ff8fb5" stroke-width="1.5"/><circle class="bulb" cx="129.5" cy="35" r="2"/>
      ${wins.join('')}
      <path d="M8 152 C22 128 34 128 42 146 C50 128 62 128 70 146 C78 128 90 128 98 150" stroke="#f5b82e" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M2 152 H104" stroke="#8a7aa8" stroke-width="2.5"/>
      <path d="M0 162 Q100 140 200 162 V200 H0Z" fill="#f2f4ff"/><path d="M0 162 Q100 140 200 162" stroke="#d9def5" stroke-width="2" fill="none"/>
      <g transform="translate(58 128)"><path d="M0 -22 L-12 0 H12Z" fill="#2f9e6e"/><path d="M0 -32 L-9 -14 H9Z" fill="#37b07c"/><rect x="-2" y="0" width="4" height="7" fill="#7a5230"/>
        <circle class="bulb" cx="-5" cy="-6" r="1.6"/><circle class="bulb" cx="4" cy="-10" r="1.6"/><circle class="bulb" cx="-2" cy="-18" r="1.6"/><circle class="bulb" cx="6" cy="-3" r="1.6"/>
        <path d="M0 -38 l1.5 3 3.3.4-2.4 2.2.6 3.3L0 -30.6l-3 1.5.6-3.3-2.4-2.2 3.3-.4z" fill="#ffd27a"/></g>
      <g transform="translate(92 150)">
        <circle cx="0" cy="-22" r="5" fill="#ffe0cc"/><path d="M-5.5 -23 C-6 -31 6 -31 5.5 -23 L6.5 -12 L-6.5 -12Z" fill="#3a2418"/>
        <rect x="-7" y="-17" width="14" height="13" rx="4" fill="#ff9fc0"/><path d="M-6 -13h12M-6 -9.5h12" stroke="#ef7aa4" stroke-width="1"/>
        <path d="M-6 -4 L6 -4 L7 4 L-7 4Z" fill="#fff6ee"/></g>
      <g transform="translate(108 150)">
        <circle cx="0" cy="-23" r="5" fill="#ffe0cc"/><path d="M-5 -25 C-4 -31 4 -31 5 -25Z" fill="#1f1a2e"/>
        <rect x="-7" y="-18" width="14" height="15" rx="3" fill="#d9572f"/><path d="M-4 -3 v7 M4 -3 v7" stroke="#1f1a2e" stroke-width="3" stroke-linecap="round"/></g>
      <path class="float-heart" d="M100 116 c-5-4-7-6-7-8.5a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 2.5-2 4.5-7 8.5z" fill="#ff6f9f"/>
    </svg>`;
  }
  function treeSVG(){
    const bulbs = []; const lines = [[110,120,190,118],[92,178,208,176],[80,236,220,234],[66,290,234,288]];
    lines.forEach(([x1,y1,x2,y2]) => { for(let k = 0; k <= 8; k++){ const t = k/8, x = x1 + (x2-x1)*t, y = y1 + (y2-y1)*t + Math.sin(t*Math.PI)*10; bulbs.push(`<circle class="bulb" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`); } });
    return `<svg viewBox="0 0 300 500" aria-hidden="true">
      <ellipse cx="150" cy="352" rx="110" ry="10" fill="#0004"/>
      <rect x="136" y="300" width="28" height="48" rx="4" fill="#7a5230"/>
      <g stroke-linejoin="round" stroke-width="10">
        <path d="M150 170 L50 310 H250Z" fill="#23805a" stroke="#23805a"/>
        <path d="M150 95 L70 215 H230Z" fill="#2a9466" stroke="#2a9466"/>
        <path d="M150 42 L95 130 H205Z" fill="#33a874" stroke="#33a874"/></g>
      <g fill="none" stroke="#ffffff30" stroke-width="1.6">${lines.map(([x1,y1,x2,y2]) => `<path d="M${x1} ${y1} Q${(x1+x2)/2} ${y1+20} ${x2} ${y2}"/>`).join('')}</g>
      <g>${bulbs.join('')}</g>
      <path class="star" d="M150 6 l7.6 15.4 17 2.5-12.3 12 2.9 16.9L150 44.8l-15.2 8 2.9-16.9-12.3-12 17-2.5z"/>
    </svg>`;
  }

  /* ---------- chạy thiệp ---------- */
  function play(card, { replay = false } = {}){
    const c = card.content || {};
    const dd = d => d.slice(8,10) + '/' + d.slice(5,7);
    // quả châu = dấu mốc + những điều trong checklist hai đứa đã thực hiện xong (quả châu màu, chú thích lấy từ ảnh nếu có), xếp theo ngày
    const ms = (CONFIG.MILESTONES || []).map(m => ({ date:m.date, label:dd(m.date), title:m.title, cap:CAPTION[m.icon] || '', meta:fmt(m.date), icon:MS_ICON[m.icon] || MS_ICON.heart }));
    const firstPhoto = id => (S.memories || []).filter(m => m.item_id === id).reduce((a, m) => !a || (m.taken_on + m.created_at) < (a.taken_on + a.created_at) ? m : a, null);
    const done = (S.items || []).filter(i => i.done_at && !/^Phiếu quà:/.test(i.title)).sort((a, b) => b.done_at.localeCompare(a.done_at)).slice(0, 9).map(it => {
      const m = firstPhoto(it.id);
      return { date:it.done_at, label:dd(it.done_at), title:it.title, icon:(THEMES[it.theme] || THEMES.heart).icon,
        cap:[it.note, m?.caption ? `Ảnh hôm đó: “${m.caption}”` : ''].filter(Boolean).join(' ') || 'Một điều trong checklist hai đứa đã cùng nhau làm.',
        meta:'Hai đứa đã làm ngày ' + fmt(it.done_at) };
    });
    const sweater = { date:'2026-12-04', label:'04/12', title:'Chiếc áo len hồng', meta:'04/12/2026', cap:'Ngày anh tặng vợ chiếc áo len hồng. Sài Gòn chẳng lạnh bao giờ, nhưng anh vẫn muốn vợ lúc nào cũng thấy ấm.', icon:SWEATER, knit:true };
    const orns = [...[...ms, ...done].sort((a, b) => a.date.localeCompare(b.date)).slice(-11), sweater]
      .sort((a, b) => a.date.localeCompare(b.date)).map((o, i) => ({ ...o, col:ORN_COLORS[i % ORN_COLORS.length] }));
    const gifts = (c.gifts || []).slice(0, 3);
    const boxColors = [['#e8455a','#ffd27a'],['#2f9e6e','#e8455a'],['','#ffffff']];

    const x = document.createElement('div'); x.className = 'xm'; x.setAttribute('role', 'dialog'); x.setAttribute('aria-label', card.title || 'Thiệp Giáng Sinh');
    x.innerHTML = `<canvas class="xm-bg"></canvas><button class="xm-close" type="button" aria-label="Đóng thiệp">×</button><button class="xm-music" type="button" aria-label="Tắt nhạc" hidden><span class="eq"><i></i><i></i><i></i></span></button>
      <section class="xm-scene on" data-s="0">
        <p class="xm-kick">24 · 12 · ${new Date(card.unlock_at).getFullYear()}</p>
        <div class="xm-giftbig"><span class="gbox knit big" style="--rb:#ffffff"><span class="gb"></span><span class="gl"><span class="bow">${BOW}</span></span></span></div>
        <h1 class="xm-h">Có một món quà Giáng Sinh cho vợ</h1>
        <p class="xm-p">Bật âm lượng lên một chút xíu nhen.</p>
        <button class="xm-btn" type="button" id="xmStart">Mở quà</button>
      </section>
      <section class="xm-scene" data-s="1">
        <p class="xm-kick">24 · 12 · ${new Date(card.unlock_at).getFullYear()}</p>
        <h1 class="xm-h">Giáng Sinh đầu tiên của hai đứa</h1>
        <div class="globe" id="xmGlobe"><div class="glass">${globeSVG()}<canvas></canvas></div><div class="base"><span class="plate">Sài Gòn · 24.12</span></div></div>
        <p class="xm-hint" id="xmHint"><i></i>Lắc điện thoại hoặc chạm vào quả cầu để tuyết bay</p>
        <div id="xmMotion"></div>
        <div id="xmS1Next" hidden style="display:grid;gap:14px;justify-items:center">
          <p class="xm-p xm-fade">Sài Gòn chẳng bao giờ có tuyết. Nhưng anh mong tấm lòng mình dành cho nhau sẽ luôn trong trẻo như tuyết trắng, và ấm áp như Giáng Sinh đầu tiên này.</p>
          <button class="xm-btn xm-fade" type="button" data-go="2">Tiếp nào</button></div>
      </section>
      <section class="xm-scene" data-s="2">
        <p class="xm-kick">CÂY THÔNG CỦA HAI ĐỨA</p>
        <h1 class="xm-h">Mỗi quả châu là một ngày mình nhớ</h1>
        <div class="tree-stage" id="xmTree">${treeSVG()}
          ${orns.map((o, i) => { const [tx, ty] = TRAY(i, orns.length);
            return `<button class="orn${o.knit ? ' knit' : ''}${o.photo ? ' photo' : ''}" type="button" data-o="${i}" style="left:${tx/3}%;top:${ty/5}%;--c:${o.col ? o.col[0] : ''};--c2:${o.col ? o.col[1] : ''};${o.photo ? `--img:url('${o.photo.replace(/'/g, '%27')}');` : ''}animation-delay:${i*.2}s" aria-label="${esc(o.title)}">${o.photo ? '' : o.icon}<small>${esc(o.label)}</small></button>`; }).join('')}
        </div>
        <p class="orn-cap" id="xmCap">Chạm từng quả châu để treo lên cây.</p>
        <button class="xm-btn" type="button" data-go="3" id="xmStar" hidden>Mở ngôi sao</button>
      </section>
      <section class="xm-scene xm-s3" data-s="3">
        <p class="xm-kick">THƯ GIÁNG SINH</p>
        <article class="xm-letter" id="xmLetter">
          <span class="stamp2">${SWEATER.replace('stroke="currentColor"','stroke="#e8455a"')}24.12</span>
          <p class="dear">${esc(c.dear || 'Gửi vợ,')}</p>
          ${(c.letter || []).map(t => `<p class="l">${esc(t)}</p>`).join('')}
          <p class="sign">${esc(c.sign || '')}</p>${SIG}
        </article>
        ${gifts.length ? `<h2 class="xm-h" style="font-size:22px;margin-top:10px">Dưới gốc cây còn ${gifts.length} hộp quà cho vợ</h2>
        <div class="gifts">${gifts.map((g, i) => `<button class="gbox${i === 2 ? ' knit' : ''}" type="button" data-g="${i}" style="--gc:${boxColors[i][0]};--rb:${boxColors[i][1]}" aria-label="Mở hộp quà ${i+1}">
          <span class="gb"></span><span class="gl"><span class="bow">${BOW}</span></span></button>`).join('')}</div>
        <div class="vouchers" id="xmV"></div>` : ''}
        <button class="xm-btn" type="button" id="xmDone" ${gifts.length ? 'hidden' : ''} style="margin-top:8px">${replay ? 'Đóng thiệp' : 'Cất vào Hộp thiệp'}</button>
      </section>`;
    document.body.appendChild(x);
    requestAnimationFrame(() => x.classList.add('on'));
    // content.music: đường dẫn file trong kho ảnh riêng tư (vd. nhac/giang-sinh.m4a) hoặc một link đầy đủ
    Music.reset();
    if(c.music){ if(/^https?:/.test(c.music)) Music.prepare(c.music); else API.urls([c.music]).then(u => { if(x.isConnected && u[c.music]) Music.prepare(u[c.music]); }).catch(() => {}); }
    const stopBg = snowBg(x.querySelector('.xm-bg'));
    const close = () => { Music.reset(); stopBg(); removeEventListener('devicemotion', onMotion); x.classList.remove('on'); setTimeout(() => x.remove(), 600); };
    x.querySelector('.xm-close').onclick = close;
    const go = n => { x.querySelectorAll('.xm-scene').forEach(s => s.classList.toggle('on', s.dataset.s == n)); x.querySelector(`[data-s="${n}"]`).scrollTop = 0; };
    x.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

    /* màn 1: khuấy hoặc lắc cho tuyết bay, đủ thì thành phố sáng đèn */
    const globe = x.querySelector('#xmGlobe'), snow = globeSnow(globe.querySelector('canvas'));
    let energy = 0, lit = false, drag = null;
    const add = (e, power) => { snow.kick(power); if(lit) return; energy += e; if(energy > 1100){ lit = true; globe.classList.add('lit'); x.querySelector('#xmHint').hidden = true; x.querySelector('#xmMotion').hidden = true;
      FX.burst(innerWidth/2, innerHeight*.4, 50); setTimeout(() => { x.querySelector('#xmS1Next').hidden = false; }, 900); } };
    globe.addEventListener('pointerdown', e => { drag = { x:e.clientX, y:e.clientY }; globe.setPointerCapture(e.pointerId); add(240, 2.2); });
    globe.addEventListener('pointermove', e => { if(!drag) return; const d = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); drag = { x:e.clientX, y:e.clientY }; if(d > 2) add(d, Math.min(2.5, d / 18)); });
    globe.addEventListener('pointerup', () => drag = null); globe.addEventListener('pointercancel', () => drag = null);
    let lastShake = 0;
    function onMotion(ev){ const a = ev.accelerationIncludingGravity || ev.acceleration; if(!a) return; const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
      const now = performance.now(); if(Math.abs(m - 9.8) > 4.5 && now - lastShake > 150){ lastShake = now; add(260, 2.4); } }
    // Mặc định dùng cảm biến lắc. iPhone bắt phải xin quyền sau một lần chạm, nên xin ngay ở nút "Mở quà".
    const mobile = 'DeviceMotionEvent' in window;
    const music = x.querySelector('.xm-music');
    music.onclick = () => { if(Music.on){ Music.stop(); music.classList.add('off'); music.setAttribute('aria-label', 'Bật nhạc'); } else { Music.start(); music.classList.remove('off'); music.setAttribute('aria-label', 'Tắt nhạc'); } };
    x.querySelector('#xmStart').onclick = async () => {
      Music.start(); music.hidden = false;
      if(mobile){
        let ok = true;
        if(typeof DeviceMotionEvent.requestPermission === 'function'){ try{ ok = await DeviceMotionEvent.requestPermission() === 'granted'; }catch(err){ ok = false; } }
        if(ok) addEventListener('devicemotion', onMotion);
      }
      go(1);
    };
    setTimeout(() => { if(!lit && x.isConnected){ const m = x.querySelector('#xmMotion'); const b = document.createElement('button'); b.className = 'motion-btn'; b.type = 'button'; b.textContent = 'Thả tuyết giúp vợ';
      b.onclick = () => { let n = 0; const t = setInterval(() => { add(240, 2.2); if(++n > 5) clearInterval(t); }, 260); }; m.appendChild(b); } }, 9000);

    /* màn 2: treo quả châu */
    const tree = x.querySelector('#xmTree'), cap = x.querySelector('#xmCap'); let hung = 0;
    tree.querySelectorAll('.orn').forEach(b => b.onclick = () => {
      if(b.classList.contains('hung')) { const o = orns[+b.dataset.o]; cap.innerHTML = `<b>${esc(o.label + ' · ' + o.title)}</b>${esc(o.cap)}${o.meta ? `<small>${esc(o.meta)}</small>` : ''}`; return; }
      // chia đều quả châu ra khắp cây, ít hay nhiều cũng không dồn một chỗ
      const i = +b.dataset.o, o = orns[i], [sx, sy] = SLOTS[Math.round(i * (SLOTS.length - 1) / Math.max(1, orns.length - 1))];
      b.style.left = sx / 3 + '%'; b.style.top = sy / 5 + '%'; b.classList.add('hung'); hung++;
      cap.innerHTML = `<b>${esc(o.label + ' · ' + o.title)}</b>${esc(o.cap)}${o.meta ? `<small>${esc(o.meta)}</small>` : ''}`;
      if(hung === orns.length) setTimeout(() => { tree.classList.add('done'); FX.burst(innerWidth/2, innerHeight*.22, 60); const s = x.querySelector('#xmStar'); s.hidden = false; s.classList.add('xm-fade'); }, 900);
    });

    /* màn 3: mở hộp quà */
    let opened = 0;
    x.querySelectorAll('.gbox').forEach(b => b.onclick = () => {
      if(b.classList.contains('open')) return; b.classList.add('open'); const g = gifts[+b.dataset.g];
      const v = document.createElement('div'); v.className = 'voucher';
      v.innerHTML = `<span class="vi">${(THEMES[g.theme] || THEMES.heart).icon}</span><small>Phiếu quà</small><b>${esc(g.title)}</b><span>${esc(g.note || '')}</span>`;
      x.querySelector('#xmV').appendChild(v); FX.burst(innerWidth/2, innerHeight*.75, 30);
      if(++opened === gifts.length){ const d = x.querySelector('#xmDone'); d.hidden = false; d.classList.add('xm-fade'); setTimeout(() => d.scrollIntoView({ behavior:'smooth', block:'center' }), 300); }
    });
    x.querySelector('#xmDone').onclick = async e => {
      if(replay || !isDuyen()){ close(); return; }
      e.target.disabled = true;
      try{
        if(!card.gifts_added){ let pos = Math.max(0, ...S.items.map(i => i.position || 0));
          for(const g of gifts) await API.addItem({ title:'Phiếu quà: ' + g.title, note:g.note || '', theme:g.theme || 'gift', position:++pos }); }
        await API.updateCard(card.id, { opened_at:new Date().toISOString(), gifts_added:true });
        close(); await refresh();
        toast(gifts.length ? `Thiệp đã vào Hộp thiệp, ${gifts.length} phiếu quà đã vào Checklist.` : 'Thiệp đã được cất vào Hộp thiệp.');
      }catch(err){ e.target.disabled = false; toast('Chưa cất được thiệp: ' + err.message); }
    };
  }

  /* ---------- tự mở cho Duyên lần đầu ---------- */
  function autoplay(){
    if(!isDuyen()) return false;
    const c = cards().find(c => unlocked(c) && !c.opened_at);
    if(!c) return false;
    try{ if(sessionStorage.getItem('hd-card-' + c.id)) return false; sessionStorage.setItem('hd-card-' + c.id, '1'); sessionStorage.setItem('hd-welcome', '1'); }catch(e){}
    play(c); return true;
  }

  /* ---------- hộp thiệp trong sổ ---------- */
  function boxSection(){
    const list = cards().filter(c => c.opened_at || isThinh());
    if(!list.length) return '';
    return `<div class="section"><div class="section-h"><h2>Hộp thiệp</h2></div><div class="cbox">${list.map(c => {
      const sub = isThinh()
        ? (c.opened_at ? `Duyên đã mở ngày ${fmt(c.opened_at.slice(0,10))} · chạm để xem lại` : unlocked(c) ? 'Duyên chưa mở · chạm để xem trước' : `Tự mở cho Duyên lúc 00:00 ${fmt(c.unlock_at.slice(0,10))} · chạm để xem trước`)
        : `Ngày ${fmt(c.unlock_at.slice(0,10))} · chạm để xem lại`;
      return `<button class="ctile" type="button" data-card="${c.id}"><span class="ci">${SWEATER}</span><span><b>${esc(c.title)}</b><small>${esc(sub)}</small></span></button>`; }).join('')}</div></div>`;
  }
  function bind(root){ root.querySelectorAll('[data-card]').forEach(b => b.onclick = () => { const c = cards().find(c => c.id === b.dataset.card); if(c) play(c, { replay:true }); }); }

  return { play, autoplay, boxSection, bind };
})();
