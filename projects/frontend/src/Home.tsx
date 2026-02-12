// src/Home.tsx
import { useWallet } from '@txnlab/use-wallet-react'
import React, { useState } from 'react'
import ConnectWallet from './components/ConnectWallet'
import Transact from './components/Transact'
import MintTicket from './components/MintTicket' // Feature C: Event Ticketing
import Dashboard from './components/Dashboard'

interface HomeProps { }

const Home: React.FC<HomeProps> = () => {
  const [openWalletModal, setOpenWalletModal] = useState<boolean>(false)
  const [transactModal, setTransactModal] = useState<boolean>(false)
  const [mintTicketModal, setMintTicketModal] = useState<boolean>(false)
  const { activeAddress } = useWallet()

  const toggleWalletModal = () => {
    setOpenWalletModal(!openWalletModal)
  }

  return (
    <div className="min-h-screen bg-slate-100 relative font-sans">
      {/* Navbar / Header */}
      <div className="navbar bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="text-4xl">🎓</div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">UniFi</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Trustless Campus Finance</p>
          </div>
        </div>
        <button
          className="btn btn-primary btn-outline rounded-full px-6"
          onClick={toggleWalletModal}
        >
          {activeAddress ? `Connected: ${activeAddress.slice(0, 4)}...${activeAddress.slice(-4)}` : 'Connect Wallet'}
        </button>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-8 max-w-6xl">

        {/* Feature A: Transparent Club Vault */}
        <Dashboard />

        {/* Action Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          {/* Feature B: Split Bill */}
          <div className="card bg-white shadow-xl hover:shadow-2xl transition-shadow border-t-8 border-blue-500">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-2">💸 Split Bill</h2>
              <p className="text-gray-600 mb-4">Instantly split expenses with friends. Immutable & Transparent.</p>
              <div className="card-actions justify-end">
                <button
                  className="btn btn-primary w-full"
                  onClick={() => setTransactModal(true)}
                  disabled={!activeAddress}
                >
                  Pay Now
                </button>
              </div>
            </div>
          </div>

          {/* Feature C: Event Ticketing */}
          <div className="card bg-white shadow-xl hover:shadow-2xl transition-shadow border-t-8 border-yellow-500">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-2">🎟️ Event Ticketing</h2>
              <p className="text-gray-600 mb-4">Issue secure, fake-proof tickets as Digital Assets (NFTs) for college events.</p>
              <div className="card-actions justify-end">
                <button
                  className="btn btn-warning w-full text-white"
                  onClick={() => setMintTicketModal(true)}
                  disabled={!activeAddress}
                >
                  Mint Tickets
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Modals */}
      <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
      <Transact openModal={transactModal} setModalState={setTransactModal} />
      <MintTicket openModal={mintTicketModal} closeModal={() => setMintTicketModal(false)} />
    </div>
  )
}

export default Home
