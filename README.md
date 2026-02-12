#  UniFi - Trustless Campus Finance

UniFi is a decentralized application (dApp) built on the Algorand blockchain designed to bring transparency and trustless financial tools to university campuses.

It empowers student clubs to manage funds transparently, allows students to split bills instantly without intermediaries, and provides a secure, scalper-proof event ticketing system using NFTs.

##  Features

### 1.  Transparent Club Vault
A public dashboard where anyone can view the real-time balance and transaction history of student clubs.
- **Transparency**: Eliminates mismanagement of funds.
- **Trust**: Donors and members can see exactly where money goes.

### 2.  Split Bill (Atomic Transfers)
Effortlessly split expenses with friends for shared costs like pizza, ubers, or lab fees.
- **Instant**: Transactions settle in < 4 seconds.
- **Low Fee**: Costs less than 0.001 ALGO per transaction.
- **Memo Support**: Add notes like "Friday Dinner" directly on-chain.

### 3.  Event Ticketing (NFTs)
Mint and issue secure, verifiable digital tickets for campus events.
- **Fake-Proof**: Tickets are Algorand Standard Assets (NFTs) that cannot be duplicated.
- **Ownership**: Students truly own their tickets in their non-custodial wallets.

---

##  Tech Stack

- **Blockchain**: Algorand (Testnet)
- **Frontend**: React (Vite) + TypeScript
- **Styling**: TailwindCSS + DaisyUI
- **Wallet Connection**: UseWallet (Pera, Defly, etc.)
- **Integration**: AlgoKit Utils, Pinata (IPFS)

---

##  Quick Start

### Prerequisites
1. **Node.js** (v18+)
2. **Docker** (Desktop running)
3. **AlgoKit** (Installed via `pipx install algokit` or `brew install algokit`)

### 1. Clone & Bootstrap
```bash
git clone https://github.com/marotipatre/Hackseries-2-QuickStart-template.git
cd Hackseries-2-QuickStart-template
algokit project bootstrap all
```

### 2. Configure Environment
Create a `.env` file in `projects/frontend/`:
```env
# Network (Testnet)
VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud
VITE_ALGOD_PORT=
VITE_ALGOD_TOKEN=
VITE_ALGOD_NETWORK=testnet

# Indexer
VITE_INDEXER_SERVER=https://testnet-idx.algonode.cloud
VITE_INDEXER_PORT=
VITE_INDEXER_TOKEN=

# Pinata (For NFT Ticketing)
VITE_PINATA_JWT=your_pinata_jwt_here
VITE_PINATA_GATEWAY=https://gateway.pinata.cloud/ipfs
```

### 3. Run the App
```bash
cd projects/frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view the app.

---

##  Project Structure

- `projects/frontend/src/Home.tsx` - Main landing page.
- `projects/frontend/src/components/Dashboard.tsx` - Club Vault UI.
- `projects/frontend/src/components/Transact.tsx` - Split Bill Logic.
- `projects/frontend/src/components/MintTicket.tsx` - NFT Minting Logic.

---

##  Contributing

## 👥 Team
- **Member 1:** Harsh Gupta
- **Member 2:** Swaroop Deshmukh
- **Member 3:** Ishan Gite
- **Member 4:** Ayush Shirode
