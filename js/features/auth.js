/**
 * Sign-up and sign-in screen, with form validation.
 */

function auth() {
  const o = S.role == 'org';
  return `
    <div class="auth">
      <div class="au">
        <button class="lg" style="color:var(--ink)" onclick="go('home')">${logo('#0A0C12')}Ravinna</button>
        <h1>${S.inv ? `Join ${S.org} on Ravinna` : S.mode == 'up' ? 'Create your account' : 'Welcome back'}</h1>
        <p class="m">${o ? 'Set up your organization and start paying privately.' : 'See your pay and prove your income.'}</p>
        <div class="tabs" style="${S.inv ? 'display:none' : ''}">
          <button class="${o ? 'on' : ''}" onclick="S.role='org';draw()">Organization</button><button class="${o ? '' : 'on'}" onclick="S.role='mem';draw()">Member</button>
        </div>
        ${S.mode == 'up' ? `<label for="a1">Your name</label><input id="a1" autocomplete="name" required minlength="2" maxlength="60" placeholder="Jane Doe">${o ? `<label for="a2">Organization name</label><input id="a2" value="Halcyon Labs" required minlength="2" maxlength="80">` : ''}` : ''}
        <label for="a3">Email</label><input id="a3" type="email" autocomplete="email" inputmode="email" required maxlength="254" placeholder="name@company.com" oninput="hint(this)" ${S.inv ? `value="${S.inv}" readonly` : ''}>
        <div class="hint" id="ha3" aria-live="polite"></div>
        <label for="a4">Password</label><input id="a4" type="password" autocomplete="${S.mode == 'up' ? 'new-password' : 'current-password'}" required minlength="8" placeholder="At least 8 characters" oninput="hint(this)">
        <div class="hint" id="ha4" aria-live="polite"></div>
        <p class="err" id="aerr" role="alert"></p><button class="btn" onclick="sub()">${S.mode == 'up' ? 'Create account' : 'Sign in'}</button>
        <p class="m" style="margin-top:18px">${S.mode == 'up' ? 'Have an account?' : 'New here?'} <button class="lg" style="font:600 16px Hanken Grotesk;color:var(--deep)" onclick="go('auth',{mode:'${S.mode == 'up' ? 'in' : 'up'}'})">${S.mode == 'up' ? 'Sign in' : 'Create one'}</button></p>
      </div>
    </div>
  `;
}

function sub() {
  const e = $('#a3').value.trim(),
    p = $('#a4').value,
    up = S.mode == 'up',
    er = (t) => {
      $('#aerr').textContent = t;
    };
  if (up && $('#a1') && $('#a1').value.trim().length < 2) return er('Enter your full name.');
  if (up && $('#a2') && $('#a2').value.trim().length < 2)
    return er('Enter your organization name.');
  if (!okE(e)) return er('Enter a valid email address, like name@company.com.');
  if (p.length < 8) return er('Your password must be at least 8 characters.');
  S.user = (($('#a1') || {}).value || e.split('@')[0]).trim() || 'there';
  if ($('#a2')) S.org = $('#a2').value || S.org;
  S.email = e.toLowerCase();
  if (S.role != 'org') {
    S.me =
      S.D.flatMap((d) => d.m.map((p) => ({ ...p, dep: d.n }))).find(
        (p) => p.e == S.email && p.inv,
      ) || null;
    if (S.me) {
      S.joined = (S.joined || []).concat(S.me.e);
      S.acc = (S.acc || []).concat(S.me.n);
    }
  }
  S.inv = null;
  S.mail = null;
  go(S.role == 'org' ? 'org' : 'mem', { pg: S.role == 'org' ? 'crew' : 'pay' });
}
