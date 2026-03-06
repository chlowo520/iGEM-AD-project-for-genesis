"use client";
import { motion } from "framer-motion";

export default function Data() {
  const graph1 = [12, 18, 26, 31, 40, 52];
  const graph2 = [8, 15, 22, 28, 37, 45];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#ffffff", color: "#0b1f3a", padding: "60px" }}>
      <h1 style={{ fontSize: "48px", marginBottom: "40px" }}>Data</h1>

      {/* GRAPH 1 */}
      <section style={{ marginBottom: "120px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Experimental Results 1</h2>
        <svg width="600" height="300" style={{ marginBottom: "40px" }}>
          {/* X & Y axes */}
          <line x1="50" y1="250" x2="550" y2="250" stroke="#0b1f3a" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="250" stroke="#0b1f3a" strokeWidth="2" />
          
          {/* Data points */}
          {graph1.map((value, i) => {
            const x = 50 + i * 80;
            const y = 250 - value * 3;
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r={5}
                fill="#c9374c"
                whileHover={{ scale: 2, fill: "#76101e" }}
              />
            );
          })}

          {/* Optional connecting lines */}
          {graph1.map((value, i) => {
            if (i === 0) return null;
            const x1 = 50 + (i - 1) * 80;
            const y1 = 250 - graph1[i - 1] * 3;
            const x2 = 50 + i * 80;
            const y2 = 250 - graph1[i] * 3;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9374c" strokeWidth="1" />;
          })}
        </svg>
      </section>

      {/* GRAPH 2 */}
      <section style={{ marginBottom: "120px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Experimental Results 2</h2>
        <svg width="600" height="300" style={{ marginBottom: "40px" }}>
          {/* X & Y axes */}
          <line x1="50" y1="250" x2="550" y2="250" stroke="#0b1f3a" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="250" stroke="#0b1f3a" strokeWidth="2" />
          
          {graph2.map((value, i) => {
            const x = 50 + i * 80;
            const y = 250 - value * 3;
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r={5}
                fill="#133769"
                whileHover={{ scale: 2, fill: "#76101e" }}
              />
            );
          })}

          {graph2.map((value, i) => {
            if (i === 0) return null;
            const x1 = 50 + (i - 1) * 80;
            const y1 = 250 - graph2[i - 1] * 3;
            const x2 = 50 + i * 80;
            const y2 = 250 - graph2[i] * 3;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#133769" strokeWidth="1" />;
          })}
        </svg>
      </section>

      {/* IMAGE PLACEHOLDERS */}
      <section style={{ marginBottom: "200px" }}>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              width: "100%",
              height: "250px",
              backgroundColor: "#c2dde4",
              marginBottom: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "12px",
            }}
          >
            Image Placeholder
          </div>
        ))}
      </section>

      {/* TEXT PLACEHOLDERS FOR SCROLLABILITY */}
      <section style={{ marginBottom: "300px" }}>
        {[...Array(12)].map((_, i) => (
          <p key={i} style={{ marginBottom: "40px" }}>xxx</p>
        ))}
      </section>

      {/* EXTRA GRAPHIC ANIMATIONS */}
      <section style={{ marginBottom: "400px", position: "relative", height: "300px" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Interactive Animated Elements</h2>
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              width: 15 + Math.random() * 20,
              height: 15 + Math.random() * 20,
              borderRadius: "50%",
              backgroundColor: i % 2 === 0 ? "#c9374c" : "#133769",
              top: Math.random() * 250,
              left: Math.random() * 550,
            }}
            animate={{ y: [0, -100, 0], x: [0, 50, 0], opacity: [0.7, 0.2, 0.7] }}
            transition={{ repeat: Infinity, duration: 4 + i * 0.5, ease: "easeInOut" }}
          />
        ))}
      </section>

      {/* ADDITIONAL PLACEHOLDERS TO MAKE PAGE REALLY LONG */}
      <section style={{ marginBottom: "500px" }}>
        {[...Array(15)].map((_, i) => (
          <p key={i} style={{ marginBottom: "60px" }}>xxx</p>
        ))}
      </section>
    </div>
  );
}