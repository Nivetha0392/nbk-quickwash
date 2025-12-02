import React from "react";
import girl from "../assets/girl.png";
import g1 from "../assets/g1.png";
import g2 from "../assets/g2.png";

const Maincontent = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "40px 20px",
        color: "white",
        background: "linear-gradient(135deg, #A56CEF, #580485)",
        flexWrap: "wrap",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* LEFT TEXT SECTION */}
      <div
        style={{
          flex: "1 1 400px",
          maxWidth: "500px",
          padding: "20px",
        }}
      >
        <p style={{ fontSize: "20px", marginBottom: "10px" }}>
          Professional Laundry Service
        </p>

        <h1
          style={{
            fontSize: "40px",
            margin: "10px 0",
            lineHeight: "1.2",
          }}
        >
          A better you start with clean clothes
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti,
          excepturi?
        </p>

        <button
          style={{
            backgroundColor: "black",
            color: "white",
            padding: "12px 28px",
            border: "none",
            borderRadius: "30px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Pick Up Now
        </button>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div
        style={{
          flex: "1 1 300px",
          position: "relative",
          height: "480px",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "flex-end",
        }}
      >
        <img
          src={girl}
          alt="girl"
          style={{
            height: "750px",
            objectFit: "contain",
            zIndex: 3,
            position: "absolute",
            bottom: "-150px",
            right: "70px",
          }}
        />

        {/* Floating Small Circular Images */}
        <img
          src={g1}
          alt="g1"
          style={{
            width: "80px",
            borderRadius: "50%",
            position: "absolute",
            top: "200px",
            right: "500px",
            zIndex: 2,
          }}
        />

        <img
          src={g2}
          alt="g2"
          style={{
            width: "120px",
            borderRadius: "50%",
            position: "absolute",
            top: "20px",
            right: "350px",
            zIndex: 1,
          }}
        />
      </div>
    </div>
  );
};

export default Maincontent;
