import { ShieldCheck, CheckCircle2, Star, Compass } from "lucide-react";
const reasons = [
  [ShieldCheck,"Verified vendors","Travel with trusted and reviewed service providers."],
  [CheckCircle2,"Transparent pricing","Know what you're paying for, before you book."],
  [Star,"Real reviews","Make confident decisions with traveler feedback."],
  [Compass,"All-in-one planner","Keep your trips and travel plans in one place."]
];
export default function WhyTripzy() {
  return <section className="section why-section"><div className="container why-layout">
    <div className="why-title"><span className="eyebrow">THE TRIPZY DIFFERENCE</span><h2>Why travelers<br/><em>choose Tripzy.</em></h2><p>Good trips start with a little less guesswork.</p></div>
    <div className="reason-grid">{reasons.map(([Icon,t,d]) => <div className="reason" key={t}><Icon size={21}/><h3>{t}</h3><p>{d}</p></div>)}</div>
  </div></section>;
}