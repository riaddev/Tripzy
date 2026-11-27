import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import WelcomeSection from "../components/dashboard/WelcomeSection.jsx";
import StatCard from "../components/dashboard/StatCard.jsx";
import TripCard from "../components/dashboard/TripCard.jsx";
import SavedPlaceCard from "../components/dashboard/SavedPlaceCard.jsx";
import { bookings } from "../data/dashboard.js";
import { daysUntil } from "../lib/dates.js";
import { useSession } from "../context/SessionContext.jsx";

export default function UserDashboard() {
  const { user, saved, removeSaved, undoRemove, lastRemoved } = useSession();
  const upcoming = bookings.filter(booking =>
    (booking.status === "Confirmed" || booking.status === "Pending") && daysUntil(booking.startDate) >= 0
  );
  const completed = bookings.filter(booking => booking.status === "Completed");
  const nextTrip = upcoming[0];

  return (
    <>
      <WelcomeSection user={user} trip={nextTrip}/>

      <section className="db-stats">
        <StatCard label="Upcoming Trips" value={upcoming.length} hint="Confirmed & pending"/>
        <StatCard label="Completed Trips" value={completed.length} hint="All time"/>
        <StatCard label="Saved Places" value={saved.length} hint="On your list"/>
      </section>

      <section className="db-section">
        <div className="db-section-head">
          <div><span className="db-kicker">01 / NEXT JOURNEY</span><h2>Upcoming trip</h2></div>
          <Link to="/dashboard/bookings" className="db-text-link">All bookings <ArrowUpRight size={14}/></Link>
        </div>
        {nextTrip ? <TripCard booking={nextTrip}/> : <p className="db-empty">No upcoming trips right now.</p>}
      </section>

      <section className="db-section">
        <div className="db-section-head">
          <div><span className="db-kicker">02 / SHORTLIST</span><h2>Saved places</h2></div>
          <Link to="/dashboard/saved" className="db-text-link">Manage all <ArrowUpRight size={14}/></Link>
        </div>
        {lastRemoved && (
          <div className="db-undo">Removed {lastRemoved.name}. <button onClick={undoRemove}>Undo</button></div>
        )}
        <div className="db-places-grid">
          {saved.map(place => <SavedPlaceCard key={place.id} place={place} onRemove={removeSaved}/>)}
          {saved.length === 0 && <p className="db-empty">Nothing saved yet. <Link to="/#destinations">Explore destinations</Link></p>}
        </div>
      </section>
    </>
  );
}
