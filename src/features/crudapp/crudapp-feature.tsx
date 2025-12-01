import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { CreateJournalEntryButton } from './ui/crudapp-ui-button-initialize'
import { JournalEntryList } from './ui/crudapp-ui-list'
import { CrudappUiProgramExplorerLink } from './ui/crudapp-ui-program-explorer-link'
import { CrudappUiProgramGuard } from './ui/crudapp-ui-program-guard'

export default function CrudappFeature() {
  const { account } = useSolana()

  return (
    <CrudappUiProgramGuard>
      <AppHero
        title="Journal CRUD App"
        subtitle={
          account
            ? 'Create, update, and delete your journal entries on the Solana blockchain.'
            : 'Select a wallet to get started.'
        }
      >
        <p className="mb-6">
          <CrudappUiProgramExplorerLink />
        </p>
        {account ? (
          <CreateJournalEntryButton account={account} />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <JournalEntryList account={account} /> : null}
    </CrudappUiProgramGuard>
  )
}
