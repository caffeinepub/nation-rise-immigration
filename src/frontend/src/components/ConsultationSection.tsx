import { Calendar, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const includes = [
  "Canadian Immigration Assessment",
  "Immigration Action Planning",
  "Requirement Analysis",
];

export default function ConsultationSection() {
  return (
    <section
      className="py-20 md:py-24 bg-white"
      data-ocid="consultation.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Book a Consultation</h2>
          <p className="section-subtitle">
            Start your immigration journey with a one-on-one session with our
            certified experts
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg bg-white rounded-2xl overflow-hidden"
            style={{
              boxShadow: "0 8px 48px 0 rgba(11,31,51,0.14)",
              border: "1px solid oklch(0.90 0.01 240)",
            }}
          >
            {/* Card header */}
            <div
              className="px-8 py-6 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.17 0.05 240), oklch(0.27 0.065 240))",
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Calendar size={22} style={{ color: "oklch(0.65 0.14 62)" }} />
                <h3 className="text-xl font-bold">Initial Consultation</h3>
              </div>
              <div className="flex items-baseline gap-2 mt-4">
                <span
                  className="text-4xl font-bold"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                >
                  $100
                </span>
                <span className="text-white/70 text-sm">/ 25 mins</span>
              </div>
            </div>

            {/* Card body */}
            <div className="px-8 py-7">
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Appropriate for people speaking to a consultant for the first
                time. Get a clear picture of your Canadian immigration options
                and the path forward.
              </p>
              <p
                className="text-sm font-semibold mb-3"
                style={{ color: "oklch(0.22 0.055 240)" }}
              >
                What&apos;s Included:
              </p>
              <ul className="space-y-2 mb-8">
                {includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle
                      size={16}
                      style={{ color: "oklch(0.65 0.14 62)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-gold w-full text-white justify-center py-3.5"
                data-ocid="consultation.primary_button"
              >
                Book a Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
