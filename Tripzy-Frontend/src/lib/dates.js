const DAY = 24 * 60 * 60 * 1000;

export function daysUntil(isoDate) {
  if (!isoDate) return null;
  const start = new Date(`${isoDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(start.getTime())) return null;
  return Math.max(0, Math.ceil((start - today) / DAY));
}

export function formatDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function formatDateRange(startIso, endIso) {
  const start = formatDate(startIso);
  const end = formatDate(endIso);
  if (!start) return "";
  if (!end || start === end) return start;
  const [day, month, ...year] = start.split(" ");
  const endParts = end.split(" ");
  if (month === endParts[1] && year.join(" ") === endParts.slice(2).join(" ")) {
    return `${day} – ${endParts[0]} ${month} ${year.join(" ")}`;
  }
  return `${start} – ${end}`;
}
