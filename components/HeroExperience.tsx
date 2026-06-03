"use client";

import { heroContent } from "@/data/siteContent";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroExperience() {
  const containerRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const oilRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 16 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 16 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["20%", "80%"]);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(224, 180, 76, 0.24), transparent 28%)`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 80, opacity: 0, rotateY: -18, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateY: -8,
            rotateX: 4,
            duration: 1.4,
            ease: "power3.out"
          }
        );

        gsap.to(cardRef.current, {
          yPercent: -8,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }

      if (oilRef.current) {
        gsap.fromTo(
          oilRef.current,
          { scaleY: 0.2, opacity: 0.2, transformOrigin: "top center" },
          {
            scaleY: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              end: "bottom 35%",
              scrub: true
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    mouseY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  return (
    <section ref={containerRef} className="hero-panel" onMouseMove={handleMove}>
      <motion.div className="hero-panel__ambient" style={{ backgroundImage: glow }} />
      <div className="hero-copy">
        <span className="eyebrow">{heroContent.eyebrow}</span>
        <h1>{heroContent.title}</h1>
        <p>{heroContent.description}</p>
        <div className="hero-actions">
          <MagneticButton href="/products">Explore Products</MagneticButton>
          <MagneticButton href="/about" variant="secondary">
            Discover Our Legacy
          </MagneticButton>
        </div>
        <div className="hero-tags">
          {heroContent.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <motion.div ref={cardRef} className="hero-card" style={{ rotateX, rotateY }}>
          <Image
            src="/assets/sankeshwar-shelf.jpg"
            alt="Sankeshwar filtered groundnut oil bottles on shelf"
            width={1080}
            height={1080}
            priority
          />
          <div ref={oilRef} className="hero-oil-ribbon" />
          <div className="hero-card__glow" />
        </motion.div>
        <motion.div className="floating-chip floating-chip--one" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}>
          Golden purity
        </motion.div>
        <motion.div className="floating-chip floating-chip--two" animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity }}>
          Heritage filtered
        </motion.div>
        <motion.div className="floating-chip floating-chip--three" animate={{ y: [0, -8, 0] }} transition={{ duration: 5.4, repeat: Infinity }}>
          Everyday cooking
        </motion.div>
      </div>
    </section>
  );
}
