import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import DashboardHeading from "../components/dashboard/DashboardHeading.jsx";
import SavedPlaceCard from "../components/dashboard/SavedPlaceCard.jsx";
import { useSession } from "../context/SessionContext.jsx";

export default function SavedPlaces() {
  const { saved, removeSaved, undoRemove, lastRemoved } = useSession();

  return (
    <>
      <DashboardHeading
        eyebrow="MY JOURNEY / SAVED"
        title="Saved Places"
        subtitle="The corners of Bangladesh you want to reach next."
        action={<Link to="/#destinations" className="db-outline-link">Find more <ArrowUpRight size={14}/></Link>}
      />
      {lastRemoved && (
        <div className="db-undo">Removed {lastRemoved.name}. <button onClick={undoRemove}>Undo</button></div>
      )}
      <div className="db-places-grid">
        {saved.map(place => <SavedPlaceCard key={place.id} place={place} onRemove={removeSaved}/>)}
        {saved.length === 0 && <p className="db-empty">Your list is empty. <Link to="/#destinations">Explore destinations</Link></p>}
      </div>
    </>
  );
}
