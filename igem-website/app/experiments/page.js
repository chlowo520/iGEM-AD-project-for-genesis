"use client";

export default function Experiments() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#ffffff", color: "#0b1f3a", padding: "60px" }}>
      <h1 style={{ fontSize: "48px", marginBottom: "30px" }}>Experiments</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "120px" }}>
        <div>
          <h3>Experiment 1</h3>
          <p>xxx</p>
        </div>
        <div style={{ width: "100%", height: "200px", backgroundColor: "#c2dde4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          Image Placeholder
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "120px" }}>
        <div style={{ width: "100%", height: "200px", backgroundColor: "#c2dde4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          Image Placeholder
        </div>
        <div>
          <h3>Experiment 2</h3>
          <p>xxx</p>
        </div>
      </div>

      <section style={{ marginBottom: "200px" }}>
        <h2>Additional Experiments</h2>
        <p>xxx</p>
        <div style={{ width: "100%", height: "200px", backgroundColor: "#c2dde4", marginTop: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          Image Placeholder
        </div>
      </section>
    </div>
  );
}