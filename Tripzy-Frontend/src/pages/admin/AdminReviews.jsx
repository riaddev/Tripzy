import { Star } from "lucide-react";
import AdminPlaceholder from "./AdminPlaceholder.jsx";

export default function AdminReviews() {
  return (
    <AdminPlaceholder
      eyebrow="MANAGEMENT / REVIEWS"
      title="Reviews"
      description="Keep traveler feedback helpful and trustworthy."
      icon={Star}
      features={[
        "Moderate traveler reviews and ratings",
        "Flag or hide inappropriate content",
        "Reply to feedback and track response times",
      ]}
      emptyMessage="No reviews connected yet."
    />
  );
}
