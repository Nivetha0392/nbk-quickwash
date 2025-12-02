import React from "react";
import Pre1 from "../assets/Pre1.png";
import Pre2 from "../assets/Pre2.png";

const Premium = () => {
  return (
    <div style={styles.container}>
      {/* Left content */}
      <div style={styles.left}>
        <h1 style={styles.heading}>
          <span style={styles.darkPurple}>Premium laundry</span> & dry clean
        </h1>
        <h1 style={styles.heading}>service in India</h1>
        <img src={Pre2} alt="pre2" style={styles.pre2} />
        <button style={styles.button}>Schedule Now</button>
      </div>

      {/* Right image */}
      <div style={styles.right}>
        <img src={Pre1} alt="pre1" style={styles.pre1} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "40px 20px",
    gap: "20px",
    flexWrap: "wrap",
    backgroundColor: "#f3e6ff", // very light purple
    borderRadius: "12px",
  },
  left: {
    flex: 1,
    minWidth: "300px",
    marginLeft: "70px", // move left content slightly to the right
  },
  heading: {
    fontSize: "28px",
    margin: "10px 0",
  },
  darkPurple: {
    color: "#4B0082", // dark purple color for "Premium laundry"
  },
  pre2: {
    width: "100%",
    maxWidth: "400px",
    margin: "20px 0",
  },
  button: {
    backgroundColor: "purple",
    color: "white",
    border: "none",
    padding: "14px 28px",
    fontSize: "16px",
    borderRadius: "25px",
    cursor: "pointer",
    display: "block",
    marginTop: "10px",
  },
  right: {
    flex: 1,
    minWidth: "300px",
    textAlign: "right",
  },
  pre1: {
    width: "100%",
    maxWidth: "500px", // bigger image
  },
};

export default Premium;
