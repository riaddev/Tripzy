import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard, MapPin, Package, CalendarCheck, Users, Store, Star,
  Settings, UserRound, ArrowUpRight, LogOut, X,
} from "lucide-react";
import Brand from "../common/Brand.jsx";

const groups = [
  {
    label: "ADMINISTRATION",
    items: [{ label: "Dashboard", to: "/admin", end: true, icon: LayoutDashboard }],
  },
  {
    label: "MANAGEMENT",
    items: [
      { label: "Destinations", to: "/admin/destinations", icon: MapPin },
      { label: "Trips & Packages", to: "/admin/packages", icon: Package },
      { label: "Bookings", to: "/admin/bookings", icon: CalendarCheck },
      { label: "Travelers", to: "/admin/travelers", icon: Users },
      { label: "Vendors", to: "/admin/vendors", icon: Store },
      { label: "Reviews", to: "/admin/reviews", icon: Star },
    ],
  },
  {
    label: "SYSTEM",
    items: [{ label: "Settings", to: "/admin/settings", icon: Settings }],
  },
];

export default function AdminSidebar({ open, onClose, user, initials, onLogout }) {
  return (
    <aside className={`as-sidebar ${open ? "as-sidebar-open" : ""}`}>
      <div className="as-head">
        <Brand light />
        <button className="as-close" onClick={onClose} aria-label="Close menu"><X size={18}/></button>
      </div>
      <div className="as-label">ADMIN CONSOLE</div>

      <nav className="as-nav">
        {groups.map((group, index) => (
          <div className="as-group" key={group.label}>
            {index > 0 && <div className="as-separator"/>}
            <span className="as-group-label">{group.label}</span>
            {group.items.map(({ label, to, end, icon: Icon }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                onClick={onClose}
                title={label}
                className={({ isActive }) => `as-nav-link ${isActive ? "active" : ""}`}
              >
                <Icon size={16}/><span>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="as-bottom">
        <NavLink to="/admin/profile" onClick={onClose} className="as-profile" title="Admin profile">
          <span className="as-avatar">{initials}</span>
          <span className="as-profile-copy">
            <span className="as-profile-label">ADMIN PROFILE</span>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </span>
          <UserRound size={15} className="as-profile-icon"/>
        </NavLink>
        <div className="as-bottom-links">
          <Link to="/" className="as-bottom-link" onClick={onClose}><ArrowUpRight size={15}/><span>Back to website</span></Link>
          <button className="as-bottom-link" onClick={onLogout}><LogOut size={15}/><span>Log out</span></button>
        </div>
      </div>
    </aside>
  );
}
