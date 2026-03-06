"use client";
import { motion } from "framer-motion";

const colors = {
  primary: "#0b1f3a",
  deepRed: "#76101e",
  accentBlue: "#133769",
  brightRed: "#c9374c",
  lightWhite: "#ffffff",
};

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", overflowX: "hidden" }}>
      
      {/* HERO SECTION */}
      <section
        style={{
          height: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accentBlue})`,
          color: "white",
          textAlign: "center",
          padding: "0 40px"
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontSize: "60px", marginBottom: "20px" }}
        >
          Non‑Invasive Peripheral Artery Disease Treatment
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          style={{ maxWidth: "700px", fontSize: "20px" }}
        >
          Using High‑Intensity Focused Ultrasound to break down arterial plaque.
        </motion.p>

        {/* HIFU WAVE VISUALIZATION */}
        <div style={{ marginTop: "50px", position: "relative" }}>
          {[1, 2, 3].map((wave) => (
            <motion.div
              key={wave}
              animate={{ scale: [1, 2], opacity: [0.6, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: wave * 0.5 }}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: `4px solid ${colors.accentBlue}`,
                position: "absolute",
                left: "-60px",
                top: "-60px"
              }}
            />
          ))}
          <div
            style={{
              width: "20px",
              height: "20px",
              background: colors.accentBlue,
              borderRadius: "50%"
            }}
          />
        </div>
      </section>

      {/* SCROLLABLE CONTENT BELOW HERO */}
      <section style={{ padding: "80px 40px", backgroundColor: colors.lightWhite, color: "#0b1f3a" }}>
        {/* SUMMARY OF ATHEROSCLEROSIS */}
        <section style={{ marginBottom: "120px" }}>
          <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>What is Atherosclerosis?</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8" }}>
            Atherosclerosis is a common cardiovascular disease caused by buildup of fatty deposits (plaques) in the arteries, which can lead to heart attacks, strokes, and peripheral artery disease (PAD). It is often silent until severe complications occur, and treatment options are limited and sometimes invasive.
          </p>
        </section>

        {/* OUR ULTRASOUND SOLUTION */}
        <section style={{ marginBottom: "120px" }}>
          <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Our Ultrasound Solution</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8" }}>
            We use High-Intensity Focused Ultrasound (HIFU) to non-invasively break down plaque in arteries. HIFU focuses sound waves precisely on the target area, generating heat and microbubbles to ablate plaque without harming surrounding tissue. This approach allows for safer, faster, and more accessible treatment for PAD and other atherosclerotic conditions.
          </p>
        </section>

        {/* PLACEHOLDER ADDITIONAL CONTENT */}
        <section style={{ marginBottom: "200px" }}>
          <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Additional Home Page Content</h2>
          <p>xxx</p>
          <p>xxx</p>
          <p>xxx</p>
          <p>xxx</p>
        </section>
      </section>
    </div>
  );
}