# Ravinna

Private payroll on Solana. A front-end prototype: employers (organizations) fund a payroll
vault, add crew, run private pay runs and download receipts; members see only their own pay.

## Project structure

```
ravinna/
├── index.html                  Page shell: link-preview tags, styles and scripts
├── favicon.svg                 Browser tab icon
├── og-image.png                Preview image shown when the link is shared (1200x630)
├── fonts/                      Manrope (headings, numbers) and Inter (body), bundled so no Google request is needed
├── css/
│   ├── base.css                Design tokens, reset, typography, buttons, form fields
│   ├── landing.css             Landing page, floating nav bar, mobile menu
│   ├── auth.css                Sign-up and sign-in screen
│   ├── dashboard.css           Dashboards: sidebar, summary strip, rows, receipts, print rules
│   └── wallet.css              Wallet picker popup
└── js/
    ├── core/
    │   ├── utils.js            Shared helpers: DOM shortcut, number format, logo, email check
    │   ├── state.js            Application state (user, crew, vault, pay runs, notifications)
    │   └── router.js           go() changes screen, draw() renders it, shared nav and top bar
    ├── features/
    │   ├── wallet.js           Detects Phantom, Solflare, Backpack, Coinbase Wallet; devnet balance
    │   ├── downloads.js        Receipt (.html) and ledger (.csv) downloads
    │   ├── landing.js          Landing page, mobile menu, animated logo background
    │   ├── auth.js             Sign-up / sign-in with form validation
    │   ├── organization.js     Crew, Vault, Payday, Ledger, invites
    │   └── member.js           Payslips, Receipts, Notifications
    └── main.js                 Start-up: global listeners and first render
```

Plain HTML, CSS and JavaScript. No install and no build step. The scripts are classic
`<script>` files that share one global scope, so keep them in the order listed in index.html.

## Link preview
index.html has Open Graph / Twitter tags and og-image.png, so pasting the site link in
WhatsApp, Telegram, X, LinkedIn or Slack shows a title, description and image. The tags use
the absolute address https://ravinna-rho.vercel.app: change it in index.html if the domain changes.
Platforms cache previews. To refresh: Telegram, message @WebpageBot with the link; WhatsApp,
share the link with a changed ending such as ?v=2.

## Run it in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` > Open with Live Server (opens http://127.0.0.1:5500).
Do not double-click index.html: wallet extensions need an http address, not file://.

## Host it (Vercel)
1. Create a GitHub repo and upload everything in this folder (index.html at the top level).
2. Go to vercel.com/new, import the repo, click Deploy.
Fallback: drag this folder onto app.netlify.com/drop.

## Test the wallet (laptop, Chrome)
1. Install Phantom or Solflare and switch it to Devnet.
2. Free devnet SOL: faucet.solana.com. Devnet USDC: faucet.circle.com.
3. Sign up as an organization, open Vault, click Connect wallet.
Notes: the devnet USDC token address (USDC in js/features/wallet.js) is from memory; if you
hold devnet USDC but see a 25,000 demo credit, it needs correcting. Backpack and Coinbase
Wallet detection is untested.

## Demo path (about 3 minutes, one tab, do not refresh)
1. Sign up as an organization. 2. Vault: connect a wallet, deposit.
3. Crew: Send invite, then "Demo: open as" the member, sign up, save a wallet.
4. Sign in as the organization: Payday, then Ledger: download the receipt and CSV.
5. Sign in as the member: Notifications and Receipts.

## Real vs simulated
Real: wallet detection and connect, devnet balance, form checks, file downloads.
Simulated: sign-in, saved data (resets on refresh), invites, payments, privacy layer, notifications.

## Next steps
1. Supabase: real sign-up/sign-in, then saved data. Never put a secret key in the page.
2. A server function for real invite emails.
3. Cloak SDK on devnet (deposit and private transfer), then wire into Vault and Payday.
4. Optional notification channels (email, WhatsApp Business API) with opt-in.
