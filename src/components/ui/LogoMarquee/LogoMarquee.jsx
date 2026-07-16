"use client";

import "./LogoMarquee.css";
import Image from "next/image";

const logos = [
  "/images/logos/google.svg",
  "/images/logos/invisalign.svg",
  "/images/logos/fda.svg",
  "/images/logos/iso.svg",
  "/images/logos/dsd.svg",
];

export default function LogoMarquee() {
  return (
    <section className="logo-marquee">
      <div className="logo-track">
        {[...logos, ...logos].map((logo, index) => (
          <Image
            key={index}
            src={logo}
            width={120}
            height={50}
            alt="Partner"
            className="logo"
          />
        ))}
      </div>
    </section>
  );
}
