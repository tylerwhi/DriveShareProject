"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Session from "../utils/session";
import mediator from "../utils/mediator";

export default function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  async function login(){

    const res = await fetch("http://localhost:5000/login",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ email, password })
    });

    if(res.ok){
      const data = await res.json();

      Session.setUser(data.email);
      mediator.notify("login");

      alert("Login successful");
      window.location.href="/";
    } else {
      alert("Login failed");
    }
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{
        maxWidth:"400px",
        margin:"auto",
        marginTop:"60px",
        background:"#fff",
        padding:"30px",
        borderRadius:"10px",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ textAlign:"center", marginBottom:"20px" }}>
          Login
        </h1>

        <input
          placeholder="Email"
          onChange={e=>setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}
          style={inputStyle}
        />

        <button onClick={login} style={buttonStyle}>
          Login
        </button>

        <p style={{ textAlign:"center", marginTop:"15px" }}>
          Don’t have an account?{" "}
          <a href="/register">Register</a>
        </p>

        <p style={{ textAlign:"center" }}>
          <a href="/recover">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width:"100%",
  padding:"12px",
  marginBottom:"12px",
  border:"1px solid #ccc",
  boxSizing:"border-box",
  borderRadius:"6px"
};

const buttonStyle = {
  width:"100%",
  padding:"12px",
  background:"#0070f3",
  color:"white",
  border:"none",
  borderRadius:"6px",
  boxSizing:"border-box",
  cursor:"pointer"
};