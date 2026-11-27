import { useState } from "react";
import { ArrowRight, Search, MapPin, CalendarDays, Users, ChevronDown } from "lucide-react";

function SearchPanel() {
  const [destination, setDestination] = useState("Any destination");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    setMessage(`Search ready: ${destination}, ${date || "flexible dates"}, ${travelers} traveler${travelers > 1 ? "s" : ""}.`);
  }
  return (
    <div className="search-shell" id="trip-search">
      <form className="search-panel" onSubmit={submit}>
        <label className="search-field"><MapPin className="field-icon" size={21}/><span className="field-copy"><span className="field-label">Where to go?</span><select value={destination} onChange={e => setDestination(e.target.value)}><option>Any destination</option><option>Cox's Bazar</option><option>Sajek Valley</option><option>Sylhet</option><option>Bandarban</option></select></span><ChevronDown size={16} className="field-chevron"/></label>
        <label className="search-field"><CalendarDays className="field-icon" size={21}/><span className="field-copy"><span className="field-label">When?</span><input type="date" value={date} onChange={e => setDate(e.target.value)} aria-label="Travel date"/></span></label>
        <div className="search-field traveler-field"><Users className="field-icon" size={21}/><span className="field-copy"><span className="field-label">Travelers</span><span className="traveler-control"><button type="button" aria-label="Remove traveler" onClick={() => setTravelers(Math.max(1, travelers - 1))}>−</button><span>{travelers} Traveler{travelers > 1 ? "s" : ""}</span><button type="button" aria-label="Add traveler" onClick={() => setTravelers(Math.min(12, travelers + 1))}>+</button></span></span></div>
        <button className="btn btn-primary search-submit" type="submit"><Search size={17}/> Search</button>
      </form>
      {message && <div className="search-feedback" role="status">{message}</div>}
    </div>
  );
}
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image"/><div className="hero-shade"/>
      <div className="container hero-content">
        <span className="hero-kicker">EXPLORE <i/> PLAN <i/> TRAVEL</span>
        <h1>Discover Bangladesh<br/><em>Beyond the Maps.</em></h1>
        <p>Find destinations, plan your trip with AI and experience the country's natural beauty, culture and adventures.</p>
        <div className="hero-actions"><a className="btn btn-primary btn-large" href="#ai-planner">Plan a Trip with AI <ArrowRight size={17}/></a><a className="btn btn-hero-outline btn-large" href="#destinations">Explore Destinations</a></div>
        <div className="hero-location"><MapPin size={15}/> Cox's Bazar, Bangladesh</div>
      </div>
      <SearchPanel/>
    </section>
  );
}