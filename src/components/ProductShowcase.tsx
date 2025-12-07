import { Button } from "@/components/ui/button";
import rusksCloseup from "@/assets/rusks-closeup.jpg";
import rusksPackaging from "@/assets/rusks-packaging.jpg";

const products = [
  {
    name: "Padetha Classic Rusk",
    description: "Our signature twice-baked golden rusk. Perfectly crispy with a satisfying crunch that won't crumble or get soggy when dipped.",
    image: rusksCloseup,
    price: "From $8.99",
    features: ["Traditional Recipe", "Twice-Baked", "Perfect for Tea"],
    badge: "Best Seller",
  },
  {
    name: "Heritage Gift Collection",
    description: "An elegant assortment of our finest rusks, beautifully packaged for gifting. Share the taste of tradition with loved ones.",
    image: rusksPackaging,
    price: "From $24.99",
    features: ["Premium Packaging", "Assorted Varieties", "Perfect Gift"],
    badge: "Gift Set",
  },
];

const ProductShowcase = () => {
  return (
    <section id="products" className="py-20 lg:py-32 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            The Iconic <span className="text-heritage">Golden Rusk</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Experience the authentic taste that has delighted generations. Each rusk is crafted 
            to deliver the perfect balance of golden crunch and pure, satisfying flavor.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 animate-fade-up delay-${(index + 1) * 100}`}
            >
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
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-xl lg:text-2xl font-display font-bold text-foreground">
                    {product.name}
                  </h3>
                  <span className="text-gold font-semibold whitespace-nowrap">
                    {product.price}
                  </span>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Button variant="heritage" className="w-full" size="lg">
                  Order Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Sensory Description */}
        <div className="mt-20 text-center max-w-3xl mx-auto animate-fade-up">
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
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-xl bg-card shadow-soft">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h4 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
