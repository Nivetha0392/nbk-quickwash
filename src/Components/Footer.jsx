import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div style={styles.container}>
      {/* Title */}
      <h4 style={styles.title}>NBK Quick Wash</h4>

      {/* Navigation links */}
      <div style={styles.navLinks}>
        <p style={styles.link}>Home</p>
        <p style={styles.link}>Our Process</p>
        <p style={styles.link}>Benefit</p>
        <p style={styles.link}>Contact</p>
        <p style={styles.link}>About</p>
      </div>

      {/* Description */}
      <p style={styles.description}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea voluptates
        amet a placeat, enim saepe dignissimos iusto ducimus cumque repudiandae!
      </p>

      {/* Social icons */}
      <div style={styles.socialIcons}>
        <FaFacebookF style={styles.icon} />
        <FaTwitter style={styles.icon} />
        <FaInstagram style={styles.icon} />
        <FaLinkedinIn style={styles.icon} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#000",
    color: "#fff",
    textAlign: "center",
    padding: "20px 20px",
  },
  title: {
    fontSize: "16px",
    marginBottom: "12px",
  },
  navLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },
  link: {
    fontSize: "13px",
    margin: "3px 5px",
    cursor: "pointer",
  },
  description: {
    maxWidth: "450px",
    margin: "0 auto 15px auto",
    lineHeight: "1.5",
    fontSize: "13px",
  },
  socialIcons: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "10px",
  },
  icon: {
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Footer;
