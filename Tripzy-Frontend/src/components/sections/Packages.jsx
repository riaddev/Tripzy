import { useState } from "react";
import { Star, Clock3, X } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";
import { packages } from "../../data/packages.js";
function PackageCard({ item, onBook }) {
  return <article className="package-card"><div className="package-image"><img src={item.image} alt={item.name} loading="lazy"/><span className="duration-pill"><Clock3 size={13}/>{item.days}</span>{item.label && <span className="popular-pill">{item.label}</span>}</div>
    <div className="package-content"><h3>{item.name}</h3><p>{item.description}</p><div className="rating"><Star size={15} fill="currentColor"/><strong>{item.rating}</strong><span>({item.reviews} reviews)</span></div>
      <div className="package-bottom"><div className="price"><strong>৳ {item.price}</strong><span>/ person</span></div><button className="btn btn-primary btn-book" onClick={() => onBook(item.name)}>Book Now</button></div>
    </div></article>;
}
export default function Packages() {
  const [notice, setNotice] = useState("");
  return <section className="section packages-section" id="packages"><div className="container">
    <SectionHeading eyebrow="MADE FOR THE WAY YOU TRAVEL" title="Trips & Packages" description="Ready-made trips for a hassle-free experience." link={{label:"View all packages",href:"#packages"}}/>
    <div className="package-grid">{packages.map(item => <PackageCard key={item.name} item={item} onBook={name => setNotice(`${name} selected. Booking requests will be available when the booking service is connected.`)}/>)}</div>
    {notice && <div className="inline-notice" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
  </div></section>;
}