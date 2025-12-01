import { JournalEntryAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useDeleteJournalEntryMutation } from '../data-access/use-crudapp-decrement-mutation'

export function JournalEntryButtonDelete({ account, entry }: { account: UiWalletAccount; entry: JournalEntryAccount }) {
  const deleteMutation = useDeleteJournalEntryMutation({ account, entry })

  return (
    <Button variant="destructive" onClick={() => deleteMutation.mutateAsync()} disabled={deleteMutation.isPending}>
      {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
    </Button>
  )
}
