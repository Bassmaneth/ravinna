/**
 * Organization dashboard: Crew, Vault, Payday, Ledger and invites.
 */

const rows = (p) =>
  `
    <div class="rw">
      <div>
        <b>${p.n}</b><small>${p.e ? p.e + ', ' : ''}${p.r}, ${p.c}<br>${wl(p)}</small>
      </div>
      <div class="n">
        ${m(p.a)}<small style="font-weight:400;margin-left:10px">${(S.joined || []).includes(p.e) ? 'Joined' : p.inv ? 'Invited' : 'Not invited'}</small>
      </div>
    </div>
  `;

const wl = (p) => (p.w ? 'Wallet ' + p.w.slice(0, 4) + '…' + p.w.slice(-4) : 'No wallet yet');

const st = (p) => ((S.joined || []).includes(p.e) ? 'Joined' : p.inv ? 'Invited' : 'Not invited');

const crow = (p) =>
  `
    <div class="rw">
      <div>
        <b>${p.n}</b><small>${p.e}, ${p.r}, ${p.c}<br>${wl(p)}</small>
      </div>
      <div class="n">
        ${m(p.a)}<small style="font-weight:400;margin:0 10px">${st(p)}</small>${st(p) == 'Joined' ? '' : `<button class="sm np" onclick="inv('${p.e}')">${p.inv ? 'View invite' : 'Send invite'}</button>`}
      </div>
    </div>
  `;

function org() {
  const P = {
    crew() {
      const mp =
        S.mail &&
        S.D.flatMap((d) => d.m.map((p) => ({ ...p, dep: d.n }))).find((p) => p.e == S.mail);
      return `
        <h1>Crew</h1>
        <p class="sub">${S.org}, ${S.D.reduce((s, d) => s + d.m.length, 0)} members, paid monthly in USDC.</p>${(S.acc || []).length ? `
        <div class="pn np">
          <b>${S.acc.join(', ')} accepted your invite</b>
          <p style="margin:4px 0;opacity:.7">They’re now on your Crew as Joined.</p><button class="sm" onclick="S.acc=[];draw()">Dismiss</button>
        </div>
      ` : ''}${mp ? `
        <div class="pn np">
          <b>Invite link ready for ${mp.n.split(' ')[0]}</b>
          <p style="margin:6px 0">To: ${mp.e}<br>Subject: ${S.org} invited you to join Ravinna</p>
          <p style="opacity:.7;margin:6px 0">Hi ${mp.n.split(' ')[0]}, ${S.org} added you to ${mp.dep} as ${mp.r}. Accept your invite to see your pay privately.</p>
          <div style="margin:10px 0;padding:10px 12px;border:1px dashed #ffffff40;border-radius:10px;word-break:break-all;font:14px ui-monospace,Menlo,monospace">
            https://ravinna.app/invite/${mp.tok}
          </div>
          <button class="sm b" onclick="cpl('https://ravinna.app/invite/${mp.tok}')">${S.cp ? 'Link copied' : 'Copy link'}</button> <button class="sm" onclick="go('auth',{mode:'up',role:'mem',inv:'${mp.e}'})">Demo: open as ${mp.n.split(' ')[0]}</button> <button class="sm" onclick="S.mail=null;draw()">Close</button>
        </div>
      ` : ''}
${S.D.map(
  (
    d,
    i,
  ) => `
    <div class="dept">
      <span>${d.n}</span><span class="n">${m(d.m.reduce((s, p) => s + p.a, 0))}</span>
    </div>
    ${d.m.map(crow).join('')}
    <div class="fm np">
      <input id="n${i}" placeholder="Name" aria-label="Name"><input id="e${i}" type="email" placeholder="Email" aria-label="Email"><input id="r${i}" placeholder="Role" aria-label="Role"><input id="c${i}" placeholder="Country" aria-label="Country"><input id="a${i}" type="number" placeholder="USDC / month" aria-label="USDC per month"><button class="sm b" onclick="addm(${i})">Add to ${d.n}</button>
    </div>
  `,
).join('')}
        <div class="fm np" style="margin-top:34px">
          <input id="nd" placeholder="New department" aria-label="New department"><button class="sm" onclick="addd()">Create department</button>
        </div>
        ${S.err ? `
  <p class="err">${S.err}</p>
` : ''}
      `;
    },
    vault() {
      return `
        <h1>Vault</h1>
        <p class="sub">Connect a Solana wallet on devnet, then move USDC into your private payroll vault.</p>
${
  S.wallet
    ? `
      <div class="rw">
        <div>
          <b>${ICON[S.wallet.n] ? `<img src="${ICON[S.wallet.n]}" alt="" width="22" height="22" style="border-radius:6px;vertical-align:middle;margin-right:8px">` : ''}${S.wallet.n}, devnet</b><small>${S.wallet.a.slice(0, 4)}…${S.wallet.a.slice(-4)}</small>
        </div>
        <div class="n">
          ${S.wallet.sol} SOL, ${m(S.wallet.usdc - S.vault)} USDC <button class="sm np" onclick="S.wallet=null;draw()">Disconnect</button>
        </div>
      </div>
      <div style="opacity:.6;margin-top:24px">
        Private vault balance
      </div>
      <div class="big">
        ${m(S.vault)} <small>USDC</small>
      </div>
      <div class="fm">
        <input id="fv" type="number" placeholder="Amount to deposit" aria-label="Deposit amount"><button class="sm b" onclick="dep()">Deposit to vault</button>
      </div>
      ${S.err ? `
  <p class="err">${S.err}</p>
` : ''}
      <p class="sub">Tip: deposit before payday, not the same minute, so the timing doesn’t give you away.</p>
    `
    : `${S.wc ? `
      <p class="sub">Approve the connection in ${S.wc}…</p>
    ` : `<button class="sm b" onclick="S.wm=true;draw()">Connect wallet</button>`}
      <div class="lgs">
        ${WL.map((w) => `<img src="${ICON[w[0]]}" alt="${w[0]}" title="${w[0]}" width="36" height="36">`).join('')}
      </div>
      <p class="sub" style="margin-top:14px">Supports Phantom, Solflare, Backpack and Coinbase Wallet on Solana devnet. Payments in this prototype are still simulated.</p>
    `
}
      `;
    },
    pay() {
      const T = tot();
      if (S.step >= 0)
        return `
          <h1>Sending pay</h1>
          <p class="sub">This takes a few seconds.</p>${['Moving funds into the private pool', 'Splitting into private payments', 'Scheduling staggered payouts'].map((s, i) => `
          <div class="rw">
            <span ${i == S.step ? 'class="ok"' : ''}>${s}</span><span>${i < S.step ? 'Done' : i == S.step ? '…' : ''}</span>
          </div>
        `).join('')}
        `;
      return `
        <h1>Payday</h1>
        <p class="sub">November pay run for all departments. Vault balance: ${m(S.vault)} USDC.</p>${S.D.map((d) => d.m.map(rows).join('')).join('')}
        <div class="rw">
          <b>Total</b>
          <div class="n">
            ${m(T)} USDC
          </div>
        </div>
        ${S.err ? `
  <p class="err">${S.err}</p>
` : ''}
        <p><button class="sm b" onclick="run()">Approve and pay privately</button></p>
      `;
    },
    ledger() {
      if (S.rc != null) return rcp(S.runs[S.rc]);
      return `
        <h1>Ledger</h1>
        <p class="sub">Every pay run, with a receipt for your accountant.</p>${S.err ? `
        <p class="err">${S.err}</p>
      ` : ''}${S.runs.length ? '<p><button class="sm b" onclick="dll()">Download ledger (CSV)</button></p>' : ''}${S.runs.length ? S.runs.map((r, i) => `
        <div class="rw">
          <div>
            <b>${r.id}</b><small>${r.d}, ${r.k} people</small>
          </div>
          <div>
            <span class="n">${m(r.t)} USDC</span> <button class="sm" onclick="S.rc=${i};draw()">Receipt</button>
          </div>
        </div>
      `).join('') : '<p class="sub">No pay runs yet. Fund the vault and run payday.</p>'}
${S.runs.length ? '<div class="pn np"><b>Members notified</b><p style="margin:4px 0;opacity:.7">Each member got an in-app notification with a link to their receipt. It never includes the amount.</p></div>' : ''}
        <h1 style="font-size:22px;margin-top:44px">What the public sees</h1>${S.runs.length ? S.runs.map((r) => `
  <div class="rw">
    <div>
      <b>${r.sig}</b><small>Shielded batch, ${r.k} outputs</small>
    </div>
    <div>
      ▮▮▮▮▮▮
    </div>
  </div>
`).join('') : '<p class="sub">Nothing yet.</p>'}
      `;
    },
  };
  return `
    <div class="dash o">
      ${bar()}${nav(S.pg, [
    ['crew', 'Crew'],
    ['vault', 'Vault'],
    ['pay', 'Payday'],
    ['ledger', 'Ledger'],
  ])}
      <main class="mn">
        ${ostats()}${P[S.pg]()}
      </main>
      ${S.wm ? wmodal() : ''}
    </div>
  `;
}

function rcp(r) {
  return `
    <div class="np">
      <button class="sm" onclick="S.rc=null;draw()">Back to ledger</button> <button class="sm b" onclick="dlo(S.rc)">Download receipt</button> <button class="sm" onclick="print()">Print</button>
    </div>
    <div class="rc">
      <div style="display:flex;justify-content:space-between;align-items:center">
        ${logo('#0A0C12', 34)}<b class="d">Pay run receipt</b>
      </div>
      <p style="color:#667089">Confidential, organization copy</p>
      <div class="rw">
        <span>Organization</span><b>${S.org}</b>
      </div>
      <div class="rw">
        <span>Batch reference</span><b>${r.id}</b>
      </div>
      <div class="rw">
        <span>Date</span><b>${r.d}</b>
      </div>
      <div class="rw">
        <span>Funded from</span><b>Private payroll vault (devnet)</b>
      </div>
      <h3 style="margin:26px 0 6px;font-size:16px">Payments</h3>${r.L.map((p) => `
  <div class="rw">
    <span>${p.n}, ${p.r}</span><b class="n">${m(p.a)} USDC</b>
  </div>
`).join('')}
      <div class="rw">
        <b>Total</b><b class="n">${m(r.t)} USDC</b>
      </div>
      <p style="color:#667089;font-size:14px;margin-top:22px">Status: paid. Network signature ${r.sig}. Amounts on this receipt are not visible on the public chain.</p>
    </div>
  `;
}

function addm(i) {
  const g = (k) => $('#' + k + i).value.trim(),
    a = +g('a'),
    e = g('e').toLowerCase();
  if (!g('n') || !g('r') || !(a > 0) || !okE(e) || g('n').length < 2) {
    S.err = 'Enter a name, a valid email, a role and a monthly amount.';
    return draw();
  }
  if (S.D.some((d) => d.m.some((p) => p.e == e))) {
    S.err = 'That email is already on your crew.';
    return draw();
  }
  S.D[i].m.push({ n: g('n'), e, r: g('r'), c: g('c') || 'Remote', a });
  S.err = '';
  draw();
}

const ostats = () =>
  `
    <div class="stats np">
      <div>
        <small>Monthly payroll</small><b>${m(tot())}</b>
      </div>
      <div>
        <small>Vault balance</small><b>${m(S.vault)}</b>
      </div>
      <div>
        <small>Members</small><b>${S.D.reduce((s, d) => s + d.m.length, 0)}</b>
      </div>
      <div>
        <small>Last pay run</small><b>${S.runs.length ? S.runs[0].d.slice(0, 6) : 'None yet'}</b>
      </div>
    </div>
  `;

function inv(e) {
  S.D.forEach((d) =>
    d.m.forEach((p) => {
      if (p.e == e) {
        p.inv = true;
        p.tok = p.tok || 'RVN-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      }
    }),
  );
  S.mail = e;
  S.cp = false;
  draw();
}

function cpl(t) {
  S.cp = true;
  try {
    navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {});
  } catch (e) {}
  draw();
}

function addd() {
  const n = $('#nd').value.trim();
  if (!n) {
    S.err = 'Name the department.';
    return draw();
  }
  S.D.push({ n, m: [] });
  S.err = '';
  draw();
}

function dep() {
  const a = +$('#fv').value;
  if (!(a > 0) || a + S.vault > S.wallet.usdc) {
    S.err = 'Enter an amount up to your wallet’s USDC balance.';
    return draw();
  }
  S.vault += a;
  S.err = '';
  draw();
}

function run() {
  const T = tot();
  const nw = S.D.flatMap((d) => d.m).filter((p) => !p.w);
  if (nw.length) {
    S.err =
      nw.map((p) => p.n).join(', ') +
      ' still need to add a wallet address. They can add it on their own dashboard.';
    return draw();
  }
  if (S.vault < T) {
    S.err = 'Vault balance is too low. Deposit ' + m(T - S.vault) + ' more USDC first.';
    return draw();
  }
  S.err = '';
  S.step = 0;
  draw();
  const t = setInterval(() => {
    S.step++;
    if (S.step > 2) {
      clearInterval(t);
      S.step = -1;
      S.vault -= T;
      const L = S.D.flatMap((d) => d.m);
      const n = S.runs.length + 1;
      S.runs.unshift({
        id: 'RV-2026-11-0' + n,
        d: '22 Nov 2026',
        t: T,
        k: L.length,
        L,
        sig: '5KtP…x' + n + 'Qa',
      });
      S.notes = (S.notes || []).concat(
        L.map((p) => ({ e: p.e, ref: S.runs[0].id, d: S.runs[0].d, read: false })),
      );
      S.pg = 'ledger';
      S.rc = null;
    }
    draw();
  }, 900);
}
