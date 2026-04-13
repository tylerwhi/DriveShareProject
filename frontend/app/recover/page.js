"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Recover() {

  const [email,setEmail] = useState("");
  const [questions,setQuestions] = useState([]);
  const [answers,setAnswers] = useState(["","",""]);

  async function loadQuestions(){

    const res = await fetch(`http://localhost:5000/security-questions/${email}`);

    if(!res.ok){
      alert("User not found");
      return;
    }

    const data = await res.json();
    setQuestions(data);
  }

  async function recover(){

    const res = await fetch("http://localhost:5000/recover",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        email,
        a1:answers[0],
        a2:answers[1],
        a3:answers[2]
      })
    });

    alert(await res.text());
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{
        maxWidth:"450px",
        margin:"auto",
        marginTop:"50px",
        background:"#fff",
        padding:"30px",
        borderRadius:"10px",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h1>Recover Account</h1>

        {/* Step 1 */}
        <input
          placeholder="Enter your email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          style={inputStyle}
        />

        <button onClick={loadQuestions} style={buttonStyle}>
          Load Security Questions
        </button>

        {/* Step 2 */}
        {questions.length > 0 && (
          <>
            <h3 style={{ marginTop:"20px" }}>Answer your questions</h3>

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

            <button onClick={recover} style={buttonStyle}>
              Recover Password
            </button>
          </>
        )}
      </div>
    </div>
  );
}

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
  borderRadius:"6px",
  marginTop:"10px"
};