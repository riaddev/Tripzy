import { Store } from "lucide-react";
import AdminPlaceholder from "./AdminPlaceholder.jsx";

export default function AdminVendors() {
  return (
    <AdminPlaceholder
      eyebrow="MANAGEMENT / VENDORS"
      title="Vendors"
      description="Manage the tour operators and partners on Tripzy."
      icon={Store}
      features={[
        "Review new vendor applications and documents",
        "Manage vendor profiles and their listings",
        "Track partner performance and payouts",
      ]}
      emptyMessage="No vendor records connected yet."
    />
  );
}
