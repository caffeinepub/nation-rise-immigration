import { Loader2, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const FOCUS_COLOR = "oklch(0.65 0.14 62)";
const BLUR_COLOR = "oklch(0.88 0.01 240)";

function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
  e.target.style.borderColor = FOCUS_COLOR;
}
function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
  e.target.style.borderColor = BLUR_COLOR;
}

export default function FreeCallSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    setLoading(true);
    try {
      await actor.requestFreeCall(form.name, form.email, form.phone);
      toast.success("Request submitted! We'll call you back shortly.");
      setForm({ name: "", email: "", phone: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg text-sm outline-none transition-all";
  const inputStyle = {
    border: `1px solid ${BLUR_COLOR}`,
    backgroundColor: "oklch(0.98 0 0)",
  };

  return (
    <section
      id="free-call"
      className="py-20 md:py-24"
      style={{ backgroundColor: "oklch(0.96 0.005 240)" }}
      data-ocid="freecall.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ backgroundColor: "oklch(0.22 0.055 240)" }}
          >
            <Phone size={24} className="text-white" />
          </div>
          <h2 className="section-title">Request a Free Call</h2>
          <p className="section-subtitle">
            Leave your details and one of our certified immigration consultants
            will call you back.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="w-full max-w-xl bg-white rounded-2xl p-8"
            style={{
              boxShadow: "0 4px 32px 0 rgba(11,31,51,0.10)",
              border: "1px solid oklch(0.90 0.01 240)",
            }}
            data-ocid="freecall.modal"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="free-call-name"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Full Name
                </label>
                <input
                  id="free-call-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  data-ocid="freecall.input"
                />
              </div>
              <div>
                <label
                  htmlFor="free-call-email"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Email Address
                </label>
                <input
                  id="free-call-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  data-ocid="freecall.input"
                />
              </div>
              <div>
                <label
                  htmlFor="free-call-phone"
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "oklch(0.22 0.055 240)" }}
                >
                  Phone Number
                </label>
                <input
                  id="free-call-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (xxx) xxx-xxxx"
                  autoComplete="tel"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  data-ocid="freecall.input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full mt-6 text-white py-3.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              data-ocid="freecall.submit_button"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                "Request Free Call"
              )}
            </button>

            {loading && (
              <p
                className="text-center text-xs text-gray-400 mt-3"
                data-ocid="freecall.loading_state"
              >
                Submitting your request...
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
