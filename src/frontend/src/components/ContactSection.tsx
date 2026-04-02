import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "#225 - 8028 128 Street, Surrey, BC V3W 4E9",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@nationriseimmigration.com",
    href: "mailto:info@nationriseimmigration.com",
  },
  {
    icon: Phone,
    label: "Office",
    value: "778-536-4380",
    href: "tel:7785364380",
  },
  {
    icon: Clock,
    label: "Hours",
    value:
      "Mon \u2013 Fri: 9:00am \u2013 5:30pm\nSaturday \u2013 Sunday: Closed",
  },
];

const FOCUS_COLOR = "oklch(0.65 0.14 62)";
const BLUR_COLOR = "oklch(0.88 0.01 240)";

function handleInputFocus(
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  e.target.style.borderColor = FOCUS_COLOR;
}
function handleInputBlur(
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  e.target.style.borderColor = BLUR_COLOR;
}

export default function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.submitContact(
        form.name,
        form.email,
        form.phone,
        form.message,
      );
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-lg text-sm outline-none transition-all";
  const inputStyle = {
    border: `1px solid ${BLUR_COLOR}`,
    backgroundColor: "oklch(0.98 0 0)",
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-white"
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have questions? Our team is here to help you take the first step
            toward your Canadian immigration journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8"
            style={{
              boxShadow: "0 4px 32px 0 rgba(11,31,51,0.09)",
              border: "1px solid oklch(0.90 0.01 240)",
            }}
            data-ocid="contact.modal"
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{ color: "oklch(0.22 0.055 240)" }}
            >
              Send Us a Message
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  className={inputBase}
                  style={inputStyle}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  className={inputBase}
                  style={inputStyle}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (xxx) xxx-xxxx"
                  autoComplete="tel"
                  className={inputBase}
                  style={inputStyle}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your immigration needs..."
                  rows={4}
                  className={`${inputBase} resize-none`}
                  style={inputStyle}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  data-ocid="contact.textarea"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full mt-6 text-white py-3.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              data-ocid="contact.submit_button"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>

            {loading && (
              <p
                className="text-center text-xs text-gray-400 mt-3"
                data-ocid="contact.loading_state"
              >
                Sending your message...
              </p>
            )}
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.17 0.05 240), oklch(0.27 0.065 240))",
              }}
            >
              <h3 className="text-xl font-bold text-white mb-6">
                Nation Rise Immigration Services Ltd.
              </h3>
              <div className="space-y-5">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.label} className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: "oklch(0.65 0.14 62 / 0.2)" }}
                      >
                        <Icon
                          size={18}
                          style={{ color: "oklch(0.65 0.14 62)" }}
                        />
                      </div>
                      <div>
                        <p className="text-white/50 text-xs font-medium uppercase tracking-wide mb-0.5">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-white/90 text-sm hover:text-white transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white/90 text-sm whitespace-pre-line">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden h-52 flex items-center justify-center"
              style={{
                backgroundColor: "oklch(0.96 0.005 240)",
                border: "1px solid oklch(0.90 0.01 240)",
              }}
            >
              <div className="text-center">
                <MapPin
                  size={32}
                  className="mx-auto mb-2"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
                <p className="text-sm text-gray-500 font-medium">
                  #225 - 8028 128 Street
                </p>
                <p className="text-xs text-gray-400">Surrey, BC V3W 4E9</p>
                <a
                  href="https://maps.google.com/?q=8028+128+Street+Surrey+BC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-xs font-semibold"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
