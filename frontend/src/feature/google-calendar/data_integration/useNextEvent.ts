import { apiClient } from "@/lib/api-client";

export function useNextEvent(limit = 10) {
  const { data, isLoading } = apiClient.googleCalendar.getNextEvent.useQuery({
    queryKey: ["google-next-event", limit],
    queryData: { query: { limit } },
  });

  return {
    events: data?.status === 200 ? data.body : undefined,
    isLoading,
  };
}
