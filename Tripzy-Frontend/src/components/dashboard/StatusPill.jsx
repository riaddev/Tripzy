export default function StatusPill({ status }) {
  return <span className={`db-status db-status-${String(status).toLowerCase()}`}>{status}</span>;
}
