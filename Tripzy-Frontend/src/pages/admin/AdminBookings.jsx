import { CalendarCheck } from "lucide-react";
import AdminPlaceholder from "./AdminPlaceholder.jsx";

export default function AdminBookings() {
  return (
    <AdminPlaceholder
      eyebrow="MANAGEMENT / BOOKINGS"
      title="Bookings"
      description="Review and manage every trip reservation."
      icon={CalendarCheck}
      features={[
        "See new, confirmed and cancelled reservations",
        "Check traveler details, travel dates and payment status",
        "Approve, reschedule or cancel a booking",
      ]}
      emptyMessage="No bookings connected yet."
    />
  );
}
