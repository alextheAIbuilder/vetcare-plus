"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Services", href: "#services" },
  { label: "Our Vets", href: "#vets" },
  { label: "Pet Resources", href: "#resources" },
  { label: "New Patients", href: "#new-patient" },
  { label: "Pharmacy", href: "#pharmacy" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm"
            style={{ background: "#0D9488" }}
          >
            🏥
          </div>
          <div>
            <span
              className="font-dmsans font-700 text-xl"
              style={{ color: "#1E3A5F" }}
            >
              VetCare
            </span>
            <span
              className="font-dmsans font-700 text-xl"
              style={{ color: "#0D9488" }}
            >
              {" "}Plus
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-inter text-sm font-500"
              style={{ color: scrolled ? "#1E3A5F" : "white" }}
            >
              <span className="hover:opacity-70 transition-opacity">{l.label}</span>
            </a>
          ))}
          <a
            href="#appointment"
            className="btn-teal text-sm py-2.5 px-5"
          >
            Book Appointment
          </a>
        </div>

        {/* Emergency badge */}
        <div className="hidden lg:flex items-center gap-2 ml-2">
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-inter text-xs font-600 text-red-600">24/7 Emergency</span>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: scrolled ? "#1E3A5F" : "white" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-0.5 bg-current mb-1.5" />
          <div className="w-6 h-0.5 bg-current mb-1.5" />
          <div className="w-6 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-inter text-sm font-500 border-b border-gray-100"
                style={{ color: "#1E3A5F" }}
              >
                {l.label}
              </a>
            ))}
            <a href="#appointment" className="btn-teal mt-4 text-center block">
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
