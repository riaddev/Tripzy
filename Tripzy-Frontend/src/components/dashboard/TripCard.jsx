import { useState } from "react";
import { CalendarDays, MapPin, Users, ChevronDown, Download, ListChecks, Ticket } from "lucide-react";
import StatusPill from "./StatusPill.jsx";
import { formatDateRange } from "../../lib/dates.js";

function downloadTicket(booking) {
  const lines = [
    "TRIPZY — E-TICKET",
    "--------------------",
    `Reference: ${booking.reference}`,
    `Destination: ${booking.destination}`,
    `Location: ${booking.location}`,
    `Dates: ${formatDateRange(booking.startDate, booking.endDate)}`,
    `Travelers: ${booking.travelers}`,
    `Status: ${booking.status}`,
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `tripzy-${booking.reference}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function TripCard({ booking }) {
  const [panel, setPanel] = useState(null);
  const toggle = name => setPanel(panel === name ? null : name);

  return (
    <article className="db-trip-card">
      <div className="db-trip-image">
        <img src={booking.image} alt=""/>
        <StatusPill status={booking.status}/>
      </div>
      <div className="db-trip-body">
        <span className="db-trip-ref"><Ticket size={13}/> BOOKING {booking.reference}</span>
        <h3>{booking.destination}</h3>
        <p className="db-trip-line"><MapPin size={14}/> {booking.location}</p>
        <p className="db-trip-line"><CalendarDays size={14}/> {formatDateRange(booking.startDate, booking.endDate)}</p>
        <p className="db-trip-line"><Users size={14}/> {booking.travelers} traveler{booking.travelers > 1 ? "s" : ""}</p>
        <p className="db-trip-note">{booking.note}</p>

        <div className="db-trip-actions">
          <button onClick={() => toggle("details")}>View Details <ChevronDown size={14} className={panel === "details" ? "db-rotated" : ""}/></button>
          <button onClick={() => toggle("itinerary")}>View Itinerary <ListChecks size={14}/></button>
          <button onClick={() => downloadTicket(booking)}>Download Ticket <Download size={14}/></button>
        </div>

        {panel === "details" && (
          <div className="db-trip-panel">
            <span>REFERENCE</span> {booking.reference} &nbsp;·&nbsp; <span>STATUS</span> {booking.status} &nbsp;·&nbsp; <span>TRAVELERS</span> {booking.travelers}
          </div>
        )}
        {panel === "itinerary" && (
          <div className="db-trip-panel">
            {booking.itinerary.length ? (
              <ul className="db-itinerary">
                {booking.itinerary.map((item, index) => (
                  <li key={index}><span>{item.time}</span>{item.title}</li>
                ))}
              </ul>
            ) : <p>No itinerary items for this booking.</p>}
          </div>
        )}
      </div>
    </article>
  );
}
