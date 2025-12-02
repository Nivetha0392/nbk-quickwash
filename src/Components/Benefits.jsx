import React from 'react'
import Bene from '../assets/Bene.png'

const Benefits = () => {
  return (
    <div style={styles.container}>
      <p style={styles.subheading}>Benefits</p>
      <h1 style={styles.heading}>Best dry clean and laundry service</h1>
      <img src={Bene} alt="bene" style={styles.image} />
    </div>
  )
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
  },

  subheading: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#7A1CAC",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "20px",
  },

  image: {
    width: "100%",
    maxWidth: "800px",
    filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.25))", // blur shadow
    borderRadius: "10px", // optional smooth edges
  }
}

export default Benefits;
