import { JournalEntryCard } from './crudapp-ui-card'
import { useJournalEntriesQuery } from '@/features/crudapp/data-access/use-crudapp-accounts-query'
import { UiWalletAccount } from '@wallet-ui/react'

export function JournalEntryList({ account }: { account: UiWalletAccount }) {
  const journalEntriesQuery = useJournalEntriesQuery()

  if (journalEntriesQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!journalEntriesQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No journal entries</h2>
        No entries found. Create one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {journalEntriesQuery.data?.map((entry) => (
        <JournalEntryCard account={account} key={entry.address} entry={entry} />
      ))}
    </div>
  )
}
