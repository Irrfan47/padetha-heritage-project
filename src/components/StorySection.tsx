import logo from "@/assets/padetha-logo.jpg";

const StorySection = () => {
  return (
    <section id="story" className="py-20 lg:py-32 bg-card">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image/Logo */}
          <div className="relative animate-fade-up">
            <div className="aspect-square max-w-md mx-auto lg:mx-0">
              {/* Decorative Frame */}
              <div className="absolute inset-0 border-2 border-gold/30 rounded-lg transform translate-x-4 translate-y-4" />
              <div className="relative bg-cream rounded-lg p-8 shadow-elevated flex items-center justify-center">
                <img
                  src={logo}
                  alt="Padetha Heritage Logo - Pine Tree Trademark Since 1967"
                  className="w-3/4 h-auto object-contain"
                />
              </div>
            </div>
            {/* Heritage Badge */}
            <div className="absolute -bottom-6 -right-6 lg:right-0 bg-heritage text-cream px-6 py-4 rounded-lg shadow-soft">
              <p className="text-3xl font-display font-bold">55+</p>
              <p className="text-sm opacity-90">Years of Excellence</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="animate-fade-up delay-200">
            <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Our Heritage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              55+ Years of Tradition{" "}
              <span className="text-heritage">in Every Crunch</span>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                In the heart of <strong className="text-foreground">Pyawbwe Township, Mandalay Region</strong>, 
                a legacy was born in 1967. What began as a family's passion for creating the perfect 
                twice-baked rusk has become an iconic symbol of Burmese tea-time culture.
              </p>

              <p>
                Every Padetha rusk carries the essence of our original recipe—carefully guarded 
                and lovingly passed down through generations. The <strong className="text-foreground">traditional twice-baked method</strong> 
                ensures that signature golden color and satisfying crunch that has made us a household name.
              </p>

              <p>
                From our humble bakery to tables across Myanmar and beyond, Padetha continues 
                to bring families together, one perfect dip at a time.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { icon: "🌲", label: "Original Recipe", desc: "Unchanged since 1967" },
                { icon: "🔥", label: "Twice-Baked", desc: "Traditional method" },
                { icon: "✨", label: "Pure Quality", desc: "No preservatives" },
                { icon: "🇲🇲", label: "Made in Myanmar", desc: "Pyawbwe origin" },
              ].map((feature) => (
                <div key={feature.label} className="flex items-start gap-3">
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{feature.label}</p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
