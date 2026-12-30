// ねずみと場面の絵(SVG、幅400 高さ260)
(function (root) {
  const LOOK = {
    sis: { f: '#b98a63', d: '#8f6543', c: '#e4572e', s: 1 },
    bro: { f: '#d9b48a', d: '#b08a5e', c: '#3a86c8', s: .74 },
    mom: { f: '#a9836a', d: '#7d5c47', c: '#7a4e9e', s: 1.24 },
    dad: { f: '#8d8078', d: '#665a53', c: '#35684a', s: 1.32 },
    nin: { f: '#c79a6d', d: '#8f6543', c: '#3a3f6b', s: .95 },
    kid: { f: '#c9a27e', d: '#96704f', c: '#3a86c8', s: .95 },
    tea: { f: '#a9927d', d: '#7a6552', c: '#2f7f86', s: 1.24 },
    baby: { f: '#e3c4a0', d: '#bb966c', c: '#f7c6cf', s: .5 },
    pal: { f: '#efe6d8', d: '#c9b89e', c: '#e0a100', s: 1 },
  };
  const L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const E = (x, y, a, b, c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const K = '#2b2320';

  function face(m) {
    const eye = C(-12, -80, 3.6, K) + C(12, -80, 3.6, K) + C(-10.8, -81.2, 1.2, '#fff') + C(13.2, -81.2, 1.2, '#fff');
    const shut = L('M-17 -80q5 5 10 0M7 -80q5 5 10 0', K, 2.6), smile = L('M-7 -62q7 7 14 0', K, 2.4), frown = L('M-7 -58q7 -7 14 0', K, 2.4);
    return {
      angry: eye + L('M-19 -92l12 5M19 -92l-12 5', K, 3) + P('M-8 -56q8 -10 16 0Z', '#7c1f1f') + E(-20, -70, 5, 3.4, '#ee6a50') + E(20, -70, 5, 3.4, '#ee6a50'),
      cry: shut + L('M-18 -88l9 -3M18 -88l-9 -3', K, 2.4) + frown + P('M-15 -74q-5 9 0 11q5 -2 0 -11ZM15 -74q-5 9 0 11q5 -2 0 -11Z', '#4aa3df'),
      sad: eye + L('M-18 -88l9 -4M18 -88l-9 -4', K, 2.4) + frown,
      calm: eye + L('M-5 -61h10', K, 2.4),
      happy: L('M-17 -78q5 -6 10 0M7 -78q5 -6 10 0', K, 2.6) + smile + E(-20, -70, 5, 3, '#f2a08c') + E(20, -70, 5, 3, '#f2a08c'),
      yawn: L('M-17 -80h10M7 -80h10', K, 2.6) + L('M-19 -92l12 4M19 -92l-12 4', K, 2.6) + E(0, -59, 7, 8, '#7c1f1f') + P('M22 -76q-4 7 0 9q4 -2 0 -9Z', '#4aa3df'),
      sleep: shut + L('M-4 -61h8', K, 2.2),
      wow: eye + E(0, -60, 4, 5, '#7c1f1f'),
    }[m];
  }
  // x は中心、y は足もと
  function mouse(who, x, y, m, o = {}) {
    const k = o.c ? { ...LOOK[who], c: o.c } : LOOK[who], up = o.arms === 'up', out = o.arms === 'out';
    const arm = up ? L('M-20 -42L-36 -62M20 -42L36 -62', k.f, 8) : out ? L('M-20 -40L-40 -38M20 -40L40 -38', k.f, 8) : m === 'angry' ? L('M-20 -42L-34 -28L-22 -20M20 -42L34 -28L22 -20', k.f, 8) : L('M-20 -42L-27 -20M20 -42L27 -20', k.f, 8);
    const cloth = o.sweater ? P('M-20 -52Q-32 -10 -30 -8H30Q32 -10 20 -52Z', '#d8c3a0') + L('M-26 -24h52M-25 -34h50', '#b89a6c', 3) + R(-16, -56, 32, 9, '#c9ae80', 4) + L('M-22 -44L-32 -22M22 -44L32 -22', '#d8c3a0', 12)
      : P('M-17 -52Q-26 -10 -26 -8H26Q26 -10 17 -52Z', k.c);
    let extra = { sis: P('M-2 -112l-14 -8v15ZM2 -112l14 -8v15Z', k.c) + C(0, -112, 4, '#ffd166'), mom: P('M-12 -46h24l5 36h-34Z', '#fff3df') , dad: `<g fill="none" stroke="${K}" stroke-width="2">${'<circle cx="-12" cy="-80" r="8"/><circle cx="12" cy="-80" r="8"/>'}<path d="M-4 -80h8"/></g>`, bro: L('M-24 -22h48M-22 -34h44', '#fff', 4), pal: '', nin: L('M-14 -50L4 -30L-4 -8M14 -50L4 -30', '#252949', 3) + R(-25, -20, 50, 6, '#ee6c2a') }[who] || '';
    if (o.c && who !== 'dad' && who !== 'sis') extra = '';
    if (o.tie) extra += P('M-5 -52h10l-3 6l5 20l-7 7l-7 -7l5 -20Z', '#c8452f');
    return `<g transform="translate(${x} ${y}) scale(${k.s * (o.scale || 1) * (o.flip ? -1 : 1)} ${k.s * (o.scale || 1)})">`
      + L('M20 -14Q46 -6 44 -30Q43 -42 52 -44', k.d, 4) + (o.sit ? '' : (o.boots ? L('M-10 -10v7h-5M10 -10v7h5', o.boots, 13) : L('M-10 -8v5M10 -8v5', k.d, 9)))
      + (o.sweater ? cloth : arm + cloth) + (o.hands ? C(-41, -38, 7, o.hands) + C(41, -38, 7, o.hands) : '') + (who === 'sis' && o.sweater ? '' : who === 'sis' || who === 'dad' ? '' : extra)
      + C(-25, -104, 15, k.d) + C(25, -104, 15, k.d) + C(-25, -103, 9, '#f3b7a2') + C(25, -103, 9, '#f3b7a2')
      + (who === 'nin' ? E(0, -80, 36, 31, '#3a3f6b') + P('M30 -98l20 -10l-4 14l10 8l-24 0Z', '#3a3f6b') : '') + E(0, -78, who === 'nin' ? 28 : 31, who === 'nin' ? 23 : 26, k.f) + E(0, -65, 15, 11, '#fbeedd') + E(0, -71, 4.5, 3.4, '#8c3b34') + L('M-16 -67l-15 -2M-16 -63l-14 3M16 -67l15 -2M16 -63l14 3', k.d, 1.4)
      + face(m) + (who === 'nin' ? R(-33, -104, 66, 11, '#ee6c2a', 4) + C(0, -98.5, 4, '#fff') : '') + (who === 'sis' || who === 'dad' ? extra : '')
      + (o.hat ? P('M-22 -98q0 -24 22 -24t22 24Z', o.hat) + R(-30, -101, 60, 7, o.hat, 3) : '')
      + (m === 'angry' ? L('M36 -112l8 -8M40 -100l12 -2M-36 -112l-8 -8M-40 -100l-12 -2', '#e4572e', 4) : '') + '</g>';
  }


  const T = (x, y, t, s = 16, c = K) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${c}" text-anchor="middle">${t}</text>`;
  const say = (x, y, t, tx, ty) => { const w = t.length * 17 + 26; return R(x - w / 2, y - 21, w, 40, '#fff', 19) + P(`M${x + 6} ${y + 14}L${tx} ${ty}L${x + 30} ${y + 14}Z`, '#fff') + T(x, y + 6, t, 17); };
  const bag = (x, y, c) => L(`M${x - 9} ${y}q9 -24 18 0`, K, 3) + R(x - 15, y, 30, 25, c, 5) + R(x - 15, y + 8, 30, 3, '#fff8');
  const shoes = (x, y, c) => E(x, y, 9, 5, c) + E(x + 15, y, 9, 5, c);
  const table = (x, y, w, c = '#a8683c') => R(x + 8, y, 8, 48, '#7b4f31') + R(x + w - 16, y, 8, 48, '#7b4f31') + R(x, y - 6, w, 12, c, 4);
  const clock = (x, y, h, m) => { const p = (a, r) => `L${(x + r * Math.sin(a)).toFixed(1)} ${(y - r * Math.cos(a)).toFixed(1)}`; return C(x, y, 24, '#7b4f31') + C(x, y, 19, '#fff') + L(`M${x} ${y}${p((h + m / 60) * Math.PI / 6, 10)}`, K, 4) + L(`M${x} ${y}${p(m * Math.PI / 30, 15)}`, '#ee6c2a', 3); };
  const win = (x, y) => R(x, y, 78, 58, '#fff3e2', 4) + R(x + 6, y + 6, 66, 46, '#a9dbe8') + C(x + 56, y + 20, 8, '#fff3b0') + P(`M${x + 6} ${y + 52}v-10q16 -14 32 -4t34 -2v16Z`, '#74a868');
  const home = (wall = '#f2c9a0', floor = '#b9794c') => R(0, 0, 400, 260, wall) + R(0, 176, 400, 84, floor) + R(0, 172, 400, 6, '#fff3e2') + L('M0 204H400M0 232H400', '#00000018', 2);
  const steam = (x, y) => L(`M${x - 10} ${y}q-6 -8 0 -15t0 -14M${x + 8} ${y}q-6 -8 0 -15t0 -14`, '#ffffffcc', 4);
  const pot = (x, y) => R(x - 34, y - 14, 68, 7, '#4a4f58', 3) + P(`M${x - 27} ${y - 24}h54v18q0 9 -9 9h-36q-9 0 -9 -9Z`, '#e0532f') + R(x - 29, y - 29, 58, 7, '#b93d1e', 3) + steam(x, y - 34);
  const mikan = (x, y) => C(x, y, 8, '#f58a1f') + C(x - 2, y - 3, 2, '#ffc27a') + E(x + 1, y - 8, 4, 2, '#4c8a4a');
  const closed = (x, y) => R(x, y + 6, 46, 9, '#8a3324', 2) + R(x + 2, y, 42, 7, '#fffaf0', 1) + P(`M${x + 26} ${y}v18l4 -4l4 4v-18Z`, '#ee6c2a');
  const spark = (x, y) => P(`M${x} ${y - 9}l2.500 6.500l6.500 2.500l-6.500 2.500l-2.500 6.500l-2.500 -6.500l-6.500 -2.500l6.500 -2.500Z`, '#fff3b0');
  // 読んでいるチコ。read は本を開いている時
  const chiko = (read, o = {}) => E(62, 248, 46, 10, '#7a4e9e') + mouse('nin', 62, 248, read ? 'calm' : 'wow', { sit: true, ...o })
    + (read ? P('M62 206q-16 -10 -34 -4v30q18 -6 34 4q16 -10 34 -4v-30q-18 -6 -34 4Z', '#8a3324') + L('M62 207v27', '#5d1f15', 2) : '');
  const outdoor = (x, y, w, h) => R(x, y, w, h, '#bfe8f2') + P(`M${x} ${y + h}v-34q${w / 2} -18 ${w} -4v38Z`, '#7fb56f') + C(x + w - 19, y + 21, 11, '#fff3b0');
  const doorway = open => R(290, 34, 96, 150, '#6d4028', 4) + (open ? outdoor(297, 41, 82, 143) + P('M297 41L278 30V200L297 184Z', '#c0793f') : R(297, 41, 82, 143, '#c0793f') + R(308, 54, 60, 44, '#dff0fa', 3) + C(306, 122, 4, '#ffd166'));
  const RAIN = { boots: '#f2b600', hat: '#f2b600' }, HAT = '#4a5b45';
  const desk = (x, y, on = '') => R(x - 30, y - 2, 6, 34, '#8b8f98') + R(x + 24, y - 2, 6, 34, '#8b8f98') + R(x - 36, y - 10, 72, 11, '#d9a766', 3) + R(x - 36, y - 1, 72, 4, '#b98546', 2) + on;
  const openBook = (x, y, c) => P(`M${x} ${y}q-10 -7 -20 -3v-10q10 -4 20 3q10 -7 20 -3v10q-10 -4 -20 3Z`, c);
  const classroom = () => R(0, 0, 400, 260, '#f4ecd2') + R(0, 176, 400, 84, '#c9a06c') + R(0, 172, 400, 6, '#e0cfa2') + L('M0 204H400M0 232H400', '#00000014', 2) + R(120, 22, 190, 84, '#8a5a34', 4) + R(127, 29, 176, 68, '#2f6b4f', 2) + R(150, 99, 40, 5, '#fff', 2);
  const gym = { c: '#ffffff', hat: '#e4382e' };

  // それぞれ、段階 n の絵を返す。0 いつもどおり、1から5 だんだん目立つ、6 気づかなかった結末、7 できた
  const SCENES = {
    door(n, read) {
      const out = n >= 6;
      let s = home() + win(24, 26) + P('M276 178H400V260H258Z', '#8b8f98') + L('M276 178L258 260', '#6e727b', 4) + doorway(n >= 4);
      if (n < 2) s += shoes(292, 214, '#e0a100');
      if (n < 3) s += shoes(326, 212, K);
      if (!out) {
        if (n < 3) s += mouse('dad', 178, 236, 'calm') + R(150, 190, 56, 6, '#7b4f31', 2) + P('M170 176h16v13h-16Z', '#fff');
        s += mouse('mom', n < 1 ? 246 : 240, 240, n >= 5 ? 'happy' : 'calm') + (n >= 1 ? bag(275, 196, '#d64562') : '');
        if (n >= 3) s += mouse('dad', 312, 236, n >= 5 ? 'happy' : 'calm', { hat: HAT });
        s += n < 2 ? mouse('bro', 118, 246, 'happy') + R(136, 228, 16, 16, '#3a86c8', 2) : mouse('bro', 362, 252, 'happy', RAIN);
        s += ['', '', '', T(182, 64, 'ガサゴソ', 19), T(222, 40, 'ガチャッ', 25), say(196, 36, 'そろそろ出るよ', 244, 84)][n];
      } else {
        const m = n === 6 ? 'calm' : 'happy';
        s += mouse('dad', 326, 172, m, { scale: .55, hat: HAT }) + mouse('mom', 366, 176, m, { scale: .5 }) + mouse('bro', 346, 182, n === 6 ? 'sad' : 'happy', { scale: .62, ...RAIN }) + (n === 6 ? say(222, 42, 'まだかなあ', 282, 96) : '');
      }
      return s + (n === 7 ? mouse('nin', 232, 246, 'happy', { arms: 'up', boots: '#ee6c2a' }) + closed(40, 220) : chiko(read));
    },
    pe(n, read) {
      let s = classroom() + R(322, 30, 66, 146, '#a9743f', 3) + (n >= 4 ? outdoor(328, 36, 54, 140) : R(328, 36, 54, 140, '#e3bd84', 2) + R(336, 46, 38, 44, '#dff0fa', 2));
      if (n >= 6) {
        const m = n === 6 ? 'calm' : 'happy';
        s += mouse('pal', 344, 170, m, { scale: .5, ...gym }) + mouse('kid', 368, 174, m, { scale: .5, ...gym }) + desk(160, 220) + desk(250, 220);
        if (n === 6) s += say(220, 128, 'チコは、まだ？', 318, 128);
        return s + (n === 7 ? mouse('nin', 210, 250, 'happy', { arms: 'up', c: '#ffffff' }) + closed(38, 222) + spark(262, 150) + spark(158, 146) : desk(62, 246) + chiko(read));
      }
      s += n < 1 ? mouse('kid', 160, 222, 'calm') + desk(160, 206, openBook(160, 194, '#3f7d4a')) : mouse('kid', 160, 222, 'calm', { arms: 'out', ...(n >= 4 ? gym : {}) }) + desk(160, 212) + P('M146 176h28l5 26h-38Z', '#e0a100') + L('M146 178h28', '#a06f00', 4);
      s += n < 2 ? mouse('pal', 258, 222, 'calm') + desk(258, 206, openBook(258, 194, '#c8452f')) : mouse('pal', 256, 242, 'happy', gym);
      if (n >= 3) s += mouse('tea', 344, 246, n >= 5 ? 'happy' : 'calm', { arms: 'out' }) + C(312, 206, 17, '#fff') + L('M297 198q15 10 30 0M312 189v34', '#c8452f', 2.5);
      s += ['', '', '', T(214, 70, 'ゴソゴソ', 19, '#fff'), T(214, 72, 'ガラガラッ', 25, '#fff'), say(216, 62, '校庭に行くよ', 312, 112)][n];
      return s + chiko(read);
    },
    dinner(n, read) {
      const clear = n === 7;
      let s = home('#f5dca0', '#a86d45') + R(256, 118, 144, 72, '#e9e2d2') + R(250, 110, 150, 10, '#fff', 3) + R(276, 104, 60, 7, '#4a4f58', 2) + R(270, 20, 110, 46, '#c98d55', 3) + L('M325 20v46', '#9b6636', 3) + win(24, 26);
      if (n < 3) s += `<g transform="translate(306 106)">${P('M-27 -24h54v18q0 9 -9 9h-36q-9 0 -9 -9Z', '#e0532f') + R(-29, -29, 58, 7, '#b93d1e', 3) + (n >= 1 ? steam(0, -34) : '')}</g>`;
      if (n < 3) s += mouse('mom', 366, 236, 'calm');
      if (n >= 3 && n < 7) s += mouse('mom', 330, 238, n === 6 ? 'sad' : 'calm') + L('M306 188l-10 8M354 188l10 8', '#a9836a', 10) + pot(330, 210);
      if (n >= 4) s += mouse('dad', clear ? 330 : 236, clear ? 226 : 222, clear ? 'happy' : 'calm', { scale: .9 });
      if (clear) s += mouse('mom', 184, 222, 'happy', { scale: .9 }) + mouse('bro', 234, 226, 'happy');
      const w = clear ? 190 : 116, x = clear ? 160 : 184;
      s += table(x, 200, w) + (clear ? pot(286, 196) + [186, 334].map(a => E(a, 192, 15, 5, '#fff')).join('') : [['#e4382e', 200, 189, 20], ['#3a86c8', 226, 191, -15], ['#4c9f70', 252, 188, 8], ['#f2b600', 274, 191, -30]].map(a => `<g transform="rotate(${a[3]} ${a[1]} ${a[2]})">${R(a[1] - 11, a[2] - 3, 22, 6, a[0], 2)}</g>`).join('') + P('M206 194l22 -10l26 4l-8 6Z', '#fff'));
      if (!clear) s += mouse('bro', 144, 244, 'happy', n >= 2 ? { arms: 'out' } : {}) + (n >= 2 ? L('M168 224l22 -12M170 230l22 -12M118 224l-14 -14', '#7b2d1c', 3) : R(160, 228, 16, 16, '#3a86c8', 2));
      s += ['', '', '', T(200, 72, 'グツグツ', 19), T(186, 66, 'カチャカチャ', 25), say(182, 50, 'どこに置こう', 304, 100), say(182, 50, '重いなあ', 304, 100), ''][n];
      return s + (clear ? mouse('nin', 112, 248, 'happy', { arms: 'up' }) + closed(18, 224) : chiko(read));
    },
    holiday(n, read) {
      const sleep = n >= 2;
      let s = home('#cfe0c3', '#b98a5e') + win(24, 26) + clock(150, 48, 2, 10);
      s += R(274, 150, 122, 66, '#c8684a', 14) + R(268, 186, 134, 48, '#dd7d5c', 12);
      s += sleep ? mouse('dad', 334, 226, 'sleep', { scale: .82, sit: true }) + R(286, 196, 98, 34, '#f0d28a', 10) + L('M292 206h86', '#fff', 4) : mouse('dad', 334, 226, 'calm', { scale: .82, sit: true }) + R(306, 180, 56, 34, '#fff', 2) + L('M313 190h42M313 198h42M313 206h30', '#aaa', 2);
      s += n < 1 ? mouse('mom', 232, 232, 'calm') : R(208, 196, 56, 40, '#7b4f31', 6) + mouse('mom', 236, 236, 'happy', { scale: .86, sit: true }) + P('M226 188h20v13q0 5 -5 5h-10q-5 0 -5 -5Z', '#4c9f70');
      const cs = ['#e4382e', '#3a86c8', '#f2b600', '#4c9f70'], q = (x, y, i) => R(x, y, 15, 15, cs[i % 4], 2);
      s += mouse('bro', 136, 246, 'happy', { arms: n >= 5 ? 'up' : 'out' }) + (n === 4 ? q(162, 232, 0) + q(180, 236, 1) + q(170, 218, 2) + q(192, 224, 3) : Array.from({ length: n >= 5 ? 4 : Math.min(n + 1, 4) }, (_, i) => q(166, 232 - i * 15, i)).join(''));
      s += ['', '', '', T(330, 84, 'グーグー', 19), T(160, 112, 'ガラガラッ', 25), say(132, 106, 'また作るぞ', 142, 166), '', ''][n];
      return s + (n === 7 ? chiko(true) + spark(112, 150) + spark(20, 150) : chiko(read));
    },
    morning(n, read) {
      const pj = { c: '#9cc7ea' }, en = { c: '#7db4e6', hat: '#f2b600' };
      let s = home('#f7d3b8', '#b07a52') + win(24, 26) + clock(158, 48, 7, 40 + Math.min(n, 5) * 2);
      if (n >= 6) {
        s += mouse('dad', 336, 236, n === 6 ? 'calm' : 'happy', { tie: true }) + bag(374, 200, '#7b4f31') + mouse('mom', 262, 236, n === 6 ? 'calm' : 'happy') + bag(228, 200, '#d64562') + mouse('bro', 302, 250, 'happy', en);
        if (n === 6) s += say(290, 38, 'まだパジャマ？', 326, 86);
        return s + (n === 7 ? mouse('nin', 150, 248, 'happy', { arms: 'up' }) + bag(112, 222, '#ee6c2a') + closed(26, 226) : chiko(read, pj));
      }
      s += mouse('dad', 336, 238, 'calm', n >= 1 ? { tie: true } : pj) + mouse('mom', 240, n >= 3 ? 214 : 234, 'calm', n >= 4 ? { arms: 'out' } : {});
      s += table(182, 206, 112) + (n >= 3 ? [204, 236, 268].map((x, i) => R(x - 13, 190, 26, 11, ['#e4382e', '#3a86c8', '#4c9f70'][i], 3) + L(`M${x - 13} 195h26`, '#fff', 2)).join('') : E(212, 198, 15, 5, '#fff') + E(262, 198, 15, 5, '#fff'));
      s += mouse('bro', 144, 246, 'happy', n >= 2 ? en : pj) + (n >= 2 ? L('M130 206L160 226', '#c98a00', 3) + R(152, 222, 18, 15, '#f2b600', 3) : '');
      s += ['', '', '', T(236, 50, 'コトン', 19), T(290, 52, 'バタバタ', 25), say(290, 38, 'したくできた？', 326, 86)][n];
      return s + chiko(read, pj);
    },
    lesson(n, read) {
      let s = classroom() + clock(60, 48, 10, 40);
      const m = n === 7 ? 'happy' : 'calm';
      if (n >= 6) s += T(180, 58, '1 + 2 = 3', 22, '#fff');
      if (n >= 3) s += mouse('tea', 346, 214, n === 7 ? 'happy' : 'calm', n >= 5 ? { arms: 'out' } : {}) + R(300, 192, 92, 10, '#a9743f', 3) + R(306, 200, 80, 44, '#c08a50');
      else s += R(300, 192, 92, 10, '#a9743f', 3) + R(306, 200, 80, 44, '#c08a50');
      s += mouse('pal', 250, 226, m) + desk(250, 212, n >= 2 ? '' : openBook(250, 200, '#c8452f'));
      s += mouse('kid', 160, 246, m) + desk(160, 230, n >= 1 ? '' : openBook(160, 218, '#3f7d4a'));
      s += ['', '', '', T(214, 70, 'シーン', 19, '#fff'), T(214, 72, 'キンコンカン', 25, '#fff'), say(216, 66, '始めますよ', 310, 92), say(236, 86, 'チコさん？', 312, 112), ''][n];
      return s + (n === 7 ? mouse('nin', 62, 246, 'happy') + desk(62, 232, closed(38, 206)) + spark(112, 150) : chiko(read));
    },
    bags(n, read) {
      let s = home('#e7cfe0', '#a9795a') + win(24, 26) + R(270, 178, 130, 82, '#8b8f98') + R(176, 34, 88, 66, '#fff', 4) + `<svg x="182" y="40" width="76" height="54" viewBox="182 40 76 54">${R(182, 40, 76, 54, '#a9dbe8') + P('M182 94v-14q30 -14 76 -4v18Z', '#74a868') + (n === 1 || n === 2 ? mouse('mom', 220, 118, 'calm', { scale: .55 }) : '')}</svg>` + doorway(n >= 3);
      const sack = (x, y) => L(`M${x - 10} ${y}q10 -16 20 0`, '#8a6a45', 3) + P(`M${x - 18} ${y}h36l4 38h-44Z`, '#e8d3a8') + P(`M${x - 16} ${y}q4 -14 10 -2q2 -14 10 -2q4 -8 10 4Z`, '#5c9a55');
      if (n >= 3) {
        const pick = n === 6;
        s += mouse('mom', 312, 244, n === 7 ? 'happy' : pick ? 'sad' : 'calm', { arms: 'out' }) + sack(264, 200) + sack(360, 200);
        const spots = n === 7 ? [] : [[200, 236], [222, 246], ...(n >= 4 ? [[176, 246], [238, 226]] : []), ...(n >= 5 ? [[150, 234]] : []), ...(pick ? [[128, 248], [188, 218], [164, 222]] : [])];
        s += spots.map(a => mikan(...a)).join('');
      }
      if (n === 2) s += T(336, 138, 'ガサガサ', 17, '#fff');
      s += ['', '', '', T(222, 128, 'ガチャッ', 19), T(180, 152, 'コロコロコロ', 25), say(184, 134, 'ふう、重いなあ', 282, 146), say(184, 134, 'あらあら', 282, 148), ''][n];
      return s + (n === 7 ? mouse('nin', 176, 248, 'happy', { arms: 'out' }) + mikan(138, 208) + mikan(214, 208) + mikan(222, 218) + closed(30, 226) + spark(176, 116) : chiko(read));
    },
  };
  // 新しい場面で使う物
  const seat = E(62, 248, 46, 10, '#7a4e9e');
  const sit = (read, back) => R(14, 176, 96, 84, back, 12) + chiko(read).replace(seat, R(8, 238, 108, 22, back, 8) + R(8, 238, 108, 4, '#ffffff44', 2));
  const pack = (x, y, c) => R(x - 15, y - 17, 30, 34, c, 9) + R(x - 9, y - 2, 18, 13, '#ffffff66', 4);
  const strap = x => L(`M${x} 14v26`, '#8b8f98', 3) + `<circle cx="${x}" cy="50" r="9" fill="none" stroke="#fff" stroke-width="4"/>`;
  const shelf = (x, y, w) => R(x, y, w, 62, '#8a5a34', 3) + R(x + 5, y + 5, w - 10, 24, '#5e3b20') + R(x + 5, y + 33, w - 10, 24, '#5e3b20')
    + Array.from({ length: Math.floor((w - 14) / 9) }, (_, i) => R(x + 7 + i * 9, y + 9 + i % 3 * 2, 7, 20 - i % 3 * 2, ['#c8452f', '#3a86c8', '#f2b600', '#4c9f70', '#7a4e9e'][i % 5]) + R(x + 7 + i * 9, y + 37 + (i + 1) % 3 * 2, 7, 20 - (i + 1) % 3 * 2, ['#4c9f70', '#7a4e9e', '#c8452f', '#f2b600', '#3a86c8'][i % 5])).join('');
  const pencil = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})">${R(x - 15, y - 3.500, 24, 7, '#e4382e', 1)}${P(`M${x + 9} ${y - 3.500}l9 3.500l-9 3.500Z`, '#f7d7b5')}</g>`;
  const signTxt = (x, y, w, t, on = true) => R(x, y, w, 26, '#1d2430', 4) + T(x + w / 2, y + 18, t, 13, on ? '#ffb347' : '#5b6472');
  const vehicle = (wall, bar) => R(0, 0, 400, 260, wall) + R(0, 196, 400, 64, '#8f8a84') + R(0, 192, 400, 5, bar);
  const view = (x, w, moving, n) => R(x, 66, w, 68, '#fff', 8) + `<svg x="${x + 5}" y="71" width="${w - 10}" height="58" viewBox="0 0 ${w - 10} 58">${R(0, 0, w, 58, '#bfe8f2') + (moving ? P(`M0 58v-${14 + n * 3}q${w / 3} -16 ${w / 2} -4t${w / 2} -4v40Z`, '#7fb56f') + R(8 + n * 13, 26, 18, 32, '#e8c9a0') + P(`M${4 + n * 13} 27l13 -11l13 11Z`, '#c8684a') : R(0, 34, w, 24, '#c9c4bc') + R(0, 32, w, 4, '#f2b600') + R(14, 8, 44, 15, '#fff', 2) + R(14, 19, 44, 4, '#3a86c8'))}</svg>`;
  const slide = (x, open, out) => R(x, 60, 78, 138, '#6f7f8c', 4) + (open ? R(x + 5, 65, 68, 133, '#cfe9f0') + out : R(x + 5, 65, 33, 133, '#a9b8c2') + R(x + 40, 65, 33, 133, '#a9b8c2') + R(x + 11, 76, 21, 50, '#dff0fa', 3) + R(x + 46, 76, 21, 50, '#dff0fa', 3));
  const NURSE = { c: '#f3a9b8', hat: '#ffffff' }, COOK = { c: '#fdfdfd', hat: '#ffffff' };

  Object.assign(SCENES, {
    transfer(n, read) {
      const G = '#5b8f6a';
      if (n === 7) return R(0, 0, 400, 260, '#bfe8f2') + R(0, 40, 400, 134, '#e6ebee') + R(0, 128, 400, 12, '#5b8f6a') + [20, 112, 296].map(x => R(x, 62, 68, 48, '#8fb3c2', 6)).join('') + R(204, 56, 74, 118, '#6f7f8c', 3) + R(209, 61, 64, 113, '#fff3d6') + R(0, 174, 400, 86, '#c9c4bc') + R(0, 184, 400, 8, '#f2b600') + mouse('mom', 262, 246, 'happy') + bag(296, 206, '#d64562') + pack(180, 220, '#3a86c8') + mouse('bro', 192, 250, 'happy') + mouse('nin', 112, 248, 'happy', { arms: 'up' }) + spark(60, 120) + spark(160, 108);
      let s = vehicle('#ece7dc', '#d8d1c2') + view(18, 112, n < 4 || n === 6, n) + view(148, 112, n < 4 || n === 6, n) + [40, 92, 268].map(strap).join('');
      s += R(126, 168, 134, 62, G, 10) + R(120, 214, 146, 18, G, 6) + slide(300, n === 4 || n === 5, R(305, 150, 68, 48, '#c9c4bc') + R(305, 150, 68, 5, '#f2b600'));
      s += signTxt(286, 28, 106, n >= 3 && n < 6 ? 'つぎ のりかえ' : n === 6 ? 'つぎ うみまち' : 'つぎ もりまち', true);
      const up = n >= 2;
      s += mouse('mom', 252, n >= 3 ? 246 : 240, n === 6 ? 'wow' : 'calm', n >= 3 ? {} : { sit: true }) + (n >= 1 ? bag(286, 200, '#d64562') : R(222, 214, 34, 20, '#d64562', 4) + L('M222 214l34 0', '#fff', 2));
      s += up ? pack(166, 220, '#3a86c8') + mouse('bro', 176, 250, n === 6 ? 'sad' : 'happy') : mouse('bro', 176, 236, 'happy', { sit: true }) + pack(204, 236, '#3a86c8');
      s += ['', '', '', T(184, 48, 'ガタン', 19), T(184, 50, 'キキーッ', 25), say(182, 36, '乗りかえるよ', 236, 94), say(182, 36, 'あっ、駅が…', 236, 94)][n];
      return s + sit(read, G);
    },
    bus(n, read) {
      const G = '#4d78a8';
      if (n === 7) return R(0, 0, 400, 260, '#bfe8f2') + P('M0 170v-40q90 -40 200 -14t200 -14v70Z', '#7fb56f') + R(0, 168, 400, 92, '#cfc6b8') + R(232, 66, 190, 116, '#f2b600', 14) + R(246, 82, 44, 82, '#6d4a12', 3) + R(302, 82, 100, 44, '#dff0fa', 6) + C(330, 184, 15, K) + C(330, 184, 6, '#ccc') + R(30, 96, 6, 100, '#8b8f98') + C(33, 88, 20, '#e4382e') + R(17, 84, 32, 8, '#fff') + mouse('dad', 236, 246, 'happy', { scale: .92 }) + mouse('bro', 172, 250, 'happy', { hat: '#f2b600' }) + mouse('nin', 102, 248, 'happy', { arms: 'up' }) + spark(146, 118);
      const on = n >= 3 && n < 6;
      let s = vehicle('#f0e6cf', '#dccfae') + view(18, 118, n < 4 || n === 6, n) + view(154, 118, n < 4 || n === 6, n) + R(140, 0, 6, 200, '#e08a2e') + R(278, 0, 6, 220, '#e08a2e');
      s += slide(300, n === 4 || n === 5, R(305, 150, 68, 48, '#cfc6b8') + R(330, 92, 5, 60, '#8b8f98') + C(332, 90, 13, '#e4382e')) + signTxt(286, 20, 106, n === 6 ? 'つぎ かわべ' : 'つぎ まるやま');
      s += R(326, 104, 52, 28, '#fff', 6) + R(329, 107, 46, 22, on ? '#e4382e' : '#9a9a9a', 5) + T(352, 122, on ? 'とまります' : 'おす', on ? 9 : 11, '#fff');
      s += R(150, 172, 116, 60, G, 10) + mouse('dad', 246, 246, n === 6 ? 'wow' : 'calm', { scale: .92, ...(n >= 1 && n < 6 ? { arms: 'out' } : {}) }) + (n >= 1 ? R(274, 200, 24, 17, '#7b4f31', 3) + C(293, 208, 2.5, '#f2b600') : '');
      s += (n >= 2 ? pack(166, 220, '#4c9f70') : pack(206, 238, '#4c9f70')) + mouse('bro', 176, 250, n === 6 ? 'sad' : 'happy', n >= 2 ? { hat: '#f2b600' } : {});
      s += ['', '', '', T(210, 48, 'ピンポーン', 19), T(210, 50, 'プシューッ', 25), say(206, 36, '着いたよ', 238, 100), say(206, 36, '通りすぎた！', 238, 100)][n];
      return s + sit(read, G);
    },
    hospital(n, read) {
      const G = '#7fb8a8';
      let s = R(0, 0, 400, 260, '#e9f3ef') + R(0, 176, 400, 84, '#cbbfa8') + R(0, 172, 400, 6, '#fff') + R(24, 24, 70, 54, '#fff', 4) + P('M34 70l16 -26l12 16l8 -10l16 20Z', '#a8d5a0') + C(76, 38, 6, '#f2b600');
      s += R(122, 24, 92, 44, '#1d2430', 5) + T(168, 53, n >= 4 ? '8ばん' : '7ばん', 20, n >= 4 ? '#ffb347' : '#9fd8c0') + clock(248, 46, 10, 15);
      const open = n >= 3;
      s += R(296, 34, 96, 150, '#b89a72', 4) + (open ? R(303, 41, 82, 143, '#fdf6e6') + R(312, 116, 40, 10, '#fff', 2) : R(303, 41, 82, 143, '#d9c09a') + R(316, 60, 56, 30, '#fff', 3) + P('M341 64h6v8h8v6h-8v8h-6v-8h-8v-6h8Z', '#e4687a') + C(312, 124, 4, '#8a6a45'));
      s += R(112, 186, 172, 46, G, 10) + R(108, 222, 180, 14, '#5f9a8a', 5);
      if (n < 1) s += mouse('kid', 158, 236, 'calm', { sit: true, scale: .9 });
      s += mouse('mom', 240, 242, n === 7 ? 'happy' : 'calm', { sit: true, scale: .92, ...(n >= 2 && n < 7 ? { arms: 'out' } : {}) }) + (n >= 2 && n < 7 ? R(266, 196, 26, 17, '#fff', 2) + R(266, 200, 26, 4, '#3a86c8') : '');
      if (open) s += mouse('tea', 348, 244, n === 7 || n === 5 ? 'happy' : 'calm', NURSE);
      s += ['', '', '', T(232, 104, 'カチャ', 19), T(180, 98, 'ピンポーン', 25), say(190, 92, 'チコさん、どうぞ', 306, 116), say(190, 92, 'チコさーん？', 306, 116), ''][n];
      return s + (n === 7 ? R(14, 186, 96, 46, G, 10) + mouse('nin', 172, 250, 'happy', { arms: 'up' }) + closed(206, 224) + spark(130, 118) : sit(read, G));
    },
    library(n, read) {
      const dark = n >= 4;
      let s = R(0, 0, 400, 260, '#efe2c4') + R(0, 176, 400, 84, '#a87a4e') + shelf(16, 20, 118) + shelf(16, 88, 118) + shelf(132, 104, 96) + R(256, 20, 66, 74, '#fff', 4) + R(262, 26, 54, 62, ['#a9dbe8', '#c9d3c8', '#f3b27a', '#f09a5e', '#d9705a', '#8a4f78', '#3f3563', '#f09a5e'][n]) + L('M289 26v62', '#fff', 3) + clock(196, 42, 4, Math.min(48 + n * 2, 59));
      s += R(300, 190, 100, 70, '#8a5a34') + R(294, 182, 106, 10, '#b98a5e', 3) + R(306, 166, 34, 16, '#3a86c8', 2) + R(310, 158, 28, 9, '#c8452f', 2);
      s += mouse('tea', 366, 214, n === 7 ? 'happy' : 'calm', { c: '#7a5a9a', ...(n >= 5 && n < 7 ? { arms: 'out' } : {}) }) + R(294, 182, 106, 10, '#b98a5e', 3) + R(300, 192, 100, 68, '#8a5a34');
      if (n < 6) s += n < 1 ? mouse('kid', 164, 240, 'calm', { scale: .9 }) + openBook(164, 210, '#3f7d4a') : mouse('kid', 166, 236, 'happy', { arms: 'up', scale: .9 }) + R(184, 158, 9, 26, '#4c9f70', 1);
      if (n < 6) s += (n >= 2 ? pack(236, 210, '#e4382e') : '') + mouse('pal', 250, 246, 'calm', { scale: .9 }) + (n < 2 ? openBook(250, 216, '#c8452f') : '');
      if (n === 7) s += mouse('nin', 210, 248, 'happy', { arms: 'out' }) + closed(222, 200) + spark(164, 130) + spark(262, 122);
      s += ['', '', '', T(290, 124, '♪ ♪ ♪', 21), T(274, 122, 'パチン', 25), '', '', ''][n];
      if (dark && n < 7) s += R(0, 0, 400, 260, n === 6 ? '#1c1838aa' : '#1c183855');
      s += n === 5 ? say(232, 118, 'もうすぐしまります', 330, 130) : n === 6 ? say(250, 118, 'あのう…', 332, 130) : '';
      return s + (n === 7 ? '' : chiko(read));
    },
    lunch(n, read) {
      let s = classroom() + clock(60, 48, 12, 10);
      const cook = n >= 1;
      if (n >= 3) s += mouse('tea', 330, 224, n === 7 ? 'happy' : 'calm', { arms: 'out' }) + R(296, 222, 98, 8, '#9aa3ac', 2) + R(302, 230, 5, 22, '#9aa3ac') + R(384, 230, 5, 22, '#9aa3ac') + C(305, 253, 5, K) + C(386, 253, 5, K) + pot(346, 226);
      s += mouse('kid', 160, 232, n >= 6 ? 'calm' : 'happy', cook ? { ...COOK, arms: n >= 4 ? 'out' : '' } : {}) + (cook ? L('M146 184h28', '#d5d9de', 2) : desk(160, 214, openBook(160, 202, '#3f7d4a')));
      s += mouse('pal', 250, 226, n === 7 ? 'happy' : 'calm') + (n >= 2 ? desk(222, 226) + desk(284, 226) : desk(250, 214, openBook(250, 202, '#c8452f')));
      if (n >= 4) s += [212, 234, 276, 298].map(x => E(x, 214, 10, 4, '#fff')).join('');
      s += ['', '', '', T(214, 70, 'ゴロゴロ', 19, '#fff'), T(214, 72, 'カチャカチャ', 25, '#fff'), say(216, 62, '手をあらおう', 176, 112), say(220, 62, 'まだかなあ', 246, 112), ''][n];
      return s + (n === 7 ? mouse('nin', 78, 248, 'happy', { arms: 'up' }) + [[42, 150], [112, 146], [30, 176]].map(a => C(a[0], a[1], 6, '#dff0fa') + C(a[0] - 2, a[1] - 2, 2, '#fff')).join('') + closed(6, 234) : chiko(read));
    },
    friend(n, read) {
      let s = classroom() + clock(60, 48, 10, 20);
      const face = n === 7 ? 'happy' : n === 6 ? 'cry' : n >= 1 ? 'sad' : 'calm';
      s += mouse('kid', 346, 226, 'happy') + desk(346, 212, openBook(346, 200, '#3f7d4a'));
      s += mouse('pal', 250, n >= 3 && n < 7 ? 214 : 220, face, n === 4 || n === 5 ? { arms: 'out' } : {}) + desk(250, 214, n < 1 ? openBook(250, 202, '#c8452f') : n < 2 ? R(232, 196, 36, 8, '#3a86c8', 3) : '');
      if (n >= 2 && n < 7) s += `<g transform="rotate(18 246 236)">${R(224, 230, 42, 13, '#3a86c8', 4)}${R(224, 230, 42, 4, '#fff8', 2)}</g>` + `<g transform="rotate(-12 280 246)">${R(270, 243, 20, 6, '#f2b600', 1)}</g>` + R(206, 244, 12, 9, '#fff', 2);
      if (n >= 3 && n < 7) s += n === 3 ? pencil(134, 242, 12) : pencil(128, 242, 196);
      if (n === 6) s += mouse('kid', 174, 236, 'sad', { scale: .8, c: '#4c9f70' });
      s += ['', '', '', T(214, 70, 'ゴソゴソ', 19, '#fff'), T(170, 158, 'コロコロ', 25), say(214, 62, 'ないなあ…', 250, 108), say(214, 62, 'どこだろう', 250, 108), ''][n];
      return s + (n === 7 ? mouse('nin', 164, 248, 'happy', { arms: 'out' }) + pencil(204, 208, -20) + closed(30, 224) + spark(206, 140) + spark(118, 136) : chiko(read));
    },
    baby(n, read) {
      const held = n >= 2 && n < 7;
      let s = home('#f8e0d2', '#c39a72') + win(24, 26) + clock(150, 48, 3, 20);
      const nappy = (x, y) => R(x - 17, y - 11, 34, 22, '#fff', 4) + P(`M${x - 17} ${y - 11}h34l-8 11h-18Z`, '#cfe6f3') + C(x, y + 3, 2.5, '#f3a9b8');
      s += R(312, 158, 82, 8, '#a86d45', 2) + R(318, 166, 6, 62, '#8a5a34') + R(382, 166, 6, 62, '#8a5a34') + R(318, 200, 70, 6, '#a86d45') + (n < 7 ? nappy(342, 146) + nappy(366, 146) + nappy(354, 126) : nappy(342, 146)) + R(330, 184, 20, 16, '#f2b600', 2);
      if (!held) s += R(190, 196, 84, 42, '#fff', 8) + mouse('baby', 232, 226, n === 0 ? 'sleep' : n === 7 ? 'happy' : 'wow', { sit: true, scale: 1.15 }) + R(186, 208, 92, 34, '#e9b9a0', 8) + L('M200 212v26M216 212v26M232 212v26M248 212v26M264 212v26', '#fff8', 4);
      s += n < 2 ? mouse('mom', 298, 240, 'calm') + R(276, 206, 44, 10, '#9cc7ea', 3) + R(278, 198, 40, 9, '#fff', 3) : n === 7 ? mouse('mom', 300, 240, 'happy') : mouse('mom', 246, 246, n === 6 ? 'sad' : n >= 4 ? 'wow' : 'calm') + mouse('baby', 246, 230, 'cry', { sit: true }) + L('M222 196Q218 226 240 224M270 196Q276 226 252 224', '#a9836a', 10);
      if (held && n >= 3) s += L(n >= 4 ? 'M210 176l-13 -9M208 190l-16 -1M284 176l13 -9M286 190l16 -1' : 'M210 184l-10 -5M284 184l10 -5', '#e4572e', 4);
      s += ['', '', '', T(208, 88, 'フギャア', 19), T(248, 76, 'オギャーッ', 25), say(262, 48, '手がはなせない', 262, 98), say(262, 48, 'ふう…', 262, 98), ''][n];
      return s + (n === 7 ? mouse('nin', 126, 248, 'happy', { arms: 'out' }) + nappy(170, 206) + closed(18, 226) + spark(232, 160) + spark(76, 130) : chiko(read));
    },
  });
  const MARKS = {
    tooth: P('M14 10q8 -5 16 0q8 -5 16 0q6 12 -2 22l-4 12q-3 4 -5 -2l-5 -10l-5 10q-2 6 -5 2l-4 -12q-8 -10 -2 -22Z', '#fff'), drop: P('M30 5q17 20 17 29a17 14 0 0 1 -34 0q0 -9 17 -29Z', '#fff') + L('M22 35q2 6 8 6', '#4d6f8f', 3),
    note: E(20, 38, 8, 6, '#fff') + E(42, 34, 8, 6, '#fff') + L('M27 38V12l22 -5v27', '#fff', 4), island: P('M8 40q22 -20 44 0Z', '#fff') + L('M30 30q0 -12 4 -18M34 12q-10 -6 -14 2M34 12q10 -6 14 3M34 12q-2 -8 6 -8', '#fff', 4),
    tent: P('M30 6L54 24H6Z', '#fff') + P('M9 27h42v17h-14q-1 -12 -7 -12t-7 12h-14Z', '#fff'), star: P('M30 4l6 14l15 1l-12 10l4 15l-13 -8l-13 8l4 -15l-12 -10l15 -1Z', '#fff'), egg: P('M30 6q15 16 15 26a15 13 0 0 1 -30 0q0 -10 15 -26Z', '#fff') + L('M17 28l6 -4l6 6l6 -6l8 5', '#6b7a5a', 3),
    moon: P('M34 8a18 18 0 1 0 10 30a16 16 0 0 1 -10 -30Z', '#fff'), cloud: C(18, 30, 9, '#fff') + C(30, 24, 12, '#fff') + C(43, 31, 8, '#fff') + R(16, 29, 28, 10, '#fff', 5),
    shadow: C(22, 16, 7, '#fff') + R(16, 23, 12, 20, '#fff', 6) + P('M29 40l20 -14q6 6 -4 10Z', '#1b3f5c'), shell: P('M30 42L10 22q4 -14 20 -14t20 14Z', '#fff') + L('M30 40V12M29 40L18 15M31 40L42 15', '#1f8a83', 2),
    gear: [0, 45, 90, 135].map(a => `<g transform="rotate(${a} 30 26)">${R(26, 6, 8, 40, '#fff', 2)}</g>`).join('') + C(30, 26, 14, '#fff') + C(30, 26, 6, '#7b4a9e'),
    map: P('M10 12l13 -4l14 5l13 -4v30l-13 4l-14 -5l-13 4Z', '#fff') + L('M17 32q8 -12 15 -4t12 -10', '#c8452f', 3), train: R(12, 12, 36, 24, '#fff', 6) + R(17, 17, 11, 9, '#3a4a86', 2) + R(32, 17, 11, 9, '#3a4a86', 2) + C(21, 40, 4, '#fff') + C(39, 40, 4, '#fff'),
  };
  // mode: 'read' は読んでいる間(部屋を少し暗くする)
  const scene = (id, n, mode) => SCENES[id](n, mode === 'read' || n === 6) + (mode === 'read' ? R(0, 0, 400, 260, '#33204a44') : '');
  const hero = () => mouse('nin', 75, 142, 'happy', { arms: 'out' });
  const api = { scene, hero, MARKS, SCENES };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(root, api);
})(this);
