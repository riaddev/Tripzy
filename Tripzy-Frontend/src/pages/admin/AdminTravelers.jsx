import { Users } from "lucide-react";
import AdminPlaceholder from "./AdminPlaceholder.jsx";

export default function AdminTravelers() {
  return (
    <AdminPlaceholder
      eyebrow="MANAGEMENT / TRAVELERS"
      title="Travelers"
      description="Get to know the people travelling with Tripzy."
      icon={Users}
      features={[
        "View registered travelers and contact details",
        "Review trip history and saved destinations",
        "Manage account status and support requests",
      ]}
      emptyMessage="No traveler records connected yet."
    />
  );
}
