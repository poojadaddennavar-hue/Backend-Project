import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Signin = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();



  const handleSignin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:7000/Signin", 
        {
          name,
          email,
          password,
        }
      );

      alert(response.data.message);
      navigate()
      console.log(response.data);

    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.overlay}></div>

      <div style={styles.formBox}>
        <h1 style={styles.title}>Fresh Grocery</h1>
        <p style={styles.subtitle}>Signin to continue shopping</p>

        <input
          type="text"
          placeholder="Enter Your Name"
          style={styles.input}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          style={styles.input}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Your Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleSignin}>
          Sign In
        </button>

        <p style={styles.text}>
          Don't have an account?{" "}
          <Link to="/" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100%",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  formBox: {
    position: "relative",
    zIndex: 2,
    width: "350px",
    padding: "40px",
    borderRadius: "15px",
    backgroundColor: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },

  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "35px",
  },

  subtitle: {
    color: "#ddd",
    textAlign: "center",
    marginBottom: "25px",
  },

  input: {
    padding: "14px",
    marginBottom: "18px",
    border: "none",
    borderRadius: "8px",
    outline: "none",
    fontSize: "16px",
  },

  button: {
    padding: "14px",
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "bold",
    transition: "0.3s",
  },

  text: {
    color: "white",
    textAlign: "center",
    marginTop: "20px",
  },

  link: {
    color: "#4ade80",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Signin;