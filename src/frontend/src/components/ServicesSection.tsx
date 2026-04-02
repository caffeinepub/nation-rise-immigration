import { Award, Briefcase, Clock, Heart, UserCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Briefcase,
    title: "Work Permit",
    description:
      "Obtain a work permit in Canada with expert guidance on eligibility, applications, and employer compliance.",
  },
  {
    icon: UserCheck,
    title: "Self-Employed",
    description:
      "Immigrate to Canada and settle permanently as a self-employed person under this specialized program.",
  },
  {
    icon: Zap,
    title: "Express Entry",
    description:
      "Get Canadian Permanent Resident status quickly. We assist in creating your profile and improving your CRS score.",
  },
  {
    icon: Clock,
    title: "Extension of Status",
    description:
      "Apply for an extension of your temporary status. Must apply at least 30 days before current status expires.",
  },
  {
    icon: Heart,
    title: "Family Sponsorship",
    description:
      "Bring your loved ones to Canada with ease. We guide you through every step of the family sponsorship process.",
  },
  {
    icon: Award,
    title: "Citizenship Application",
    description:
      "After living in Canada for 1,095 days (3 years) in the last 5 years, apply to become a Canadian citizen.",
  },
];

function handleLearnMore() {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 md:py-24 bg-white"
      data-ocid="services.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive immigration solutions tailored to your unique needs
            and goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="service-card group"
                data-ocid={`services.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                  style={{ backgroundColor: "oklch(0.22 0.055 240)" }}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3
                  className="text-lg font-semibold mb-3"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 mb-4">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={handleLearnMore}
                  className="text-sm font-semibold inline-flex items-center gap-1 transition-colors"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                  data-ocid={`services.link.${i + 1}`}
                >
                  Learn More →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
