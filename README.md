# 🚀 Web3 CrowdFunding Platform

A decentralized crowdfunding application (dApp) built on Ethereum using **Solidity**, **Hardhat**, **Next.js**, **Ethers.js**, and **TailwindCSS**.

---

## ✨ Features

- 🦊 **Web3 Wallet Connection**: Connect seamlessly via MetaMask using Web3Modal.
- ➕ **Create Campaigns**: Launch crowdfunding campaigns specifying title, description, target goal (in ETH), and end deadline.
- 💎 **ETH Donations**: Donate ETH directly to campaigns transparently on the Ethereum blockchain.
- 📊 **Campaign Tracking**: View progress towards funding goals, total ETH raised, and list of donors.
- 👤 **My Campaigns**: Easily filter and view campaigns created by your active wallet address.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TailwindCSS
- **Blockchain Interface**: Ethers.js (v5), Web3Modal
- **Smart Contracts**: Solidity (^0.8.9)
- **Development Environment**: Hardhat

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MetaMask Wallet](https://metamask.io/) browser extension

---

### 1. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Amrit-gi/CrowdFunding.git
cd CrowdFunding
npm install
```

---

### 2. Run Local Blockchain & Deploy Contract

1. Start a local Ethereum network node:
```bash
npx hardhat node
```

2. In a new terminal, deploy the smart contract to local network:
```bash
npx hardhat run scripts/deploy.cjs --network localhost
```

3. Update the deployed contract address in [`Context/contants.js`](Context/contants.js):
```javascript
export const CrowdFundingAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
```

---

### 3. Run the Development Server

Start the Next.js frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📁 Project Structure

```
CrowdFunding/
├── Components/       # React UI Components (NavBar, Hero, Card, PopUp, Footer)
├── Context/          # Web3 Context & Smart Contract Integration (CrowdFunding.js)
├── contracts/        # Solidity Smart Contract (CrowdFunding.sol)
├── scripts/          # Contract Deployment Script (deploy.cjs)
├── src/app/          # Next.js App Router & Pages
├── hardhat.config.cjs # Hardhat Configuration
└── README.md         # Project Documentation
```
