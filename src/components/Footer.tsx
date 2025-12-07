import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import logo from "@/assets/padetha-logo.jpg";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/hooks/useScrollAnimation";

const Footer = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState("");
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [showTokenInput, setShowTokenInput] = useState(true);

  // Pyawbwe coordinates
  const pyawbweCoords: [number, number] = [96.1127, 20.5967];

  const initializeMap = (token: string) => {
    if (!mapContainer.current || !token) return;

    try {
      mapboxgl.accessToken = token;

      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/light-v11",
        center: pyawbweCoords,
        zoom: 8,
        pitch: 30,
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

      // Add marker for Pyawbwe
      const markerEl = document.createElement("div");
      markerEl.className = "custom-marker";
      markerEl.innerHTML = `
        <div style="
          width: 40px;
          height: 40px;
          background: hsl(145, 65%, 22%);
          border-radius: 50%;
          border: 3px solid hsl(38, 75%, 55%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          cursor: pointer;
        ">
          <span style="font-size: 20px;">🌲</span>
        </div>
      `;

      new mapboxgl.Marker(markerEl)
        .setLngLat(pyawbweCoords)
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <div style="padding: 8px; text-align: center;">
              <strong style="color: hsl(145, 65%, 22%);">Padetha Rusk</strong>
              <p style="margin: 4px 0 0; font-size: 12px; color: #666;">
                Est. 1967<br/>Pyawbwe, Myanmar
              </p>
            </div>
          `)
        )
        .addTo(map.current);

      map.current.on("load", () => {
        setIsMapLoaded(true);
        setShowTokenInput(false);
      });
    } catch (error) {
      console.error("Map initialization failed:", error);
    }
  };

  useEffect(() => {
    return () => {
      map.current?.remove();
    };
  }, []);

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      initializeMap(mapboxToken.trim());
    }
  };

  return (
    <footer className="bg-heritage-dark text-cream">
      {/* Map Section */}
      <AnimatedSection>
        <div className="relative h-80 lg:h-96 bg-muted overflow-hidden">
          {showTokenInput ? (
            <div className="absolute inset-0 flex items-center justify-center bg-heritage/90 p-6">
              <div className="max-w-md w-full text-center">
                <h3 className="text-xl font-display font-bold text-cream mb-2">
                  View Our Origin
                </h3>
                <p className="text-cream/70 text-sm mb-4">
                  Enter your Mapbox public token to view our location in Pyawbwe, Myanmar
                </p>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="pk.eyJ1..."
                    value={mapboxToken}
                    onChange={(e) => setMapboxToken(e.target.value)}
                    className="bg-cream/10 border-cream/30 text-cream placeholder:text-cream/50"
                  />
                  <Button variant="gold" onClick={handleTokenSubmit}>
                    Load Map
                  </Button>
                </div>
                <p className="text-cream/50 text-xs mt-3">
                  Get your free token at{" "}
                  <a
                    href="https://mapbox.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:underline"
                  >
                    mapbox.com
                  </a>
                </p>
              </div>
            </div>
          ) : null}
          <div
            ref={mapContainer}
            className={`absolute inset-0 ${!isMapLoaded && !showTokenInput ? "opacity-50" : ""}`}
          />
          {/* Map Overlay Label */}
          {isMapLoaded && (
            <div className="absolute bottom-4 left-4 bg-heritage/90 backdrop-blur-sm px-4 py-2 rounded-lg">
              <p className="text-cream text-sm font-medium">📍 Pyawbwe, Myanmar</p>
              <p className="text-cream/70 text-xs">Our Heritage Origin Since 1967</p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* Footer Content */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <AnimatedSection delay={0}>
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-cream p-1 overflow-hidden">
                  <img
                    src={logo}
                    alt="Padetha Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-lg">Padetha</p>
                  <p className="text-cream/60 text-xs">Since 1967</p>
                </div>
              </div>
              <p className="text-cream/70 text-sm leading-relaxed">
                Bringing the authentic taste of tradition to families worldwide. 
                Every rusk crafted with love in Pyawbwe, Myanmar.
              </p>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection delay={100}>
            <div>
              <h4 className="font-display font-semibold text-gold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "Our Story", "Products", "Contact"].map((link) => (
                  <li key={link}>
                    <a
                      href={link === "Home" ? "#" : `#${link.toLowerCase().replace(" ", "-")}`}
                      className="text-cream/70 hover:text-gold transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection delay={200}>
            <div>
              <h4 className="font-display font-semibold text-gold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-cream/70 text-sm">
                <li className="flex items-start gap-2">
                  <span>📍</span>
                  <span>Pyawbwe Township,<br />Mandalay Region, Myanmar</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📧</span>
                  <a href="mailto:info@padetharusk.com" className="hover:text-gold transition-colors">
                    info@padetharusk.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <span>+95 XXX XXX XXX</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* Social & Legal */}
          <AnimatedSection delay={300}>
            <div>
              <h4 className="font-display font-semibold text-gold mb-4">Follow Us</h4>
              <div className="flex gap-3 mb-6">
                {["facebook", "instagram", "twitter"].map((social) => (
                  <a
                    key={social}
                    href={`https://${social}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all"
                    aria-label={`Follow us on ${social}`}
                  >
                    {social === "facebook" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    )}
                    {social === "instagram" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                      </svg>
                    )}
                    {social === "twitter" && (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>

              <h4 className="font-display font-semibold text-gold mb-3 mt-6">Legal</h4>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream/60 hover:text-gold transition-colors text-xs"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom Bar */}
        <AnimatedSection delay={400}>
          <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-xs">
              © 2024 Padetha Rusk. All rights reserved. Trademark Registered (REGD-7) Since 1967.
            </p>
            <p className="text-cream/40 text-xs">
              Made with ❤️ in Pyawbwe, Myanmar
            </p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
};

export default Footer;
