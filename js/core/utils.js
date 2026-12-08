/**
 * Helpers shared by every screen: DOM shortcut, number format, logo, email check, form hints.
 */

const $ = (s) => document.querySelector(s),
  m = (n) => n.toLocaleString("en-US"),
  A = document.getElementById("app");

const logo = (c, s = 28) =>
  `<svg viewBox="0 0 100 100" width="${s}" height="${s}" fill="${c}" aria-hidden="true"><path d="M10 14h46c24 0 38 17 28 46-3-19-14-28-31-28H34c-10 0-17-6-24-18z"/><path d="M6 40c8 8 19 13 33 13h14c15 0 26 9 22 28-5-17-13-23-26-23H37C23 58 12 51 6 40z"/><path d="M13 66c8 4 17 6 27 6 12 0 19 6 15 15L41 97 13 66z"/></svg>`;

const okE = (v) =>
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v);

function hint(el) {
  const v = el.value.trim(),
    h = document.getElementById("h" + el.id);
  if (!h) return;
  let t = "",
    ok = false;
  if (el.type == "email" && v) {
    if (/\s/.test(v)) t = "Remove spaces";
    else if (!v.includes("@")) t = "Include an @ symbol";
    else if (!/@[^@]+\./.test(v)) t = "Add a domain, like name@company.com";
    else if (!okE(v)) t = "Use only letters, numbers and . _ % + -";
    else {
      t = "Looks good";
      ok = true;
    }
  }
  if (el.id == "a4" && el.value) {
    t =
      el.value.length < 8
        ? el.value.length + " of 8 characters"
        : "Strong enough";
    ok = el.value.length >= 8;
  }
  h.textContent = t;
  h.className = "hint" + (ok ? " ok2" : t ? " bad" : "");
}

/* Button label that rolls up on hover: the text is drawn twice and the pair slides up. */
const roll = (t) => `<span class="roll"><span data-t="${t}">${t}</span></span>`;
