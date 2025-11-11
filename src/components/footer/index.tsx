import { motion } from "framer-motion";
import { Camera, Instagram, Facebook, Mail, Phone, MapPin, Heart, ArrowRight, Send } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/mahadev_studio_photography?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D", label: "Instagram", color: "#E1306C" },
    { icon: Facebook, href: "https://www.facebook.com/mahadevstudiophotography?mibextid=wwXIfr&rdid=ZRZxwFBt3LAtL60a&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1RubP1hGLr%2F%3Fmibextid%3DwwXIfr#", label: "Facebook", color: "#1877F2" },
    { icon: Mail, href: "mailto:mahadevphotographys@gmail.com", label: "Email", color: "#EA4335" },
  ];

  const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Packages", href: "#packages" },
    { label: "About Us", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0f0517 0%, #1a0b2e 50%, #0f0517 100%)",
        color: "#f9fafb",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Gradient Top Border */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 0%", "200% 0%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "5px",
          background: "linear-gradient(90deg, #db2777, #ef4444, #f59e0b, #db2777, #ef4444)",
          backgroundSize: "200% 100%",
        }}
      />

      {/* Floating Particles Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
        }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: i % 2 === 0 ? "#db2777" : "#ef4444",
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, #db2777 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, #ef4444 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "5rem 2rem 2rem",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Main Footer Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "3rem",
            marginBottom: "4rem",
          }}
        >
          {/* Company Info - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              gridColumn: "span 1",
            }}
          >
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "60px",
                  height: "60px",
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #db2777, #ef4444)",
                    opacity: 0.2,
                  }}
                />
                <img
                  src="/images /web_logo.png"
                  alt="Mahadev Studio Logo"
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "contain",
                    position: "relative",
                    zIndex: 1,
                    filter: "drop-shadow(0 4px 10px rgba(219, 39, 119, 0.5))",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    background: "linear-gradient(135deg, #fff, #f472b6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Mahadev Studio
                </div>
                <div style={{ fontSize: "0.875rem", color: "#f472b6" }}>
                  Photography
                </div>
              </div>
            </motion.div>

            <p style={{ color: "#d1d5db", marginBottom: "2rem", lineHeight: 1.7, fontSize: "0.95rem" }}>
              Creating timeless memories through the art of photography. We capture the essence of your special moments with passion and creativity.
            </p>

            {/* Social Links - Enhanced */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.15,
                      y: -5,
                    }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `linear-gradient(135deg, ${link.color}20, ${link.color}40)`,
                      border: `2px solid ${link.color}`,
                      boxShadow: `0 8px 20px ${link.color}30`,
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: link.color,
                        opacity: 0,
                      }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <Icon size={22} color="#fff" style={{ position: "relative", zIndex: 1 }} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 
              style={{ 
                fontSize: "1.4rem", 
                marginBottom: "1.5rem", 
                fontWeight: "700",
                background: "linear-gradient(135deg, #fff, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Quick Links
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    style={{
                      color: "#d1d5db",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.95rem",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#f472b6";
                      e.currentTarget.querySelector('svg')?.style.setProperty('opacity', '0');

                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#d1d5db";
                      e.currentTarget.querySelector('svg')?.style.setProperty('opacity', '0');

                    }}
                  >
                    <ArrowRight size={16} style={{ opacity: 0, transition: "opacity 0.3s" }} />
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 
              style={{ 
                fontSize: "1.4rem", 
                marginBottom: "1.5rem", 
                fontWeight: "700",
                background: "linear-gradient(135deg, #fff, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Get in Touch
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <motion.li 
                whileHover={{ x: 5 }}
                style={{ display: "flex", gap: "1rem", color: "#d1d5db" }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #db277720, #db277740)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={18} style={{ color: "#f472b6" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.95rem" }}>+918009582467</div>
                  <div style={{ fontSize: "0.8rem", color: "#9ca3af" }}>Mon-Sat: 9AM - 6PM</div>
                </div>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                style={{ display: "flex", gap: "1rem", color: "#d1d5db" }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #ef444420, #ef444440)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={18} style={{ color: "#f472b6" }} />
                </div>
                <div style={{ fontSize: "0.95rem" }}>mahadevphotographys@gmail.com</div>
              </motion.li>
              <motion.li 
                whileHover={{ x: 5 }}
                style={{ display: "flex", gap: "1rem", color: "#d1d5db" }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #f59e0b20, #f59e0b40)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={18} style={{ color: "#f472b6" }} />
                </div>
                <div style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                Near Bank Of Baroda, Chungi Chauraha, Mariyahu Road MachhliShahar Jaunpur UP India
                </div>
              </motion.li>
            </ul>
          </motion.div>

          {/* Newsletter - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 
              style={{ 
                fontSize: "1.4rem", 
                marginBottom: "1.5rem", 
                fontWeight: "700",
                background: "linear-gradient(135deg, #fff, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Stay Connected
            </h3>
            <p style={{ color: "#d1d5db", marginBottom: "1.5rem", lineHeight: 1.6, fontSize: "0.95rem" }}>
              Subscribe for exclusive wedding tips, special offers, and behind-the-scenes content.
            </p>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  width: "100%",
                  backgroundColor: "rgba(31, 41, 55, 0.5)",
                  border: "2px solid #374151",
                  borderRadius: "1rem",
                  padding: "1rem 3.5rem 1rem 1rem",
                  color: "#fff",
                  outline: "none",
                  transition: "all 0.3s",
                  fontSize: "0.95rem",
                  backdropFilter: "blur(10px)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#db2777";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(219, 39, 119, 0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#374151";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  position: "absolute",
                  right: "0.5rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "linear-gradient(135deg, #db2777, #ef4444)",
                  color: "#fff",
                  padding: "0.7rem",
                  borderRadius: "0.8rem",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 5px 15px rgba(219, 39, 119, 0.4)",
                }}
              >
                <Send size={18} />
              </motion.button>
            </div>
            <p style={{ color: "#9ca3af", fontSize: "0.75rem", marginTop: "0.75rem" }}>
              🔒 Your email is safe with us. No spam!
            </p>
          </motion.div>
        </div>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, #db2777, #ef4444, #db2777, transparent)",
            marginBottom: "2.5rem",
            borderRadius: "1px",
          }}
        />

        {/* Bottom Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          {/* Copyright with Heart */}
          <div style={{ 
            textAlign: "center", 
            color: "#9ca3af", 
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
            <span>© 2025 Mahadev Studio. All rights reserved.</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
              Made with 
              <motion.span
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <Heart size={14} fill="#f472b6" color="#f472b6" />
              </motion.span>
              for amazing couples
            </span>
          </div>

          {/* Policy Links */}
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            gap: "2rem",
            flexWrap: "wrap",
          }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((text, idx) => (
              <motion.a
                key={idx}
                href="#"
                whileHover={{ y: -2 }}
                style={{ 
                  color: "#9ca3af", 
                  textDecoration: "none", 
                  fontSize: "0.85rem",
                  position: "relative",
                  paddingBottom: "2px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#f472b6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#9ca3af";
                }}
              >
                {text}
                <motion.div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "linear-gradient(90deg, #db2777, #ef4444)",
                    scaleX: 0,
                  }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;