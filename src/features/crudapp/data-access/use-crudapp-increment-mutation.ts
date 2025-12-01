import { JournalEntryAccount, getUpdateJournalEntryInstructionAsync } from '@project/anchor'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { useMutation } from '@tanstack/react-query'
import { toastTx } from '@/components/toast-tx'
import { useCrudappAccountsInvalidate } from './use-crudapp-accounts-invalidate'

export function useUpdateJournalEntryMutation({
  account,
  entry,
}: {
  account: UiWalletAccount
  entry: JournalEntryAccount
}) {
  const invalidateAccounts = useCrudappAccountsInvalidate()
  const signAndSend = useWalletUiSignAndSend()
  const signer = useWalletUiSigner({ account })

  return useMutation({
    mutationFn: async ({ newMessage }: { newMessage: string }) => {
      const instruction = await getUpdateJournalEntryInstructionAsync({
        owner: signer,
        title: entry.data.title,
        newMessage,
      })
      return await signAndSend(instruction, signer)
    },
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
