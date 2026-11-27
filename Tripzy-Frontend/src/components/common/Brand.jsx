import { Link } from "react-router-dom";

export default function Brand({ light = false }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} to="/" aria-label="Tripzy home">
      <svg className="brand-mark" viewBox="0 0 44 28" fill="none" aria-hidden="true">
        <path d="M2 24 13 9l7 9 8-13 14 19M8 24h28M17 15l3 4 8-14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span>Tripzy</span>
    </Link>
  );
}
