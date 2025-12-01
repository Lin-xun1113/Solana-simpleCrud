import { UiWalletAccount } from '@wallet-ui/react'
import { useState } from 'react'
import { AppModal } from '@/components/app-modal'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useCreateJournalEntryMutation } from '@/features/crudapp/data-access/use-crudapp-initialize-mutation'

export function CreateJournalEntryButton({ account }: { account: UiWalletAccount }) {
  const createMutation = useCreateJournalEntryMutation({ account })
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  return (
    <AppModal
      title="Create Journal Entry"
      submitLabel="Create"
      submitDisabled={!title || !message || createMutation.isPending}
      submit={async () => {
        await createMutation.mutateAsync({ title, message })
        setTitle('')
        setMessage('')
      }}
    >
      <Label htmlFor="title">Title</Label>
      <Input
        id="title"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        placeholder="Enter title"
        disabled={createMutation.isPending}
      />
      <Label htmlFor="message">Message</Label>
      <Textarea
        id="message"
        value={message}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
        placeholder="Enter message"
        rows={4}
        disabled={createMutation.isPending}
      />
    </AppModal>
  )
}
