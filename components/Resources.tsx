"use client";
import { motion } from "framer-motion";

const articles = [
  {
    category: "Nutrition",
    icon: "🥗",
    title: "The Complete Guide to Pet Nutrition",
    desc: "Understanding macros, life-stage feeding, and how to choose the best food for your pet's specific needs.",
    readTime: "8 min read",
    color: "#f0fdfa",
  },
  {
    category: "Dental Health",
    icon: "🦷",
    title: "Why Dental Care Can Add Years to Your Pet's Life",
    desc: "80% of dogs have dental disease by age 3. Learn how regular care prevents systemic illness.",
    readTime: "5 min read",
    color: "#eff6ff",
  },
  {
    category: "Preventive Care",
    icon: "💉",
    title: "Vaccine Schedule for Dogs & Cats",
    desc: "Core and lifestyle vaccines explained — what your pet actually needs and when.",
    readTime: "6 min read",
    color: "#fdf4ff",
  },
  {
    category: "Senior Pets",
    icon: "👴",
    title: "Caring for Your Senior Pet",
    desc: "Recognizing early signs of aging, pain management, and mobility support for older companions.",
    readTime: "10 min read",
    color: "#fffbeb",
  },
  {
    category: "Emergency",
    icon: "🚨",
    title: "10 Pet Emergencies That Can't Wait",
    desc: "Know the warning signs that require immediate veterinary attention — could save your pet's life.",
    readTime: "4 min read",
    color: "#fff1f2",
  },
  {
    category: "Exotic Pets",
    icon: "🦎",
    title: "First-Time Reptile Owner Guide",
    desc: "Habitat setup, feeding schedules, and common health issues for bearded dragons, geckos & more.",
    readTime: "12 min read",
    color: "#f0fdf4",
  },
];

const tools = [
  { icon: "⚖️", label: "Pet Weight Calculator", desc: "Find the ideal weight range for your breed" },
  { icon: "💊", label: "Medication Tracker", desc: "Log and remind for medications" },
  { icon: "📅", label: "Vaccine Scheduler", desc: "Track due dates for all vaccinations" },
  { icon: "🔍", label: "Symptom Checker", desc: "Triage your pet's symptoms" },
];

export default function Resources() {
  return (
    <section id="resources" className="py-24 bg-white">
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
            📚 Pet Health Resources
          </span>
          <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
            Your Pet Health Library
          </h2>
          <p className="font-inter text-lg text-gray-500 max-w-xl mx-auto">
            Evidence-based articles and tools written by our DVMs to help you make
            the best decisions for your pet.
          </p>
        </motion.div>

        {/* Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {articles.map((article, i) => (
            <motion.a
              key={article.title}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-hover rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white block"
            >
              <div className="p-5" style={{ background: article.color }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{article.icon}</span>
                  <span
                    className="font-inter font-600 text-xs rounded-full px-2 py-1"
                    style={{ background: "white", color: "#0D9488" }}
                  >
                    {article.category}
                  </span>
                </div>
                <h3 className="font-dmsans font-700 text-lg" style={{ color: "#1E3A5F" }}>
                  {article.title}
                </h3>
              </div>
              <div className="p-5">
                <p className="font-inter text-sm text-gray-600 leading-relaxed mb-3">{article.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-inter text-xs text-gray-400">{article.readTime}</span>
                  <span className="font-dmsans font-600 text-sm" style={{ color: "#0D9488" }}>
                    Read more →
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Tools section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl p-8 md:p-12"
          style={{ background: "linear-gradient(135deg, #1E3A5F, #0D9488)" }}
        >
          <div className="text-center mb-8">
            <h3 className="font-dmsans font-700 text-3xl text-white mb-2">
              🛠️ Free Pet Health Tools
            </h3>
            <p className="font-inter text-blue-200 text-base">
              Interactive tools to help you stay on top of your pet&apos;s health.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <motion.a
                key={tool.label}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 text-center transition-all group"
              >
                <div className="text-4xl mb-3">{tool.icon}</div>
                <p className="font-dmsans font-700 text-sm text-white mb-1">{tool.label}</p>
                <p className="font-inter text-xs text-blue-200">{tool.desc}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
