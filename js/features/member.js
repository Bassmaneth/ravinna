/**
 * Member dashboard: Payslips, Receipts and Notifications.
 */

function mem() {
  if (!S.me)
    return `
      <div class="dash m">
        ${bar()}
        <h1 style="margin-top:36px">Waiting for your organization</h1>
        <p class="sub">No organization has invited ${S.email} yet. Ask them to send you an invite, then open the link.</p>
      </div>
    `;
  const a = S.me.a,
    paid = S.runs.some((r) => r.L.some((p) => p.e == S.me.e)),
    P = {
      pay() {
        return `
          <h1>Hi ${S.me.n.split(' ')[0]}</h1>
          <p class="sub">${S.me.dep} at ${S.org}. Only you can see this page.</p>${unread() ? `
          <div class="pn">
            <b>You have ${unread()} new notification</b>
            <p style="margin:4px 0;opacity:.7">Your organization has sent your pay.</p><button class="sm b" onclick="S.pg='note';draw()">View notification</button>
          </div>
        ` : ''}
          <div style="opacity:.6">
            Private balance
          </div>
          <div class="big">
            ${m(a * 3 + (paid ? a : 0))} <small>USDC</small>
          </div>
          <div class="rw">
            <div>
              <b>November 2026</b><small>${paid ? 'Paid' : 'Waiting for your organization to run payday'}</small>
            </div>
            <div class="n">
              ${paid ? m(a) : 'Pending'}
            </div>
          </div>
          ${['October', 'September', 'August'].map((x) => `
  <div class="rw">
    <div>
      <b>${x} 2026</b><small>Paid</small>
    </div>
    <div class="n">
      ${m(a)}
    </div>
  </div>
`).join('')}
          <h1 style="font-size:20px;margin-top:40px">Payout wallet</h1>
          <p class="sub">You’re paid in USDC on Solana. Add the Solana wallet address where it should arrive.</p>
          <div class="fm">
            <input id="wa" aria-label="Payout wallet address" placeholder="Paste your Solana wallet address" value="${S.me.w || ''}"><button class="sm b" onclick="savew()">Save</button>
          </div>
          ${S.werr ? `
  <p class="err">${S.werr}</p>
` : S.me.w ? '<p class="ok">Saved. Your organization can pay you now.</p>' : ''}
        `;
      },
      rec() {
        const R = recs();
        if (S.rr != null && R[S.rr])
          return `
            <div class="np">
              <button class="sm" onclick="S.rr=null;draw()">Back to receipts</button> <button class="sm b" onclick="dlm(${S.rr})">Download receipt</button>
            </div>
            ${S.err ? `
            <p class="err">${S.err}</p>
          ` : ''}${mrc(R[S.rr])}
          `;
        return `
          <h1>Receipts</h1>
          <p class="sub">A receipt for every payment, with your payment details and the Ravinna reference.</p>${R.map((r, i) => `
          <div class="rw">
            <div>
              <b>${r.l}</b><small>${r.id}</small>
            </div>
            <div>
              <span class="n">${m(a)} USDC</span> <button class="sm" onclick="S.rr=${i};draw()">View</button>
            </div>
          </div>
        `).join('')}
        `;
      },
      note() {
        const L = (S.notes || []).filter((n) => n.e == S.me.e).reverse();
        const h = `
          <h1>Notifications</h1>
          <p class="sub">Alerts from your organization. They never include the amount.</p>${L.length ? L.map((n) => `
          <div class="rw">
            <div>
              <b>Your pay has been sent</b><small>${n.d}, ref ${n.ref}</small>
            </div>
            <div>
              ${n.read ? '' : '<small style="color:#0A84FF;font-weight:600;margin-right:10px">New</small>'}<button class="sm" onclick="S.pg='rec';S.rr=0;draw()">View receipt</button>
            </div>
          </div>
        `).join('') : '<p class="sub">No notifications yet. You\u2019ll see a message here when your organization pays you.</p>'}
        `;
        L.forEach((n) => (n.read = true));
        return h;
      },
      proof() {
        const h = S.proof;
        return `
          <h1>Income proof</h1>
          <p class="sub">Show a landlord, bank or embassy that you earn enough, without revealing who pays you or how much.</p><label for="th">Prove I earn at least, per month</label>
          <div class="fm">
            <select id="th" style="background:var(--paper)">${[3000, 4000, 5000].map((v) => `<option value="${v}">${m(v)} USDC</option>`).join('')}</select><button class="sm b" onclick="S.proof={v:+$('#th').value};draw()">Generate proof</button>
          </div>
          ${h ? (h.v > a ? `
  <p class="err">We can’t issue this proof. Your verified income is below ${m(h.v)} USDC per month.</p>
` : `
  <div class="pn">
    <b class="d" style="font-size:18px">Income requirement met</b>
    <p>At least ${m(h.v)} USDC per month for the last 3 months.</p>
    <p style="opacity:.6">Employer, exact amount and wallet: not disclosed.</p>
  </div>
`) : ''}
        `;
      },
    };
  return `
    <div class="dash m">
      ${bar()}${nav(S.pg, [
    ['pay', 'Payslips'],
    ['rec', 'Receipts'],
    ['note', 'Notifications' + (unread() ? ' (' + unread() + ')' : '')],
  ])}
      <main class="mn">
        ${mstats()}${P[S.pg]()}
      </main>
    </div>
  `;
}

const recs = () => [
  ...(S.runs.some((r) => r.L.some((p) => p.e == S.me.e))
    ? [{ id: S.runs[0].id, l: 'November 2026', d: '22 Nov 2026' }]
    : []),
  { id: 'RV-2026-10-01', l: 'October 2026', d: '22 Oct 2026' },
  { id: 'RV-2026-09-01', l: 'September 2026', d: '22 Sep 2026' },
  { id: 'RV-2026-08-01', l: 'August 2026', d: '22 Aug 2026' },
];

const mrc = (r) =>
  `
    <div class="rc">
      <div style="display:flex;justify-content:space-between;align-items:center">
        ${logo('#0A0C12', 34)}<b class="d">Payment receipt</b>
      </div>
      <p style="color:#667089">Confidential, member copy</p>
      <div class="rw">
        <span>Paid to</span><b>${S.me.n}</b>
      </div>
      <div class="rw">
        <span>Department</span><b>${S.me.dep}, ${S.org}</b>
      </div>
      <div class="rw">
        <span>Period</span><b>${r.l}</b>
      </div>
      <div class="rw">
        <span>Date paid</span><b>${r.d}</b>
      </div>
      <div class="rw">
        <span>Reference</span><b>${r.id}</b>
      </div>
      <div class="rw">
        <span>Payout wallet</span><b>${S.me.w ? S.me.w.slice(0, 4) + '…' + S.me.w.slice(-4) : 'Not set'}</b>
      </div>
      <div class="rw">
        <b>Amount</b><b class="n">${m(S.me.a)} USDC</b>
      </div>
      <p style="color:#667089;font-size:14px;margin-top:22px">Status: paid in USDC on Solana devnet. This amount is not visible on the public chain.</p>
    </div>
  `;

const mstats = () =>
  `
    <div class="stats np">
      <div>
        <small>Monthly pay</small><b>${m(S.me.a)}</b>
      </div>
      <div>
        <small>Currency</small><b>USDC</b>
      </div>
      <div>
        <small>Department</small><b style="font-size:16px">${S.me.dep}</b>
      </div>
      <div>
        <small>Wallet</small><b style="font-size:16px">${S.me.w ? S.me.w.slice(0, 4) + '\u2026' + S.me.w.slice(-4) : 'Not set'}</b>
      </div>
    </div>
  `;

const unread = () => (S.notes || []).filter((n) => S.me && n.e == S.me.e && !n.read).length;

function savew() {
  const v = $('#wa').value.trim();
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(v)) {
    S.werr = 'That doesn’t look like a Solana wallet address.';
    return draw();
  }
  S.werr = '';
  S.me.w = v;
  S.D.forEach((d) =>
    d.m.forEach((p) => {
      if (p.e == S.me.e) p.w = v;
    }),
  );
  draw();
}
