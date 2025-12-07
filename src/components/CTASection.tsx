import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-rusks.jpg";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { X, Phone, MessageCircle } from "lucide-react";

const CTASection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(2px)",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection delay={0}>
            <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Get in Touch
            </span>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Your Tea Time Deserves{" "}
              <span className="text-heritage">the Best</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Experience the authentic taste of tradition. Connect with us to learn more about
              the golden crunch that has delighted generations since 1967.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" onClick={() => setIsModalOpen(true)}>
                Contact Us
              </Button>
              <Button variant="subtle" size="xl" asChild>
                <a href="#story">Learn More</a>
              </Button>
            </div>
          </AnimatedSection>

          {/* Trust Badges */}
          <AnimatedSection delay={400}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">Authentic Since 1967</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">Traditional Recipe</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">Made in Myanmar</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Contact Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative bg-white dark:bg-heritage-dark rounded-2xl shadow-2xl max-w-md w-full p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-gold" />
              </div>

              <h3 className="text-2xl font-display font-bold text-heritage dark:text-cream">
                Sales & Inquiries
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed">
                Thank you for your interest in Padetha Rusk. For wholesale orders, distribution partnerships, or general product inquiries, please contact our dedicated sales team directly.
              </p>

              <div className="py-6">
                <a
                  href="tel:+95943057160"
                  className="inline-flex items-center gap-3 text-xl md:text-2xl font-bold text-heritage hover:text-gold transition-colors px-6 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-gold/50"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  +95 9 4305 7160
                </a>
              </div>

              <p className="text-xs text-muted-foreground">
                Available Mon-Sat, 9:00 AM - 5:00 PM MMT
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CTASection;
