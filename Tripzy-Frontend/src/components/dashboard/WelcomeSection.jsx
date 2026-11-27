import { daysUntil, formatDateRange } from "../../lib/dates.js";

export default function WelcomeSection({ user, trip }) {
  const firstName = String(user.name || "").split(/\s+/)[0];
  const days = trip ? daysUntil(trip.startDate) : null;
  const range = trip ? formatDateRange(trip.startDate, trip.endDate) : "";

  return (
    <section className="db-welcome">
      <div className="db-welcome-copy">
        <span className="db-kicker">WELCOME BACK</span>
        <h2>Good to see you, {firstName}.</h2>
        <p>Your next journey is closer than you think.</p>
      </div>
      {trip && (
        <div className="db-countdown">
          <span>NEXT TRIP IN</span>
          <strong>{days === null ? "—" : days} {days === 1 ? "DAY" : "DAYS"}</strong>
          <small>{range} · {trip.destination}</small>
        </div>
      )}
    </section>
  );
}
