/**
 * Landing page: hero, floating nav, mobile menu and the animated logo background.
 */

function home() {
  return `<canvas id="cv"></canvas>
    <div class="top">
      <button class="lg" onclick="go('home')">${logo('#fff')}Ravinna</button>
      <div class="nl">
        <button onclick="scrollTo({top:0,behavior:'smooth'})">Product</button><button onclick="$('#how').scrollIntoView({behavior:'smooth'})">How it works</button><button onclick="go('auth',{mode:'up',role:'mem'})">For members</button>
      </div>
      <div class="row2 nb">
        <button class="pill g" onclick="go('auth',{mode:'in'})">Sign in</button><button class="pill" onclick="go('auth',{mode:'up'})">Get started</button>
      </div>
      <button class="hb" aria-label="Open menu" aria-expanded="false" onclick="const m=$('#mm');m.classList.toggle('open');this.setAttribute('aria-expanded',m.classList.contains('open'))"><span></span><span></span><span></span></button>
    </div>
    <div class="mm" id="mm">
      <button onclick="scrollTo({top:0,behavior:'smooth'});cm()">Product</button><button onclick="$('#how').scrollIntoView({behavior:'smooth'});cm()">How it works</button><button onclick="go('auth',{mode:'up',role:'mem'})">For members</button><button onclick="go('auth',{mode:'in'})">Sign in</button><button class="cta" onclick="go('auth',{mode:'up'})">Get started</button>
    </div>
    <section class="hero">
      <h1>Payroll nobody else can read.</h1>
      <p>Pay your global team in stablecoins on Solana. Amounts stay hidden from the public chain, and visible only to the people who should see them.</p>
      <div class="row2">
        <button class="pill" onclick="go('auth',{mode:'up',role:'org'})">I run an organization</button><button class="pill g" onclick="go('auth',{mode:'up',role:'mem'})">I’m a member</button>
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
    <div class="ft">
      Ravinna, a Solana devnet prototype. Privacy layer: Cloak.
    </div>
  `;
}

function fx4() {
  const c = $('#cv'),
    x = c.getContext('2d'),
    r = matchMedia('(prefers-reduced-motion:reduce)').matches,
    o = document.createElement('canvas').getContext('2d');
  const B = [
    new Path2D(
      'M285 325H800C920 325 1005 410 1005 530C1005 600 975 660 935 700C940 600 880 455 770 452H465C420 452 345 395 285 335Z',
    ),
    new Path2D(
      'M255 455C330 490 410 512 490 512H720C830 512 905 590 905 655C905 720 875 790 835 828C840 740 780 640 700 640H490C390 640 300 570 255 455Z',
    ),
    new Path2D(
      'M295 655C380 690 470 700 560 700H640C740 700 800 760 795 830C790 880 740 920 640 1038L295 655Z',
    ),
  ];
  let W,
    H,
    k,
    P = [[], [], []],
    mx = -999,
    my = -999,
    t = 0;
  const sz = () => {
    const d = devicePixelRatio || 1;
    W = c.clientWidth;
    H = c.clientHeight;
    c.width = W * d;
    c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    k = Math.max(W / 750, H / 713) * 1.12;
    const st = 6.5 / k;
    P = [[], [], []];
    if (!(st < Infinity)) return;
    B.forEach((p, b) => {
      for (let X = 255; X <= 1005; X += st)
        for (let Y = 325; Y <= 1038; Y += st) if (o.isPointInPath(p, X, Y)) P[b].push([X, Y]);
    });
  };
  sz();
  addEventListener('resize', sz);
  c.parentNode.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY - c.getBoundingClientRect().top;
  });
  function f() {
    if (!document.body.contains(c)) return;
    x.clearRect(0, 0, W, H);
    for (let b = 0; b < 3; b++) {
      x.globalCompositeOperation = 'lighter';
      const ph = (t / 2 + b * 0.1) % 1,
        tr = ph < 0.5 ? ph * 2 : 2 - ph * 2,
        e = tr * tr * (3 - 2 * tr),
        sc = 1 - 0.12 * e,
        fa = 1 - 0.2 * e;
      for (const [X, Y] of P[b]) {
        let px = W / 2 + (X - 630) * sc * k,
          py = H / 2 + (Y - 681) * sc * k;
        if (px < -5 || px > W + 5 || py < -5 || py > H + 5) continue;
        const w = Math.pow(0.5 + 0.5 * Math.sin(X * 0.012 - Y * 0.006 - t * 8), 1.5);
        px += 0;
        const dx = px - mx,
          dy = py - my,
          d = Math.hypot(dx, dy);
        if (d < 120) {
          const q = ((120 - d) / 120) * 32;
          px += (dx / d) * q;
          py += (dy / d) * q;
        }
        const g = (Y - 325) / 713;
        x.fillStyle = `rgba(${(42 - g * 42) | 0},${(160 - g * 96) | 0},${(255 - g * 31) | 0},${(0.42 + 0.58 * w) * fa})`;
        x.fillRect(px, py, 2.4, 2.4);
      }
    }
    t += W < 760 ? 0.005 : 0.016;
    if (!r) requestAnimationFrame(f);
  }
  f();
}

function cm() {
  $('#mm').classList.remove('open');
  $('.hb').setAttribute('aria-expanded', 'false');
}
