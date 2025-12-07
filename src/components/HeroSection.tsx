import heroImage from "@/assets/hero-rusks.jpg";
import logo from "@/assets/padetha-logo.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Golden Padetha rusks served with traditional Burmese tea"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-heritage-dark/95 via-heritage/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20 lg:py-32">
        <div className="max-w-2xl">
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-3 mb-8 animate-fade-up">
            <div className="w-20 h-20 rounded-full bg-cream p-1 shadow-elevated overflow-hidden">
              <img
                src={logo}
                alt="Padetha Pine Tree Logo - Since 1967"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-cream/90">
              <p className="text-sm font-medium tracking-wider uppercase">Est. 1967</p>
              <p className="text-xs opacity-75">Pyawbwe, Myanmar</p>
            </div>
          </div>

          {/* Headlines */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-cream leading-tight mb-6 animate-fade-up delay-50">
            Padetha Rusk:{" "}
            <span className="text-gold">The Heritage of 1967</span>
          </h1>

          <p className="text-lg sm:text-xl text-cream/85 mb-10 leading-relaxed animate-fade-up delay-100">
            Perfectly crispy. Unforgettable flavor. Your tea-time tradition, passed down through generations.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-150">
            <Button variant="hero" size="xl" asChild>
              <a href="#story">Discover Our Story</a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#products">Explore Products</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center text-cream/60 animate-float">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
