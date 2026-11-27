import { ArrowRight } from "lucide-react";
const steps = [
  ["01","Browse & Select","Explore curated trips and discover places that speak to you."],
  ["02","Submit Booking Request","Share your dates, group size and travel preferences."],
  ["03","Vendor Confirms & You Travel","Get the details confirmed and look forward to the journey."]
];
export default function HowItWorks() {
  return <section className="section how-section" id="about"><div className="container how-layout">
    <div className="how-intro"><span className="eyebrow">A BETTER WAY TO GET AWAY</span><h2>How Tripzy<br/><em>works.</em></h2><p>Less back-and-forth.<br/>More getting out there.</p></div>
    <div className="steps-list">{steps.map(([n,t,d]) => <div className="step" key={n}><span className="step-number">{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowRight className="step-arrow" size={19}/></div>)}</div>
  </div></section>;
}