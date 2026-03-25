import { useNextEvent } from "@/feature/google-calendar/data_integration/useNextEvent";

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NextAppointment() {
  const { events, isLoading } = useNextEvent();

  if (isLoading) {
    return <p className="text-sm text-gray-400">Chargement des rendez-vous…</p>;
  }

  if (!events || events.length === 0) {
    return <p className="text-sm text-gray-500">Aucun prochain rendez-vous.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Prochains rendez-vous</p>
      {events.map((event, i) => (
        <div key={i} className="flex flex-col gap-0.5 border-l-2 border-blue-200 pl-3">
          <p className="text-sm font-semibold text-gray-800">{event.title}</p>
          <p className="text-xs text-gray-500">{formatDate(event.start)}</p>
          {event.location && (
            <p className="text-xs text-gray-400">{event.location}</p>
          )}
        </div>
      ))}
    </div>
  );
}
