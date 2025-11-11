import { motion } from "framer-motion";
import { Check, Star, Camera, Clock, Gift } from "lucide-react";

interface PackagesProps {
  onBookingClick: () => void;
}

export function Packages({ onBookingClick }: PackagesProps) {
  const packages = [
    {
      name: "Small Traditional Package",
      subtitle: "Perfect for intimate celebrations",
      features: [
        { text: "6 Hours of Professional Coverage", type: "duration", icon: "clock" },
        { text: "Traditional Videography & Photography", type: "service" },
        { text: "Ideal for birthdays, ring ceremonies, and receptions", type: "note" },
        { text: "", type: "divider" },
        { text: "What You'll Receive", type: "heading" },
        { text: "Complete soft copy collection via secure party drive", type: "item" },
        { text: "Premium 20-page photo album featuring 100 selected photos", type: "item" },
        { text: "Final edited video (25-30 minutes) on USB 2.0", type: "item" },
        { text: "Cinematic highlight teaser (45-120 seconds)", type: "item" },
        { text: "Custom save-the-date image design", type: "item" },
        { text: "Elegant commemorative photo frame", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹25,000", type: "price" },
        { text: "Additional charges apply for services outside Jaunpur (accommodation, meals, transport)", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Schedule", type: "heading" },
        { text: "Booking confirmation: ₹5,000", type: "payment" },
        { text: "50% advance before event • 30% post-event • 20% upon delivery", type: "payment" },
        { text: "Deliverables provided after final payment completion", type: "note" },
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
    {
      name: "Pre-Wedding",
      subtitle: "One Day Experience",
      features: [
        { text: "6-8 Hours of Cinematic Coverage", type: "duration", icon: "clock" },
        { text: "Cinematic camera with gimbal stabilization", type: "service" },
        { text: "1 candid photography", type: "service" },
        { text: "2 Spot boy", type: "service" },
        { text: "Shooting at free locations", type: "service" },
        { text: "", type: "divider" },
        { text: "Complete Deliverables Package", type: "heading" },
        { text: "Full soft copy collection in client's private drive", type: "item" },
        { text: "Luxury 20-page album with 75 curated photos(Extra page , Rs.500 /-per page)", type: "item" },
        { text: "Fully edited pre-wedding video on USB 3.0 (customized to your song choices)", type: "item" },
        { text: "10 edited countdown images for social media or 1 reel", type: "item" },
        { text: "30-second teaser intro (coming soon video)", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹50,000", type: "price" },
        { text: "Complimentary Gift Package", type: "heading" },
        { text: "Mini album, custom save-the-date video & image, photo frame", type: "gift" },
        { text: "Additional charges for locations outside Prayagraj, Jaunpur, Varanasi", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Schedule", type: "heading" },
        { text: "Booking confirmation: ₹10,000", type: "payment" },
        { text: "50% advance before shoot • 30% post-shoot • 20% with delivery", type: "payment" },
        { text: "Delivery within 25-45 days after receiving final photo selections", type: "note" },
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
    {
      name: "Premium Pre-Wedding",
      subtitle: "One Day Cinematic Experience",
      features: [
        { text: "6-8 Hours of Cinematic Coverage", type: "duration", icon: "clock" },
        { text: "Cinematic camera with gimbal stabilization", type: "service" },
        { text: "Professional candid photography", type: "service" },
        { text: "Aerial drone cinematography", type: "service" },
        { text: "1- Choreographer", type: "service" },
        { text: "Makeup Artist", type: "service" },
        { text: "Pre Wedding Props", type: "service" },
        { text: "Snacks and Lunch for 2 person", type: "service" },
        { text: "Dedicated spot assistant", type: "service" },
        { text: "Shooting at premium free locations", type: "service" },
        { text: "", type: "divider" },
        { text: "Complete Deliverables Package", type: "heading" },
        { text: "Full soft copy collection in client's private drive", type: "item" },
        { text: "Luxury 15-page album with 75 curated photos(Extra page , Rs.500 /-per page)", type: "item" },
        { text: "Fully edited pre-wedding video on USB 3.0 (customized to your song choices)", type: "item" },
        { text: "10 professionally edited countdown images for social media plus 1 reel", type: "item" },
        { text: "30-second teaser intro (coming soon video)", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹50,000", type: "price" },
        { text: "Complimentary Gift Package", type: "heading" },
        { text: "Mini album, custom save-the-date video & image, premium photo frame", type: "gift" },
        { text: "Additional charges for locations outside Prayagraj, Jaunpur, Varanasi", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Schedule", type: "heading" },
        { text: "Booking confirmation: ₹10,000", type: "payment" },
        { text: "50% advance before shoot • 25% post-shoot • 25% with delivery", type: "payment" },
        { text: "Delivery within 25-45 days after receiving final photo selections", type: "note" },
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
    {
      name: "Wedding Traditional",
      subtitle: "Complete Single Day Coverage",
      features: [
        { text: "Extended Coverage: 11 AM to Next Day Vidai (Max 8 AM)", type: "duration", icon: "clock" },
        { text: "Traditional videography & photography", type: "service" },
        { text: "", type: "divider" },
        { text: "Comprehensive Deliverables", type: "heading" },
        { text: "Complete soft copy archive via party drive", type: "item" },
        { text: "Deluxe 30-page album with 200 selected photographs", type: "item" },
        { text: "Final edited wedding video on USB 3.0 (60-90 minutes)", type: "item" },
        { text: "Wedding highlight reel (3-4 minutes)", type: "item" },
        { text: "Custom save-the-date video", type: "item" },
        { text: "Premium commemorative photo frame", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹55,000", type: "price" },
        { text: "Additional events: ₹10,000 per day (6-hour coverage)", type: "note" },
        { text: "Travel charges apply for destinations outside Jaunpur", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Terms", type: "heading" },
        { text: "Booking confirmation: ₹5,000", type: "payment" },
        { text: "50% advance • 30% after event • 20% upon delivery", type: "payment" },
        { text: "Delivery within 45-60 days after final photo selection", type: "note" },
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
    {
      name: "Pre-Wedding",
      subtitle: "Two Day Experience",
      features: [
        { text: "6-8 Hours Daily Professional Coverage", type: "duration", icon: "clock" },
        { text: "1-Cinematic Camera With Gimbal", type: "service" },
        { text: "1-Candid Photography ", type: "service" },
        { text: "1-Drone ", type: "service" },
        { text: "2 Spot Boy", type: "service" },
        { text: "We Will Shoot At Free Locations", type: "service" },
        { text: "", type: "divider" },
        { text: "Complete Package Includes", type: "heading" },
        { text: "We Will Provide a Total Soft Copy In the Client Drive ( After Completing the Editing Work ) ", type: "item" },
        { text: " Photo Album (75 Photo) 20 Page (Approx. ) (Extra Page, Rs-500/- Per Page) ", type: "item" },
        { text: "Final Edited Pre Wedding Video In PenDrive ( 3.0 ) (As Per Your Songs) ", type: "item" },
        { text: "10- Edited Countdown Pic For Social Media Or One Reels ", type: "item" },
        { text: "30-second cinematic teaser trailer", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹65,000", type: "price" },
        { text: "Exclusive Gift Collection", type: "heading" },
        { text: "Designer mini album, save the date video and image ,Photo Frame", type: "gift" },
        { text: "Outstation charges applicable beyond Prayagraj, Jaunpur, Varanasi", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Structure", type: "heading" },
        { text: "Booking deposit: ₹10,000", type: "payment" },
        { text: "50% pre-shoot • 30% post-shoot • 20% with final delivery", type: "payment" },
        { text: "Express delivery: 25-45 days after photo selection", type: "note" },
      ],
     color: ["#f87171", "#ec4899"],
     popular: true,
    },
    {
      name: "Premium Pre-Wedding",
      subtitle: "Two Day Luxury Experience",
      features: [
        { text: "6-8 Hours Daily Professional Coverage", type: "duration", icon: "clock" },
        { text: "Advanced cinematic camera with gimbal", type: "service" },
        { text: "Expert candid photography", type: "service" },
        { text: "Professional aerial drone shots", type: "service" },
        { text: "P1 Choreographer", type: "service" },
        { text: "1 Makeup Artist", type: "service" },
        { text: "Pre-Wedding props", type: "service" },
        { text: "2 Spot boys", type: "service" },
        { text: "Snacks and Lunch for 2 persons", type: "service" },
        { text: "Multiple free and paid location shoots", type: "service" },
        { text: "Transport (Personal)", type: "service" },
        { text: "", type: "divider" },
        { text: "Complete Package Includes", type: "heading" },
        { text: "Full resolution soft copies in secure client drive", type: "item" },
        { text: "Premium 25-page album featuring 125 best moments(Extra apge is Rs.500/- page)", type: "item" },
        { text: "Fully produced pre-wedding film on USB 3.0 (custom song selection)", type: "item" },
        { text: "10 social media-ready countdown images or 2 Instagram reel", type: "item" },
        { text: "30-second cinematic teaser trailer", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹65,000", type: "price" },
        { text: "Exclusive Gift Collection", type: "heading" },
        { text: "Designer mini album, save the date video and image , LED photo frame , table calendar, table watch ", type: "gift" },
        { text: "Outstation charges applicable beyond Prayagraj, Jaunpur, Varanasi", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Structure", type: "heading" },
        { text: "Booking deposit: ₹10,000", type: "payment" },
        { text: "50% pre-shoot • 25% post-shoot • 25% with final delivery", type: "payment" },
        { text: "Express delivery: 25-45 days after photo selection", type: "note" },
      ],
     color: ["#f87171", "#ec4899"],
     popular: true,
    },
    {
      name: "Wedding Photography Package – For Two Days",
      subtitle: "Premium Two Day Coverage",
      features: [
        { text: "Day 1: 6 Hours Premium Coverage", type: "duration", icon: "clock" },
        { text: "Multiple cinematic cameras & gimbal stabilization", type: "service" },
        { text: "Traditional & candid photography blend", type: "service" },
        { text: "Professional studio lighting (as needed)", type: "service" },
        { text: "", type: "divider" },
        { text: "Wedding Day: 10:30 AM to Next Day Vidai (Max 8 AM)", type: "duration", icon: "clock" },
        { text: "Full cinematic production setup", type: "service" },
        { text: "Aerial drone cinematography", type: "service" },
        { text: "Complete photography coverage", type: "service" },
        { text: "", type: "divider" },
        { text: "Premium Deliverables Suite", type: "heading" },
        { text: "Complete edited collection in private client drive", type: "item" },
        { text: "Luxury dual albums: 60 pages total featuring 350 photographs", type: "item" },
        { text: "Two USB 3.0 drives with full wedding film (45-60 minutes)", type: "item" },
        { text: "Extended highlight reel (5-6 minutes)", type: "item" },
        { text: "30-second cinematic teaser", type: "item" },
        { text: "Two Instagram-ready reels", type: "item" },
        { text: "Express delivery: 25 edited couple portraits within 24 hours", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹1,35,000", type: "price" },
        { text: "Luxury Gift Collection", type: "heading" },
        { text: "2 designer mini albums • Custom video & images • Premium frame • 2 table calendars • 2 desk watches", type: "gift" },
        { text: "Additional charges for destinations beyond Jaunpur", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Plan", type: "heading" },
        { text: "Booking confirmation: ₹10,000", type: "payment" },
        { text: "50% advance • 30% after wedding • 20% upon final delivery", type: "payment" },
        { text: "Complete delivery within 45-60 days of photo selection", type: "note" },
      ],
      color: ["#ef4444", "#ec4899"],
      popular: true,
    },
    {
      name: "Wedding Photography Package – For Three Days",
      subtitle: "Exclusive Three Day Experience",
      features: [
        { text: "Days 1 & 2: 6 Hours Premium Coverage Each", type: "duration", icon: "clock" },
        { text: "Multi-camera cinematic setup with gimbal", type: "service" },
        { text: "Comprehensive traditional & candid photography", type: "service" },
        { text: "Professional studio lighting arrangements", type: "service" },
        { text: "", type: "divider" },
        { text: "Wedding Day: 10:30 AM to Next Day Vidai (Max 8 AM)", type: "duration", icon: "clock" },
        { text: "Complete cinematic production team", type: "service" },
        { text: "Premium aerial drone coverage", type: "service" },
        { text: "Full-service photography & videography", type: "service" },
        { text: "", type: "divider" },
        { text: "Exclusive Deliverables Collection", type: "heading" },
        { text: "Comprehensive soft copy archive in secure client drive", type: "item" },
        { text: "Premium dual albums: 80 pages showcasing 400 photographs", type: "item" },
        { text: "Two USB 3.0 drives with complete wedding film (60-75 minutes)", type: "item" },
        { text: "Extended cinematic highlights (7-10 minutes)", type: "item" },
        { text: "2-minute professional teaser trailer", type: "item" },
        { text: "Six Instagram-optimized reels", type: "item" },
        { text: "25 HD-edited couple portraits", type: "item" },
        { text: "", type: "divider" },
        { text: "Investment: ₹1,70,000", type: "price" },
        { text: "Exclusive Premium Gift Suite", type: "heading" },
        { text: "2 luxury mini albums • 2 custom video sets • 2 LED photo frames • 2 calendars • 2 designer watches", type: "gift" },
        { text: "Outstation arrangements available for locations beyond Jaunpur", type: "note" },
        { text: "", type: "divider" },
        { text: "Payment Structure", type: "heading" },
        { text: "Premium booking: ₹25,000", type: "payment" },
        { text: "50% advance before event • 30% after celebration • 20% with delivery", type: "payment" },
        { text: "Professional delivery within 45-60 days after selection", type: "note" },
      ],
      color: ["#ef4444", "#ec4899"],
      popular: true,
    },
    {
      name: "Live telecast and Extra booking package",
      subtitle: "Perfect for intimate celebrations",
      features: [
        { text: "6 Hours of Service", type: "duration", icon: "clock" },
        { text: "1-Cinematic camera -Rs.8000/-", type: "service" },
        { text: "1-Candid photography -Rs.8000/-", type: "service" },
        { text: "", type: "divider" },
        { text: "1-Cinematic camera with Gimble -Rs.9000/-", type: "service" },
        { text: "1-Traditional and Videography -Rs 5000/-", type: "service" },
        { text: "Photobook album per page Rd 500/-", type: "service" },
        { text: "Drone Videography Rs.8000/-", type: "service" },
        { text: "1-Jimmy jib crane with camera + 4 Plasma TV 42 inchesRs.14000/-", type: "service" },
        { text: "LED Wall screen size 8x12 fit, For live telecast with camera and Cameraman Rs. 16000/-", type: "service" },
        { text: "Youtube Live from mobile Internet by one camera Rs. 12000/-", type: "service" },
        { text: "Facebook or youtube live from internet lease line full HD .Live Streaming by one camera Rs. 25000/-", type: "service" },
        { text: "", type: "divider" },
        { text: "Memorable Journey from childhood to becoming and elder by Photo and Video theme Rs. 10,000/-", type: "service" },
        { text: "Studio setup for photosession and RETURN GIFTS for guests , Photo-200 worth Rs. 25000/-", type: "service" },
        { text: "", type: "divider" },
        { text: "Payment Schedule", type: "service" },
        { text: "360 Selfie Booth Rs.8000/-", type: "service" },
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "clock":
        return <Clock size={16} style={{ color: "#db2777", flexShrink: 0 }} />;
      case "gift":
        return <Gift size={16} style={{ color: "#f59e0b", flexShrink: 0 }} />;
      default:
        return <Check size={16} style={{ color: "#10b981", flexShrink: 0 }} />;
    }
  };

  return (
    <section
      style={{
        padding: "5rem 0",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #fdf2f8 0%, #fff 50%, #fef3c7 100%)",
      }}
    >
      {/* Enhanced decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: "5rem",
          left: "2.5rem",
          width: "20rem",
          height: "20rem",
          backgroundColor: "#f9a8d4",
          borderRadius: "50%",
          filter: "blur(8rem)",
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5rem",
          right: "2.5rem",
          width: "20rem",
          height: "20rem",
          backgroundColor: "#f87171",
          borderRadius: "50%",
          filter: "blur(8rem)",
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "30rem",
          height: "30rem",
          backgroundColor: "#fbbf24",
          borderRadius: "50%",
          filter: "blur(10rem)",
          opacity: 0.15,
        }}
      />

      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "0 1rem",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ display: "inline-block" }}
          >
            <Star
              size={56}
              fill="#db2777"
              style={{ color: "#db2777", filter: "drop-shadow(0 4px 6px rgba(219, 39, 119, 0.3))" }}
            />
          </motion.div>
          <h2
            style={{
              fontSize: "3rem",
              marginBottom: "1rem",
              color: "#111827",
              fontWeight: "800",
              background: "linear-gradient(135deg, #db2777, #ef4444, #f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Our Premium Packages
          </h2>
          <p
            style={{
              fontSize: "1.25rem",
              maxWidth: "36rem",
              margin: "0 auto",
              color: "#6b7280",
              lineHeight: "1.8",
            }}
          >
            Tailored photography solutions to capture every precious moment of your celebration
          </p>
        </motion.div>

        {/* Package Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
            alignItems: "stretch",
          }}
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -12, transition: { duration: 0.3 } }}
              style={{ position: "relative", height: "100%", display: "flex" }}
            >
              <div
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "1.5rem",
                  boxShadow: "0 20px 40px rgba(219, 39, 119, 0.3)",
                  overflow: "hidden",
                  border: "3px solid #db2777",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  width: "100%",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    background: `linear-gradient(135deg, ${pkg.color[0]}, ${pkg.color[1]})`,
                    padding: "2rem 1.5rem",
                    textAlign: "center",
                    color: "#fff",
                    position: "relative",
                  }}
                >
                  <Camera size={32} style={{ margin: "0 auto 0.5rem" }} />
                  <h3 style={{ fontSize: "1.75rem", marginBottom: "0.5rem", fontWeight: "700" }}>
                    {pkg.name}
                  </h3>
                  <p style={{ fontSize: "0.95rem", opacity: 0.95, fontWeight: "400" }}>
                    {pkg.subtitle}
                  </p>
                </div>

                {/* Content */}
                <div style={{ padding: "2rem 1.75rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <ul
                    style={{
                      marginBottom: "2rem",
                      padding: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      flex: 1,
                    }}
                  >
                    {pkg.features.map((feature, i) => {
                      if (feature.type === "divider") {
                        return (
                          <li
                            key={i}
                            style={{
                              borderTop: "1px solid #f3e8ff",
                              margin: "0.5rem 0",
                            }}
                          />
                        );
                      }

                      if (feature.type === "heading") {
                        return (
                          <li
                            key={i}
                            style={{
                              fontWeight: "700",
                              fontSize: "1.05rem",
                              color: "#db2777",
                              marginTop: "0.5rem",
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <Star size={16} fill="#db2777" />
                            {feature.text}
                          </li>
                        );
                      }

                      if (feature.type === "price") {
                        return (
                          <li
                            key={i}
                            style={{
                              fontWeight: "800",
                              fontSize: "1.5rem",
                              color: "#111827",
                              background: "linear-gradient(135deg, #fdf2f8, #fef3c7)",
                              padding: "1rem",
                              borderRadius: "0.75rem",
                              textAlign: "center",
                              margin: "0.5rem 0",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {feature.text}
                          </li>
                        );
                      }

                      return (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.75rem",
                            fontSize: feature.type === "duration" ? "0.95rem" : "0.925rem",
                            color: feature.type === "note" ? "#6b7280" : "#374151",
                            fontWeight: feature.type === "duration" ? "600" : "400",
                            fontStyle: feature.type === "note" ? "italic" : "normal",
                            lineHeight: "1.6",
                          }}
                        >
                          {getIcon(feature.icon || "default")}
                          <span>{feature.text}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <motion.button
                    onClick={() => {
                      window.open(
                        "https://docs.google.com/forms/d/e/1FAIpQLSf4M0iIjjrsvHnMYiu-Iy3VhuGoFyXMEoT_rVcWKQDs2O7WVQ/viewform?usp=dialog"
                      );
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      width: "100%",
                      padding: "1.25rem",
                      fontSize: "1.05rem",
                      fontWeight: "600",
                      color: "#fff",
                      background: "linear-gradient(135deg, #ec4899, #ef4444)",
                      border: "none",
                      borderRadius: "0.875rem",
                      cursor: "pointer",
                      boxShadow: "0 8px 16px rgba(236, 72, 153, 0.3)",
                      transition: "all 0.3s",
                    }}
                  >
                    Reserve This Package
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: "4rem",
            textAlign: "center",
            background: "linear-gradient(135deg, #fff, #fdf2f8)",
            borderRadius: "1.5rem",
            padding: "2.5rem",
            boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
            border: "2px solid #fbcfe8",
          }}
        >
          <Gift size={40} style={{ color: "#db2777", margin: "0 auto 1rem" }} />
          <h3
            style={{
              fontSize: "1.75rem",
              marginBottom: "1rem",
              color: "#111827",
              fontWeight: "700",
            }}
          >
            Customize Your Experience
          </h3>
          <p style={{ color: "#6b7280", marginBottom: "1.5rem", fontSize: "1.05rem" }}>
            Enhance your package with premium add-ons tailored to your needs
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            {[
              { name: "Photo Booth", icon: "📸" },
              { name: "Additional Hours", icon: "⏰" },
              { name: "Extra Albums", icon: "📖" },
              { name: "Canvas Prints", icon: "🖼️" },
              { name: "Live Streaming", icon: "📡" },
            ].map((addon, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.1, y: -4 }}
                style={{
                  background: "linear-gradient(135deg, #fbcfe8, #fde68a)",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                  color: "#374151",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span>{addon.icon}</span>
                {addon.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}