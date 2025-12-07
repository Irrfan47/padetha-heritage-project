import logo from "@/assets/padetha-logo.jpg";
import rusksCloseup from "@/assets/rusks-closeup.jpg";
import { AnimatedSection } from "@/hooks/useScrollAnimation";
import { Wheat, Flame, Sparkles, MapPin } from "lucide-react";

const StorySection = () => {
  return (
    <section id="story" className="py-20 lg:py-32 bg-card overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image Composition */}
          <div className="relative">
            <AnimatedSection delay={0}>
              <div className="relative max-w-lg mx-auto lg:mx-0">
                {/* Main Image */}
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={rusksCloseup}
                    alt="Golden Padetha rusks with perfect twice-baked texture"
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/30 via-transparent to-transparent" />
                </div>

                {/* Logo Badge Overlay */}
                <AnimatedSection
                  delay={200}
                  className="absolute -bottom-8 -left-8 z-20"
                >
                  <div className="bg-cream rounded-xl p-4 shadow-elevated">
                    <div className="w-20 h-20 lg:w-24 lg:h-24">
                      <img
                        src={logo}
                        alt="Padetha Pine Tree Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </AnimatedSection>

                {/* Heritage Badge */}
                <AnimatedSection
                  delay={400}
                  className="absolute -bottom-6 -right-6 z-20"
                >
                  <div className="bg-heritage text-cream px-5 py-3 rounded-lg shadow-soft">
                    <p className="text-2xl lg:text-3xl font-display font-bold">55+</p>
                    <p className="text-xs lg:text-sm opacity-90">Years of Excellence</p>
                  </div>
                </AnimatedSection>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-gold/30 rounded-xl -z-10" />
                <div className="absolute -bottom-8 left-12 w-32 h-32 bg-gold/10 rounded-full blur-2xl -z-10" />
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Content */}
          <div>
            <AnimatedSection delay={50}>
              <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
                Our Heritage
              </span>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
                55+ Years of Tradition{" "}
                <span className="text-heritage">in Every Crunch</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={150}>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  In the heart of <strong className="text-foreground">Pyawbwe Township, Mandalay Region</strong>,
                  a legacy was born in 1967. What began as a family's passion for creating the perfect
                  twice-baked rusk has become an iconic symbol of Burmese tea-time culture.
                </p>

                <p>
                  Every Padetha rusk carries the essence of our original recipe—carefully guarded
                  and lovingly passed down through generations. The <strong className="text-foreground">traditional twice-baked method</strong> ensures that signature golden color and satisfying crunch that has made us a household name.
                </p>

                <p>
                  From our humble bakery to tables across Myanmar and beyond, Padetha continues
                  to bring families together, one perfect dip at a time.
                </p>
              </div>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection delay={150}>
              <div className="grid grid-cols-2 gap-6 mt-10">
                {[
                  { icon: Wheat, label: "Original Recipe", desc: "Unchanged since 1967" },
                  { icon: Flame, label: "Twice-Baked", desc: "Traditional method" },
                  { icon: Sparkles, label: "Pure Quality", desc: "No preservatives" },
                  { icon: MapPin, label: "Made in Myanmar", desc: "Pyawbwe origin" },
                ].map((feature, index) => (
                  <AnimatedSection key={feature.label} delay={500 + index * 100}>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-gold/10 rounded-lg text-gold shrink-0">
                        <feature.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{feature.label}</p>
                        <p className="text-xs text-muted-foreground">{feature.desc}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div >
    </section >
  );
};

export default StorySection;
