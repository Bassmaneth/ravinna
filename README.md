# Ravinna
Ravinna is a private payroll and HR platform built on Solana. On a public blockchain, every salary is visible to everyone, including competitors and colleagues. Ravinna keeps pay private: organizations fund a payroll vault in USDC, add crew by department, invite members, and run pay runs, while the public sees nothing meaningful. Members get their own dashboard with payslips, receipts, and notifications, and organizations get a ledger with downloadable receipts and CSV exports. Wallet connection supports Phantom, Solflare, Backpack, and Coinbase Wallet on Solana devnet. Cloak's shielded pool is the planned privacy layer.

## Project structure

```
ravinna/
├── index.html                  Page shell: loads the styles and scripts below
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

