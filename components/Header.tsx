"use client";

import { brandAssets, navigation, orderNowHref } from "@/data/siteContent";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { MagneticButton } from "./MagneticButton";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : "site-header--top"}`}>
      <Link href="/" className="brand-mark" aria-label="Sankeshwar Foods home">
        <Image
          src={brandAssets.logoMark}
          alt="Sankeshwar logo mark"
          width={46}
          height={46}
          className="brand-mark__logo"
        />
        <span>
          <span className="brand-mark__eyebrow">Since 1970s</span>
          <span className="brand-mark__title">Sankeshwar Foods</span>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={active ? "is-active" : ""}>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="header-actions">
        <MagneticButton href={orderNowHref} variant="secondary" target="_blank" className="order-now-button">
          <span className="order-now-button__content">
            <span className="order-now-button__drop order-now-button__drop--left" aria-hidden="true" />
            <span>Order Now</span>
            <span className="order-now-button__drop order-now-button__drop--right" aria-hidden="true" />
          </span>
        </MagneticButton>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <MagneticButton
              href={orderNowHref}
              variant="secondary"
              target="_blank"
              className="order-now-button order-now-button--mobile"
            >
              <span className="order-now-button__content">
                <span className="order-now-button__drop order-now-button__drop--left" aria-hidden="true" />
                <span>Order Now</span>
                <span className="order-now-button__drop order-now-button__drop--right" aria-hidden="true" />
              </span>
            </MagneticButton>
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
