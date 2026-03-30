import { apiClient } from "@/lib/api-client";

export function useSearchCandidates() {
  const mutation = apiClient.candidates.search.useMutation();

  const search = (query: string) => {
    mutation.mutate({ body: { query } });
  };

  return {
    search,
    results: mutation.data?.body?.results ?? [],
    eliminated: mutation.data?.body?.eliminated ?? [],
    synthesis: mutation.data?.body?.synthesis ?? "",
    loading: mutation.isPending,
    error: mutation.isError ? "Une erreur est survenue lors de la recherche." : null,
  };
}
