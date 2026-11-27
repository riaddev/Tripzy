import { useState } from "react";
import { ArrowRight, Sparkles, MapPin, CheckCircle2 } from "lucide-react";
const interests = ["Nature & hills", "Beach time", "Food & culture"];
export default function AIPlanner() {
  const [selected, setSelected] = useState(interests[0]);
  const [generated, setGenerated] = useState(false);
  return <section className="ai-section" id="ai-planner"><div className="ai-pattern"/>
    <div className="container ai-inner">
      <div className="ai-copy"><span className="eyebrow eyebrow-light">A LITTLE HELP FROM AI</span><h2>Plan your next trip<br/><em>in seconds.</em></h2><p>Tell us what you love. We'll help you turn your ideas into a journey worth remembering.</p><a className="btn btn-cream" href="#planner-demo">Try AI Trip Planner <ArrowRight size={17}/></a><div className="ai-footnote"><Sparkles size={14}/> Thoughtful ideas. Your kind of journey.</div></div>
      <div className="planner-card" id="planner-demo"><div className="planner-top"><div><span className="planner-overline">YOUR TRIP, YOUR WAY</span><h3>Let's plan something good.</h3></div><span className="planner-spark"><Sparkles size={17}/></span></div>
        <div className="planner-label">WHAT ARE YOU IN THE MOOD FOR?</div><div className="planner-options">{interests.map(x => <button key={x} className={selected === x ? "choice active" : "choice"} onClick={() => {setSelected(x);setGenerated(false);}}>{x}</button>)}</div>
        <div className="planner-bottom"><span><MapPin size={15}/> Bangladesh</span><button onClick={() => setGenerated(true)}>Build my itinerary <ArrowRight size={15}/></button></div>
        {generated && <div className="generated-result"><CheckCircle2 size={17}/><span>Your {selected.toLowerCase()} inspiration is ready. Connect an itinerary API to generate a real plan.</span></div>}
      </div>
    </div>
  </section>;
}