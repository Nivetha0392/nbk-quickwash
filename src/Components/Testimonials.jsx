import React from 'react'
import T1 from '../assets/T1.png'
import T2 from '../assets/T2.png'
import T3 from '../assets/T3.png'
import Tarrow from '../assets/Tarrow.png'

const Testimonials = () => {
  return (
    <div
      style={{
        backgroundColor: "#EBD3F8",
        padding: "30px 20px 50px",
      }}
    >
      {/* LEFT ALIGNED HEADINGS */}
      <div style={{ maxWidth: "700px", textAlign: "left" }}>
        <h3 style={{ color: "#7A1CAC", marginBottom: "8px" }}>
          - TESTIMONIALS
        </h3>

        <h2 style={{ marginBottom: "25px" }}>
          Don't take our word for it
        </h2>
      </div>

      {/* IMAGE ROW */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between", // evenly spaced images
          alignItems: "center",
          marginTop: "20px",
          flexWrap: "wrap",
          gap: "0px", // no extra gap needed
        }}
      >
        {/* T1 */}
        <div style={imgWrapper}>
          <img src={T1} alt="t1" style={imgStyle} />
        </div>

        {/* T2 */}
        <div style={imgWrapper}>
          <img src={T2} alt="t2" style={imgStyle} />
        </div>

        {/* T3 with arrow */}
        <div style={imgWrapper}>
          <img src={T3} alt="t3" style={imgStyleContain} />
          <img src={Tarrow} alt="arrow" style={arrowStyle} />
        </div>
      </div>
    </div>
  )
}

// Wrapper for all images (same width)
const imgWrapper = {
  flex: "1 1 30%",   // equal width for all
  maxWidth: "30%",
  position: "relative",
  height: "300px",
}

// T1/T2 style
const imgStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover", // fills wrapper
  borderRadius: "14px",
}

// T3 style (contain to avoid zoom)
const imgStyleContain = {
  width: "100%",
  height: "100%",
  objectFit: "contain", // natural image
  borderRadius: "14px",
}

// Arrow style
const arrowStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "18%",
}

export default Testimonials
