"use client";

import "./Hero.css";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import StatsCard from "@/components/ui/StatsCard";
import LogoMarquee from "@/components/ui/LogoMarquee/LogoMarquee";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="aurora aurora-one"></div>

        <div className="aurora aurora-two"></div>

        <div className="aurora aurora-three"></div>

        <div className="grid-overlay"></div>
        <div className="light-beam beam-one"></div>

        <div className="light-beam beam-two"></div>

        <div className="noise"></div>
      </div>
      <Container>
        <div className="hero-wrapper">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-badge">✨ Premium Dental Care</div>

            <h1>
              Transform Your Smile
              <span>With Modern Dentistry</span>
            </h1>

            <p>
              Luxury cosmetic dentistry designed for confident smiles, healthier
              teeth, and exceptional patient care.
            </p>

            <div className="hero-buttons">
              <Button>Book Appointment</Button>

              <Button variant="secondary">View Services</Button>
            </div>
            <div className="patient-stack">
              <Image
                src="/images/hero/avatar1.webp"
                width={52}
                height={52}
                alt=""
              />

              <Image
                src="/images/hero/avatar2.webp"
                width={52}
                height={52}
                alt=""
              />

              <Image
                src="/images/hero/avatar3.webp"
                width={52}
                height={52}
                alt=""
              />

              <Image
                src="/images/hero/avatar4.webp"
                width={52}
                height={52}
                alt=""
              />

              <span>10,000+ Smiles Restored</span>
            </div>
          </motion.div>

          <div className="hero-image">
            <div className="hero-image-wrapper">
              <div className="hero-ring"></div>
              <div className="doctor-glow"></div>

              <Image
                src="/images/hero/doctor.png"
                alt="Premium Dentist"
                width={430}
                height={650}
                priority
                className="doctor-image"
              />
              <Image
                src="/images/hero/tooth.png"
                alt=""
                width={70}
                height={70}
                className="floating-tooth"
              />

              <Image
                src="/images/hero/sparkle.png"
                alt=""
                width={60}
                height={60}
                className="sparkle-one"
              />

              <Image
                src="/images/hero/sparkle.png"
                alt=""
                width={45}
                height={45}
                className="sparkle-two"
              />

              <StatsCard
                number={15}
                suffix="+"
                title="Years Experience"
                className="experience-card"
              />

              <StatsCard
                number={25000}
                suffix="+"
                title="Happy Patients"
                className="patients-card"
              />

              <StatsCard
                number={4.9}
                title="Google Rating"
                className="rating-card"
              />
            </div>
          </div>
        </div>
      </Container>
      <LogoMarquee />
    </section>
  );
}
