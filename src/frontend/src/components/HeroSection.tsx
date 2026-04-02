import { ArrowRight, Phone } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { number: "8+", label: "Years of Expertise" },
  { number: "1,500+", label: "Google Reviews" },
  { number: "5,000+", label: "Successful Approvals" },
  { number: "9K+", label: "Social Media Followers" },
];

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.17 0.05 240) 0%, oklch(0.22 0.055 240) 40%, oklch(0.28 0.07 230) 100%)",
      }}
    >
      {/* Background pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main hero content */}
      <div className="flex-1 flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-1.5 rounded-full"
                style={{
                  backgroundColor: "oklch(0.65 0.14 62 / 0.2)",
                  color: "oklch(0.65 0.14 62)",
                  border: "1px solid oklch(0.65 0.14 62 / 0.4)",
                }}
              >
                Trusted Since 2015
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mt-2 mb-6">
                Unlocking{" "}
                <span style={{ color: "oklch(0.65 0.14 62)" }}>
                  Immigration
                </span>{" "}
                Success —{" "}
                <span style={{ color: "oklch(0.65 0.14 62)" }}>
                  Your Doorway
                </span>{" "}
                to Canada
              </h1>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-xl">
                Nation Rise Immigration Services helps individuals, families,
                and businesses navigate Canada&apos;s immigration process with
                clarity, confidence, and proven expertise.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo("#services")}
                  className="btn-gold flex items-center gap-2 text-white px-7 py-3.5"
                  data-ocid="hero.primary_button"
                >
                  Our Services
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="btn-gold-outline-white flex items-center gap-2 px-7 py-3.5"
                  data-ocid="hero.secondary_button"
                >
                  <Phone size={16} />
                  Contact Us
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div
        className="w-full border-t border-white/10"
        style={{ backgroundColor: "oklch(0.17 0.05 240)" }}
        data-ocid="hero.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-white/10 md:divide-x md:divide-white/20">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center justify-center py-6 px-4 text-center"
              >
                <span
                  className="text-3xl md:text-4xl font-bold"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                >
                  {stat.number}
                </span>
                <span className="text-white/70 text-sm mt-1 font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
