"use client";
import { motion } from "framer-motion";

export default function Overview() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#ffffff", color: "#0b1f3a", padding: "60px" }}>
      <h1 style={{ fontSize: "48px", marginBottom: "40px" }}>Project Overview</h1>

      {/* ARTERY + BLOOD FLOW ANIMATION */}
      <div style={{ position: "relative", width: "100%", height: "250px", overflow: "hidden", marginBottom: "80px" }}>
        <svg width="100%" height="100%">
          <rect x="0" y="100" width="100%" height="50" fill="#ffdede" rx="25" />
          <motion.circle
            cx="30%"
            cy="125"
            r="15"
            fill="#c9374c"
            animate={{ r: [15, 20, 15] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </svg>

        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              top: 115 + Math.random() * 10,
              width: 15,
              height: 15,
              backgroundColor: "#c1121f",
              borderRadius: "50%",
            }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 5 + i }}
          />
        ))}

        <motion.div
          style={{
            position: "absolute",
            top: 90,
            left: "50%",
            width: 50,
            height: 50,
            border: "3px solid #133769",
            borderRadius: "50%",
          }}
          animate={{ scale: [1, 2], opacity: [0.7, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </div>

      {/* FULL ARTERY ABSTRACT / PAD TEXT */}
      <section style={{ marginBottom: "120px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>About Atherosclerosis & PAD</h2>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          Atherosclerosis is the leading cause of death in the world and one of the most prevalent diseases due to its lack of early symptoms and sudden complications like myocardial infarction and strokes. One atherosclerotic disease is peripheral artery disease (PAD), which occurs due to a blockage or narrowing of the femoral, popliteal, and tibial arteries. Current treatments for PAD are preventative measures or invasive surgeries, which have limitations in access and effectiveness.
        </p>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          This is the plight of most patients with a disease called Atherosclerosis. And what's worse? According to statistics, it is (insert %) likely that if you carry this disease, you will die a (painful, wrenching) death by (insert death; stroke, etc?) by the end of the year. Atherosclerosis (“gruel hardening”) is the leading cause of death worldwide, causing nearly 18 million deaths in just (insert year). It occurs when there is an accumulation of fatty deposits (“bad cholesterols” called LDLs) in the blood and diet, forming hard plaques in arteries. The American diet, rich in fast foods, accelerates this problem.
        </p>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          Currently, Atherosclerosis is similar to diabetes in that there is no eliminatory cure for it. Plaque development is considered almost a natural part of aging; by age 60, most people have 50% of at least one artery blocked. Preventative measures merely limit progression rather than reverse the condition.
        </p>
      </section>

      {/* ULTRASOUND SOLUTION */}
      <section style={{ marginBottom: "120px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Our Non-Invasive Ultrasound Solution</h2>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          We invented a mechanism using High-Intensity Focused Ultrasound (HIFU) to remove large plaque depositions. This works without surgery. HIFU delivers high-intensity sound frequencies to a plaque location using a transducer. This triggers cavitation: microbubbles form and break apart plaque internally, sparing surrounding arteries.
        </p>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          Benefits:
          <ul style={{ marginTop: "10px", marginBottom: "20px" }}>
            <li>Non-invasive, no cuts or anesthesia required</li>
            <li>Same-day procedure, quick recovery</li>
            <li>Can monitor plaque destruction over time like chemotherapy treatment</li>
          </ul>
        </p>
        <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
          This technology may also be applied to other unwanted tissue deposits, like kidney stones, adenomyosis, and atheromas in coronary or carotid arteries. Portable, fast, and precise, it opens the possibility of significantly reducing deaths from atherosclerosis.
        </p>
      </section>

      {/* IMAGE PLACEHOLDERS */}
      <section style={{ marginBottom: "200px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Illustrations & Visuals</h2>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              width: "100%",
              height: "200px",
              backgroundColor: "#c2dde4",
              marginBottom: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Image Placeholder
          </div>
        ))}
      </section>

      {/* ADDITIONAL PLACEHOLDER CONTENT FOR SCROLLABILITY */}
      <section style={{ marginBottom: "300px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Further Details</h2>
        {[...Array(8)].map((_, i) => (
          <p key={i} style={{ marginBottom: "40px" }}>xxx</p>
        ))}
      </section>
    </div>
  );
}