import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/feature/user/data_integration/useProfile";
import Header from "@/feature/user/ui_component/Header";
import ConnectGoogleButton from "@/feature/google-calendar/ui_component/ConnectGoogleButton";
import NextAppointment from "@/feature/google-calendar/ui_component/NextAppointment";
import CandidateSearch from "@/feature/candidates/ui_component/CandidateSearch";

export default function App() {
  const { signOut } = useAuth();
  const { data: profileRes } = useProfile();
  const profile = profileRes?.body;

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6 gap-6 pt-20">
      <Header firstName={profile?.firstName} onSignOut={signOut} />

      <div className="bg-white rounded-2xl shadow-md w-full max-w-2xl p-8 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Scipion</h1>
        {profile && (
          profile.googleCalendarConnected
            ? <NextAppointment />
            : <ConnectGoogleButton />
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-md w-full max-w-2xl p-8 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-800">Recherche de candidats</h2>
        <p className="text-sm text-gray-500 mb-2">Décris en langage naturel le profil que tu cherches.</p>
        <CandidateSearch />
      </div>
    </div>
  );
}
