import DashboardHeading from "../../components/dashboard/DashboardHeading.jsx";
import { destinations } from "../../data/destinations.js";

export default function AdminDestinations() {
  return (
    <>
      <DashboardHeading
        eyebrow="MANAGEMENT / DESTINATIONS"
        title="Destinations"
        subtitle="Places currently featured on the Tripzy landing page."
      />
      <section className="db-section">
        <div className="db-table-wrap">
          <table className="db-table">
            <thead><tr><th>Place</th><th>Region</th><th>Tag</th></tr></thead>
            <tbody>
              {destinations.map(place => (
                <tr key={place.name}>
                  <td><span className="as-place-cell"><img className="as-thumb" src={place.image} alt=""/> <strong>{place.name}</strong></span></td>
                  <td>{place.location}</td>
                  <td className="db-muted">{place.tag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
