import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "40px 20px",
        minHeight: "90vh",
        background: "linear-gradient(135deg, #003F46, #005960)",
      }}
    >
      {/* Left Content with Rectangle Background */}
      <div
        style={{
          flex: "1 1 400px",
          maxWidth: "600px",
          position: "relative",
          padding: "30px",
        }}
      >
        {/* Rectangle background image */}
        {/* <img
          src="/rectangle.png" // 
          alt="Background Rectangle"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "12px",
            zIndex: -1, 
          }}
        /> */}

        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 60px)",
            fontWeight: "bold",
            color: "#F9A825",
            marginBottom: "10px",
          }}
        >
          BIG DREAMS
        </h1>
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 60px)",
            fontWeight: "bold",
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          SMALL BUDGET
        </h1>

        <p style={{ fontSize: "18px", lineHeight: "1.6", marginBottom: "30px", color: "#fff" }}>
          Every business deserves a chance to shine—without breaking the bank.
          <br />
          Let <b>Nexus India</b> help you build your future online.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginBottom: "20px" }}>
          <button
            style={{
              backgroundColor: "#F9A825",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Register your Business
          </button>

          <button
            style={{
              background: "transparent",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Learn more &gt;&gt;
          </button>
        </div>

        <p style={{ fontSize: "14px", color: "#fff" }}>
          For further enquiries,{" "}
          <a href="#" style={{ color: "white", textDecoration: "underline" }}>
            Contact us
          </a>
        </p>
      </div>

      {/* Right Image */}
      <div style={{ flex: "1 1 300px", textAlign: "center", marginTop: "20px" }}>
        <Image
          src="/plant-img.png" 
          alt="Plant"
          width={400}
          height={400}
          style={{ maxWidth: "100%", height: "auto", objectFit: "contain" }}
        />
      </div>
    </section>
  );
}
