import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useEffect } from 'react';

import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/products");
    }

  }, []); 

 const login = async () => {
  try {
    const response = await axios.post(
      "http://localhost:7000/login",
      {
        email,
        password,
      }
    );

    // store token
    localStorage.setItem("token", response.data.token);
// localStorage.removeItem("token");
    // optional user data
    // localStorage.setItem(
    //   "user",
    //   JSON.stringify(response.data.user)
    // );

    alert("Login Success");
    navigate("/Products")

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

        <h1 style={styles.heading}>Fresh Grocery</h1>
        <p style={styles.subheading}>
          Login to continue shopping
        </p>

        {/* <input
          type="text"
          placeholder="Enter Your Name"
          style={styles.input}
          onChange={(e) => setName(e.target.value)}
        /> */}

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

        <button style={styles.button} onClick={login}>
          Login
        </button>

        <p style={styles.text}>
          Don't have an account?{" "}
          <Link to="/Signin" style={styles.link}>
            Signin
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
    width: "350px",
    padding: "40px",
    borderRadius: "15px",
    backgroundColor: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
  },

  heading: {
    color: "white",
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "36px",
  },

  subheading: {
    color: "#ddd",
    textAlign: "center",
    marginBottom: "25px",
  },

  input: {
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  button: {
    padding: "14px",
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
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

export default Login;