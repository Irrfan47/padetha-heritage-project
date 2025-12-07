import rusksCloseup from "@/assets/rusks-closeup.jpg";
import rusksPackaging from "@/assets/rusks-packaging.jpg";
import { AnimatedSection } from "@/hooks/useScrollAnimation";

const products = [
  {
    name: "Padetha Classic Rusk",
    description: "Our signature twice-baked golden rusk. Perfectly crispy with a satisfying crunch that won't crumble or get soggy when dipped.",
    image: rusksCloseup,
    features: ["Traditional Recipe", "Twice-Baked", "Perfect for Tea"],
    badge: "Signature",
  },
  {
    name: "Heritage Gift Collection",
    description: "An elegant assortment of our finest rusks, beautifully packaged for gifting. Share the taste of tradition with loved ones.",
    image: rusksPackaging,
    features: ["Premium Packaging", "Assorted Varieties", "Perfect Gift"],
    badge: "Gift Set",
  },
];

const ProductShowcase = () => {
  return (
    <section id="products" className="py-20 lg:py-32 bg-background overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AnimatedSection delay={0}>
            <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Our Products
            </span>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              The Iconic <span className="text-heritage">Golden Rusk</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="text-muted-foreground leading-relaxed">
              Experience the authentic taste that has delighted generations. Each rusk is crafted 
              to deliver the perfect balance of golden crunch and pure, satisfying flavor.
            </p>
          </AnimatedSection>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <AnimatedSection key={product.name} delay={300 + index * 150}>
              <div className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10 bg-gold text-heritage-dark text-xs font-semibold px-3 py-1 rounded-full">
                  {product.badge}
                </div>

                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="text-xl lg:text-2xl font-display font-bold text-foreground mb-4">
                    {product.name}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature) => (
                      <span
                        key={feature}
                        className="bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Sensory Description */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                icon: "✨",
                title: "Golden Crunch",
                desc: "The perfect twice-baked texture with a beautiful golden hue",
              },
              {
                icon: "☕",
                title: "Perfectly Dippable",
                desc: "Holds its shape in tea without crumbling or getting soggy",
              },
              {
                icon: "🍞",
                title: "Pure Flavor",
                desc: "Made with simple, quality ingredients for authentic taste",
              },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={600 + index * 100}>
                <div className="p-6 rounded-xl bg-card shadow-soft">
                  <span className="text-4xl mb-4 block">{item.icon}</span>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
