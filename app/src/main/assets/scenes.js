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
  const MARKS = {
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
