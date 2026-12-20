/**
 * File downloads: payment receipts (PNG image or PDF) and the ledger (.csv).
 * Receipts are drawn on a canvas in a clean bank-app style, so they look the same on every device.
 */

/* Receipt content, shared by the on-screen view, the image and the PDF */
const rcMem = (r) => ({
  title: 'Payment receipt',
  copy: 'Member copy',
  amount: m(S.me.a),
  date: r.d,
  rows: [
    ['Paid to', S.me.n],
    ['Department', `${S.me.dep}, ${S.org}`],
    ['Period', r.l],
    ['Date paid', r.d],
    ['Reference', r.id],
    ['Payout wallet', S.me.w ? S.me.w.slice(0, 4) + '…' + S.me.w.slice(-4) : 'Not set'],
    ['Network', 'Solana devnet'],
  ],
  list: null,
  note: 'Paid in USDC on Solana devnet. This amount is not visible on the public chain.',
});

const rcOrg = (r) => ({
  title: 'Pay run receipt',
  copy: 'Organization copy',
  amount: m(r.t),
  date: r.d,
  rows: [
    ['Organization', S.org],
    ['Batch reference', r.id],
    ['Date', r.d],
    ['Funded from', 'Private payroll vault (devnet)'],
    [
      'Network signature',
      String(r.sig).length > 20
        ? String(r.sig).slice(0, 10) + '…' + String(r.sig).slice(-8)
        : r.sig,
    ],
  ],
  list: r.L.map((p) => [`${p.n}, ${p.r}`, m(p.a) + ' USDC']),
  note: 'Amounts on this receipt are not visible on the public chain.',
});

/* On-screen receipt */
const rcHtml = (d) => `
  <div class="rc kd">
    <div class="kh">${logo('#fff', 30)}<span>Ravinna</span><em>${d.title}</em></div>
    <div class="kb">
      <div class="ka">
        <small>Amount paid</small>
        <b>${d.amount}<i> USDC</i></b>
        <span class="ks"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Successful</span>
        <p>${d.date}</p>
      </div>
      <div class="kt"></div>
      ${d.rows.map(([a, b]) => `<div class="rw"><span>${a}</span><b>${b}</b></div>`).join('')}
      ${d.list ? `<h3>Payments</h3>${d.list.map(([a, b]) => `<div class="rw"><span>${a}</span><b class="n">${b}</b></div>`).join('')}<div class="rw kto"><b>Total</b><b class="n">${d.amount} USDC</b></div>` : ''}
      <p class="kn">${d.note}</p>
      <p class="kc">${d.copy}. Confidential.</p>
    </div>
    <div class="kf"><b>Private payroll on Solana</b><span>ravinna-rho.vercel.app</span></div>
  </div>
`;

/* Draw the receipt as an image (2x for sharp text) */
async function rcCanvas(d) {
  const W = 760,
    M = 28,
    CW = W - 2 * M,
    PAD = 40,
    SC = 2,
    INK = '#0A0C12',
    MUT = '#667089',
    LINE = '#e8ebf2',
    PAGE = '#E9EDF5';
  await Promise.all(
    ['800 40px Manrope', '700 24px Manrope', '500 24px Manrope'].map((f) => document.fonts.load(f)),
  );
  const li = await new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        logo('#ffffff', 96).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'),
      );
  });
  const c = document.createElement('canvas'),
    x = c.getContext('2d'),
    F = (w, s) => `${w} ${s}px Manrope, Inter, sans-serif`,
    wrap = (t, w, f) => {
      x.font = f;
      const o = [];
      let l = '';
      String(t)
        .split(' ')
        .forEach((wd) => {
          const n = l ? l + ' ' + wd : wd;
          if (x.measureText(n).width > w && l) {
            o.push(l);
            l = wd;
          } else l = n;
        });
      o.push(l);
      return o;
    };
  function lay(draw) {
    const L = M + PAD,
      Rr = W - M - PAD,
      mid = W / 2;
    let y = M;
    const T = (t, px, py, f, col, al) => {
      if (!draw) return;
      x.font = f;
      x.fillStyle = col;
      x.textAlign = al || 'left';
      x.fillText(t, px, py);
    };
    if (draw) {
      x.fillStyle = PAGE;
      x.fillRect(0, 0, W, c.height / SC);
      x.save();
      x.beginPath();
      x.roundRect(M, M, CW, c.height / SC - 2 * M, 26);
      x.clip();
      x.fillStyle = '#fff';
      x.fillRect(M, M, CW, c.height / SC);
      x.fillStyle = INK;
      x.fillRect(M, M, CW, 140);
      const g = x.createLinearGradient(M, 0, W - M, 0);
      g.addColorStop(0, '#0a84ff');
      g.addColorStop(1, '#5eadff');
      x.fillStyle = g;
      x.fillRect(M, M + 140, CW, 5);
      x.drawImage(li, L, M + 48, 44, 44);
    }
    T('Ravinna', L + 58, M + 86, F(800, 32), '#fff');
    T(d.title, Rr, M + 85, F(600, 22), '#9aa4ba', 'right');
    y = M + 145;
    T('Amount paid', mid, y + 62, F(500, 22), MUT, 'center');
    x.font = F(800, 74);
    const aw = x.measureText(d.amount).width;
    x.font = F(700, 32);
    const uw = x.measureText(' USDC').width,
      sx = mid - (aw + uw) / 2;
    T(d.amount, sx, y + 146, F(800, 74), INK, 'left');
    T(' USDC', sx + aw, y + 146, F(700, 32), MUT, 'left');
    x.font = F(700, 22);
    const sw = x.measureText('Successful').width + 74;
    if (draw) {
      x.fillStyle = '#e4f6ee';
      x.beginPath();
      x.roundRect(mid - sw / 2, y + 178, sw, 46, 23);
      x.fill();
      x.strokeStyle = '#19b37e';
      x.lineWidth = 3.4;
      x.lineCap = x.lineJoin = 'round';
      x.beginPath();
      x.moveTo(mid - sw / 2 + 20, y + 201);
      x.lineTo(mid - sw / 2 + 27, y + 208);
      x.lineTo(mid - sw / 2 + 39, y + 194);
      x.stroke();
    }
    T('Successful', mid - sw / 2 + 50, y + 208, F(700, 22), '#19b37e', 'left');
    T(d.date, mid, y + 262, F(500, 22), MUT, 'center');
    y += 306;
    if (draw) {
      x.strokeStyle = '#d5d9e3';
      x.lineWidth = 2;
      x.setLineDash([9, 9]);
      x.beginPath();
      x.moveTo(L, y);
      x.lineTo(Rr, y);
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = PAGE;
      [M, W - M].forEach((cx) => {
        x.beginPath();
        x.arc(cx, y, 18, 0, 7);
        x.fill();
      });
    }
    y += 22;
    const row = (a, b, bold) => {
      const lines = wrap(b, CW * 0.52, F(700, 22)),
        h = Math.max(1, lines.length) * 30 + 32;
      T(a, L, y + 38, F(bold ? 800 : 500, bold ? 24 : 22), bold ? INK : MUT, 'left');
      lines.forEach((ln, i) => T(ln, Rr, y + 38 + i * 30, F(700, bold ? 24 : 22), INK, 'right'));
      if (draw && !bold) {
        x.fillStyle = LINE;
        x.fillRect(L, y + h - 1, Rr - L, 1.5);
      }
      y += h;
    };
    d.rows.forEach(([a, b]) => row(a, b));
    if (d.list) {
      y += 18;
      T('Payments', L, y + 30, F(800, 24), INK, 'left');
      y += 40;
      d.list.forEach(([a, b]) => row(a, b));
      row('Total', d.amount + ' USDC', true);
    }
    y += 16;
    wrap(d.note, CW - 2 * PAD, F(500, 20)).forEach((ln) => {
      T(ln, L, y + 26, F(500, 20), MUT, 'left');
      y += 30;
    });
    y += 14;
    T(d.copy + '. Confidential.', L, y + 26, F(600, 20), '#7c879f', 'left');
    y += 56;
    if (draw) {
      x.fillStyle = '#f4f6fb';
      x.fillRect(M, y, CW, 120);
    }
    T('Private payroll on Solana', mid, y + 50, F(800, 22), INK, 'center');
    T('ravinna-rho.vercel.app', mid, y + 82, F(500, 19), MUT, 'center');
    y += 120;
    if (draw) x.restore();
    return y + M;
  }
  c.width = W;
  c.height = 4000;
  const H = lay(false);
  c.width = W * SC;
  c.height = H * SC;
  x.scale(SC, SC);
  lay(true);
  return c;
}

/* A one-page PDF that holds the receipt image */
function pdfFromCanvas(c) {
  const jpg = atob(c.toDataURL('image/jpeg', 0.93).split(',')[1]),
    img = Uint8Array.from(jpg, (ch) => ch.charCodeAt(0)),
    pw = 420,
    ph = Math.round((420 * c.height) / c.width),
    enc = new TextEncoder(),
    parts = [],
    off = [];
  let len = 0;
  const add = (v) => {
    const u = typeof v == 'string' ? enc.encode(v) : v;
    parts.push(u);
    len += u.length;
  };
  const obj = (n, body) => {
    off[n] = len;
    add(`${n} 0 obj\n${body}\nendobj\n`);
  };
  add('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>`,
  );
  off[4] = len;
  add(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`,
  );
  add(img);
  add('\nendstream\nendobj\n');
  const cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im Do Q`;
  obj(5, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  const xr = len;
  add('xref\n0 6\n0000000000 65535 f \n');
  for (let n = 1; n < 6; n++) add(String(off[n]).padStart(10, '0') + ' 00000 n \n');
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}

async function dl(f, h) {
  const b = h instanceof Blob ? h : new Blob([h], { type: 'text/csv' });
  /* Inside Claude's artifact viewer, plain downloads are blocked: use its save call when it is there. */
  try {
    const d = window.claude && (await window.claude.use('downloads'));
    if (d) {
      await d.save({ filename: f, data: b });
      return;
    }
  } catch (e) {
    if (e && e.code == 'declined') return;
  }
  const u = URL.createObjectURL(b),
    a = document.createElement('a');
  a.href = u;
  a.download = f;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}

async function rcFile(d, name, kind) {
  const c = await rcCanvas(d);
  if (kind == 'pdf') dl(name + '.pdf', pdfFromCanvas(c));
  else c.toBlob((b) => dl(name + '.png', b), 'image/png');
}

function dlm(i, kind) {
  const r = recs()[i];
  rcFile(rcMem(r), 'ravinna-receipt-' + r.id, kind);
}

function dlo(i, kind) {
  const r = S.runs[i];
  rcFile(rcOrg(r), 'ravinna-payrun-' + r.id, kind);
}

function dll() {
  const q = (v) => '"' + String(v).replace(/"/g, '""') + '"',
    R = [['Batch', 'Date', 'Name', 'Email', 'Role', 'Country', 'Wallet', 'USDC']];
  S.runs.forEach((r) =>
    r.L.forEach((p) => R.push([r.id, r.d, p.n, p.e, p.r, p.c, p.w || '', p.a])),
  );
  dl('ravinna-ledger.csv', R.map((x) => x.map(q).join(',')).join('\n'));
}
