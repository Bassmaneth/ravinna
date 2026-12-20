/**
 * Screen switching: go() changes screen, draw() renders it, plus the shared nav and top bar.
 */

const go = (v, x = {}) => {
  Object.assign(S, { v, err: '', inv: null }, x);
  draw();
  scrollTo(0, 0);
};

function draw() {
  document.body.className = { mem: 'mem', home: 'land', auth: 'authp' }[S.v] || '';
  A.innerHTML = { home, auth, org, mem }[S.v]();
  if (S.v == 'home') {
    wave();
    footerMark();
  }
}

const nav = (k, l) =>
  `
    <nav class="nv np">
      ${l.map(([a, b]) => `<button class="${k == a ? 'on' : ''}" onclick="go('${S.v}',{pg:'${a}',rc:null,rr:null})">${b}</button>`).join('')}
    </nav>
  `;

const bar = () =>
  `
    <div class="bar np">
      <button class="lg" onclick="go('home')">${logo(S.v == 'org' ? '#fff' : '#0A0C12', 24)}Ravinna</button>
      <div>
        <span style="opacity:.6;margin-right:14px">${S.v == 'org' ? S.org : S.user}</span><button class="sm" onclick="go('home')">Sign out</button>
      </div>
    </div>
  `;
