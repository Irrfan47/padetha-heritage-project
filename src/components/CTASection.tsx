import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-rusks.jpg";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-32 bg-card relative overflow-hidden">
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
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
            Ready to Order?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Your Tea Time Deserves{" "}
            <span className="text-heritage">the Best</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Experience the authentic taste of tradition. Order now and bring home the 
            golden crunch that has delighted generations since 1967.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Shop the Full Collection
            </Button>
            <Button variant="subtle" size="xl">
              Contact Us
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm">Free Shipping Over $50</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm">Freshly Packed</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-heritage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm">100% Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
