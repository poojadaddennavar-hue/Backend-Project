import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Column 1: Brand & Delivery Area */}
        <div>
          <h2 style={styles.logo}>Instamart</h2>
          <p style={styles.text}>
            Fresh groceries delivered in minutes right to your doorstep.
          </p>
          <div style={{ marginTop: "20px" }}>
            <h3 style={styles.heading}>We Deliver To</h3>
            <ul style={styles.list}>
                <li style={styles.listItem}>Bangalore</li>
                <li style={styles.listItem}>Hyderabad</li>
                <li style={styles.listItem}>Mumbai</li>
                <li style={styles.listItem}>Delhi</li>
            </ul>
          </div>
        </div>

        {/* Column 2: Company */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Company</h3>
          <div style={styles.links}>
            <a href="#about" style={styles.link}>About Us</a>
            <a href="#careers" style={styles.link}>Careers</a>
            <a href="#press" style={styles.link}>Press</a>
            <a href="#blog" style={styles.link}>Blog</a>
          </div>
        </div>

        {/* Column 3: Legal */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Legal</h3>
          <div style={styles.links}>
            <a href="#privacy" style={styles.link}>Privacy Policy</a>
            <a href="#terms" style={styles.link}>Terms & Conditions</a>
            <a href="#user-agreement" style={styles.link}>User Agreement</a>
            <a href="#refunds" style={styles.link}>Return & Refund Policy</a>
          </div>
        </div>

        {/* Column 4: Contact Us */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Contact Us</h3>
          <p style={styles.text}>📞 +91 0000000000</p>
          <p style={styles.text}>✉ support@instamart.com</p>
          <p style={styles.text}>🕒 Mon-Sun (8:00 AM - 10:00 PM)</p>
          <p style={{ ...styles.text, marginTop: "10px" }}>
            123 Market Street, Whitefield,<br /> Bangalore, India
          </p>
        </div>
      </div>

      <hr style={styles.line} />

      <p style={styles.bottomText}>
        © 2026 Instamart. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;

const styles = {
  footer: {
    backgroundColor: "#111827",
    color: "white",
    padding: "40px 20px",
    marginTop: "50px",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  logo: {
    color: "#22c55e",
    marginBottom: "10px",
    fontSize: "24px",
    marginTop: 0,
  },
  heading: {
    color: "#ffffff",
    fontSize: "16px",
    marginBottom: "15px",
    marginTop: 0,
    fontWeight: "600",
  },
  text: {
    color: "#d1d5db",
    lineHeight: "25px",
    fontSize: "14px",
    margin: "0",
  },
  section: {
    display: "flex",
    flexDirection: "column",
  },
  links: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  link: {
    color: "#d1d5db",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    color: "#d1d5db",
    fontSize: "14px",
    marginBottom: "5px",
  },
  line: {
    margin: "30px 0",
    borderColor: "#374151",
    width: "100%",
  },
  bottomText: {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "14px",
    margin: "0",
  },
};