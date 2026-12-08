/* Кот-маскот: риг из частей (голова, торс, хвост, 4 лапы — art/parts/, лист Banana v06), живые глаза, очки и шмот-навыки.
   Поведение: за шкирку (перетаскивание), смотрит на работы в портфолио, засыпает без движения мыши. Кот без звуков; мягкий щелчок при надевании вещи — sound.js.
   Координаты — в пикселях исходника art/suncat.png (947×797); части стоят на тех же местах. */
(function () {
  const INK = '#1d1b19';
  const O = `stroke="${INK}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"`;

  const sneaker = (x, y, w) => `
        <path d="M${x + 4} ${y} L${x + w - 26} ${y} Q${x + w - 4} ${y + 12} ${x + w} ${y + 36} L${x + w} ${y + 48} L${x + 2} ${y + 48} Z" fill="#f1eee7" ${O}/>
        <path d="M${x + 18} ${y + 26} Q${x + w / 2} ${y + 16} ${x + w - 12} ${y + 30}" fill="none" stroke="#3fb7a6" stroke-width="9" stroke-linecap="round"/>
        <path d="M${x + 16} ${y + 8} L${x + 28} ${y + 16} M${x + 32} ${y + 6} L${x + 44} ${y + 14}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="${x - 4}" y="${y + 44}" width="${w + 10}" height="20" rx="10" fill="#c8323a" ${O}/>`;
  const warmer = (x, y, w, h) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#c86aa6" ${O}/>
        ${[0.25, 0.5, 0.75].map(f => `<path d="M${x + w * f} ${y + 10} L${x + w * f} ${y + h - 8}" stroke="#a24f86" stroke-width="6" stroke-linecap="round"/>`).join('')}
        <rect x="${x - 5}" y="${y - 8}" width="${w + 10}" height="18" rx="9" fill="#eaa7cf" ${O} stroke-width="9"/>`;

  /* ---------- предметы ---------- */
  const ITEMS_EQ = [
    { id: 'hat', name: 'Каска', skill: 'Blender', lvl: 8, group: 'head', box: [505, 30, 340, 170],
      desc: 'Строю блокауты сцен и камер для AI-эксплейнеров, моделлю и рендерю.',
      svg: `<g transform="rotate(-5 672 160)">
        <path d="M548 168 Q548 62 672 56 Q796 62 796 168 Z" fill="#e0893a" ${O}/>
        <path d="M652 60 L692 60 L688 166 L656 166 Z" fill="#f0ad5e" stroke="none"/>
        <path d="M652 60 L656 166 M692 60 L688 166" stroke="${INK}" stroke-width="8" fill="none"/>
        <rect x="520" y="156" width="304" height="34" rx="17" fill="#c9702a" ${O}/>
        <circle cx="598" cy="118" r="19" fill="#2f5d8a" ${O} stroke-width="8"/>
        <circle cx="598" cy="118" r="6" fill="#f1eee7"/>
      </g>` },
    { id: 'phones', name: 'Затычки', skill: 'ElevenLabs', lvl: 7, group: 'head', z: -1, box: [440, 70, 140, 175],
      desc: 'Озвучка и голоса: подгоняю текст под тайминг, переношу голос между клипами.',
      svg: [[518, 146, -1], [800, 136, 1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})">
        <path d="M${x + k * 6} ${y + 12} L${x + k * 22} ${y + 66}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
        <path d="M${x + k * 6} ${y + 12} L${x + k * 22} ${y + 66}" stroke="#f4f3ef" stroke-width="16" stroke-linecap="round"/>
        <circle cx="${x + k * 22}" cy="${y + 68}" r="4" fill="#a7abb0"/>
        <ellipse cx="${x}" cy="${y}" rx="27" ry="23" transform="rotate(${k * 20} ${x} ${y})" fill="#f4f3ef" stroke="${INK}" stroke-width="10"/>
        <ellipse cx="${x - k * 16}" cy="${y - 6}" rx="11" ry="13" fill="#b9bcc0" stroke="${INK}" stroke-width="6"/>
        <ellipse cx="${x + k * 8}" cy="${y - 2}" rx="7" ry="5" fill="#2b2a28"/>
        <path d="M${x - k * 8} ${y + 10} q${k * 8} 5 ${k * 16} 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`).join('') },
    { id: 'cape', name: 'Плащ таймлайна', skill: 'After Effects', lvl: 9, group: 'torso', z: 2, box: [150, 250, 385, 160],
      desc: 'Главный навык: монтаж, текст, трекинг, кеинг, UI, экспрессии и скрипты.',
      svg: `<path d="M522 300 C440 278 330 262 230 282 C200 288 176 300 156 318 L174 334 Q196 354 222 344 Q246 374 276 356 Q304 382 334 362 Q364 390 396 370 Q428 396 460 380 Q490 404 522 392 Z" fill="#3d3480" ${O}/>
        <path d="M250 312 Q370 296 500 316" fill="none" stroke="#8f80f0" stroke-width="7" stroke-linecap="round"/>
        ${[292, 364, 436].map(x => `<rect x="${x - 11}" y="${(x < 370 ? 305 : 308) - 11}" width="22" height="22" rx="3" transform="rotate(45 ${x} ${x < 370 ? 305 : 308})" fill="#f2b33d" stroke="${INK}" stroke-width="5"/>`).join('')}
        <path d="M212 300 Q300 284 380 284" fill="none" stroke="#5b50b0" stroke-width="6" stroke-linecap="round"/>` },
    { id: 'bananka', name: 'Бананка', skill: 'Nano Banana', lvl: 9, group: 'torso', box: [315, 430, 185, 150],
      desc: 'Листы персонажей, локации, стартовые кадры и плейты под зелёнку.',
      svg: `<path d="M505 330 Q430 450 322 592" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
        <path d="M505 330 Q430 450 322 592" fill="none" stroke="#b88f2a" stroke-width="14" stroke-linecap="round"/>
        <path d="M335 478 Q400 448 470 478 Q486 522 446 552 Q392 570 350 545 Q322 512 335 478 Z" fill="#e8c24a" ${O}/>
        <path d="M352 522 Q400 542 446 526" fill="none" stroke="#f6dd85" stroke-width="8" stroke-linecap="round"/>
        <path d="M345 500 Q400 482 462 500" fill="none" stroke="${INK}" stroke-width="6"/>
        <rect x="452" y="492" width="14" height="24" rx="4" fill="#a7abb0" stroke="${INK}" stroke-width="5"/>` },
    { id: 'sneakers', name: 'Кеды', skill: 'Kling', lvl: 8, box: [460, 690, 230, 115],
      desc: 'Анимация по кадру: POV, тапы по зелёному экрану, простые действия.',
      parts: { leg_fn: sneaker(470, 730, 108), leg_ff: sneaker(574, 699, 106) } },
    { id: 'warmers', name: 'Гетры', skill: 'Seedance', lvl: 9, box: [165, 625, 240, 100],
      desc: 'Целые сцены одной генерацией: несколько планов, диалоги, камера по блокауту.',
      parts: { leg_bn: warmer(180, 650, 94, 64), leg_bf: warmer(292, 638, 94, 60) } },
    { id: 'wrench', name: 'Гаечный ключ', skill: 'Скрипты и свои программы', lvl: 6, group: 'tail', box: [25, 150, 235, 160],
      desc: 'Python и ExtendScript: AE Plugin Installer для команды и скрипт-чистильщик Asset Super Sweep. Кликни по ключу на коте.',
      svg: `<g transform="rotate(32 128 228)">
        <rect x="72" y="214" width="110" height="28" rx="14" fill="#a7abb0" ${O}/>
        <path d="M168 214 L190 200 Q224 196 232 214 L208 222 L208 234 L232 242 Q224 260 190 256 L168 242 Z" fill="#a7abb0" ${O}/>
        <circle cx="66" cy="228" r="24" fill="#a7abb0" ${O}/><circle cx="66" cy="228" r="8" fill="${INK}"/>
      </g>
      <path d="M128 228 L104 210 L104 246 Z M128 228 L152 210 L152 246 Z" fill="#c8323a" ${O} stroke-width="7"/>
      <circle cx="128" cy="228" r="10" fill="#c8323a" ${O} stroke-width="7"/>` },
  ];


  /* ---------- части и суставы (из art/parts/parts.json, собирает site/tools/cut_cat_parts.py) ---------- */
  const P = { head: [400, 5, 532, 583], torso: [142, 240, 616, 400], tail: [0, 81, 274, 340],
    leg_bn: [164, 382, 170, 396], leg_bf: [275, 350, 171, 396], leg_fn: [454, 480, 124, 317], leg_ff: [567, 442, 114, 324] };
  const PIV = { head: [640, 470], tail: [247, 381], leg_bn: [245, 414], leg_bf: [356, 382], leg_fn: [505, 512], leg_ff: [624, 474] };
  const FACE_DY = -28;                      // очки и глаза выше рта новой головы
  const EYES = [[623, 312], [767, 297]];
  const img = (n, extra = '') => `<image href="art/parts/${n}.png" x="${P[n][0]}" y="${P[n][1]}" width="${P[n][2]}" height="${P[n][3]}" ${extra}/>`;
  const itemSvg = (i, g) => i.parts ? i.parts[g] : (i.group === g ? i.svg : null);
  const byGroup = g => ITEMS_EQ.filter(i => itemSvg(i, g)).sort((a, b) => (a.z || 0) - (b.z || 0))
    .map(i => `<g class="eq" data-eq="${i.id}" filter="url(#grain)">${itemSvg(i, g)}</g>`).join('');
  const lens = ([cx, cy]) => `<g transform="rotate(-6 ${cx} ${cy})">
      <rect x="${cx - 56}" y="${cy - 48}" width="112" height="96" rx="16" fill="rgba(190,225,255,.28)" ${O}/>
      <path d="M${cx - 34} ${cy - 26} L${cx - 14} ${cy - 34}" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linecap="round"/>
    </g>`;
  const leg = n => `<g id="p_${n}">${img(n)}${byGroup(n)}</g>`;

  const mount = document.getElementById('catMount');
  mount.innerHTML = `
  <svg class="cat-svg" viewBox="0 0 947 830" aria-hidden="true">
    <defs>
      <filter id="grain" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .22 0" result="na"/>
        <feComposite in="na" in2="SourceGraphic" operator="in" result="g"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g"/></feMerge>
      </filter>
      <filter id="sil"><feColorMatrix type="matrix" values="0 0 0 0 .24  0 0 0 0 .21  0 0 0 0 .17  0 0 0 .3 0"/><feGaussianBlur stdDeviation="2"/></filter>
      <mask id="torsoMask" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-50" y="-50" width="1050" height="900">${img('torso')}</mask>
    </defs>
    <ellipse id="ground" cx="440" cy="790" rx="320" ry="32" fill="rgba(29,27,25,.22)"/>
    <g id="rig">
      <g id="p_tail">${img('tail')}${byGroup('tail')}</g>
      ${leg('leg_bf')}${leg('leg_ff')}${leg('leg_bn')}${leg('leg_fn')}
      <g id="p_torso">${img('torso')}<g mask="url(#torsoMask)">${img('head', 'id="headShadow" filter="url(#sil)"')}</g>${byGroup('torso')}</g>
      <g id="p_head">
        ${img('head')}
        <g transform="translate(0 ${FACE_DY})">
          <g id="pupils">${EYES.map(([x, y], k) => `<ellipse id="pupil${k}" cx="${x}" cy="${y}" rx="17" ry="17" fill="${INK}"/>`).join('')}</g>
          <g id="lids" opacity="0">${EYES.map(([x, y]) => `<path d="M${x - 22} ${y - 2} Q${x} ${y + 14} ${x + 22} ${y - 2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>
          <g id="glasses">${EYES.map(lens).join('')}
            <path d="M679 304 Q695 290 711 299" fill="none" ${O}/>
            <path d="M567 318 L507 322 M823 290 L844 286" fill="none" ${O}/>
          </g>
        </g>
        ${byGroup('head')}
      </g>
    </g>
    <g id="zzz" font-family="Shantell Sans, cursive" font-weight="800" fill="${INK}"></g>
  </svg>`;

  const svg = mount.querySelector('svg');
  const G = n => svg.querySelector('#p_' + n);
  const headG = G('head'), torsoG = G('torso'), tailG = G('tail'), rigG = svg.querySelector('#rig'), groundE = svg.querySelector('#ground');
  const legs = ['leg_bn', 'leg_bf', 'leg_fn', 'leg_ff'].map(n => [n, G(n)]);
  const shadowImg = svg.querySelector('#headShadow');
  const pupils = [svg.querySelector('#pupil0'), svg.querySelector('#pupil1')];
  const lidsG = svg.querySelector('#lids'), zzzG = svg.querySelector('#zzz');
  const snd = (fn, ...a) => window.Snd && Snd[fn] && Snd[fn](...a);
  const mood = m => mount.dispatchEvent(new CustomEvent('mood', { detail: m, bubbles: true }));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- состояние ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mouse = null, hover = false, tilt = 0, eye = [[0, 0], [0, 0]], blinkUntil = 0, nextBlink = 1500, excited = 0;
  let hopT = -1e9, pawT = -1e9, nextPaw = 3500, landT = -1e9;
  let phase = 0, last = performance.now();
  let interest = 0, interestOn = false;                         // смотрит на работу в портфолио
  let lastActive = performance.now(), sl = 0, asleep = false, nextZ = 0;   // сон
  let held = 0, grab = null, press = null, fall = null, justDragged = false;      // за шкирку

  const hop = () => { mount.classList.remove('hop'); void mount.offsetWidth; mount.classList.add('hop'); hopT = performance.now(); excited = 1; };
  function wakeUp() {
    asleep = false; zzzG.innerHTML = '';
    hop(); mood('wake');
  }
  const activity = () => { lastActive = performance.now(); if (asleep) wakeUp(); };
  addEventListener('pointermove', e => { mouse = [e.clientX, e.clientY]; activity(); }, { passive: true });
  ['pointerdown', 'keydown', 'wheel'].forEach(ev => addEventListener(ev, activity, { passive: true }));
  mount.addEventListener('pointerenter', () => hover = true);
  mount.addEventListener('pointerleave', () => hover = false);
  const toSvg = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const rot = (a, [x, y]) => `rotate(${a.toFixed(2)} ${x} ${y})`;
  const pulse = (dt, len) => dt >= 0 && dt < len ? Math.sin(Math.PI * dt / len) : 0;

  function spawnZ() {
    const z = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    z.setAttribute('x', 830 + Math.random() * 40); z.setAttribute('y', 170);
    z.setAttribute('font-size', 54 + Math.random() * 30); z.setAttribute('class', 'zz'); z.textContent = 'Z';
    zzzG.appendChild(z); setTimeout(() => z.remove(), 2600);
  }

  /* ---------- кадр ---------- */
  function frame(now) {
    const dt = Math.min(50, now - last) / 1000; last = now;
    const t = now / 1000;
    // сон: 9 с без движения — веки тяжелеют, через 12 с спит
    const sheetOpen = document.getElementById('sheetWrap')?.classList.contains('open');
    const sTarget = (reduce || grab || fall || sheetOpen) ? 0 : clamp((now - lastActive - 9000) / 3000, 0, 1);
    sl += (sTarget - sl) * (sTarget < sl ? 0.2 : 0.03);
    if (!asleep && sTarget >= 1) { asleep = true; nextZ = now + 500; mood('sleep'); }
    if (asleep && now > nextZ) { spawnZ(); nextZ = now + 1700; }
    held += ((grab ? 1 : 0) - held) * 0.25;
    interest += ((interestOn && !asleep ? 1 : 0) - interest) * 0.08;

    // дыхание: во сне медленнее и глубже
    phase += dt * (2.2 - 1.2 * sl);
    const s = 1 + (reduce ? 0 : (0.012 + 0.014 * sl) * Math.sin(phase));
    torsoG.setAttribute('transform', `translate(0 634) scale(1 ${s.toFixed(4)}) translate(0 -634)`);
    const lift = -(s - 1) * 334;

    // голова и глаза к курсору; к работе в портфолио тянется сильнее
    let target = 0;
    if (mouse && sl < 0.5) {
      const p = toSvg(mouse[0], mouse[1]);
      target = clamp((p.x - 672) / 700, -1, 1) * (4 + 7 * interest);
      EYES.forEach(([ex, ey], k) => {
        const dx = p.x - ex, dy = p.y - ey - FACE_DY, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 260);
        eye[k][0] += ((dx / d) * 20 * m - eye[k][0]) * 0.2;
        eye[k][1] += ((dy / d) * 15 * m - eye[k][1]) * 0.2;
      });
    }
    if (grab) target = clamp(-grab.vx * 0.5, -12, 12);
    tilt += (target - tilt) * 0.06;
    const bob = reduce ? 0 : (Math.sin(t * 2.2 - 0.6) * 2.5 + excited * Math.sin(t * 30) * 2) * (1 - sl);
    const headT = `translate(0 ${(lift + bob + 18 * sl).toFixed(2)}) ${rot(tilt + 8 * sl, PIV.head)}`;
    headG.setAttribute('transform', headT);
    shadowImg.setAttribute('transform', `translate(-16 ${(14 + bob + 18 * sl).toFixed(2)}) ${rot(tilt + 8 * sl, PIV.head)}`);

    // хвост: во сне почти неподвижен, за шкирку висит и болтается
    let wag = reduce ? 0 : asleep ? 2 * Math.sin(t * 0.8)
      : (hover || excited > 0.1 || interest > 0.3 ? 12 * Math.sin(t * 7) : 6 * Math.sin(t * 1.6));
    wag = wag * (1 - held) + held * (-48 + 12 * Math.sin(t * 6));
    tailG.setAttribute('transform', `translate(0 ${lift.toFixed(2)}) ${rot(wag, PIV.tail)}`);

    // лапы: прыжок, поднятая лапа, топот; за шкирку — болтаются
    if (!reduce && !asleep && now > nextPaw) { pawT = now; nextPaw = now + 5000 + Math.random() * 5000; }
    const hk = pulse(now - hopT, 560), pk = pulse(now - pawT, 800), tap = reduce ? 0 : excited * Math.sin(t * 16);
    const A = { leg_fn: -20 * hk - 30 * pk + 6 * tap, leg_ff: -14 * hk - 6 * tap, leg_bn: 18 * hk + 4 * tap, leg_bf: 12 * hk - 4 * tap };
    const sw = held * (5 + Math.min(20, Math.abs(grab ? grab.vx : 0) * 0.6));
    A.leg_fn += held * 14 + sw * Math.sin(t * 9); A.leg_ff += held * 9 + sw * Math.sin(t * 9 + 1.3);
    A.leg_bn += -held * 12 + sw * Math.sin(t * 8 + 2.1); A.leg_bf += -held * 7 + sw * Math.sin(t * 8 + 3);
    legs.forEach(([n, g]) => g.setAttribute('transform', rot(A[n], PIV[n])));

    // всё тело: присел во сне, пружинит при приземлении, наклон к портфолио
    const ld = now - landT, land = ld < 800 ? Math.exp(-ld / 170) * Math.cos(ld / 55) : 0;
    const sq = 1 - 0.17 * land;
    const lean = interest * 2.5 * Math.sign(target || 1);
    rigG.setAttribute('transform', `translate(0 ${(12 * sl).toFixed(2)}) translate(440 790) scale(${(2 - sq).toFixed(3)} ${sq.toFixed(3)}) rotate(${lean.toFixed(2)}) translate(-440 -790)`);
    groundE.setAttribute('rx', (320 * (1 - 0.35 * held)).toFixed(1));
    groundE.setAttribute('opacity', (1 - 0.6 * held).toFixed(2));

    // глаза: моргание, веки во сне, испуганные зрачки за шкирку
    if (now > nextBlink) { blinkUntil = now + 130; nextBlink = now + 2500 + Math.random() * 3500; }
    const r = 17 - 6 * held, openK = clamp(1 - sl * 1.6, 0.15, 1);
    const closed = sl > 0.62;
    pupils.forEach((el, k) => {
      el.setAttribute('cx', (EYES[k][0] + eye[k][0]).toFixed(1));
      el.setAttribute('cy', (EYES[k][1] + eye[k][1] + 6 * (1 - openK)).toFixed(1));
      el.setAttribute('rx', r.toFixed(1));
      el.setAttribute('ry', (now < blinkUntil ? 3 : r * openK).toFixed(1));
    });
    svg.querySelector('#pupils').setAttribute('opacity', closed ? 0 : 1);
    lidsG.setAttribute('opacity', closed ? 1 : 0);

    // за шкирку: кот висит под курсором и качается по скорости
    if (grab) {
      grab.ang += (clamp(-grab.vx * 0.9, -30, 30) - grab.ang) * 0.15; grab.vx *= 0.88;
      svg.style.transform = `translate(${grab.dx}px, ${grab.dy}px) rotate(${grab.ang.toFixed(2)}deg) scale(1, 1.04)`;
    } else if (fall) {
      const k = Math.min(1, (now - fall.t0) / fall.dur), ey = k * k, ex = 1 - (1 - k) * (1 - k);
      svg.style.transform = `translate(${(fall.x * (1 - ex)).toFixed(1)}px, ${(fall.y * (1 - ey)).toFixed(1)}px) rotate(${(fall.ang * (1 - k)).toFixed(2)}deg)`;
      if (k >= 1) {
        fall = null; svg.style.transform = '';
        landT = now; hopT = now - 280; excited = 0.7;
        mood('land');
      }
    }

    excited = Math.max(0, excited - 0.02);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- взять за шкирку ---------- */
  svg.style.touchAction = 'none';
  svg.addEventListener('pointerdown', e => {
    if (e.button !== 0 || fall) return;
    if (e.target.closest('[data-eq].on')) return;
    press = { x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!press) return;
    if (!grab && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) {
      grab = { dx: 0, dy: 0, vx: 0, ang: 0, px: e.clientX };
      try { svg.setPointerCapture(press.id); } catch (_) {}
      mount.classList.add('held'); mood('held'); snd('tap');
    }
    if (grab) {
      grab.dx = e.clientX - press.x; grab.dy = e.clientY - press.y;
      grab.vx = grab.vx * 0.5 + (e.clientX - grab.px) * 0.5; grab.px = e.clientX;
    }
  });
  function release() {
    if (grab) {
      const h = Math.max(0, -grab.dy) + Math.abs(grab.dx) * 0.3;
      fall = { x: grab.dx, y: grab.dy, ang: grab.ang, t0: performance.now(), dur: clamp(Math.sqrt(h) * 24, 220, 700) };
      grab = null; justDragged = true; mount.classList.remove('held');
      setTimeout(() => justDragged = false, 0);
    }
    press = null;
  }
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  mount.addEventListener('click', e => { if (justDragged) { e.stopImmediatePropagation(); justDragged = false; } }, true);

  /* ---------- экипировка ---------- */
  const equipped = new Set();
  function show(id, on, quiet) {
    const gs = svg.querySelectorAll(`[data-eq="${id}"]`); if (!gs.length) return;
    gs.forEach(g => {
      g.classList.toggle('on', on);
      if (on && !quiet) { g.classList.remove('drop'); void g.getBBox(); g.classList.add('drop'); }
    });
    if (!quiet) snd('pop', on);
    if (on && !quiet) excited = 1;
    on ? equipped.add(id) : equipped.delete(id);
    document.querySelectorAll(`[data-item="${id}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  }
  window.Cat = {
    items: ITEMS_EQ,
    isOn: id => equipped.has(id),
    toggle: id => show(id, !equipped.has(id)),
    equip: (id, quiet) => show(id, true, quiet),
    icon: id => { const i = ITEMS_EQ.find(x => x.id === id);
      return `<svg viewBox="${i.box.join(' ')}" aria-hidden="true">${i.parts ? Object.values(i.parts).join('') : i.svg}</svg>`; },
    hit: (x, y) => { const r = svg.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; },
    hop,
    interest: on => { interestOn = on; },                       // навели на работу в портфолио
    cheer: () => { hop(); },                       // открыли лист работы
    content: () => { excited = 0.6; },         // закрыли лист
  };
  svg.addEventListener('click', e => {
    const g = e.target.closest('[data-eq]');
    if (g && g.classList.contains('on')) { e.stopPropagation(); mount.dispatchEvent(new CustomEvent('item', { detail: g.dataset.eq, bubbles: true })); }
  });
})();
