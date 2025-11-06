import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

interface PackagesProps {
  onBookingClick: () => void;
}

export function Packages({ onBookingClick }: PackagesProps) {
  const packages = [
    {
      name: "Small Traditional Packages",
      features: [
        "<em><b>Birthday, Ring Ceremony, Reception</b></em>",
        "<em>Event Day – Six Hours Services</em>",
        "<b>1-</b> Traditional Videography",
        "2- Traditional Photography",
        "",
        "<em>Deliverables Item</em>",
        "1- We will provide a total soft copy in the party drive",
        "2- Photo Book (100 Photos), 20 Page Album (Extra Page Rs 400/- per page)",
        "3- Final Edited Video in PenDrive (2.0) – Approx. 25 to 30 mins",
        "4- Teaser (Highlight) – 45 sec to 2 min approx.",
        "5- Save The Date Image",
        "6- Photo Frame",
        "",
        "<em>Total Rs 25,000/-</em>",
        "<em>Out Of Jaunpur – Stay, Fooding and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 5,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After Final Payment</em>",
      ],
      color: ["#ec4899", "#db2777"],
      popular: false,
    },

    {
      name: "Premium Pre-Wedding One Day Package",

      // duration: "Full Wedding Coverage",

      features: [
        "<em>Six to Eight Hours Services</em>",
        "1- Cinematic Camera With Gimbal",
        "2- Candid Photography",
        "3- Drone",
        "4- Spot Boy",
        "5- We Will Shoot At Free Locations",
        "",
        "<em>Deliverables Item</em>",
        "1- We Will Provide a Total Soft Copy In the Client Drive (After Completing the Editing Work)",
        "2- Photo Album (75 Photos) 20 Page (Approx.) (Extra Page Rs 500/- Per Page)",
        "3- Final Edited Pre-Wedding Video In PenDrive (3.0) (As Per Your Songs)",
        "4- 10 Edited Countdown Pics For Social Media Or One Reel",
        "5- Intro – 30 Sec (Coming Soon Video)",
        "",
        "<em>Total Rs 50,000/-</em>",
        "<em>Gift Pack – Minibook (Small Album), Save The Video & Image, Photo Frame</em>",
        "<em>Out Of Prayagraj, Jaunpur, Varanasi – Stay, Fooding, and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 10,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After 25 to 45 Days, When Received Final Selected Photos</em>",
      ],
      color: ["#f87171", "#ec4899"],
      popular: true,
    },
    {
      name: "Wedding Traditional Package - For One Days",

      // duration: "Multi-Day",

      features: [
        "<em>Event Day-Time 11 AM To Next Day Till Vadai (Max Time 8:00 AM)</em>",
        "1- Traditional Videography",
        "2- Traditional Photography",
        "",
        "<em>Deliverables Item</em>",
        "1- We Will Provide a Total Soft Copy In the Party Drive",
        "2- Photo Book (200 Photos), 30 Page Album (Extra Page Rs 400/- Per Page)",
        "3- Final Edited Video in PenDrive (3.0) (60 to 90 Min Approx)",
        "4- Wedding Highlight 3-4 Min Approx.",
        "5- Save The Date Video",
        "6- Photo Frame",
        "",
        "<em>Total Rs 55,000/-</em>",
        "<em>Extra Program Rs 10K Per Day (Six Hours Services)</em>",
        "<em>Out Of Jaunpur – Stay, Fooding, and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 5,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After 45 to 60 Days, When Received Final Selected Photo</em>",
      ],
      color: ["#db2777", "#ef4444"],
      popular: false,
    },
    {
      name: "Premium Pre-Wedding Two Days Package",
      features: [
        "<em>Six to Eight Hours Services</em>",
        "1- Cinematic Camera With Gimbal",
        "2- Candid Photography",
        "3- Drone",
        "4- Spot Boy",
        "5- We Will Shoot At Free Locations",
        "",
        "<em>Deliverables Item</em>",
        "1- We Will Provide a Total Soft Copy In the Client Drive (After Completing the Editing Work)",
        "2- Photo Album (75 Photos), 20 Page Album (Approx.) (Extra Page Rs 500/- Per Page)",
        "3- Final Edited Pre-Wedding Video In PenDrive (3.0) (As Per Your Songs)",
        "4- 10 Edited Countdown Pics For Social Media Or One Reel",
        "5- Intro – 30 Sec (Coming Soon Video)",
        "",
        "<em>Total Rs 65,000/-</em>",
        "<em>Gift Pack – Minibook (Small Album), Save The Video & Image, Photo Frame</em>",
        "<em>Out Of Prayagraj, Jaunpur, Varanasi – Stay, Fooding, and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 10,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After 15 to 25 Days, When Received Final Selected Photos</em>",
      ],
      color: ["#ec4899", "#db2777"],
      popular: false,
    },
    {
      name: "Wedding Photography Package – For Two Days",
      features: [
        "<em>Day One – Time – 6 Hours Services</em>",
        "1- Cinematic Camera",
        "2- Cinematic Camera With Gimbal",
        "3- Traditional Photography",
        "4- Candid Photography",
        "5- Studio Light {As Per requirement}",
        "",
        "<em>Wedding Day – Time 10:30 AM To Next Day Till Vadai (Max Time 8:00 AM)</em>",
        "1- Cinematic Camera",
        "2- Cinematic Camera With Gimbal",
        "3- Traditional Photography",
        "4- Candid Photography",
        "5- Drone {As Per requirement}",
        "6- Studio Light {As Per requirement}",
        "",
        "<em>Deliverables Item</em>",
        "1- We Will Provide a Total Soft Copy In the Client Drive (After Completing the Editing Work)",
        "2- Album (350 Photos), 30+30 Page Album (Extra Rs 500/- Per Page)",
        "3- Final Edited Wedding Video in PenDrive x 2 (3.0) (45 to 60 Minutes Approx.) (Extra Rs 200/- Per Minute)",
        "4- Wedding Highlights – 5-6 Minutes Approx.",
        "5- Teaser – 30 Sec (Coming Soon Video)",
        "6- Two Reels",
        "7- 25 Couple Photos Next Day Delivery with Edit",
        "",
        "<em>Total Rs 1,35,000/-</em>",
        "<em>Gift Pack – 2 Mini-books (Small Album), Save The Date Video & Image, 1 Photo Frame, 2 Table Calendars, 2 Table Watches</em>",
        "<em>Out Of Jaunpur – Stay, Fooding, and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 10,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After 45 to 60 Days, When Received Final Selected Photo</em>",
      ],
      color: ["#ef4444", "#ec4899"],
      popular: true,
    },
    {
      name: "Wedding Photography Package – For Three Days",
      features: [
        "<em>1st Day & 2nd Day – Time – 6 Hours Services</em>",
        "1- Cinematic Camera",
        "2- Cinematic Camera With Gimbal",
        "3- Traditional Photography",
        "4- Candid Photography",
        "5- Studio Light {As Per Requirement}",
        "",
        "<em>Wedding Day – Time 10:30 AM To Next Day Till Vidai (Max Time 8:00 AM)</em>",
        "1- Cinematic Camera",
        "2- Cinematic Camera With Gimbal",
        "3- Traditional Photography",
        "4- Candid Photography",
        "5- Drone {As Per Requirement}",
        "6- Studio Light {As Per Requirement}",
        "",
        "<em>Deliverables Item</em>",
        "1- We Will Provide a Total Soft Copy In the Client Drive (After Completing the Editing Work)",
        "2- Album (400 Photos), 40+40 Page Album (Extra Rs 500/- Per Page)",
        "3- Final Edited Wedding Video in PenDrive x 2 (3.0) (60 to 75 Minutes Approx.) (Extra Rs 200/- Per Minute)",
        "4- Wedding Highlights – 7-10 Minutes Approx.",
        "5- Teaser – 2 Minute (Coming Soon Video)",
        "6- 6 Reels",
        "7- 25 Couple Photos Edited in HD Quality",
        "",
        "<em>Total Rs 1,70,000/-</em>",
        "<em>Gift Pack – 2 Mini-books (Small Album), 2 Save The Date Video & Image, 2 LED Photo Frames, 2 Table Calendars, 2 Table Watches</em>",
        "<em>Out Of Jaunpur – Stay, Fooding, and Transport Extra</em>",
        "",
        "<em>Booking Amount – Rs 25,000</em>",
        "50% Advance Payment Before Work",
        "30% After Program",
        "20% With Deliverables Item",
        "",
        "<em>Note – Deliverables Item Delivered After 45 to 60 Days, When Received Final Selected Photos</em>",
      ],
      color: ["#ef4444", "#ec4899"],
      popular: true,
    },
  ];

  return (
    <section
      style={{
        padding: "5rem 0",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(to bottom right, #fdf2f8, #fff, #fdf2f8)",
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: "5rem",
          left: "2.5rem",
          width: "16rem",
          height: "16rem",
          backgroundColor: "#f9a8d4",
          borderRadius: "50%",
          filter: "blur(6rem)",
          opacity: 0.2,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5rem",
          right: "2.5rem",
          width: "16rem",
          height: "16rem",
          backgroundColor: "#f87171",
          borderRadius: "50%",
          filter: "blur(6rem)",
          opacity: 0.2,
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <Star
            size={48}
            fill="#db2777"
            style={{ margin: "0 auto 1rem", color: "#db2777" }}
          />
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "1rem",
              color: "#111827",
            }}
          >
            Wedding Packages
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              maxWidth: "32rem",
              margin: "0 auto",
              color: "#4b5563",
            }}
          >
            Choose the perfect package for your special day
          </p>
        </motion.div>

        {/* Package Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.06, y: -19 }}
              style={{ position: "relative" }}
            >
              {/* Popular Badge */}
              {/* {pkg.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  style={{
                    position: "absolute",
                    top: "-1rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                  }}
                >
                  <div
                    style={{
                      background: "linear-gradient(to right, #ec4899, #ef4444)",
                      color: "#fff",
                      padding: "0.5rem 1.5rem",
                      borderRadius: "9999px",
                      boxShadow: "0 10px 15px rgba(0,0,0,0.2)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Star size={16} fill="#fff" />
                    <span>Most Popular</span>
                  </div>
                </motion.div>
              )} */}

              <div
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "2rem",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  overflow: "hidden",
                  border: pkg.popular
                    ? "4px solidrgb(240, 71, 164)"
                    : "4px solidrgb(240, 71, 164)",
                  height: "100%",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    background: `linear-gradient(to bottom right, ${pkg.color[0]}, ${pkg.color[1]})`,
                    padding: "2rem",
                    textAlign: "center",
                    color: "#fff",
                  }}
                >
                  <h3 style={{ fontSize: "1.855rem", marginBottom: "0.5rem" }}>
                    {pkg.name}
                  </h3>
                </div>

                {/* Content */}
                <div style={{ padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "auto" }}>
                  <ul
                    style={{
                      marginBottom: "2rem",
                      padding: 0,
                      listStyle: "none",
                    }}
                  >
                    {pkg.features.map((feature, i) => {
                      // Trim whitespace to detect empty or divider lines
                      const clean = feature.trim();

                      // Skip rendering tick icon for empty or italic-only lines
                      const isItalicOnly =
                        clean.startsWith("<em>") && clean.endsWith("</em>");
                      const isEmpty = clean === "";

                      return (
                        <li
                          key={i}
                          className={`flex items-start gap-4 ${
                            isEmpty ? "hidden" : ""
                          }`}
                        >
                          {/* Show tick only if it’s not a heading */}

                          <span
                            style={{
                              color: isItalicOnly ? "#db2777" : "#374151",
                              fontStyle: isItalicOnly ? "italic" : "normal",
                              fontWeight: isItalicOnly ? "1000" : "400",
                            }}
                            dangerouslySetInnerHTML={{ __html: feature }}
                          ></span>
                        </li>
                      );
                    })}
                  </ul>

                  <button
                    onClick={() => {
                      window.open(
                        "https://docs.google.com/forms/d/e/1FAIpQLScF7TP6y4nytPfCL-boOCnOOE__3qJ8Trmp0wg26iL66xt4Ww/viewform?usp=publish-editor"
                      );
                    }}
                    style={{
                      width: "100%",
                      padding: "1.5rem",
                      fontSize: "1.125rem",
                      color: "#fff",
                      background: pkg.popular
                        ? "linear-gradient(to right, #ec4899, #ef4444)"
                        : "#111827",
                      border: "none",
                      borderRadius: "1rem",
                      cursor: "pointer",
                      boxShadow: "0 10px 15px rgba(0,0,0,0.2)",
                      transition: "all 0.3s",
                    }}
                  >
                    Book This Package
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: "4rem",
            textAlign: "center",
            backgroundColor: "#fff",
            borderRadius: "1rem",
            padding: "2rem",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            border: "2px solid #fbcfe8",
          }}
        >
          <h3
            style={{
              fontSize: "1.5rem",
              marginBottom: "1rem",
              color: "#111827",
            }}
          >
            Custom Add-ons Available
          </h3>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1rem",
              color: "#4b5563",
            }}
          >
            {[
              "Photo Booth",
              "Additional Hours",
              "Extra Albums",
              "Canvas Prints",
              "Livestreaming",
            ].map((addon, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: "#fbcfe8",
                  padding: "0.5rem 1rem",
                  borderRadius: "9999px",
                  fontSize: "0.875rem",
                }}
              >
                {addon}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
