import React from "react";
import Wat from "../assets/wat.png";

const What = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.subHeading}>What We Offer</h2>
      <h1 style={styles.heading}>We make life easier</h1>
      <img src={Wat} alt="wat" style={styles.image} />
      <button style={styles.button}>Book Now</button>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#2E073F", // dark background
    color: "white", // default text color
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // center horizontally
    justifyContent: "center", // center vertically
    padding: "60px 20px",
    textAlign: "center",
    borderRadius: "12px",
    gap: "20px",
  },
  subHeading: {
    fontSize: "24px",
    margin: "0",
  },
  heading: {
    fontSize: "34px",
    margin: "0",
  },
  image: {
    width: "100%",
    maxWidth: "700px",
    margin: "20px 0",
  },
  button: {
    backgroundColor: "#AD49E1", // purple
    color: "white",
    border: "none",
    padding: "10px 26px",
    fontSize: "14px",
    borderRadius: "25px", // rounded button
    cursor: "pointer",
  },
};

export default What;
