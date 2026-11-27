import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Package, CalendarCheck } from "lucide-react";
import DashboardHeading from "../components/dashboard/DashboardHeading.jsx";
import StatCard from "../components/dashboard/StatCard.jsx";

const stats = [
  { label: "Bookings", value: "—", hint: "No data connected" },
  { label: "Revenue", value: "—", hint: "No data connected" },
  { label: "Travelers", value: "—", hint: "No data connected" },
];

const shortcuts = [
  { label: "Destinations", to: "/admin/destinations", icon: MapPin, note: "Places featured on the site" },
  { label: "Trips & Packages", to: "/admin/packages", icon: Package, note: "Packages currently on offer" },
  { label: "Bookings", to: "/admin/bookings", icon: CalendarCheck, note: "Reservations and their status" },
];

export default function AdminDashboard() {
  return (
    <>
      <DashboardHeading
        eyebrow="ADMIN"
        title="Admin Overview"
        subtitle="Manage what appears on Tripzy."
      />

      <section className="db-stats">
        {stats.map(stat => <StatCard key={stat.label} {...stat}/>)}
      </section>

      <section className="db-section">
        <span className="db-kicker">01 / SHORTCUTS</span>
        <h2>Management</h2>
        <div className="as-quick-grid">
          {shortcuts.map(({ label, to, icon: Icon, note }) => (
            <Link className="as-quick-card" to={to} key={label}>
              <span className="as-quick-icon"><Icon size={18}/></span>
              <span className="as-quick-copy"><strong>{label}</strong><small>{note}</small></span>
              <ArrowUpRight size={16}/>
            </Link>
          ))}
        </div>
      </section>

      <section id="bookings" className="db-section">
        <span className="db-kicker">02 / LEDGER</span>
        <h2>Recent bookings</h2>
        <p className="db-empty">No bookings to show.</p>
      </section>

      <section id="revenue" className="db-section">
        <span className="db-kicker">03 / REVENUE</span>
        <h2>Revenue</h2>
        <p className="db-empty">No revenue data to show.</p>
      </section>
    </>
  );
}
