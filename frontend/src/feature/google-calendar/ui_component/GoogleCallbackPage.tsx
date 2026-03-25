import { useGoogleCallback } from "@/feature/google-calendar/data_integration/useGoogleCallback";
import { useEffect } from "react";

export default function GoogleCallbackPage() {
  const { error, handleGoogleCallback, isPending } = useGoogleCallback();

  useEffect(() => {
    handleGoogleCallback();
  }, []);

  if (error) {
    return (
      <div className='min-h-screen bg-blue-50 flex items-center justify-center'>
        <div className='bg-white rounded-2xl shadow-md p-8 text-center'>
          <p className='text-red-600 font-medium'>{error}</p>
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className='min-h-screen bg-blue-50 flex items-center justify-center'>
        <div className='bg-white rounded-2xl shadow-md p-8 text-center'>
          <p className='text-gray-600'>Connexion à Google en cours…</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-blue-50 flex items-center justify-center'>
      <div className='bg-white rounded-2xl shadow-md p-8 text-center'>
        <p className='text-green-600 font-medium'>
          Google Agenda connecté avec succès !
        </p>
      </div>
    </div>
  );
}
