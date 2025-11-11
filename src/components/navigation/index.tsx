import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Menu, X, Sparkles } from "lucide-react";

interface NavigationProps {
  onBookingClick: () => void;
}

export function Navigation({ onBookingClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Track active section
      const sections = ["services", "portfolio", "packages", "about", "testimonials", "contact"];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);
    };
    
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navItems = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Packages", href: "#packages" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.7)",
          backdropFilter: "blur(16px)",
          boxShadow: isScrolled 
            ? "0 8px 32px rgba(219, 39, 119, 0.15), 0 2px 8px rgba(0,0,0,0.05)" 
            : "0 4px 16px rgba(0,0,0,0.05)",
          padding: isScrolled ? "0.75rem 1rem" : "1rem",
          borderBottom: isScrolled ? "2px solid #fbcfe8" : "2px solid transparent",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Enhanced Logo */}
          <motion.a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              textDecoration: "none",
              position: "relative",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                position: "relative",
                width: "52px",
                height: "52px",
              }}
            >
              <img
                src="/images /web_logo.png"
                alt="Mahadev Studio Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 2px 8px rgba(219, 39, 119, 0.3))",
                }}
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{
                  position: "absolute",
                  inset: -4,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ec4899, #ef4444)",
                  opacity: 0.5,
                  zIndex: -1,
                }}
              />
            </motion.div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <motion.span
                style={{
                  fontSize: "1.35rem",
                  fontWeight: "700",
                  background: "linear-gradient(135deg, #111827, #db2777)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontStyle: "italic",
                  lineHeight: "1.2",
                }}
              >
                Mahadev Studio
              </motion.span>
              <span style={{ 
                fontSize: "0.75rem", 
                color: "#db2777",
                fontWeight: "600",
                letterSpacing: "0.5px",
              }}>
                Photography
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          {isDesktop && (
            <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <motion.div
                    key={index}
                    style={{ position: "relative" }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.a
                      href={item.href}
                      style={{
                        color: isActive ? "#db2777" : isScrolled ? "#374151" : "#111827",
                        textDecoration: "none",
                        transition: "color 0.3s",
                        fontSize: "1rem",
                        fontWeight: isActive ? "600" : "500",
                        position: "relative",
                        display: "block",
                      }}
                      whileHover={{ y: -2 }}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeSection"
                          style={{
                            position: "absolute",
                            bottom: "-8px",
                            left: 0,
                            right: 0,
                            height: "3px",
                            background: "linear-gradient(to right, #ec4899, #ef4444)",
                            borderRadius: "2px",
                          }}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </motion.a>
                  </motion.div>
                );
              })}

              {/* Enhanced Book Now Button */}
              <motion.button
                onClick={() => {
                  window.open("https://docs.google.com/forms/d/e/1FAIpQLSf4M0iIjjrsvHnMYiu-Iy3VhuGoFyXMEoT_rVcWKQDs2O7WVQ/viewform?usp=dialog");
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                style={{
                  padding: "0.65rem 1.5rem",
                  borderRadius: "0.75rem",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                  marginLeft: "1rem",
                  color: "#fff",
                  background: "linear-gradient(135deg, #ec4899, #ef4444)",
                  boxShadow: "0 4px 16px rgba(236, 72, 153, 0.4)",
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                  fontSize: "0.95rem",
                }}
              >
                <motion.div
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  }}
                />
                <span style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Sparkles size={16} />
                  Book Now
                </span>
              </motion.button>
            </div>
          )}

          {/* Mobile Menu Button */}
          {!isDesktop && (
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                padding: "0.5rem",
                background: "linear-gradient(135deg, #ec4899, #ef4444)",
                border: "none",
                borderRadius: "0.5rem",
                cursor: "pointer",
                color: "#fff",
                boxShadow: "0 4px 12px rgba(236, 72, 153, 0.3)",
              }}
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </motion.button>
          )}
        </div>
      </motion.nav>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && !isDesktop && (
          <>
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(85%, 20rem)",
                background: "linear-gradient(135deg, #fff 0%, #fdf2f8 100%)",
                boxShadow: "-8px 0 32px rgba(219, 39, 119, 0.2)",
                zIndex: 50,
                padding: "2rem 1.5rem",
                borderLeft: "3px solid #ec4899",
              }}
            >
              <motion.button
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  padding: "0.5rem",
                  border: "none",
                  background: "linear-gradient(135deg, #ec4899, #ef4444)",
                  color: "#fff",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(236, 72, 153, 0.3)",
                }}
              >
                <X size={20} />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  marginBottom: "2rem",
                  paddingBottom: "1.5rem",
                  borderBottom: "2px solid #fbcfe8",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <Camera size={32} color="#db2777" />
                  <div>
                    <div style={{ 
                      fontSize: "1.1rem", 
                      fontWeight: "700",
                      color: "#111827",
                      fontStyle: "italic",
                    }}>
                      Mahadev Studio
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#db2777", fontWeight: "600" }}>
                      Photography
                    </div>
                  </div>
                </div>
              </motion.div>

              <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {navItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    style={{ 
                      color: "#111827", 
                      fontSize: "1.125rem", 
                      textDecoration: "none",
                      padding: "0.875rem 1rem",
                      borderRadius: "0.75rem",
                      background: activeSection === item.href.slice(1) 
                        ? "linear-gradient(135deg, #fbcfe8, #fef3c7)" 
                        : "transparent",
                      fontWeight: activeSection === item.href.slice(1) ? "600" : "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "all 0.3s",
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    whileHover={{ 
                      x: 8,
                      background: "linear-gradient(135deg, #fbcfe8, #fef3c7)",
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{item.label}</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ color: "#db2777" }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                ))}

                <motion.button
                  onClick={() => {
                    window.open("https://docs.google.com/forms/d/e/1FAIpQLSf4M0iIjjrsvHnMYiu-Iy3VhuGoFyXMEoT_rVcWKQDs2O7WVQ/viewform?usp=dialog");
                    setIsMobileMenuOpen(false);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: "100%",
                    padding: "1rem",
                    borderRadius: "0.75rem",
                    background: "linear-gradient(135deg, #ec4899, #ef4444)",
                    color: "#fff",
                    fontWeight: "600",
                    border: "none",
                    cursor: "pointer",
                    marginTop: "2rem",
                    boxShadow: "0 8px 20px rgba(236, 72, 153, 0.4)",
                    fontSize: "1.05rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                    }}
                  />
                  <Sparkles size={18} style={{ position: "relative", zIndex: 1 }} />
                  <span style={{ position: "relative", zIndex: 1 }}>Book Now</span>
                </motion.button>
              </div>

              {/* Decorative elements */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  bottom: "2rem",
                  left: "1rem",
                  width: "100px",
                  height: "100px",
                  background: "linear-gradient(135deg, #ec4899, #ef4444)",
                  borderRadius: "50%",
                  filter: "blur(40px)",
                  opacity: 0.3,
                  zIndex: -1,
                }}
              />
            </motion.div>

            {/* Enhanced Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "linear-gradient(135deg, rgba(0,0,0,0.5), rgba(219, 39, 119, 0.2))",
                backdropFilter: "blur(4px)",
                zIndex: 40,
              }}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}