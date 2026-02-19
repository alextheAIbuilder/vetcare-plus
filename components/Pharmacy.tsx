"use client";
import { motion } from "framer-motion";

const products = [
  { icon: "💊", name: "Prescription Medications", desc: "All your vet-prescribed meds in one place" },
  { icon: "🐛", name: "Flea & Tick Prevention", desc: "Monthly preventives for dogs and cats" },
  { icon: "🦠", name: "Heartworm Prevention", desc: "Year-round protection, vet-recommended" },
  { icon: "🧴", name: "Skin & Coat Supplements", desc: "Omega-3s, medicated shampoos & more" },
  { icon: "🦴", name: "Joint & Mobility Support", desc: "Glucosamine, chondroitin, CBD options" },
  { icon: "🍬", name: "Dental Chews & Treats", desc: "VOHC-approved dental health products" },
];

export default function Pharmacy() {
  return (
    <section id="pharmacy" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block font-inter font-600 text-sm rounded-full px-4 py-1.5 mb-6"
              style={{ background: "#f0fdfa", color: "#0D9488" }}
            >
              💊 Online Pharmacy
            </span>
            <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
              Medications Delivered{" "}
              <span style={{ color: "#0D9488" }}>to Your Door</span>
            </h2>
            <p className="font-inter text-lg text-gray-600 mb-6 leading-relaxed">
              Our VIPPS-accredited online pharmacy makes refilling prescriptions
              and ordering preventives effortless. Vet-approved, same-day
              processing, shipped directly to your home.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "✅ VIPPS-accredited, fully licensed pharmacy",
                "📦 Free shipping on orders over $49",
                "🔄 Auto-refill reminders so you never run out",
                "💬 Pharmacist available for questions",
                "🔒 100% authentic medications, no counterfeits",
              ].map((item) => (
                <p key={item} className="font-inter text-base text-gray-600">
                  {item}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href="#"
                className="btn-teal"
                whileHover={{ scale: 1.04 }}
              >
                Visit Online Pharmacy →
              </motion.a>
              <motion.a
                href="#appointment"
                className="btn-navy"
                whileHover={{ scale: 1.04 }}
              >
                Request Refill
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {products.map((product, i) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-hover bg-white rounded-2xl p-5 shadow-md border border-gray-100 text-center"
                >
                  <div className="text-4xl mb-3">{product.icon}</div>
                  <h4 className="font-dmsans font-700 text-sm mb-1" style={{ color: "#1E3A5F" }}>
                    {product.name}
                  </h4>
                  <p className="font-inter text-xs text-gray-500">{product.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-4 rounded-2xl p-5 border-2 border-dashed flex items-center gap-4"
              style={{ borderColor: "#0D9488" }}
            >
              <span className="text-4xl">📦</span>
              <div>
                <p className="font-dmsans font-700 text-base" style={{ color: "#1E3A5F" }}>
                  Free shipping over $49
                </p>
                <p className="font-inter text-sm text-gray-500">
                  Usually arrives in 2–3 business days
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
