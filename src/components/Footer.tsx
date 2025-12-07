import logo from "@/assets/padetha-logo.jpg";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-heritage-dark text-cream border-t border-cream/10 relative overflow-hidden">
      {/* Background Pattern or Texture could go here if needed, keeping it clean for now */}

      <div className="container py-10 lg:py-16 px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Column: Google Map */}
          <AnimatedSection>
            <div className="relative w-full h-[300px] lg:h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-cream/10 bg-muted group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29878.423572359334!2d96.05850559829253!3d20.596103347029963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c9154c6f40a3f7%3A0xabaf42aee660a25a!2sPyawbwe%2C%20Myanmar%20(Burma)!5e0!3m2!1sen!2smy!4v1765141782291!5m2!1sen!2smy"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "100%" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 ease-out"
                title="Padetha Rusk Location"
              ></iframe>

              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 bg-heritage/90 backdrop-blur-md px-4 py-3 rounded-xl border border-gold/20 shadow-lg">
                <p className="text-gold text-sm font-display font-bold">📍 Pyawbwe, Myanmar</p>
                <p className="text-cream/70 text-xs mt-0.5">Heritage Origin Since 1967</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column: Content Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-x-4 gap-y-8 lg:gap-y-12">
            {/* Brand Section */}
            <AnimatedSection delay={100} className="col-span-2">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-cream p-0.5 overflow-hidden ring-2 ring-gold/20">
                    <img
                      src={logo}
                      alt="Padetha Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg md:text-xl text-gold tracking-wide">Padetha</h3>
                    <p className="text-cream/50 text-[10px] md:text-xs font-medium tracking-widest uppercase">Since 1967</p>
                  </div>
                </div>
                <p className="text-cream/70 text-xs md:text-sm leading-relaxed pr-4 hidden sm:block">
                  Bringing the authentic taste of tradition to families worldwide.
                  Every rusk crafted with love and heritage in Pyawbwe, Myanmar.
                </p>
              </div>
            </AnimatedSection>

            {/* Quick Links */}
            <AnimatedSection delay={200}>
              <div>
                <h4 className="font-display font-semibold text-gold mb-4 md:mb-5 text-sm md:text-lg relative inline-block">
                  Quick Links
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
                </h4>
                <ul className="space-y-2 md:space-y-3">
                  {["Home", "Our Story", "Products", "Contact"].map((link) => (
                    <li key={link}>
                      <a
                        href={link === "Home" ? "#" : `#${link.toLowerCase().replace(" ", "-")}`}
                        className="text-cream/60 hover:text-gold transition-all text-xs md:text-sm flex items-center gap-2 group w-fit"
                      >
                        <span className="w-1 h-1 bg-gold/50 rounded-full group-hover:w-2 group-hover:bg-gold transition-all duration-300"></span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection delay={300}>
              <div>
                <h4 className="font-display font-semibold text-gold mb-4 md:mb-5 text-sm md:text-lg relative inline-block">
                  Contact Us
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
                </h4>
                <ul className="space-y-3 md:space-y-4 text-cream/70 text-xs md:text-sm">
                  <li className="flex items-start gap-2 md:gap-3 group">
                    <span className="text-gold/70 group-hover:text-gold transition-colors text-base md:text-lg">📍</span>
                    <span className="group-hover:text-cream/90 transition-colors">Pyawbwe Township,<br />Mandalay, Myanmar</span>
                  </li>
                  <li className="flex items-center gap-2 md:gap-3 group">
                    <span className="text-gold/70 group-hover:text-gold transition-colors text-base md:text-lg">📞</span>
                    <span className="group-hover:text-cream/90 transition-colors whitespace-nowrap">+95943057160</span>
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Follow Us */}
            <AnimatedSection delay={400}>
              <div className="flex flex-col h-full">
                <h4 className="font-display font-semibold text-gold mb-4 md:mb-5 text-sm md:text-lg relative inline-block">
                  Follow Us
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
                </h4>
                <div className="flex gap-3 mb-4 md:mb-8">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cream/5 border border-cream/10 flex items-center justify-center hover:bg-gold hover:text-heritage-dark hover:border-gold transition-all duration-300 group"
                    aria-label="Follow us on Facebook"
                  >
                    <Facebook className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:scale-110" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cream/5 border border-cream/10 flex items-center justify-center hover:bg-gold hover:text-heritage-dark hover:border-gold transition-all duration-300 group"
                    aria-label="Follow us on Instagram"
                  >
                    <Instagram className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:scale-110" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cream/5 border border-cream/10 flex items-center justify-center hover:bg-gold hover:text-heritage-dark hover:border-gold transition-all duration-300 group"
                    aria-label="Follow us on Twitter"
                  >
                    <Twitter className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:scale-110" />
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Legal */}
            <AnimatedSection delay={500}>
              <div>
                <h4 className="font-display font-semibold text-gold mb-4 md:mb-5 text-sm md:text-lg relative inline-block">
                  Legal
                  <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
                </h4>
                <ul className="space-y-2 md:space-y-3">
                  {["Privacy Policy", "Terms of Service"].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-cream/50 hover:text-gold transition-colors text-xs flex items-center gap-2 group w-fit"
                      >
                        <span className="w-1 h-1 bg-gold/50 rounded-full group-hover:w-2 group-hover:bg-gold transition-all duration-300"></span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Bottom Bar - Fixed position outside the main grid */}
        <AnimatedSection delay={500}>
          <div className="mt-16 pt-8 border-t border-cream/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-cream/40 text-xs">
              © {new Date().getFullYear()} Padetha Rusk. All rights reserved. <span className="hidden sm:inline mx-1">|</span> Trademark Registered (REGD-7) Since 1967.
            </p>
            <p className="text-cream/30 text-xs flex items-center justify-center gap-1.5 bg-cream/5 px-3 py-1.5 rounded-full border border-cream/5">
              Made with <span className="text-red-400 animate-pulse">❤️</span> in Pyawbwe, Myanmar
            </p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
};

export default Footer;