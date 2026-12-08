/**
 * File downloads: payment receipts (.html) and the ledger (.csv).
 */

const pg = (t, b) =>
  `<!doctype html><html><head><meta charset="utf-8"><title>${t}</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:660px;margin:40px auto;padding:0 20px;color:#0A0C12}.rw{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid #ddd}.rw b{font-weight:600}.d{font-size:20px}p{margin:12px 0}</style></head><body>${b}<\/body></html>`;

async function dl(f, h) {
  const b = new Blob([h], { type: f.endsWith('.csv') ? 'text/csv' : 'text/html' }),
    u = URL.createObjectURL(b),
    a = document.createElement('a');
  a.href = u;
  a.download = f;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}

function dlm(i) {
  const r = recs()[i];
  dl('ravinna-receipt-' + r.id + '.html', pg('Ravinna payment receipt', mrc(r)));
}

function dlo(i) {
  const r = S.runs[i];
  dl(
    'ravinna-payrun-' + r.id + '.html',
    pg('Ravinna pay run receipt', rcp(r).replace(/<div class="np">[\s\S]*?<\/div>/, '')),
  );
}

function dll() {
  const q = (v) => '"' + String(v).replace(/"/g, '""') + '"',
    R = [['Batch', 'Date', 'Name', 'Email', 'Role', 'Country', 'Wallet', 'USDC']];
  S.runs.forEach((r) =>
    r.L.forEach((p) => R.push([r.id, r.d, p.n, p.e, p.r, p.c, p.w || '', p.a])),
  );
  dl('ravinna-ledger.csv', R.map((x) => x.map(q).join(',')).join('\n'));
}
