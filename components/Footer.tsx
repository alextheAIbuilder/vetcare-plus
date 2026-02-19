"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{ background: "#1E3A5F" }} className="text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "#0D9488" }}>
                🏥
              </div>
              <div>
                <span className="font-dmsans font-700 text-xl text-white">VetCare</span>
                <span className="font-dmsans font-700 text-xl" style={{ color: "#2dd4bf" }}> Plus</span>
              </div>
            </div>
            <p className="font-inter text-sm text-blue-200 mb-5 leading-relaxed">
              Compassionate, expert veterinary care for every member of your family.
              Serving the community since 2009.
            </p>

            {/* Emergency box */}
            <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-3 mb-4">
              <p className="font-dmsans font-700 text-sm text-white mb-0.5">🚨 24/7 Emergency</p>
              <p className="font-inter text-xs text-red-200">(555) VET-PLUS</p>
            </div>

            <div className="flex gap-3">
              {["📘", "📷", "🐦", "▶️"].map((icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-base transition-colors hover:opacity-80"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                  whileHover={{ scale: 1.1 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-dmsans font-700 text-lg mb-4 text-white">Services</h4>
            <ul className="space-y-2">
              {["Wellness & Prevention", "Surgery & Procedures", "Dental Care", "Emergency Care", "Exotic Pet Medicine", "Diagnostics & Imaging", "Online Pharmacy"].map((s) => (
                <li key={s}>
                  <a href="#services" className="font-inter text-sm text-blue-200 hover:text-teal-300 transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-dmsans font-700 text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Meet Our Vets", href: "#vets" },
                { label: "Pet Health Library", href: "#resources" },
                { label: "New Patient Special", href: "#new-patient" },
                { label: "Online Pharmacy", href: "#pharmacy" },
                { label: "Patient Reviews", href: "#reviews" },
                { label: "Book Appointment", href: "#appointment" },
                { label: "Patient Portal", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-inter text-sm text-blue-200 hover:text-teal-300 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-dmsans font-700 text-lg mb-4 text-white">Contact & Hours</h4>
            <ul className="space-y-3 mb-5">
              {[
                { icon: "📍", text: "456 Healing Way\nPet Town, CA 90211" },
                { icon: "📞", text: "(555) VET-PLUS\n(555) 838-7587" },
                { icon: "📧", text: "care@vetcareplus.com" },
              ].map((c, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{c.icon}</span>
                  <span className="font-inter text-sm text-blue-200 whitespace-pre-line">{c.text}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-1.5 text-sm">
              {[
                { day: "Mon–Fri", hrs: "8:00 AM – 6:00 PM" },
                { day: "Saturday", hrs: "9:00 AM – 4:00 PM" },
                { day: "Sunday", hrs: "Emergencies Only" },
                { day: "Emergency", hrs: "24/7 Available" },
              ].map((h) => (
                <div key={h.day} className="flex justify-between">
                  <span className="font-dmsans font-600 text-blue-200">{h.day}</span>
                  <span className="font-inter text-blue-300">{h.hrs}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accreditations */}
        <div className="border-t border-white/10 pt-8 mb-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { icon: "🏆", text: "AAHA Accredited" },
              { icon: "⭐", text: "AVMA Member" },
              { icon: "🛡️", text: "Fear Free Certified" },
              { icon: "🏥", text: "VIPPS Pharmacy" },
              { icon: "🌿", text: "Green Practice" },
            ].map((cert) => (
              <div key={cert.text} className="flex items-center gap-2">
                <span className="text-xl">{cert.icon}</span>
                <span className="font-inter text-sm text-blue-200">{cert.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-sm text-blue-300">
            © 2024 VetCare Plus. All rights reserved. Compassionate care, always.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((l) => (
              <a key={l} href="#" className="font-inter text-sm text-blue-300 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
