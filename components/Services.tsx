"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🩺",
    title: "Wellness & Preventive Care",
    desc: "Comprehensive annual exams, vaccinations, parasite prevention, and personalized wellness plans to keep your pet thriving at every life stage.",
    features: ["Annual exams", "Core & lifestyle vaccines", "Microchipping", "Nutritional counseling"],
    color: "#f0fdfa",
    accent: "#0D9488",
  },
  {
    icon: "🔬",
    title: "Surgery & Procedures",
    desc: "State-of-the-art surgical suite with board-certified surgeons for spay/neuter, orthopedic, soft tissue, and minimally invasive procedures.",
    features: ["Soft tissue surgery", "Orthopedic surgery", "Spay & neuter", "Laparoscopy"],
    color: "#eff6ff",
    accent: "#1E3A5F",
  },
  {
    icon: "🦷",
    title: "Dental Care",
    desc: "Professional dental cleanings, digital dental X-rays, tooth extractions, and at-home dental care guidance to prevent painful disease.",
    features: ["Digital dental X-rays", "Full cleanings", "Oral surgery", "Home care plans"],
    color: "#f0fdfa",
    accent: "#0D9488",
  },
  {
    icon: "🚨",
    title: "Emergency & Critical Care",
    desc: "24/7 emergency services with a dedicated ICU, oxygen therapy, and critical care specialists on call around the clock.",
    features: ["24/7 availability", "ICU suite", "Triage priority", "Critical monitoring"],
    color: "#fff1f2",
    accent: "#e11d48",
    urgent: true,
  },
  {
    icon: "🦎",
    title: "Exotic Pet Medicine",
    desc: "Specialized care for rabbits, birds, reptiles, small mammals, and other exotic pets from vets with advanced exotic animal training.",
    features: ["Birds & reptiles", "Small mammals", "Exotic surgery", "Habitat counseling"],
    color: "#f5f3ff",
    accent: "#7c3aed",
  },
  {
    icon: "🧪",
    title: "Diagnostics & Imaging",
    desc: "In-house laboratory, digital X-ray, ultrasound, and CT imaging for rapid, accurate diagnostics — same-day results in most cases.",
    features: ["In-house lab", "Digital X-ray", "Ultrasound", "CT available"],
    color: "#eff6ff",
    accent: "#1E3A5F",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block font-inter font-600 text-sm rounded-full px-4 py-1.5 mb-4"
            style={{ background: "#f0fdfa", color: "#0D9488" }}
          >
            🩺 What We Offer
          </span>
          <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
            Comprehensive Veterinary Services
          </h2>
          <p className="font-inter text-lg text-gray-500 max-w-2xl mx-auto">
            From routine check-ups to complex procedures — we have the expertise,
            equipment, and compassion your pet deserves.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-hover rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white"
            >
              <div className="p-6" style={{ background: service.color }}>
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-sm"
                    style={{ background: "white" }}
                  >
                    {service.icon}
                  </div>
                  {service.urgent && (
                    <span className="font-inter font-600 text-xs bg-red-100 text-red-600 rounded-full px-2 py-1">
                      24/7
                    </span>
                  )}
                </div>
                <h3
                  className="font-dmsans font-700 text-xl mb-2"
                  style={{ color: service.urgent ? "#e11d48" : "#1E3A5F" }}
                >
                  {service.title}
                </h3>
                <p className="font-inter text-sm text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
              <div className="p-6 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 font-inter text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.accent }} />
                      {f}
                    </div>
                  ))}
                </div>
                <a
                  href="#appointment"
                  className="mt-5 w-full block text-center font-dmsans font-600 text-sm py-2.5 px-4 rounded-xl transition-all hover:opacity-90"
                  style={{ background: service.accent, color: "white" }}
                >
                  Schedule Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
