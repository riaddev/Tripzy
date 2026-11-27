export default function StatCard({ label, value, hint }) {
  return (
    <article className="db-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {hint && <small>{hint}</small>}
    </article>
  );
}
