"use client";
import Link from "next/link";

const colors = {
  primary: "#0b1f3a",
  deepRed: "#76101e",
  accentBlue: "#133769",
  brightRed: "#c9374c",
  lightBlue: "#c2dde4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0 }}>
        {/* NAVBAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 40px",
            background: colors.primary,
            color: "white",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <h2 style={{ margin: 0 }}>iGEM AD Project</h2>

          <div style={{ display: "flex", gap: "25px" }}>
            <Link href="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
            <Link href="/overview" style={{ color: "white", textDecoration: "none" }}>Overview</Link>
            <Link href="/experiments" style={{ color: "white", textDecoration: "none" }}>Experiments</Link>
            <Link href="/data" style={{ color: "white", textDecoration: "none" }}>Data</Link>
            <Link href="/methods" style={{ color: "white", textDecoration: "none" }}>Methods</Link>
          </div>
        </div>

        {/* Main Content */}
        {children}
      </body>
    </html>
  );
}