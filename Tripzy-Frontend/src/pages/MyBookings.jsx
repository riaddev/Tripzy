import DashboardHeading from "../components/dashboard/DashboardHeading.jsx";
import TripCard from "../components/dashboard/TripCard.jsx";
import StatusPill from "../components/dashboard/StatusPill.jsx";
import { bookings } from "../data/dashboard.js";
import { daysUntil, formatDateRange } from "../lib/dates.js";

export default function MyBookings() {
  const upcoming = bookings.filter(booking =>
    (booking.status === "Confirmed" || booking.status === "Pending") && daysUntil(booking.startDate) >= 0
  );
  const past = bookings.filter(booking => !upcoming.includes(booking));

  return (
    <>
      <DashboardHeading
        eyebrow="MY JOURNEY / BOOKINGS"
        title="My Bookings"
        subtitle="Every trip on your calendar, in one place."
      />
      <section className="db-section">
        <div className="db-section-head"><div><span className="db-kicker">UPCOMING</span><h2>Trips ahead</h2></div></div>
        {upcoming.length ? (
          <div className="db-trip-grid">
            {upcoming.map(booking => <TripCard key={booking.reference} booking={booking}/>)}
          </div>
        ) : <p className="db-empty">No upcoming trips.</p>}
      </section>

      <section className="db-section">
        <div className="db-section-head"><div><span className="db-kicker">HISTORY</span><h2>Past trips</h2></div></div>
        <div className="db-table-wrap">
          <table className="db-table">
            <thead><tr><th>Reference</th><th>Destination</th><th>Dates</th><th>Status</th></tr></thead>
            <tbody>
              {past.map(booking => (
                <tr key={booking.reference}>
                  <td className="db-muted">{booking.reference}</td>
                  <td>{booking.destination}</td>
                  <td>{formatDateRange(booking.startDate, booking.endDate)}</td>
                  <td><StatusPill status={booking.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
