import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

const services = [
  "Work Permit",
  "Self-Employed",
  "Express Entry",
  "Extension of Status",
  "Family Sponsorship",
  "Citizenship Application",
];

const immigrationLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{ backgroundColor: "oklch(0.17 0.05 240)" }}
      data-ocid="footer.section"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <img
              src="/assets/image_1-019d4de1-10a8-70c4-990a-4faa4a3e3c56.png"
              alt="Nation Rise Immigration"
              className="h-16 w-auto object-contain mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Nation Rise Immigration Services Ltd. — Your trusted partner for
              Canadian immigration, serving families and businesses since 2015.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/nationriseimmigration/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: "oklch(0.65 0.14 62 / 0.15)" }}
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <SiInstagram
                  size={16}
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
              </a>
              <a
                href="https://www.facebook.com/NationRiseImmigration/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: "oklch(0.65 0.14 62 / 0.15)" }}
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <SiFacebook
                  size={16}
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-5"
              style={{ color: "oklch(0.65 0.14 62)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {immigrationLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-5"
              style={{ color: "oklch(0.65 0.14 62)" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollTo("#services")}
                    className="text-white/60 hover:text-white text-sm transition-colors text-left"
                    data-ocid="footer.link"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-5"
              style={{ color: "oklch(0.65 0.14 62)" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
                <span className="text-white/60 text-sm">
                  #225 - 8028 128 Street,
                  <br />
                  Surrey, BC V3W 4E9
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={15}
                  className="flex-shrink-0"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
                <a
                  href="mailto:info@nationriseimmigration.com"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  info@nationriseimmigration.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  size={15}
                  className="flex-shrink-0"
                  style={{ color: "oklch(0.65 0.14 62)" }}
                />
                <a
                  href="tel:7785364380"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  778-536-4380
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="border-t" style={{ borderColor: "oklch(0.30 0.04 240)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} by Nation Rise Immigration
            Services Ltd. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/60 text-xs transition-colors"
          >
            Built with ❤ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
