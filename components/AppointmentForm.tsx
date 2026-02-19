"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const serviceTypes = [
  { value: "wellness", label: "🩺 Wellness Exam" },
  { value: "illness", label: "🤒 Sick Visit" },
  { value: "surgery", label: "🔬 Surgery Consultation" },
  { value: "dental", label: "🦷 Dental Exam/Cleaning" },
  { value: "emergency", label: "🚨 Emergency" },
  { value: "exotic", label: "🦎 Exotic Pet Visit" },
  { value: "vaccine", label: "💉 Vaccinations" },
  { value: "followup", label: "📋 Follow-Up Visit" },
];

const vets = [
  "Dr. Sarah Mitchell — Internal Medicine",
  "Dr. James Chen — Surgery",
  "Dr. Priya Patel — Dentistry",
  "Dr. Marcus Williams — Exotic Pets",
  "No Preference",
];

const petTypes = ["Dog", "Cat", "Bird", "Rabbit", "Reptile", "Small Mammal", "Other"];

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    ownerName: "",
    email: "",
    phone: "",
    petName: "",
    petType: "",
    breed: "",
    age: "",
    service: "",
    vet: "",
    date: "",
    time: "",
    newPatient: "",
    insurance: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full font-inter text-sm bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all";
  const labelClass = "block font-dmsans font-600 text-sm mb-1.5";

  if (submitted) {
    return (
      <section id="appointment" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <div className="text-8xl mb-6">✅</div>
            <h2
              className="font-dmsans font-700 text-4xl mb-4"
              style={{ color: "#1E3A5F" }}
            >
              Appointment Requested!
            </h2>
            <p className="font-inter text-xl text-gray-600 mb-6">
              Thank you, <strong>{form.ownerName || "valued client"}</strong>! We&apos;ve received your
              request for <strong>{form.petName || "your pet"}</strong>. Our team will confirm
              your appointment within 1 business hour.
            </p>
            <div
              className="rounded-2xl p-6 mb-8 text-left"
              style={{ background: "#f0fdfa" }}
            >
              <p
                className="font-dmsans font-700 text-base mb-3"
                style={{ color: "#1E3A5F" }}
              >
                What happens next:
              </p>
              {[
                "📧 Confirmation email sent to " + (form.email || "your inbox"),
                "📞 Our team calls to finalize your slot",
                "📋 Digital intake forms sent 24hrs before",
                form.newPatient === "yes" ? "🎁 Your new patient welcome package awaits!" : "📅 See you soon!",
              ].map((step) => (
                <p key={step} className="font-inter text-sm text-gray-600 mb-2">
                  {step}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => setSubmitted(false)}
                className="btn-navy"
              >
                Book Another Appointment
              </button>
              <a href="#" className="btn-teal">
                Visit Online Portal
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block font-inter font-600 text-sm rounded-full px-4 py-1.5 mb-4"
            style={{ background: "#0D9488", color: "white" }}
          >
            📅 Book an Appointment
          </span>
          <h2
            className="font-dmsans font-700 text-4xl lg:text-5xl mb-4"
            style={{ color: "#1E3A5F" }}
          >
            Schedule Your Visit
          </h2>
          <p className="font-inter text-lg text-gray-500">
            Online scheduling available 24/7. New patients welcome!
          </p>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Header bar */}
          <div className="p-6 md:p-8" style={{ background: "#1E3A5F" }}>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-400" />
                <span className="font-inter text-white text-sm">Takes 3 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-400" />
                <span className="font-inter text-white text-sm">Confirmation within 1 hour</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-400" />
                <span className="font-inter text-white text-sm">New patients: free exam included</span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {/* Owner info */}
            <div>
              <h3
                className="font-dmsans font-700 text-xl mb-5 pb-3 border-b border-gray-100"
                style={{ color: "#1E3A5F" }}
              >
                👤 Your Information
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Full Name *
                  </label>
                  <input
                    name="ownerName"
                    value={form.ownerName}
                    onChange={handleChange}
                    required
                    placeholder="Jane Smith"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Email *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@email.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Phone *
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="(555) 123-4567"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Pet info */}
            <div>
              <h3
                className="font-dmsans font-700 text-xl mb-5 pb-3 border-b border-gray-100"
                style={{ color: "#1E3A5F" }}
              >
                🐾 Pet Information
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Pet Name *
                  </label>
                  <input
                    name="petName"
                    value={form.petName}
                    onChange={handleChange}
                    required
                    placeholder="Buddy"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Pet Type *
                  </label>
                  <select
                    name="petType"
                    value={form.petType}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select type...</option>
                    {petTypes.map((t) => (
                      <option key={t} value={t.toLowerCase()}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Breed
                  </label>
                  <input
                    name="breed"
                    value={form.breed}
                    onChange={handleChange}
                    placeholder="Golden Retriever"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Age
                  </label>
                  <input
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    placeholder="3 years"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Service type */}
            <div>
              <h3
                className="font-dmsans font-700 text-xl mb-5 pb-3 border-b border-gray-100"
                style={{ color: "#1E3A5F" }}
              >
                🩺 Visit Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Reason for Visit *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select service...</option>
                    {serviceTypes.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Preferred Veterinarian
                  </label>
                  <select
                    name="vet"
                    value={form.vet}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select vet...</option>
                    {vets.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Preferred Date
                  </label>
                  <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Preferred Time
                  </label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select time...</option>
                    {["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {/* Radio questions */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    New Patient?
                  </label>
                  <div className="flex gap-4 mt-1">
                    {["yes", "no"].map((v) => (
                      <label
                        key={v}
                        className="flex items-center gap-2 font-inter text-sm text-gray-600 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="newPatient"
                          value={v}
                          checked={form.newPatient === v}
                          onChange={handleChange}
                          className="accent-teal-600"
                        />
                        {v.charAt(0).toUpperCase() + v.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#1E3A5F" }}>
                    Pet Insurance?
                  </label>
                  <div className="flex gap-4 mt-1">
                    {["yes", "no"].map((v) => (
                      <label
                        key={v}
                        className="flex items-center gap-2 font-inter text-sm text-gray-600 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="insurance"
                          value={v}
                          checked={form.insurance === v}
                          onChange={handleChange}
                          className="accent-teal-600"
                        />
                        {v.charAt(0).toUpperCase() + v.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass} style={{ color: "#1E3A5F" }}>
                  Additional Notes or Concerns
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe symptoms, medications, allergies, or anything else we should know..."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
              <p className="font-inter text-sm text-gray-500">
                🔒 Your information is private and secure.
              </p>
              <motion.button
                type="submit"
                className="btn-teal text-base w-full sm:w-auto text-center"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Request Appointment →
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
