import { AlgorandClient } from '@algorandfoundation/algokit-utils'
import { useWallet } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import { useMemo, useState } from 'react'
import { getAlgodConfigFromViteEnvironment } from '../utils/network/getAlgoClientConfigs'

interface MintTicketProps {
    openModal: boolean
    closeModal: () => void
}

const MintTicket = ({ openModal, closeModal }: MintTicketProps) => {
    const { activeAddress, transactionSigner } = useWallet()
    const { enqueueSnackbar } = useSnackbar()
    const [loading, setLoading] = useState(false)

    const algorand = useMemo(() => {
        const algodConfig = getAlgodConfigFromViteEnvironment()
        const client = AlgorandClient.fromConfig({ algodConfig })
        client.setDefaultSigner(transactionSigner)
        return client
    }, [transactionSigner])

    const onMintTicket = async () => {
        if (!activeAddress) return enqueueSnackbar('Connect a wallet first', { variant: 'error' })
        setLoading(true)
        try {
            const result = await algorand.send.assetCreate({
                sender: activeAddress,
                total: BigInt(100), // Fixed Total
                decimals: 0,        // Tickets are indivisible
                unitName: 'TICKET',
                assetName: 'UniFi Event Pass',
                manager: activeAddress,
                reserve: activeAddress,
                freeze: activeAddress,
                clawback: activeAddress,
                defaultFrozen: false,
            })
            enqueueSnackbar(`Ticket Batch Minted! Asset ID: ${result.assetId}`, { variant: 'success' })
            closeModal()
        } catch (e) {
            enqueueSnackbar((e as Error).message, { variant: 'error' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <dialog id="mint_ticket_modal" className={`modal ${openModal ? 'modal-open' : ''}`}>
            <form method="dialog" className="modal-box bg-white">
                <h3 className="font-bold text-2xl mb-4 text-center">🎟️ Mint Event Tickets</h3>

                <div className="py-4 text-center">
                    <p className="text-lg">Event: <strong>TechFest 2026</strong></p>
                    <p className="text-sm text-gray-500">You are about to facilitate an on-chain asset creation.</p>
                </div>

                <div className="stats shadow w-full mb-6">
                    <div className="stat place-items-center">
                        <div className="stat-title">Quantity</div>
                        <div className="stat-value">100</div>
                        <div className="stat-desc">Fixed Supply</div>
                    </div>
                    <div className="stat place-items-center">
                        <div className="stat-title">Symbol</div>
                        <div className="stat-value text-primary">TICKET</div>
                    </div>
                </div>

                <div className="modal-action justify-center">
                    <button className={`btn btn-warning w-full max-w-xs text-white ${loading ? 'loading' : ''}`} onClick={onMintTicket} disabled={loading}>
                        {loading ? 'Minting...' : 'Confirm Mint'}
                    </button>
                    <button className="btn btn-ghost" onClick={closeModal} disabled={loading}>Cancel</button>
                </div>
            </form>
        </dialog>
    )
}

export default MintTicket
