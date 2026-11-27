import { MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";
import { destinations } from "../../data/destinations.js";
export default function Destinations() {
  return <section className="section destinations-section" id="destinations"><div className="container">
    <SectionHeading eyebrow="FIND YOUR NEXT PLACE" title="Popular Destinations" description="Explore some of the most loved places in Bangladesh." link={{label:"View all destinations",href:"#destinations"}}/>
    <div className="destination-grid">{destinations.map((d, i) => <a className={`destination-card destination-${i+1}`} href="#packages" key={d.name}>
      <img src={d.image} alt={`${d.name} landscape`} loading="lazy"/><span className="destination-tag">{d.tag}</span>
      <div className="destination-bottom"><div><h3>{d.name}</h3><span><MapPin size={13}/>{d.location}</span></div><span className="round-arrow"><ArrowUpRight size={18}/></span></div>
    </a>)}</div>
  </div></section>;
}