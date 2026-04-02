import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Karmjit Chuhan",
    role: "Work Permit Client",
    initials: "KC",
    quote:
      "Nation Rise Immigration helped us get work permit approved for my sister in law. Service was fast and no false promises. We are very happy with their service.",
    rating: 5,
  },
  {
    name: "Harpreet Sandhu",
    role: "Express Entry Client",
    initials: "HS",
    quote:
      "I got my Express Entry PR approved in under 6 months thanks to the incredible team at Nation Rise. They guided me through every step and were always available to answer my questions. Highly recommend!",
    rating: 5,
  },
  {
    name: "Manpreet Gill",
    role: "Family Sponsorship Client",
    initials: "MG",
    quote:
      "We used Nation Rise to sponsor my parents&apos; immigration to Canada. The process was smooth and transparent. They explained everything clearly and kept us updated throughout. Excellent service!",
    rating: 5,
  },
];

const STAR_KEYS = ["star-1", "star-2", "star-3", "star-4", "star-5"];

export default function TestimonialsSection() {
  return (
    <section
      className="py-20 md:py-24 bg-white"
      data-ocid="testimonials.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Real stories from real people who achieved their Canadian
            immigration goals with our help
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white rounded-xl p-7"
              style={{
                boxShadow: "0 2px 16px 0 rgba(11,31,51,0.08)",
                border: "1px solid oklch(0.90 0.01 240)",
              }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {STAR_KEYS.slice(0, testimonial.rating).map((key) => (
                  <Star
                    key={key}
                    size={16}
                    fill="oklch(0.65 0.14 62)"
                    style={{ color: "oklch(0.65 0.14 62)" }}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.22 0.055 240)" }}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "oklch(0.22 0.055 240)" }}
                  >
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
