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



## Demo path (about 3 minutes, one tab, do not refresh)
1. Sign up as an organization. 2. Vault: connect a wallet, deposit.
3. Crew: Send invite, then "Demo: open as" the member, sign up, save a wallet.
4. Sign in as the organization: Payday, then Ledger: download the receipt and CSV.
5. Sign in as the member: Notifications and Receipts.

