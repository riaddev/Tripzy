import { ArrowRight } from "lucide-react";
import { photos } from "../../data/photos.js";
export default function Partner() {
  return <section className="partner-section"><div className="partner-copy"><span className="eyebrow eyebrow-light">FOR TOUR OPERATORS</span><h2>Run your tours<br/><em>on Tripzy.</em></h2><p>Grow your travel business, reach more travelers and manage your bookings through one platform.</p><a href="#partner" className="partner-link">Become a partner <ArrowRight size={17}/></a><span className="partner-note">A better way to grow your travel business.</span></div>
    <div className="partner-image"><img src={photos.bandarban} alt="Hills and canals at Bandarban" loading="lazy"/></div>
  </section>;
}