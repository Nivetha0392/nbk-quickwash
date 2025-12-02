import React from "react";
import Onli from "../assets/Onli.png";
import Boy from "../assets/Boy.png";

const Online = () => {
  return (
    <div style={styles.container}>
      
      {/* Left Image */}
      <div style={styles.left}>
        <img src={Boy} alt="boy" style={styles.boyImg} />
      </div>

      {/* Right Content */}
      <div style={styles.right}>
        <h1 style={styles.heading}>
          Online service, <span style={styles.highlight}>free home pick up and delivery</span>
        </h1>
        <p style={styles.text}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus fuga
          repellat dolores dignissimos? Autem libero pariatur quod sapiente, eum
          quas.
        </p>
        <img src={Onli} alt="online" style={styles.onliImg} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "40px 20px",
    gap: "30px",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "300px",
    textAlign: "center",
  },

  right: {
    flex: 1,
    minWidth: "300px",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "15px",
  },

  highlight: {
    color: "#7A1CAC", // purple highlight
  },

  text: {
    fontSize: "18px",
    lineHeight: "1.6",
    marginBottom: "20px",
  },

  boyImg: {
    width: "100%",
    maxWidth: "550px",
  },

  onliImg: {
    width: "100%",
    maxWidth: "450px",
  },
};

export default Online;
