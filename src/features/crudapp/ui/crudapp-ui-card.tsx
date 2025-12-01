import { JournalEntryAccount } from '@project/anchor'
import { ellipsify, UiWalletAccount } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { JournalEntryButtonUpdate } from './crudapp-ui-button-increment'
import { JournalEntryButtonDelete } from './crudapp-ui-button-decrement'

export function JournalEntryCard({ account, entry }: { account: UiWalletAccount; entry: JournalEntryAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{entry.data.title}</CardTitle>
        <CardDescription>
          <AppExplorerLink address={entry.address} label={ellipsify(entry.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-gray-600 dark:text-gray-300">{entry.data.body}</p>
        <div className="flex gap-4 justify-end">
          <JournalEntryButtonUpdate account={account} entry={entry} />
          <JournalEntryButtonDelete account={account} entry={entry} />
        </div>
      </CardContent>
    </Card>
  )
}
