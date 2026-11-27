import DashboardHeading from "../../components/dashboard/DashboardHeading.jsx";
import { packages } from "../../data/packages.js";

export default function AdminPackages() {
  return (
    <>
      <DashboardHeading
        eyebrow="MANAGEMENT / TRIPS & PACKAGES"
        title="Trips & Packages"
        subtitle="Travel packages currently offered on Tripzy."
      />
      <section className="db-section">
        <div className="db-table-wrap">
          <table className="db-table">
            <thead><tr><th>Package</th><th>Duration</th><th>Price</th><th>Rating</th></tr></thead>
            <tbody>
              {packages.map(item => (
                <tr key={item.name}>
                  <td><span className="as-place-cell"><img className="as-thumb" src={item.image} alt=""/> <strong>{item.name}</strong></span></td>
                  <td>{item.days}</td>
                  <td>৳{item.price}</td>
                  <td className="db-muted">{item.rating} ({item.reviews})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
