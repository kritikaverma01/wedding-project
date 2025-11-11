import { motion } from "framer-motion";
import { Camera, Video, Image, Film, Users, Clock, Heart, Baby, Sparkles } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Camera,
      title: "Wedding Photography",
      description:
        "Capture timeless memories with our professional wedding photography service, delivering stunning high-resolution imagery.",
      features: [
        "Complete day coverage with unlimited shots",
        "Premium digital gallery with cloud access",
        "Expert color grading and retouching",
        "High-resolution RAW files included",
      ],
      gradient: "linear-gradient(135deg, #ec4899, #db2777)",
      color: "#ec4899",
    },
    {
      icon: Video,
      title: "Cinematic Videography",
      description:
        "Experience your wedding day through beautifully crafted cinematic films featuring aerial perspectives and storytelling.",
      features: [
        "Ultra HD 4K video production",
        "Professional aerial drone cinematography",
        "Same-day highlight edit preview",
        "Extended cinematic highlight reel",
      ],
      gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
      color: "#ef4444",
    },
    {
      icon: Image,
      title: "Pre-Wedding Shoot",
      description:
        "A Pre-Wedding Shoot, often referred to as an Engagement Shoot, is the best photo shoot that usually takes place one to three months before the wedding day.",
      features: [
        "Outdoor or studio pre-wedding sessions",
        "Multiple outfit changes and styles",
        "Romantic couple poses and themes",
        "Beautiful scenic backdrops",
      ],
      gradient: "linear-gradient(135deg, #db2777, #ef4444)",
      color: "#db2777",
    },
    {
      icon: Camera,
      title: "Candid Photography",
      description:
        "Universe Studio is a Candid and Wedding photography services company in Varanasi. We have the Best Candid Photographer for Event photography.",
      features: [
        "Natural and spontaneous shots",
        "Unposed real emotion captures",
        "Event-wide candid coverage",
        "High-resolution edited images",
      ],
      gradient: "linear-gradient(135deg, #f472b6, #db2777)",
      color: "#f472b6",
    },
    {
      icon: Camera,
      title: "Product Photography",
      description:
        "Universe Studio commercial photography is another term referring to advertising and marketing, intended to promote and sell a service or product.",
      features: [
        "E-commerce and catalog photography",
        "High-end lighting setup",
        "Background and props arrangement",
        "Professional retouching",
      ],
      gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)",
      color: "#3b82f6",
    },
    {
      icon: Heart,
      title: "Maternity Photoshoot",
      description:
        "A mother gives birth to a child — this beautiful transition is worth capturing through a maternity photoshoot that celebrates new beginnings.",
      features: [
        "Indoor or outdoor themed sessions",
        "Soft lighting and artistic direction",
        "Family participation options",
        "Gentle professional retouching",
      ],
      gradient: "linear-gradient(135deg, #ec4899, #f472b6)",
      color: "#ec4899",
    },
    {
      icon: Users,
      title: "Corporate Photography",
      description:
        "Event Photography holds a special significance for Universe Studio. Our team covers corporate functions, special events, and formal gatherings.",
      features: [
        "Corporate headshots and portraits",
        "Conference and seminar coverage",
        "Cocktail and dinner events",
        "On-site photo delivery options",
      ],
      gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      color: "#8b5cf6",
    },
    {
      icon: Camera,
      title: "Modeling Photography",
      description:
        "Have you ever dreamed of becoming a model? Universe Studio brings your vision to life with high-fashion photoshoots that highlight your natural beauty.",
      features: [
        "Portfolio creation for new models",
        "Studio and outdoor setups",
        "Professional posing guidance",
        "Fashion retouching and editing",
      ],
      gradient: "linear-gradient(135deg, #ec4899, #db2777)",
      color: "#db2777",
    },
    {
      icon: Film,
      title: "Cinematography",
      description:
        "Our cinematographer or director of photography is fully responsible for making artistic and technical decisions related to Event Cinematography.",
      features: [
        "Professional 4K filming setup",
        "Drone and steady-cam shots",
        "Wedding and event documentaries",
        "Creative direction and editing",
      ],
      gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
      color: "#ef4444",
    },
    {
      icon: Camera,
      title: "Selfie Booth",
      description:
        "Selfie Booth is a new-style open-air photo booth with a modern design and cutting-edge technology — perfect for parties and events.",
      features: [
        "Instant photo prints",
        "Social media sharing options",
        "Custom props and frames",
        "Fun interactive experience",
      ],
      gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      color: "#06b6d4",
    },
    {
      icon: Camera,
      title: "Aerial Photography",
      description:
        "Aerial photography is used in cartography, movie production, environmental studies, and advertising — captured by our drone professionals.",
      features: [
        "4K drone camera shoots",
        "Licensed drone operators",
        "Panoramic landscape photography",
        "High-quality aerial footage",
      ],
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "#6366f1",
    },
    {
      icon: Camera,
      title: "Live Telecast",
      description:
        "Live telecast services for events with big projectors, LED walls, cameras, and drones — so guests can enjoy every moment in real-time.",
      features: [
        "Multi-camera event coverage",
        "Live streaming and recording",
        "Broadcast-grade equipment",
        "On-site production crew",
      ],
      gradient: "linear-gradient(135deg, #ef4444, #db2777)",
      color: "#ef4444",
    },
    {
      icon: Camera,
      title: "Fashion Photography",
      description:
        "Our fashion photographers are experts in styling, lighting, and creative direction — producing stunning visuals for brands and magazines.",
      features: [
        "Studio and outdoor fashion shoots",
        "Designer and model collaborations",
        "Editorial-grade lighting setup",
        "Creative retouching and post-production",
      ],
      gradient: "linear-gradient(135deg, #db2777, #ec4899)",
      color: "#db2777",
    },
    {
      icon: Camera,
      title: "Architectural Photography",
      description:
        "Architecture photographers create images that are as bold and imaginative as the structures they capture, highlighting design and detail.",
      features: [
        "Professional lens correction",
        "Natural and artificial lighting techniques",
        "Exterior and interior compositions",
        "Post-production perspective alignment",
      ],
      gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)",
      color: "#3b82f6",
    },
    {
      icon: Baby,
      title: "Newborn Baby Photography",
      description:
        "Capture your newborn’s adorable curly poses within the first two weeks after birth — a moment that lasts forever in your memories.",
      features: [
        "Newborn-friendly theme setups",
        "Safe posing and temperature control",
        "Family and sibling participation",
        "Soft and natural retouching",
      ],
      gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      color: "#8b5cf6",
    },
   
  ];
  
  return (
    <section
      style={{
        padding: "5rem 0",
        background: "linear-gradient(135deg, #fdf2f8 0%, #fff 50%, #fef3c7 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Enhanced decorative elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "2.5rem",
          left: "2.5rem",
          width: "20rem",
          height: "20rem",
          backgroundColor: "#fbcfe8",
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          right: "2.5rem",
          width: "20rem",
          height: "20rem",
          backgroundColor: "#fecaca",
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "30rem",
          height: "30rem",
          backgroundColor: "#fbbf24",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Enhanced Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          <motion.div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={48} color="#db2777" fill="#db2777" style={{ filter: "drop-shadow(0 4px 8px rgba(219, 39, 119, 0.3))" }} />
            </motion.div>
          </motion.div>
          <h2
            style={{
              fontSize: "3rem",
              marginBottom: "1rem",
              fontWeight: "800",
              background: "linear-gradient(135deg, #db2777, #ef4444, #f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "0.5px",
            }}
          >
            Our Premium Services
          </h2>
          <p
            style={{
              color: "#6b7280",
              fontSize: "1.25rem",
              maxWidth: "42rem",
              margin: "0 auto",
              lineHeight: "1.8",
            }}
          >
            Comprehensive photography and videography solutions crafted to preserve your most precious moments forever
          </p>
        </motion.div>

        {/* Service cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "6rem 2.5rem",
            // rowGap: "3.5rem",
            alignItems: "stretch",
          }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ scale: 1.02, y: -8 }}
                style={{
                  position: "relative",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "1.5rem",
                    padding: "2rem",
                    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.08)",
                    border: "2px solid #f9a8d4",
                    transition: "all 0.3s ease",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Decorative corner gradient */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: "120px",
                      height: "120px",
                      background: `linear-gradient(135deg, ${service.color}15, transparent)`,
                      borderBottomLeftRadius: "100%",
                      borderTopRightRadius: "1.5rem",
                    }}
                  />

                  {/* Icon with enhanced animation */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      width: "80px",
                      height: "80px",
                      background: service.gradient,
                      borderRadius: "1.25rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.5rem",
                      boxShadow: `0 8px 20px ${service.color}40`,
                      position: "relative",
                      transform: "rotate(-5deg)",
                    }}
                  >
                    <Icon size={40} color="white" strokeWidth={2.5} />
                    
                    {/* Animated glow effect */}
                    <motion.div
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.3, 0, 0.3],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{
                        position: "absolute",
                        inset: -12,
                        borderRadius: "1rem",
                        background: service.gradient,
                        opacity: 0.3,
                      }}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "1.5rem",
                      color: "#111827",
                      marginBottom: "1rem",
                      fontWeight: "700",
                      lineHeight: "1.3",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      color: "#6b7280",
                      marginBottom: "1.5rem",
                      lineHeight: "1.7",
                      fontSize: "0.975rem",
                      flex: "0 0 auto",
                    }}
                  >
                    {service.description}
                  </p>

                  {/* Divider */}
                  <div
                    style={{
                      height: "2px",
                      background: `linear-gradient(to right, ${service.color}40, transparent)`,
                      marginBottom: "1.5rem",
                      borderRadius: "2px",
                    }}
                  />

                  {/* Features */}
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, flex: 1 }}>
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: index * 0.08 + idx * 0.05,
                        }}
                        style={{
                          color: "#374151",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                          marginBottom: "0.875rem",
                          fontSize: "0.925rem",
                          lineHeight: "1.6",
                        }}
                      >
                        <motion.span
                          whileHover={{ scale: 1.3, rotate: 360 }}
                          style={{
                            color: service.color,
                            fontWeight: "bold",
                            fontSize: "1.1rem",
                            flexShrink: 0,
                            display: "inline-block",
                            marginTop: "1px",
                          }}
                        >
                          ✓
                        </motion.span>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Bottom accent line */}
                  <div
                    style={{
                      marginTop: "1.5rem",
                      height: "4px",
                      background: service.gradient,
                      borderRadius: "2px",
                      width: "60%",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to action section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: "6rem",
            textAlign: "center",
            background: "linear-gradient(135deg, #fff, #fdf2f8)",
            borderRadius: "1.5rem",
            padding: "3rem 2rem",
            boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
            border: "2px solid #fbcfe8",
          }}
        >
          <h3
            style={{
              fontSize: "1.875rem",
              marginBottom: "1rem",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Need a Custom Package?
          </h3>
          <p style={{ color: "#6b7280", marginBottom: "2rem", fontSize: "1.05rem", maxWidth: "36rem", margin: "0 auto 2rem" }}>
            We understand every event is unique. Let's discuss your specific requirements and create a tailored solution that perfectly fits your vision and budget.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              window.open(
                "https://docs.google.com/forms/d/e/1FAIpQLSf4M0iIjjrsvHnMYiu-Iy3VhuGoFyXMEoT_rVcWKQDs2O7WVQ/viewform?usp=dialog"
              );
            }}
            style={{
              background: "linear-gradient(135deg, #ec4899, #ef4444)",
              color: "#fff",
              padding: "1rem 2.5rem",
              fontSize: "1.05rem",
              fontWeight: "600",
              border: "none",
              borderRadius: "0.875rem",
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(236, 72, 153, 0.3)",
              transition: "all 0.3s",
            }}
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}