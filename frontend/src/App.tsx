import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/feature/user/data_integration/useProfile";
import Header from "@/feature/user/ui_component/Header";
import ConnectGoogleButton from "@/feature/google-calendar/ui_component/ConnectGoogleButton";
import NextAppointment from "@/feature/google-calendar/ui_component/NextAppointment";

export default function App() {
  const { signOut } = useAuth();
  const { data: profileRes } = useProfile();
  const profile = profileRes?.body;

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6 gap-10 pt-20">
      <Header firstName={profile?.firstName} onSignOut={signOut} />

      <div className="bg-white rounded-2xl shadow-md w-full max-w-2xl p-8 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Scipion</h1>
        {profile && (
          profile.googleCalendarConnected
            ? <NextAppointment />
            : <ConnectGoogleButton />
        )}
      </div>
    </div>
  );
}
