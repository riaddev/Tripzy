import { Link } from "react-router-dom";
import { MapPin, Eye, Trash2 } from "lucide-react";

export default function SavedPlaceCard({ place, onRemove }) {
  return (
    <article className="db-place-card">
      <div className="db-place-image">
        <img src={place.image} alt=""/>
        <span className="db-place-tag">{place.tag}</span>
      </div>
      <div className="db-place-body">
        <h3>{place.name}</h3>
        <p><MapPin size={13}/> {place.location}</p>
      </div>
      <div className="db-place-actions">
        <Link to="/#destinations"><Eye size={14}/> View Destination</Link>
        <button onClick={() => onRemove(place)}><Trash2 size={14}/> Remove Saved Place</button>
      </div>
    </article>
  );
}
