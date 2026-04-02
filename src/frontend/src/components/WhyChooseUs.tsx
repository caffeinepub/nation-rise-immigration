import { ShieldCheck, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: ShieldCheck,
    title: "Licensed Experts",
    description:
      "Our team consists of Regulated Canadian Immigration Consultants (RCICs) authorized by CICC, ensuring you receive certified, professional guidance at every step.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description:
      "With over 5,000 successful immigration approvals and 10+ years of experience, we have a consistent track record of helping clients achieve their Canadian dream.",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    description:
      "We put your needs first. From the initial consultation to final approval, we provide personalized strategies, transparent communication, and dedicated support.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="py-20 md:py-24"
      style={{ backgroundColor: "oklch(0.96 0.005 240)" }}
      data-ocid="about.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Why Choose Nation Rise Immigration?</h2>
          <p className="section-subtitle">
            We are aware that the immigration procedure might be challenging.
            Our goal is to make the immigration procedure as simple as possible.
            We have helped over 10,000 people and companies as one of
            Canada&apos;s most reputable immigration experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-8 text-center"
                style={{
                  boxShadow: "0 2px 16px 0 rgba(11,31,51,0.07)",
                  border: "1px solid oklch(0.90 0.01 240)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: "oklch(0.22 0.055 240 / 0.08)" }}
                >
                  <Icon size={28} style={{ color: "oklch(0.65 0.14 62)" }} />
                </div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-gold text-white px-8 py-3.5"
            data-ocid="about.primary_button"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
