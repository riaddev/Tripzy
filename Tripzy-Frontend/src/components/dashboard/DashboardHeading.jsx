export default function DashboardHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="db-heading">
      <div>
        <span className="db-kicker">{eyebrow}</span>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="db-heading-action">{action}</div>}
    </div>
  );
}
