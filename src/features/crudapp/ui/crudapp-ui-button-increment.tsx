import { JournalEntryAccount } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useUpdateJournalEntryMutation } from '../data-access/use-crudapp-increment-mutation'
import { useState } from 'react'
import { AppModal } from '@/components/app-modal'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export function JournalEntryButtonUpdate({ account, entry }: { account: UiWalletAccount; entry: JournalEntryAccount }) {
  const updateMutation = useUpdateJournalEntryMutation({ account, entry })
  const [newMessage, setNewMessage] = useState(entry.data.body)

  return (
    <AppModal
      title={`Update: ${entry.data.title}`}
      submitLabel="Update"
      submitDisabled={!newMessage || updateMutation.isPending}
      submit={async () => {
        await updateMutation.mutateAsync({ newMessage })
      }}
    >
      <Label htmlFor="message">Message</Label>
      <Textarea
        id="message"
        value={newMessage}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewMessage(e.target.value)}
        placeholder="Enter new message"
        rows={4}
      />
    </AppModal>
  )
}
