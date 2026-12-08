/**
 * Sign-up and sign-in screen, with form validation.
 */

function auth() {
  const o = S.role == "org";
  return `
    <div class="auth">
      <div class="au">
        <button class="lg" onclick="go('home')">${logo("currentColor")}Ravinna</button>
        <h1>${S.inv ? `Join ${S.org} on Ravinna` : S.mode == "up" ? "Create your account" : "Welcome back"}</h1>
        <p class="m">${o ? "Set up your organization and start paying privately." : "See your pay and prove your income."}</p>
        <div class="tabs" style="${S.inv ? "display:none" : ""}">
          <button class="${o ? "on" : ""}" onclick="S.role='org';draw()">Organization</button><button class="${o ? "" : "on"}" onclick="S.role='mem';draw()">Member</button>
        </div>
        ${S.mode == "up" ? `<label for="a1">Your name</label><input id="a1" autocomplete="name" required minlength="2" maxlength="60" placeholder="Jane Doe">${o ? `<label for="a2">Organization name</label><input id="a2" value="Halcyon Labs" required minlength="2" maxlength="80">` : ""}` : ""}
        <label for="a3">Email</label><input id="a3" type="email" autocomplete="email" inputmode="email" required maxlength="254" placeholder="name@company.com" oninput="hint(this)" ${S.inv ? `value="${S.inv}" readonly` : ""}>
        <div class="hint" id="ha3" aria-live="polite"></div>
        <label for="a4">Password</label><div class="pw"><input id="a4" type="password" autocomplete="${S.mode == "up" ? "new-password" : "current-password"}" required minlength="8" placeholder="At least 8 characters" oninput="hint(this)"><button type="button" class="eye" aria-label="Show password" aria-pressed="false" onclick="togglePw(this)"><svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.5 10.5 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4.1M6.6 6.6A17 17 0 002 12s3.6 7 10 7c1.9 0 3.6-.5 5.1-1.2"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/></svg></button></div>
        <div class="hint" id="ha4" aria-live="polite"></div>
        <p class="err" id="aerr" role="alert"></p><button class="btn" onclick="sub()">${roll(S.mode == "up" ? "Create account" : "Sign in")}</button>
        <p class="m" style="margin-top:18px">${S.mode == "up" ? "Have an account?" : "New here?"} <button class="lg" style="font:600 16px Inter;color:var(--deep)" onclick="go('auth',{mode:'${S.mode == "up" ? "in" : "up"}'})">${S.mode == "up" ? "Sign in" : "Create one"}</button></p>
      </div>
    </div>
  `;
}

function sub() {
  const e = $("#a3").value.trim(),
    p = $("#a4").value,
    up = S.mode == "up",
    er = (t) => {
      $("#aerr").textContent = t;
    };
  if (up && $("#a1") && $("#a1").value.trim().length < 2)
    return er("Enter your full name.");
  if (up && $("#a2") && $("#a2").value.trim().length < 2)
    return er("Enter your organization name.");
  if (!okE(e)) return er("Enter a valid email address, like name@company.com.");
  if (p.length < 8) return er("Your password must be at least 8 characters.");
  S.user = (($("#a1") || {}).value || e.split("@")[0]).trim() || "there";
  if ($("#a2")) S.org = $("#a2").value || S.org;
  S.email = e.toLowerCase();
  if (S.role != "org") {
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
  go(S.role == "org" ? "org" : "mem", { pg: S.role == "org" ? "crew" : "pay" });
}

/* Show or hide the password. The typed text is kept; only the field type changes. */
function togglePw(btn) {
  const input = $("#a4"),
    show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.classList.toggle("on", show);
  btn.setAttribute("aria-pressed", String(show));
  btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
}
