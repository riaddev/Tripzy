import { Settings } from "lucide-react";
import AdminPlaceholder from "./AdminPlaceholder.jsx";

export default function AdminSettings() {
  return (
    <AdminPlaceholder
      eyebrow="SYSTEM / SETTINGS"
      title="Settings"
      description="Configure how Tripzy works across the platform."
      icon={Settings}
      features={[
        "Edit site-wide preferences and booking rules",
        "Set notification and email templates",
        "Manage administrator access and permissions",
      ]}
      emptyMessage="Settings will appear here once a backend is connected."
    />
  );
}
