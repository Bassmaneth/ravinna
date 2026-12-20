# Ravinna
### Payroll nobody else can read.

**Private payroll for global teams, built around Solana.**

Ravinna is a privacy-focused payroll platform designed to help organizations manage their teams and payroll operations using USDC on Solana.

It aims to make paying global teams simpler while reducing the exposure of sensitive salary information.

**Live Demo:** https://ravinna-rho.vercel.app

---

## 1. The Problem

Managing payroll for distributed teams comes with several challenges:

- Salary information is sensitive and should not be unnecessarily exposed.
- Organizations need a more organized way to manage employees and payroll.
- Cross-border payments can introduce complexity for global teams.
- Employees need convenient access to their payment records and income information.

Traditional payroll systems do not always provide the privacy, accessibility and transparency that modern global teams need.

## 2. Our Solution

Ravinna is designed to provide a private payroll experience using USDC on Solana.

Organizations can connect a Solana wallet, manage their team, organize payroll information and access payroll-related records.

Members have a separate dashboard where they can view their payslips, receipts, payout wallet and income-related information.

Ravinna's longer-term goal is to use Cloak's shielded pool to keep payroll amounts private from public blockchain observers.

## 3. Core Features

### Organization Dashboard
- Manage departments and team members.
- Add employee information and salary details.
- Organize payroll activities.
- Invite members to join their organization.

### Wallet Integration
- Detects Phantom, Solflare, Backpack and Coinbase Wallet.
- Connects supported Solana wallets.
- Reads SOL and USDC balances on Solana Devnet.
- Includes a simulated demo wallet for demonstrations.

### Payroll Management
- Organizes payroll information by department.
- Provides a payroll vault interface.
- Supports a simulated payroll workflow.
- Includes a payroll ledger and payment records.

### Member Dashboard
- Provides members with access to their payroll information.
- Allows members to save their Solana payout wallet address.
- Displays payslips and payment receipts.
- Includes an income-proof interface.

### Downloads
- Download payment receipts as PNG.
- Download receipts as PDF.
- Export payroll records as CSV.

### User Experience
- Separate organization and member interfaces.
- Responsive interface.
- Dark and light theme support.
- Custom typography and organized navigation.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactions |
| Solana Devnet RPC | Wallet balance queries |
| Solana Wallet Providers | Wallet detection and connection |
| USDC | Intended payroll payment currency |
| Cloak | Planned privacy integration |

The application currently uses plain HTML, CSS and JavaScript without a framework or build system.

## 5. Project Structure

```text
ravinna/
│
├── index.html
├── README.md
├── favicon.svg
├── og-image.png
│
├── fonts/
│   ├── manrope-latin-500-normal.woff2
│   ├── manrope-latin-600-normal.woff2
│   ├── manrope-latin-700-normal.woff2
│   ├── manrope-latin-800-normal.woff2
│   ├── inter-latin-400-normal.woff2
│   ├── inter-latin-500-normal.woff2
│   └── inter-latin-600-normal.woff2
│
├── css/
│   ├── base.css
│   ├── theme.css
│   ├── buttons.css
│   ├── landing.css
│   ├── auth.css
│   ├── dashboard.css
│   └── wallet.css
│
└── js/
    ├── main.js
    │
    ├── core/
    │   ├── utils.js
    │   ├── theme.js
    │   ├── state.js
    │   └── router.js
    │
    └── features/
        ├── wallet.js
        ├── downloads.js
        ├── landing.js
        ├── auth.js
        ├── organization.js
        └── member.js
```

### Code Organization

- `index.html`: Main application entry point and resource loading.
- `css/`: Separate stylesheets for the base design, themes, buttons, landing page, authentication, dashboards and wallet.
- `fonts/`: Locally stored Manrope and Inter fonts.
- `js/core/`: Shared application state, routing, utilities and theme functionality.
- `js/features/`: Individual application modules for wallets, downloads, authentication, organizations, members and the landing page.

The JavaScript files share a global scope and are loaded in a specific order through `index.html`.

## 6. Getting Started

### Requirements

- A modern web browser.
- Visual Studio Code.
- Git.
- Phantom or Solflare wallet extension for wallet testing.

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/Bassmaneth/ravinna.git
```

**Step 2: Enter the project directory**

```bash
cd ravinna
```

**Step 3: Open the project**

```bash
code .
```

**Step 4: Start the application**

Install the Live Server extension in Visual Studio Code.

Open `index.html`, right-click and select:

`Open with Live Server`

The application will open in your browser.

Do not open the HTML file directly using `file://` when testing wallet connections. Use a local HTTP server.

## 7. Testing the Solana Wallet Connection

Ravinna currently uses Solana Devnet for wallet-related testing.

1. Install Phantom or Solflare.
2. Switch the wallet network to Devnet.
3. Obtain test SOL from the Solana Devnet faucet.
4. Obtain Devnet USDC if available.
5. Open Ravinna using Live Server.
6. Sign up as an organization.
7. Navigate to the Vault section.
8. Select Connect Wallet.
9. Choose your installed wallet and approve the connection.

The wallet module uses Solana's Devnet JSON-RPC endpoint to request account balances.

## 8. Demo Walkthrough

The following walkthrough demonstrates the current prototype:

1. Open Ravinna and sign up as an organization.
2. Navigate to the Vault and connect a Devnet wallet.
3. Explore the organization dashboard and manage team members.
4. Send a member invitation.
5. Use the demonstration member flow to access the member dashboard.
6. Explore the member's payslips, wallet and receipts.
7. Return to the organization dashboard.
8. Explore the Payday and Ledger sections.
9. Generate and download payroll receipts and the CSV ledger.

**Note:** The demo uses in-memory application state. Avoid refreshing during the demonstration because data resets.

## 9. Solana Integration and Privacy

Solana is central to Ravinna's intended payroll architecture.

The current implementation includes:

- Solana Devnet wallet detection and connection.
- Devnet SOL balance queries.
- Devnet USDC token-account balance queries.
- Wallet address handling.
- USDC-oriented payroll interfaces.

Ravinna is designed to use Cloak's shielded pool for private payroll transfers.

However, the current prototype does not yet implement Cloak's shielded-pool deposits or private transfers. Payroll payments and the privacy layer are simulated.

This distinction is important: the current project demonstrates wallet connectivity and Devnet account queries, while the complete private payroll payment system remains under development.

## 10. Current Project Status

**Stage: Working Frontend Prototype**

| Component | Status |
|---|---|
| Landing page | Implemented |
| Organization interface | Implemented |
| Member interface | Implemented |
| Wallet detection | Implemented |
| Devnet wallet connection | Implemented |
| SOL balance query | Implemented |
| USDC balance query | Implemented |
| Payroll workflow | Simulated |
| Authentication | Frontend prototype |
| Receipt generation | Implemented |
| CSV ledger export | Implemented |
| Cloak privacy integration | Planned |
| Persistent database | Planned |

## 11. Future Development

Ravinna's planned development includes:

1. Integrating Cloak's SDK for shielded payroll deposits and private transfers.
2. Implementing persistent authentication and account management.
3. Introducing secure backend services and database storage.
4. Implementing actual payroll transactions.
5. Improving transaction verification and payroll records.
6. Expanding testing and security reviews.

## 12. Important Notice

Ravinna is currently a prototype running on Solana Devnet.

Devnet tokens have no real monetary value. Payroll payments in this version are simulated. Do not send real funds.

The prototype is not yet intended for production payroll operations.

## 13. Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Submit a pull request.

## 14. Repository

**GitHub:** https://github.com/Bassmaneth/ravinna

**Live Application:** https://ravinna-rho.vercel.app

---

**Ravinna — Payroll nobody else can read.**

*Built with the vision of making global payroll more private, accessible and transparent through Solana.*
