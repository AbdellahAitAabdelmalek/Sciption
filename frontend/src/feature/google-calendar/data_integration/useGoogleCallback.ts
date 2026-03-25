import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiClient } from "@/lib/api-client";

export function useGoogleCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const code = searchParams.get("code") ?? "";

  const { refetch, isPending } =
    apiClient.googleCalendar.handleCallback.useQuery({
      queryKey: ["google-callback", code],
      queryData: { query: { code } },
      enabled: false,
    });

  const handleGoogleCallback = async () => {
    if (!code) {
      setError("Code d'autorisation manquant");
      return;
    }

    try {
      const res = await refetch();
      if (res.data?.status === 200) {
        navigate("/");
      } else {
        setError("Échec de la connexion à Google");
      }
    } catch {
      setError("Échec de la connexion à Google");
    }
  };

  return { error, handleGoogleCallback, isPending };
}
