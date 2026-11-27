import { Zap, Layers3, ShieldCheck, Heart } from "lucide-react";
const items = [
  [Zap, "AI Trip Planner", "Get a personalized itinerary in seconds."],
  [Layers3, "Curated Trips", "Handpicked experiences across Bangladesh."],
  [ShieldCheck, "Trusted Information", "Up-to-date and travel-ready details."],
  [Heart, "Save & Plan", "Keep your favorite places and trips in one place."]
];
export default function Features() {
  return <section className="features-section"><div className="container features-grid">
    {items.map(([Icon, title, desc]) => <div className="feature" key={title}><Icon size={27} strokeWidth={1.55}/><div><h3>{title}</h3><p>{desc}</p></div></div>)}
  </div></section>;
}