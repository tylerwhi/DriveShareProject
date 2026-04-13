"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

const questions = [
  "What is your first pet’s name?",
  "What city were you born in?",
  "What is your favorite food?"
];

export default function Register() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [answers,setAnswers] = useState(["","",""]);

  async function register(){

    if(!email || !password || answers.includes("")){
      alert("Fill all fields");
      return;
    }

    const res = await fetch("http://localhost:5000/register",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        email,
        password,
        q1:questions[0], a1:answers[0],
        q2:questions[1], a2:answers[1],
        q3:questions[2], a3:answers[2]
      })
    });

    if(res.ok){
      alert("Registered!");
      window.location.href="/login";
    } else {
      alert("User already exists");
    }
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={cardStyle}>
        <h1>Create Account</h1>

        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} style={inputStyle}/>
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} style={inputStyle}/>

        <h3>Security Questions</h3>

        {questions.map((q,i)=>(
          <div key={i}>
            <p>{q}</p>
            <input
              onChange={e=>{
                const copy=[...answers];
                copy[i]=e.target.value;
                setAnswers(copy);
              }}
              style={inputStyle}
            />
          </div>
        ))}

        <button onClick={register} style={buttonStyle}>
          Register
        </button>

        <p style={{ textAlign:"center", marginTop:"10px" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

const cardStyle = {
  maxWidth:"450px",
  margin:"auto",
  marginTop:"40px",
  background:"#fff",
  padding:"30px",
  borderRadius:"10px",
  boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
};

const inputStyle = {
  width:"100%",
  padding:"10px",
  marginBottom:"10px",
  border:"1px solid #ccc",
  borderRadius:"6px"
};

const buttonStyle = {
  width:"100%",
  padding:"10px",
  background:"#0070f3",
  color:"white",
  border:"none",
  borderRadius:"6px"
};