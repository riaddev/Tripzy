import DashboardHeading from "../../components/dashboard/DashboardHeading.jsx";

export default function AdminPlaceholder({ eyebrow, title, description, icon: Icon, features = [], emptyMessage }) {
  return (
    <>
      <DashboardHeading eyebrow={eyebrow} title={title} subtitle={description} />
      <section className="db-section as-placeholder">
        <div className="as-placeholder-head">
          <span className="as-placeholder-icon">{Icon && <Icon size={22}/>}</span>
          <div>
            <span className="as-badge">NOT CONNECTED</span>
            <h2>What this section will manage</h2>
            <p>This area is ready for backend integration. No records are stored in the frontend.</p>
          </div>
        </div>
        <ul className="as-feature-list">
          {features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <p className="db-empty">{emptyMessage || "No data connected yet."}</p>
      </section>
    </>
  );
}
