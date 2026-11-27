import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Brand from "../common/Brand.jsx";
import { photos } from "../../data/photos.js";

export default function AuthShell({ kicker, title, subtitle, children, footnote }) {
  return (
    <main className="au-page">
      <div className="au-shell">
        <aside className="au-aside">
          <img className="au-aside-image" src={photos.sylhetWide} alt="Tea gardens at Malnichora, Sylhet"/>
          <div className="au-aside-shade"/>
          <div className="au-aside-content">
            <div className="au-aside-top">
              <Brand light />
              <span className="au-issue">ISSUE 04 &nbsp;/&nbsp; 2026</span>
            </div>
            <div className="au-quote">
              <span className="au-quote-mark">&#8220;</span>
              <blockquote>Go where the road ends. The best stories start there.</blockquote>
              <span className="au-quote-by">FROM THE TRIPZY JOURNAL</span>
            </div>
            <div className="au-coordinates">24°53′N &nbsp;91°53′E <span>&middot;</span> 24 NOV 2026</div>
          </div>
        </aside>
        <section className="au-main">
          <div className="au-card">
            <Link to="/" className="au-back"><ArrowLeft size={15}/> Back to Tripzy</Link>
            <div className="au-head">
              <span className="au-kicker">{kicker}</span>
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            {children}
            <div className="au-footnote">{footnote}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
