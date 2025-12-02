import React from "react";
import Servi from "../assets/Servi.png";
import Sbg from "../assets/Sbg.png";

const Service = () => {
  return (
    <div style={styles.container}>
      {/* LEFT CONTENT */}
      <div style={styles.left}>
        <h1 style={styles.heading}>Online service, free home</h1>
        <h1 style={styles.heading}>pick up and delivery</h1>

        <button style={styles.button}>Book Now</button>
      </div>

      {/* RIGHT IMAGE */}
      <img src={Servi} alt="servi" style={styles.image} />
    </div>
  );
};

const styles = {
  container: {
    position: "relative",
    backgroundColor: "#D399FF",
    backgroundImage: `url(${Sbg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "40px 60px",
    minHeight: "330px",
    marginTop:"40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "visible",
    flexWrap: "wrap",
  },

  left: {
    maxWidth: "50%",
    zIndex: 2,
  },

  heading: {
    color: "white",
    fontSize: "36px",
    marginBottom: "10px",
  },

  button: {
    backgroundColor: "white",
    color: "#7A1CAC",
    padding: "12px 30px",
    fontSize: "18px",
    borderRadius: "30px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "15px",
  },

  image: {
    position: "absolute",
    right: "20px",
    bottom: "-45px",
    height: "580px",
    zIndex: 1,
  },

  "@media (max-width: 768px)": {
    container: {
      flexDirection: "column",
      textAlign: "center",
      padding: "30px 20px",
      minHeight: "500px",
    },
    left: {
      maxWidth: "100%",
    },
    heading: {
      fontSize: "28px",
    },
    image: {
      position: "relative",
      height: "350px",
      bottom: "0",
      right: "0",
      marginTop: "20px",
    },
  },

  "@media (max-width: 480px)": {
    heading: {
      fontSize: "24px",
    },
    image: {
      height: "260px",
    },
    button: {
      padding: "10px 24px",
      fontSize: "16px",
    },
  },
};

export default Service;
