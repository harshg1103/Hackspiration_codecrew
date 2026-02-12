import { algo, AlgorandClient } from '@algorandfoundation/algokit-utils'
import { useWallet } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import { useState } from 'react'
import { getAlgodConfigFromViteEnvironment } from '../utils/network/getAlgoClientConfigs'

interface TransactInterface {
  openModal: boolean
  setModalState: (value: boolean) => void
}

const Transact = ({ openModal, setModalState }: TransactInterface) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [receiverAddress, setReceiverAddress] = useState<string>('')
  const [amount, setAmount] = useState<string>('1')
  const [reason, setReason] = useState<string>('')

  const algodConfig = getAlgodConfigFromViteEnvironment()
  const algorand = AlgorandClient.fromConfig({ algodConfig })

  const { enqueueSnackbar } = useSnackbar()

  const { transactionSigner, activeAddress } = useWallet()

  const handleSubmitAlgo = async () => {
    setLoading(true)

    if (!transactionSigner || !activeAddress) {
      enqueueSnackbar('Please connect wallet first', { variant: 'warning' })
      return
    }

    try {
      enqueueSnackbar('Sending transaction...', { variant: 'info' })
      const result = await algorand.send.payment({
        signer: transactionSigner,
        sender: activeAddress,
        receiver: receiverAddress,
        amount: algo(Number(amount)),
        note: reason, // Feature B: Add Reason to Note
      })
      enqueueSnackbar(`Split Bill Successful! TxID: ${result.txIds[0]}`, { variant: 'success' })
      setReceiverAddress('')
      setReason('')
    } catch (e) {
      enqueueSnackbar('Failed to send transaction', { variant: 'error' })
    }

    setLoading(false)
  }

  return (
    <dialog id="transact_modal" className={`modal ${openModal ? 'modal-open' : ''} bg-slate-200/50 backdrop-blur-sm`}>
      <form method="dialog" className="modal-box bg-white shadow-2xl">
        <h3 className="font-bold text-xl mb-6 text-blue-600">💸 Split Bill</h3>

        <div className="flex flex-col gap-4">
          <div>
            <label className="label">
              <span className="label-text">Friend's Wallet Address</span>
            </label>
            <input
              type="text"
              data-test-id="receiver-address"
              placeholder="Ex. 7377..."
              className="input input-bordered w-full bg-slate-50"
              value={receiverAddress}
              onChange={(e) => {
                setReceiverAddress(e.target.value)
              }}
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="label">
                <span className="label-text">Amount (ALGO)</span>
              </label>
              <input
                type="number"
                placeholder="1"
                className="input input-bordered w-full bg-slate-50"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="label">
              <span className="label-text">Reason (Recorded on-chain)</span>
            </label>
            <input
              type="text"
              placeholder="Ex. Pizza, Uber, Lab Fee"
              className="input input-bordered w-full bg-slate-50"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
        </div>

        <div className="modal-action mt-8">
          <button className="btn btn-ghost" onClick={() => setModalState(!openModal)}>
            Cancel
          </button>
          <button
            data-test-id="send-algo"
            className={`btn btn-primary px-8 ${!receiverAddress ? 'btn-disabled' : ''}`}
            onClick={handleSubmitAlgo}
          >
            {loading ? <span className="loading loading-spinner" /> : 'Pay Now'}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export default Transact
