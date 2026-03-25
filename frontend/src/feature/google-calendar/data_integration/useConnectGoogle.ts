import { apiClient } from "@/lib/api-client";

export function useConnectGoogle() {
  const { refetch, isFetching } = apiClient.googleCalendar.getAuthUrl.useQuery({
    queryKey: ["google-auth-url"],
    enabled: false,
  });

  const connectGoogle = async () => {
    const res = await refetch();
    if (res.data?.status === 200) {
      window.location.href = res.data.body.url;
    }
  };

  return { connectGoogle, isFetching };
}
