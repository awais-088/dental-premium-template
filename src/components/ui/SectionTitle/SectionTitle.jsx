import "./SectionTitle.css";

export default function SectionTitle({ badge, title, description }) {
  return (
    <div className="section-title">
      <span>{badge}</span>

      <h2>{title}</h2>

      <p>{description}</p>
    </div>
  );
}
