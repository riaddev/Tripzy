import { ArrowRight } from "lucide-react";
export default function SectionHeading({ eyebrow, title, description, link }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && <a className="text-link" href={link.href}>{link.label}<ArrowRight size={16}/></a>}
    </div>
  );
}