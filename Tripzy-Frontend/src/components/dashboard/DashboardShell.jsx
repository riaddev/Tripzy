import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarCheck, MapPin, UserRound, Menu, X, ArrowUpRight, LogOut } from "lucide-react";
import { useSession } from "../../context/SessionContext.jsx";
import Brand from "../common/Brand.jsx";
import AdminSidebar from "./AdminSidebar.jsx";

const travelerNav = [
  { label: "Overview", to: "/dashboard", end: true, icon: LayoutDashboard },
  { label: "My Bookings", to: "/dashboard/bookings", icon: CalendarCheck },
  { label: "Saved Places", to: "/dashboard/saved", icon: MapPin },
  { label: "Profile", to: "/dashboard/profile", icon: UserRound },
];

export default function DashboardShell({ role }) {
  const [open, setOpen] = useState(false);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useSession();
  const isAdmin = role === "admin";
  const initials = user.name.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
    setOpen(false);
  }, [hash]);

  function logout() {
    signOut();
    navigate("/login");
  }

  return (
    <div className={`db-app ${isAdmin ? "db-app-admin" : ""}`}>
      {isAdmin ? (
        <AdminSidebar
          open={open}
          onClose={() => setOpen(false)}
          user={user}
          initials={initials}
          onLogout={logout}
        />
      ) : (
        <aside className={`db-sidebar ${open ? "db-sidebar-open" : ""}`}>
          <div className="db-sidebar-head">
            <Brand light />
            <button className="db-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={19}/></button>
          </div>
          <div className="db-sidebar-label">TRAVELER'S DESK</div>
          <nav className="db-nav">
            {travelerNav.map(({ label, to, end, icon: Icon }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `db-nav-link ${isActive ? "active" : ""}`}
                title={label}
              >
                <Icon size={18}/><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="db-account">
            <span className="db-account-avatar">{initials}</span>
            <span className="db-account-copy"><strong>{user.name}</strong><small>{user.email}</small></span>
          </div>
          <div className="db-sidebar-foot">
            <Link to="/" className="db-side-link"><ArrowUpRight size={15}/> Back to site</Link>
            <button className="db-side-link" onClick={logout}><LogOut size={15}/> Log out</button>
          </div>
        </aside>
      )}
      {open && <button className="db-backdrop" aria-label="Close menu" onClick={() => setOpen(false)}/>}

      <div className="db-body">
        <header className="db-topbar">
          <button className="db-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <span className="db-crumb">TRIPZY <i>/</i> {isAdmin ? "ADMIN" : "MY JOURNEY"}</span>
          <span className="db-topbar-avatar">{initials}</span>
        </header>
        <main className="db-content"><Outlet /></main>
      </div>
    </div>
  );
}
