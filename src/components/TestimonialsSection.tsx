import { AnimatedSection } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    quote: "Every bite takes me back to my grandmother's kitchen in Mandalay. This is the authentic taste I grew up with – nothing else compares.",
    author: "Thiri M.",
    location: "Pyawebwe, Myanmar",
    rating: 5,
  },
  {
    quote: "I've tried many rusks abroad, but Padetha is the only one that doesn't fall apart in my tea. The texture is absolutely perfect!",
    author: "Kyaw Z.",
    location: "Yangon, Myanmar",
    rating: 5,
  },
  {
    quote: "Sent these to my parents overseas and they were overjoyed. It's more than a snack – it's a piece of home.",
    author: "May T.",
    location: "Bago, Myanmar",
    rating: 5,
  },
  {
    quote: "The quality has remained consistent for decades. My family has been enjoying Padetha since I was a child.",
    author: "U Aung K.",
    location: "Yangon, Myanmar",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-heritage relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cream rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AnimatedSection delay={0}>
            <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Testimonials
            </span>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream mb-6">
              The Taste That{" "}
              <span className="text-gold">Brings You Home</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="text-cream/80 leading-relaxed">
              Join thousands who have rediscovered the authentic flavor of their cherished memories.
            </p>
          </AnimatedSection>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.author} delay={150 + index * 100}>
              <div className="bg-cream/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-cream/20 hover:border-gold/40 transition-all duration-300 h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-cream text-lg leading-relaxed mb-6 font-body italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-cream font-semibold">{testimonial.author}</p>
                    <p className="text-cream/60 text-sm">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Social Proof */}
        <AnimatedSection delay={300}>
          <div className="mt-16 text-center">
            <p className="text-cream/70 text-sm mb-4">Loved by thousands across the globe</p>
            <div className="flex items-center justify-center gap-6">
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-gold">10K+</p>
                <p className="text-cream/60 text-xs">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-cream/20" />
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-gold">55+</p>
                <p className="text-cream/60 text-xs">Years of Trust</p>
              </div>
              <div className="w-px h-12 bg-cream/20" />
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-gold">4.9</p>
                <p className="text-cream/60 text-xs">Average Rating</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;
