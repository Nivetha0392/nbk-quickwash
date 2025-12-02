import React from 'react'
import Qman from '../assets/Qman.png';
import Ques from '../assets/Ques.png';

const Question = () => {
  return (
    <div style={styles.container}>
        

        {/* Question image */}
        <div style={styles.imageWrapper}>
          <img src={Ques} alt="ques" style={styles.image} />
        </div>

        {/* Man image */}
        <div style={styles.imageWrapper}>
          <img src={Qman} alt="qman" style={styles.manImage} />
        </div>
    </div>
  )
}

const styles = {
  container: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
  },
  imageWrapper: {
    flex: "1 1 45%",
    maxWidth: "45%",
  },
  image: {
    width: "100%",
    height: "auto",
    display: "block",
    borderRadius: "10px",
  },
  manImage: {
    width: "100%",
    height: "360px", // reduced height for man image
    objectFit: "contain", // keep original aspect ratio
    display: "block",
    borderRadius: "10px",
  }
}

export default Question;
