"use client";
import { motion } from "framer-motion";

const perks = [
  { icon: "🎁", title: "Free Comprehensive Exam", desc: "Your pet's first wellness exam is completely on us — no strings attached." },
  { icon: "💰", title: "50% Off First Dental Cleaning", desc: "New patients receive half off their first professional dental cleaning." },
  { icon: "📱", title: "Free Pet Health App Access", desc: "Complimentary 1-year premium subscription to track vaccines, meds, and appointments." },
  { icon: "🔬", title: "Free Fecal Test", desc: "Basic intestinal parasite screening included in your welcome package." },
];

const steps = [
  { n: 1, title: "Call or Book Online", desc: "Schedule your new patient appointment in under 2 minutes." },
  { n: 2, title: "Fill Out Intake Form", desc: "We'll send a digital form — complete it at home, no waiting room paperwork." },
  { n: 3, title: "Meet Your Vet", desc: "Enjoy a relaxed, unhurried first visit with your dedicated DVM." },
  { n: 4, title: "Get Your Welcome Package", desc: "Leave with your free gifts and a personalized wellness plan." },
];

export default function NewPatient() {
  return (
    <section id="new-patient" className="py-24" style={{ background: "linear-gradient(135deg, #f0fdfa, #eff6ff)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block font-inter font-600 text-sm rounded-full px-4 py-1.5 mb-6"
              style={{ background: "#0D9488", color: "white" }}
            >
              🎉 New Patient Special
            </span>
            <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
              Welcome to the{" "}
              <span style={{ color: "#0D9488" }}>VetCare Plus</span> Family
            </h2>
            <p className="font-inter text-lg text-gray-600 mb-8 leading-relaxed">
              We want to make your first visit memorable — so we&apos;ve loaded your new
              patient welcome package with genuine value. Because healthy pets
              start with a great first vet experience.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {perks.map((perk, i) => (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl mb-3">{perk.icon}</div>
                  <h4 className="font-dmsans font-700 text-base mb-1" style={{ color: "#1E3A5F" }}>
                    {perk.title}
                  </h4>
                  <p className="font-inter text-sm text-gray-500 leading-relaxed">{perk.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#appointment"
              className="btn-teal inline-block text-base"
              whileHover={{ scale: 1.04 }}
            >
              Claim Your Welcome Package →
            </motion.a>
          </motion.div>

          {/* Right — Steps */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="rounded-3xl p-8 md:p-10 shadow-xl"
              style={{ background: "#1E3A5F" }}
            >
              <h3 className="font-dmsans font-700 text-2xl text-white mb-8 text-center">
                How It Works
              </h3>

              <div className="space-y-6">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-5"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-dmsans font-700 text-lg flex-shrink-0"
                      style={{ background: "#0D9488", color: "white" }}
                    >
                      {step.n}
                    </div>
                    <div>
                      <p className="font-dmsans font-700 text-lg text-white mb-1">{step.title}</p>
                      <p className="font-inter text-sm text-blue-200 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 bg-teal-600/20 border border-teal-500/30 rounded-2xl p-5 text-center">
                <p className="font-dmsans font-700 text-white mb-1">📞 Ready to Start?</p>
                <p className="font-inter text-2xl font-700 text-teal-300">(555) VET-PLUS</p>
                <p className="font-inter text-blue-200 text-sm mt-1">Mon–Fri 8AM–6PM · Sat 9AM–4PM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
