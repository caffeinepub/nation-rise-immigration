import { Medal, Star, Trophy } from "lucide-react";
import { motion } from "motion/react";

const awards = [
  {
    icon: Trophy,
    title: "Best Immigration Consultant",
    description:
      "Surrey, BC — Consistently chosen as Top Choice for Immigration Consultants in Surrey, BC, Canada for the last 10+ years.",
  },
  {
    icon: Star,
    title: "Top 10 Immigration Companies",
    description:
      "Now for the 3rd Year, amongst the most Trusted & Top 10 Immigration Companies in BC & Canada.",
  },
  {
    icon: Medal,
    title: "Top 10 Highest Rated",
    description:
      "Consistently ranked amongst the Top 10 Highest Rated Immigration Consultants in BC, Canada.",
  },
];

export default function AwardsSection() {
  return (
    <section
      className="py-20 md:py-24"
      style={{ backgroundColor: "oklch(0.96 0.005 240)" }}
      data-ocid="awards.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Awards &amp; Honors</h2>
          <p className="section-subtitle">
            Recognized as one of Canada's most trusted and reputable immigration
            consulting firms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {awards.map((award, i) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-7 text-center"
                style={{
                  boxShadow: "0 2px 16px 0 rgba(11,31,51,0.07)",
                  border: "1px solid oklch(0.90 0.01 240)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "oklch(0.65 0.14 62 / 0.12)" }}
                >
                  <Icon size={26} style={{ color: "oklch(0.65 0.14 62)" }} />
                </div>
                <h3
                  className="font-bold text-base mb-2"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  {award.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {award.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
