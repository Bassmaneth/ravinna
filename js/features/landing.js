/**
 * Landing page: hero, floating nav, mobile menu and the full-screen wave background.
 */

function home() {
  return `<canvas id="cv"></canvas>
    <div class="top">
      <button class="lg" onclick="go('home')">${logo('currentColor')}Ravinna</button>
      <div class="nl">
        <button onclick="scrollTo({top:0,behavior:'smooth'})">Product</button><button onclick="$('#how').scrollIntoView({behavior:'smooth'})">How it works</button><button onclick="go('auth',{mode:'up',role:'mem'})">For members</button>
      </div>
      <div class="nr">
        ${themeToggle()}
        <div class="row2 nb">
          <button class="pill" onclick="go('auth',{mode:'up'})">${roll('Get started')}</button><button class="pill g" onclick="go('auth',{mode:'in'})">${roll('Sign in')}</button>
        </div>
        <button class="hb" aria-label="Open menu" aria-expanded="false" onclick="const m=$('#mm');m.classList.toggle('open');this.setAttribute('aria-expanded',m.classList.contains('open'))"><span></span><span></span><span></span></button>
      </div>
    </div>
    <div class="mm" id="mm">
      <button onclick="scrollTo({top:0,behavior:'smooth'});cm()">Product</button><button onclick="$('#how').scrollIntoView({behavior:'smooth'});cm()">How it works</button><button onclick="go('auth',{mode:'up',role:'mem'})">For members</button><button onclick="go('auth',{mode:'in'})">Sign in</button><button class="cta" onclick="go('auth',{mode:'up'})">${roll('Get started')}</button>
    </div>
    <section class="hero">
      <h1>Payroll nobody else can read.</h1>
      <p>Pay your global team in stablecoins on Solana. Amounts stay hidden from the public chain, and visible only to the people who should see them.</p>
      <div class="row2">
        <button class="pill" onclick="go('auth',{mode:'up',role:'org'})">${roll('I run an organization')}</button><button class="pill g" onclick="go('auth',{mode:'up',role:'mem'})">${roll('I’m a member')}</button>
      </div>
    </section>
    <section class="lt" id="how">
      <div class="in">
        <h2>Private on the chain. Provable to you.</h2>
        <div class="tri">
          <div>
            <h3>Hidden by default</h3>
            <p>Pay runs are shielded, so the public sees a transfer, never who got what.</p>
          </div>
          <div>
            <h3>Seen by the right people</h3>
            <p>Members see only their own pay, on their own dashboard.</p>
          </div>
          <div>
            <h3>Paperwork included</h3>
            <p>Every pay run produces a receipt and a ledger entry for your accountant.</p>
          </div>
        </div>
      </div>
    </section>
    <footer class="ftr">
      <div class="fin">
        <div class="fb">
          <button class="lg" onclick="scrollTo({top:0,behavior:'smooth'})">${logo('currentColor')}Ravinna</button>
          <p>Pay your global team in USDC. Amounts stay hidden from the public chain.</p>
        </div>
        <div class="fl">
          <h4>Product</h4>
          <button onclick="$('#how').scrollIntoView({behavior:'smooth'})">How it works</button>
          <button onclick="go('auth',{mode:'up',role:'mem'})">For members</button>
        </div>
        <div class="fl">
          <h4>Get started</h4>
          <button onclick="go('auth',{mode:'up',role:'org'})">Create an organization</button>
          <button onclick="go('auth',{mode:'up',role:'mem'})">Join as a member</button>
          <button onclick="go('auth',{mode:'in'})">Sign in</button>
        </div>
      </div>
      <div class="fmk" id="fm" role="img" aria-label="Ravinna"></div>
      <div class="fbar">Ravinna is a Solana devnet prototype. Privacy layer: Cloak. © 2026 Ravinna.</div>
    </footer>
  `;
}

/* Full-screen dot field that rolls like a wave. Slower on phones, still for reduced motion. */
function wave() {
  const c = $('#cv'),
    x = c.getContext('2d'),
    still = matchMedia('(prefers-reduced-motion:reduce)').matches,
    GAP_X = 13,
    GAP_Y = 15;
  let W,
    H,
    t = 0,
    last = performance.now();

  const resize = () => {
    const d = devicePixelRatio || 1;
    W = c.clientWidth;
    H = c.clientHeight;
    c.width = W * d;
    c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
  };
  resize();
  window.onresize = resize;

  function frame(now) {
    if (!document.body.contains(c)) return;
    t += Math.min(0.05, (now - last) / 1000) * (W < 760 ? 0.45 : 1);
    last = now;
    const light = currentTheme() === 'light',
      rows = Math.ceil(H / GAP_Y) + 3,
      cols = Math.ceil(W / GAP_X) + 1,
      amp = Math.min(46, H * 0.06);
    x.clearRect(0, 0, W, H);
    for (let r = -1; r < rows; r++) {
      for (let i = 0; i < cols; i++) {
        const px = i * GAP_X,
          w =
            Math.sin(px * 0.0048 + r * 0.21 - t * 1.1) +
            0.55 * Math.sin(px * 0.011 - r * 0.13 + t * 0.7) +
            0.35 * Math.sin(px * 0.0023 + r * 0.05 - t * 0.5),
          h = (w + 1.9) / 3.8,
          py = r * GAP_Y + w * amp * 0.55,
          d = Math.hypot((px / W - 0.5) * 1.1, py / H - 0.5),
          dim = 0.55 + 0.45 * Math.min(1, d / 0.55),
          a = Math.min(1, (0.12 + 0.7 * h * h) * dim * (light ? 0.85 : 1.7));
        x.fillStyle = light
          ? `rgba(0,${(70 - 30 * h) | 0},${(215 - 20 * h) | 0},${a})`
          : `rgba(${(70 + 90 * h) | 0},${(155 + 70 * h) | 0},255,${a})`;
        x.fillRect(px, py, 1.1 + 1.9 * h, 1.1 + 1.9 * h);
      }
    }
    if (!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function cm() {
  $('#mm').classList.remove('open');
  $('.hb').setAttribute('aria-expanded', 'false');
}

/* Footer wordmark: RAVINNA scrambles into privacy inscriptions and resolves back to the letters. */
function footerMark() {
  const el = $('#fm');
  if (!el) return;
  const STATES = ['RAVINNA', 'PRIVATE', '●●●●●●●'],
    HOLD = [3400, 1500, 1200],
    GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@$*',
    LS = -0.04,
    still = matchMedia('(prefers-reduced-motion:reduce)').matches,
    m = document.createElement('canvas').getContext('2d');
  el.innerHTML = '<span class="fc"></span>'.repeat(7);
  const cells = [...el.children];
  let cur = 0,
    busy = false,
    timer = 0;
  const em = (c) => {
    m.font = '800 100px Manrope';
    return m.measureText(c).width / 100 + LS;
  };
  const size = () => {
    const k = [...STATES[0]].reduce((a, c) => a + em(c), 0);
    el.style.fontSize = Math.min(el.clientWidth / k, 130) + 'px';
  };
  const put = (i, c) => {
    cells[i].textContent = c;
    cells[i].style.width = em(c) + 'em';
  };
  STATES[0].split('').forEach((c, i) => put(i, c));
  document.fonts.load('800 100px Manrope').then(() => {
    size();
    STATES[0].split('').forEach((c, i) => put(i, c));
  });
  window.addEventListener('resize', size);
  function morph(to) {
    busy = true;
    const t0 = performance.now(),
      tgt = STATES[to];
    const tick = setInterval(() => {
      if (!document.body.contains(el)) return clearInterval(tick);
      const t = performance.now() - t0;
      let done = 0;
      cells.forEach((c, i) => {
        const settle = 520 + i * 70;
        if (t >= settle) {
          if (c.dataset.s !== '1') {
            put(i, tgt[i]);
            c.dataset.s = '1';
            c.classList.remove('sc');
          }
          done++;
        } else {
          c.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          c.style.width = em(tgt[i]) + 'em';
          c.classList.add('sc');
          c.dataset.s = '';
        }
      });
      if (done == 7) {
        clearInterval(tick);
        cur = to;
        busy = false;
        schedule();
      }
    }, 55);
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (document.body.contains(el)) morph((cur + 1) % STATES.length);
    }, HOLD[cur]);
  }
  if (!still) {
    schedule();
    el.addEventListener('pointerenter', () => {
      if (!busy) {
        clearTimeout(timer);
        morph((cur + 1) % STATES.length);
      }
    });
  }
}
