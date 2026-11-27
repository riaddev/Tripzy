import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import Brand from "../common/Brand.jsx";

const links = [
  ["Explore", "/#destinations"],
  ["Trips", "/#packages"],
  ["Destinations", "/#destinations"],
  ["AI Planner", "/#ai-planner"],
  ["About", "/#about"],
  ["Dashboard", "/dashboard"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <Brand />
        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map(([label, to]) => <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
          <div className="mobile-account">
            <Link to="/login" className="btn btn-outline" onClick={() => setOpen(false)}>Log in</Link>
            <Link to="/signup" className="btn btn-primary" onClick={() => setOpen(false)}>Sign up</Link>
          </div>
        </nav>
        <div className="nav-actions">
          <button className="icon-button search-trigger" aria-label="Search" onClick={() => document.getElementById("trip-search")?.scrollIntoView({ behavior: "smooth" })}><Search size={19}/></button>
          <Link to="/login" className="btn btn-outline desktop-account">Log in</Link>
          <Link to="/signup" className="btn btn-primary desktop-account">Sign up</Link>
          <button className="icon-button menu-trigger" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}
