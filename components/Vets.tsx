"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const vets = [
  {
    name: "Dr. Sarah Mitchell",
    title: "DVM, DACVIM",
    role: "Medical Director",
    emoji: "👩‍⚕️",
    specialty: "Internal Medicine & Oncology",
    education: "Cornell University CVM, 2008",
    exp: "16 years",
    bio: "Dr. Mitchell founded VetCare Plus with a vision of combining clinical excellence with genuine compassion. Board-certified in internal medicine, she specializes in complex diagnostic cases and oncology.",
    conditions: ["Endocrine disorders", "Liver disease", "Cancer treatment"],
    color: "#f0fdfa",
    accent: "#0D9488",
  },
  {
    name: "Dr. James Chen",
    title: "DVM, DACVS",
    role: "Chief Surgeon",
    emoji: "👨‍⚕️",
    specialty: "Orthopedic & Soft Tissue Surgery",
    education: "UC Davis School of Vet Med, 2010",
    exp: "14 years",
    bio: "Internationally trained orthopedic surgeon. Dr. Chen has performed over 3,000 successful surgeries and pioneered minimally invasive techniques at VetCare Plus.",
    conditions: ["ACL/CCL repair", "Fracture fixation", "Tumor removal"],
    color: "#eff6ff",
    accent: "#1E3A5F",
  },
  {
    name: "Dr. Priya Patel",
    title: "DVM, DAVDC",
    role: "Dental Specialist",
    emoji: "👩‍⚕️",
    specialty: "Veterinary Dentistry & Oral Surgery",
    education: "University of Florida CVM, 2013",
    exp: "11 years",
    bio: "One of fewer than 400 board-certified veterinary dentists in the US. Dr. Patel's dedication to dental health has transformed the quality of life for hundreds of pets.",
    conditions: ["Periodontal disease", "Oral tumors", "Malocclusion"],
    color: "#fdf4ff",
    accent: "#7c3aed",
  },
  {
    name: "Dr. Marcus Williams",
    title: "DVM, CertAqV",
    role: "Exotic Animal Specialist",
    emoji: "👨‍⚕️",
    specialty: "Exotic & Avian Medicine",
    education: "Tufts University CVM, 2015",
    exp: "9 years",
    bio: "Passionate advocate for exotic pets, Dr. Williams provides specialized care for birds, reptiles, rabbits, ferrets, and other non-traditional pets with the same standard as companion animals.",
    conditions: ["Avian diseases", "Reptile medicine", "Small mammal care"],
    color: "#fffbeb",
    accent: "#d97706",
  },
];

export default function Vets() {
  const [active, setActive] = useState(0);
  const vet = vets[active];

  return (
    <section id="vets" className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block font-inter font-600 text-sm rounded-full px-4 py-1.5 mb-4"
            style={{ background: "#f0fdfa", color: "#0D9488" }}
          >
            👩‍⚕️ Our Team
          </span>
          <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
            Meet Our Expert DVMs
          </h2>
          <p className="font-inter text-lg text-gray-500 max-w-xl mx-auto">
            Board-certified veterinarians with decades of combined experience and a
            shared passion for animal welfare.
          </p>
        </motion.div>

        {/* Vet tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {vets.map((v, i) => (
            <button
              key={v.name}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-dmsans font-600 text-sm transition-all ${
                active === i
                  ? "shadow-lg text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-teal-300"
              }`}
              style={active === i ? { background: v.accent } : {}}
            >
              <span className="text-xl">{v.emoji}</span>
              <span className="hidden sm:inline">{v.name.split(" ")[1]}</span>
              <span className="sm:hidden">{v.name.split(" ").slice(-1)[0]}</span>
            </button>
          ))}
        </div>

        {/* Active vet card */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 max-w-4xl mx-auto"
        >
          <div
            className="p-8 md:p-10"
            style={{ background: vet.color }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="text-center flex-shrink-0">
                <div className="text-8xl mb-3">{vet.emoji}</div>
                <span
                  className="inline-block font-inter font-700 text-xs rounded-full px-3 py-1"
                  style={{ background: vet.accent, color: "white" }}
                >
                  {vet.title}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-dmsans font-700 text-3xl" style={{ color: "#1E3A5F" }}>
                      {vet.name}
                    </h3>
                    <p className="font-inter font-500 text-base mt-1" style={{ color: vet.accent }}>
                      {vet.role} · {vet.specialty}
                    </p>
                  </div>
                </div>

                <p className="font-inter text-base text-gray-600 leading-relaxed mb-6">
                  {vet.bio}
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white/60 rounded-xl p-3">
                    <p className="font-inter text-xs text-gray-500 mb-1">Education</p>
                    <p className="font-dmsans font-600 text-sm" style={{ color: "#1E3A5F" }}>{vet.education}</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3">
                    <p className="font-inter text-xs text-gray-500 mb-1">Experience</p>
                    <p className="font-dmsans font-600 text-sm" style={{ color: "#1E3A5F" }}>{vet.exp} in practice</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3">
                    <p className="font-inter text-xs text-gray-500 mb-1">Specializes in</p>
                    {vet.conditions.map((c) => (
                      <p key={c} className="font-inter text-xs text-gray-600">• {c}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 flex justify-center">
            <a href="#appointment" className="btn-teal">
              Book with {vet.name.split(" ")[1]}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
