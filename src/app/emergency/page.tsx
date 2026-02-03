import EmergencyClientPage from './emergency-client-page';

export const metadata = {
  title: 'Mode Urgence | SousseB Insights',
  description: 'Interface de réponse aux urgences pour la centrale Sousse B.',
};

export default function EmergencyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-zinc-900 to-black text-white">
      <EmergencyClientPage />
    </div>
  );
}
