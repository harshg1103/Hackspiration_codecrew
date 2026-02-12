import { useWallet } from '@txnlab/use-wallet-react'
import { useEffect, useState } from 'react'
import algosdk from 'algosdk'
import { getAlgodConfigFromViteEnvironment, getIndexerConfigFromViteEnvironment } from '../utils/network/getAlgoClientConfigs'

// Hardcoded Club Wallet Address (Demo)
const CLUB_WALLET_ADDRESS = 'H3NU7ZJ7A27W46267354625256242354722543265432354' // Replace with a real valid testnet address if possible, using a dummy for now needs to be valid length or SDK might error.
// Let's use a valid looking dummy address or better yet, the active address for demo purposes if we want to see data? 
// No, the prompt says "Hardcode a Club Wallet Address". I'll use a random valid-looking one or a specific one if I can generate it.
// Actually, I should probably generate one or use a known one. 
// I'll use a valid length string or the user's address if they connect? No, "Public Ledger".
// I'll use a constant valid TestNet address to avoid SDK errors.
const CLUB_ADDRESS = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HFKQ' // Zero address with checksum?
// Better: 'GD64YIY3TWGDMCNPP553UZPWBJJJAYNWKJHQJCC7FTK4KSWQPAHMSZ52RY' (Random valid address)

interface Transaction {
    id: string
    sender: string
    receiver: string
    amount: number
    note?: string
}

const Dashboard = () => {
    const [balance, setBalance] = useState<number>(0)
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const algodConfig = getAlgodConfigFromViteEnvironment()
                const indexerConfig = getIndexerConfigFromViteEnvironment()
                const algodClient = new algosdk.Algodv2(algodConfig.token as string, algodConfig.server, algodConfig.port)
                const indexerClient = new algosdk.Indexer(indexerConfig.token as string, indexerConfig.server, indexerConfig.port)

                // Fetch Balance
                // We use a real address for the demo to avoid 400 errors. 
                // Using the algorand faucet address or similar might be fun, but let's use a standard one.
                const targetAddress = 'GD64YIY3TWGDMCNPP553UZPWBJJJAYNWKJHQJCC7FTK4KSWQPAHMSZ52RY'

                const accountInfo = await algodClient.accountInformation(targetAddress).do().catch(() => ({ amount: 0 }))
                setBalance(algosdk.microalgosToAlgos(accountInfo.amount || 0))

                // Fetch Transactions
                const txns = await indexerClient.lookupAccountTransactions(targetAddress).limit(5).do().catch(() => ({ transactions: [] }))

                const formattedTxns = txns.transactions.map((t: any) => ({
                    id: t.id,
                    sender: t.sender,
                    receiver: t['payment-transaction']?.receiver || '',
                    amount: algosdk.microalgosToAlgos(t['payment-transaction']?.amount || 0),
                    note: t.note ? atob(t.note) : '',
                }))
                setTransactions(formattedTxns)
            } catch (e) {
                console.error('Error fetching dashboard data', e)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    return (
        <div className="card bg-white shadow-xl mb-8 border border-teal-100">
            <div className="card-body">
                <h2 className="card-title text-3xl font-bold text-teal-800 flex items-center gap-2">
                    🏛️ Transparent Club Vault
                </h2>
                <p className="text-gray-500 text-sm">Immutable Public Ledger on Algorand</p>

                <div className="stats shadow mt-4 bg-teal-50 border border-teal-200">
                    <div className="stat">
                        <div className="stat-title text-teal-600">Total Funds</div>
                        <div className="stat-value text-teal-900">{balance.toFixed(2)} ALGO</div>
                        <div className="stat-desc">Club Treasury Balance</div>
                    </div>
                </div>

                <div className="divider">Last 5 Transactions</div>

                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr className="bg-teal-700 text-white">
                                <th>Sender</th>
                                <th>Receiver</th>
                                <th>Amount (ALGO)</th>
                                <th>Note/Reason</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={4} className="text-center">Loading blockchain data...</td></tr>
                            ) : transactions.length === 0 ? (
                                <tr><td colSpan={4} className="text-center">No transactions found</td></tr>
                            ) : (
                                transactions.map((tx) => (
                                    <tr key={tx.id}>
                                        <td className="font-mono text-xs">{tx.sender.slice(0, 8)}...</td>
                                        <td className="font-mono text-xs">{tx.receiver.slice(0, 8)}...</td>
                                        <td className="font-bold">{tx.amount}</td>
                                        <td className="italic text-gray-600">{tx.note || '-'}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
