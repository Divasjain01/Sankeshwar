"use client";

import { brandAssets, heroContent } from "@/data/siteContent";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroExperience() {
  const containerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<SVGPathElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 16 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 16 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["20%", "80%"]);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(224, 180, 76, 0.24), transparent 28%)`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { xPercent: -14, y: 70, opacity: 0, rotateY: -10 },
          {
            xPercent: 0,
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: "power3.out"
          }
        );

        gsap.to(stageRef.current, {
          yPercent: -10,
          xPercent: 4,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }

      if (streamRef.current) {
        const streamLength = streamRef.current.getTotalLength();
        streamRef.current.style.strokeDasharray = `${streamLength}`;
        streamRef.current.style.strokeDashoffset = `${streamLength}`;

        gsap.fromTo(
          streamRef.current,
          { strokeDashoffset: streamLength, opacity: 0.2 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 1.3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 78%",
              end: "top 28%",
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
          <MagneticButton href="/contact" variant="secondary">
            Enquire Now
          </MagneticButton>
        </div>
        <div className="hero-tags">
          {heroContent.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <motion.div ref={stageRef} className="hero-stage" style={{ rotateX, rotateY }}>
          <Image
            src={brandAssets.logoMark}
            alt="Sankeshwar logo mark watermark"
            width={180}
            height={180}
            className="hero-watermark"
          />
          <div className="hero-word hero-word--top">PURE HEALTH</div>
          <div className="hero-word hero-word--bottom">PURE TASTE</div>
          <Image
            src={brandAssets.pour1L}
            alt="Sankeshwar 1L bottle pouring into a salad bowl"
            width={1080}
            height={1080}
            priority
            className="hero-pour-image"
          />
          <svg className="hero-stream" viewBox="0 0 540 540" aria-hidden="true">
            <path ref={streamRef} d="M356 150 C406 220, 412 282, 388 402" pathLength="1" />
          </svg>
          <div className="hero-card__glow" />
          <motion.div
            className="floating-chip floating-chip--one"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Light, local, fresh
          </motion.div>
          <motion.div
            className="floating-chip floating-chip--two"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            Premium everyday pour
          </motion.div>
          <motion.div
            className="floating-chip floating-chip--three"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.4, repeat: Infinity }}
          >
            Heritage in motion
          </motion.div>
          <div className="hero-accent hero-accent--salad" />
          <div className="hero-accent hero-accent--gold" />
        </motion.div>
        <motion.div
          className="hero-side-note"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          A touch of health in your meal.
        </motion.div>
      </div>
    </section>
  );
}
