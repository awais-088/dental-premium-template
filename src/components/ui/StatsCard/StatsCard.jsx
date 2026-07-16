"use client";

import "./StatsCard.css";
import CountUp from "react-countup";

export default function StatsCard({
  number,
  suffix = "",
  title,
  className = "",
}) {
  return (
    <div className={`stats-card ${className}`}>
      <div className="stats-dot"></div>

      <h3>
        <CountUp end={number} duration={2.5} />
        {suffix}
      </h3>

      <p>{title}</p>

      <div className="stats-shine"></div>
    </div>
  );
}
