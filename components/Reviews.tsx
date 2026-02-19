"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Amanda Torres",
    emoji: "👩",
    pet: "🐱 Oliver (7yr Persian)",
    rating: 5,
    text: "Dr. Mitchell caught early-stage kidney disease in Oliver during what I thought was a routine visit. She explained everything clearly, set up a management plan, and 18 months later Oliver is doing wonderfully. I cannot recommend VetCare Plus highly enough.",
    platform: "Google",
    date: "1 week ago",
  },
  {
    name: "Kevin Park",
    emoji: "👨‍🦱",
    pet: "🐕 Rocky (4yr German Shepherd)",
    rating: 5,
    text: "Dr. Chen performed ACL surgery on Rocky and the outcome was beyond what we hoped. He walked us through the entire process, the facility is spotless, and Rocky's recovery has been remarkably fast. Truly world-class care.",
    platform: "Yelp",
    date: "3 weeks ago",
  },
  {
    name: "Claire Nguyen",
    emoji: "👩‍🦰",
    pet: "🦜 Mango (3yr Macaw)",
    rating: 5,
    text: "Finding a vet who truly understands parrots is nearly impossible. Dr. Williams is exceptional — knowledgeable, gentle with Mango, and always reachable. The exotic medicine services here are unmatched.",
    platform: "Facebook",
    date: "2 weeks ago",
  },
  {
    name: "Robert Kim",
    emoji: "👨",
    pet: "🐶 Daisy (10yr Shih Tzu)",
    rating: 5,
    text: "Dr. Patel did a full dental cleaning on Daisy and the transformation was incredible. Her breath, energy, and appetite all improved within days. I wish I'd brought her in sooner. Worth every cent.",
    platform: "Google",
    date: "1 month ago",
  },
  {
    name: "Maria Santos",
    emoji: "👩‍🦲",
    pet: "🐈 Luna (2yr Tabby)",
    rating: 5,
    text: "I rushed Luna in at 11pm for a urinary blockage — the emergency team was calm, professional, and saved her life. The vet called me with updates every 2 hours throughout the night. Incredible dedication.",
    platform: "Google",
    date: "2 months ago",
  },
  {
    name: "Tom Bradley",
    emoji: "👴",
    pet: "🐕‍🦺 Buddy (8yr Beagle)",
    rating: 5,
    text: "The online pharmacy alone is worth it — I get Buddy's heartworm meds auto-shipped and they're always 15% cheaper than the big pet stores. The whole team is professional, caring, and efficient.",
    platform: "Yelp",
    date: "3 days ago",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 gradient-section">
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
            ⭐ Patient Reviews
          </span>
          <h2 className="font-dmsans font-700 text-4xl lg:text-5xl mb-4" style={{ color: "#1E3A5F" }}>
            Stories from Our Patients
          </h2>

          {/* Rating bar */}
          <div className="inline-flex items-center gap-5 bg-white rounded-2xl px-8 py-4 shadow-md">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-yellow-400">⭐</span>
              ))}
            </div>
            <div className="text-left">
              <p className="font-dmsans font-700 text-3xl" style={{ color: "#1E3A5F" }}>4.9/5</p>
              <p className="font-inter text-sm text-gray-500">1,247 verified reviews</p>
            </div>
            <div className="border-l border-gray-200 pl-5 text-left">
              <p className="font-dmsans font-700 text-lg" style={{ color: "#0D9488" }}>Top Rated</p>
              <p className="font-inter text-sm text-gray-500">Vet Clinic in the Area</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{review.emoji}</div>
                <div>
                  <p className="font-dmsans font-700 text-base" style={{ color: "#1E3A5F" }}>
                    {review.name}
                  </p>
                  <p className="font-inter text-sm text-gray-500">{review.pet}</p>
                </div>
              </div>

              <div className="flex gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-yellow-400 text-base">⭐</span>
                ))}
              </div>

              <p className="font-inter text-sm text-gray-600 leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <span
                  className="font-inter font-600 text-xs rounded-full px-2 py-1"
                  style={{ background: "#f0fdfa", color: "#0D9488" }}
                >
                  {review.platform}
                </span>
                <span className="font-inter text-xs text-gray-400">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
