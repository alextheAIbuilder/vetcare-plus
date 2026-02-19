"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "15+", label: "Years of Care" },
  { value: "12K+", label: "Patients Served" },
  { value: "4", label: "Expert DVMs" },
  { value: "24/7", label: "Emergency Line" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen gradient-hero med-pattern flex items-center overflow-hidden">
      {/* Decorative circles */}
      <div
        className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-10"
        style={{ background: "#0D9488" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-10"
        style={{ background: "#0D9488" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 border border-teal-400/40 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="font-inter text-sm font-500 text-teal-200">
              Now Accepting New Patients
            </span>
          </motion.div>

          <h1 className="font-dmsans font-700 text-5xl lg:text-6xl xl:text-7xl leading-tight text-white mb-6">
            Compassionate Care{" "}
            <span className="block">for Your Furry</span>
            <span style={{ color: "#2dd4bf" }}>Family.</span>
          </h1>

          <p className="font-inter text-lg text-blue-100 mb-8 max-w-lg leading-relaxed">
            At VetCare Plus, we treat every patient like family. From routine
            wellness visits to complex surgery — trust your pet&apos;s health to
            board-certified veterinarians who genuinely care.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a
              href="#appointment"
              className="btn-teal text-base"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Book an Appointment
            </motion.a>
            <motion.a
              href="#services"
              className="btn-outline text-base"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Our Services →
            </motion.a>
          </div>

          {/* Emergency strip */}
          <div className="bg-red-500/20 border border-red-400/40 rounded-xl p-4 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-400 animate-pulse flex-shrink-0" />
            <div>
              <p className="font-dmsans font-600 text-white text-sm">
                24/7 Emergency Care Available
              </p>
              <p className="font-inter text-red-200 text-xs mt-0.5">
                Call (555) VET-PLUS immediately for emergencies
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right content — Vet card visual */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Vet with pet illustration */}
              <div className="text-center mb-6">
                <div className="flex justify-center gap-4 mb-4">
                  <motion.div
                    className="text-7xl"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    👩‍⚕️
                  </motion.div>
                  <motion.div
                    className="text-7xl"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  >
                    🐶
                  </motion.div>
                </div>
                <p className="font-dmsans font-600 text-white text-lg">
                  Dr. Sarah with Luna 🐾
                </p>
                <p className="font-inter text-blue-200 text-sm">Post-Wellness Visit</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                    className="bg-white/10 rounded-2xl p-4 text-center"
                  >
                    <p className="font-dmsans font-700 text-2xl text-teal-300">
                      {stat.value}
                    </p>
                    <p className="font-inter text-xs text-blue-200 mt-1">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Trust bar */}
              <div className="mt-4 bg-teal-600/30 rounded-2xl p-4 flex items-center gap-3">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="font-dmsans font-600 text-white text-sm">
                    4.9/5 — Rated #1 Vet Clinic
                  </p>
                  <p className="font-inter text-blue-200 text-xs">
                    Over 1,200 verified reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Floating appointment card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl border border-gray-100"
              animate={{ rotate: [-1, 1, -1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="font-dmsans font-600 text-sm" style={{ color: "#1E3A5F" }}>
                ✅ Next Available
              </p>
              <p className="font-inter font-500 text-xs" style={{ color: "#0D9488" }}>
                Tomorrow 10:30 AM
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
