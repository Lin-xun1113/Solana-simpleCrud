import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getJournalEntryAccounts } from '@project/anchor'
import { useCrudappAccountsQueryKey } from './use-crudapp-accounts-query-key'

export function useJournalEntriesQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useCrudappAccountsQueryKey(),
    queryFn: async () => await getJournalEntryAccounts(client.rpc),
  })
}
