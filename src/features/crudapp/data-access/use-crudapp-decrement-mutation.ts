import { JournalEntryAccount, getDeleteJournalEntryInstructionAsync } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { toastTx } from '@/components/toast-tx'
import { useCrudappAccountsInvalidate } from './use-crudapp-accounts-invalidate'

export function useDeleteJournalEntryMutation({
  account,
  entry,
}: {
  account: UiWalletAccount
  entry: JournalEntryAccount
}) {
  const invalidateAccounts = useCrudappAccountsInvalidate()
  const signer = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async () => {
      const instruction = await getDeleteJournalEntryInstructionAsync({
        owner: signer,
        title: entry.data.title,
      })
      return await signAndSend(instruction, signer)
    },
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
