import React from "react";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p2.png";

const Process = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
      <div>
        <p style={{ fontSize: "22px", marginBottom: "0" }}>Our Process</p>
        <h1 style={{ fontSize: "36px", margin: "0" }}>Big Laundry. Big Benefits.</h1>
      </div>

      {/* Images Wrapper */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start", // align images at top
          justifyContent: "center",
          gap: "80px",
          flexWrap: "wrap",
          marginTop: "10px", // 10px gap below text
        }}
      >
        {/* LEFT IMAGE */}
        <img
          src={p2}
          alt="p2"
          style={{
            width: "140px",
            height: "280px",
            objectFit: "contain",
          }}
        />

        {/* CENTER IMAGE */}
        <img
          src={p1}
          alt="p1"
          style={{
            width: "540px",
            height: "270px",
            objectFit: "contain",
          }}
        />

        {/* RIGHT IMAGE */}
        <img
          src={p3}
          alt="p3"
          style={{
            width: "140px",
            height: "280px",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};

export default Process;
