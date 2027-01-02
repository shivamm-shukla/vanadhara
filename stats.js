/* Visitor and play counts, through GoatCounter (free, no cookies, no personal data).
   Numbers: https://believer.goatcounter.com
   What each name means is written in STATS.md */
const GOATCOUNTER_CODE = 'believer';

(() => {
  if (!GOATCOUNTER_CODE) return;

  // the page itself is always counted under one name, whatever link brought the person here
  window.goatcounter = { path: () => location.pathname.replace(/index\.html$/, ''), title: 'Link opened' };

  const queue = [];
  const sent = new Set();
  let timer = 0;

  const push = name => window.goatcounter.count({ path: name, title: name, event: true });
  const drain = () => {
    timer = 0;
    if (!window.goatcounter.count || !queue.length) return;
    push(queue.shift());
    if (queue.length) timer = setTimeout(drain, 400);
  };
  // each name goes out once per visit, so every number means "how many people"
  const count = name => {
    if (sent.has(name)) return;
    sent.add(name);
    queue.push(name);
    if (!timer) timer = setTimeout(drain, 50);
  };

  const memory = {
    get: k => { try { return localStorage.getItem('vanadhara.' + k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem('vanadhara.' + k, v); } catch { /* private mode */ } }
  };

  /* ---- loading ---- */
  let ready = false;
  window.vanaReady = () => {
    ready = true;
    const s = performance.now() / 1000;
    count(s < 5 ? 'load / under 5 s' : s < 10 ? 'load / 5 to 10 s' : s < 20 ? 'load / 10 to 20 s' : 'load / over 20 s');
  };
  addEventListener('pagehide', () => {
    if (!ready) count('load / left before it opened');
    if (window.goatcounter.count) queue.splice(0).forEach(push);
  });

  /* ---- new or returning, and home screen use ---- */
  const today = Math.floor(Date.now() / 864e5);
  const first = +(memory.get('firstday') || 0);
  if (!first) memory.set('firstday', today);
  else if (today > first) {
    count('back / came back another day');
    if (today === first + 1) count('back / came back next day');
    if (today >= first + 7) count('back / came back after a week');
  }
  if (matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone) count('app / opened from home screen');
  addEventListener('appinstalled', () => count('app / added to home screen'));

  /* ---- playing ---- */
  let rides = 0;
  window.vanaCount = name => {
    if (name === 'share') return count('share / challenged a friend');
    if (name === 'pictures-fixed') return count('problem / leaves repaired on this phone');
    if (name === 'pictures-bad') return count('problem / leaves still missing');
    if (name === 'tap') return count('play / tapped Play while loading');
    rides++;
    count(rides === 1 ? 'play / first ride' : 'play / rode again');
    for (const n of [3, 5, 10]) if (rides === n) count(`play / ${n} rides`);
  };

  const crash = {
    rock0: 'rock', rock1: 'rock', rock2: 'rock', trunk: 'tree', giant: 'tree', beam: 'overhead log',
    log: 'floating log', logc: 'floating log', tfall: 'falling tree', croc: 'crocodile', capy: 'capybara',
    snake: 'snake', stub: 'tree stump', split: 'island', strider: 'walking giant', flip: 'missed backflip'
  };
  let seconds = 0, was = '', fpsSum = 0, fpsN = 0;

  setInterval(() => {
    const drawn = window.vanaFrames || 0, g = window.vanaState?.();
    window.vanaFrames = 0;
    if (!g || document.hidden) return;
    if (g.mode === 'play') {
      seconds++;
      for (const m of [100, 250, 500, 1000, 2000, 4000]) if (g.metres >= m) count(`distance / ${m} m`);
      for (const [s, n] of [[30, '30 seconds'], [60, '1 minute'], [180, '3 minutes'], [300, '5 minutes'], [600, '10 minutes']]) if (seconds >= s) count(`time / ${n}`);
      if (seconds > 4) { fpsSum += drawn; fpsN++; }
      if (fpsN === 20) {
        const f = fpsSum / fpsN;
        count(f > 50 ? 'speed / smooth, 50 or more' : f > 26 ? 'speed / fine, 27 to 50' : f > 18 ? 'speed / slow, 19 to 26' : 'speed / very slow, under 19');
      }
    }
    if (g.mode === 'over' && was !== 'over') count('crash / ' + (crash[g.by] || g.by || 'other'));
    was = g.mode;
  }, 1000);

  /* ---- things that broke ---- */
  const broke = m => count('problem / ' + String(m || 'unknown').replace(/https?:\S+/g, '').slice(0, 70));
  addEventListener('error', e => e.message && broke(e.message));
  addEventListener('unhandledrejection', e => broke(e.reason?.message || e.reason));

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  s.onload = drain;
  document.head.append(s);
})();
