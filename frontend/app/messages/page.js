"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Messages() {

  const [user,setUser] = useState("");
  const [users,setUsers] = useState([]);
  const [to,setTo] = useState("");
  const [message,setMessage] = useState("");
  const [chat,setChat] = useState([]);

  useEffect(() => {
    const u = sessionStorage.getItem("user");

    if(!u){
      window.location.href="/login";
      return;
    }

    setUser(u);

    // Load users
    fetch("http://localhost:5000/users")
      .then(res=>res.json())
      .then(data=>{
        setUsers(data.filter(email => email !== u));
      });

  }, []);

  // Load messages when "to" changes
  useEffect(() => {
    if (!to || !user) return;

    function loadMessages(){
      fetch(`http://localhost:5000/messages/${user}/${to}`)
        .then(res=>res.json())
        .then(setChat);
    }

    loadMessages();

    const interval = setInterval(loadMessages, 2000);
    return () => clearInterval(interval);

  }, [to, user]);

  async function send(){

    if(!message || !to){
      alert("Select user and type a message");
      return;
    }

    await fetch("http://localhost:5000/messages",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        from:user,
        to,
        text:message
      })
    });

    setMessage("");
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{
        maxWidth:"700px",
        margin:"auto",
        padding:"20px"
      }}>
        <h1>Messages</h1>

        {/* User selector */}
        <select
          onChange={e=>setTo(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select user</option>
          {users.map(u=>(
            <option key={u}>{u}</option>
          ))}
        </select>

        {/* Chat box */}
        <div style={{
          background:"#fff",
          padding:"15px",
          borderRadius:"10px",
          height:"300px",
          overflowY:"auto",
          marginBottom:"10px",
          boxShadow:"0 2px 5px rgba(0,0,0,0.1)"
        }}>
          {chat.map((m,i)=>(
            <div key={i} style={{
              textAlign: m.from === user ? "right" : "left",
              marginBottom:"10px"
            }}>
              <span style={{
                display:"inline-block",
                padding:"8px 12px",
                borderRadius:"10px",
                background: m.from === user ? "#0070f3" : "#eee",
                color: m.from === user ? "white" : "black"
              }}>
                {m.text}
              </span>
            </div>
          ))}
        </div>

        {/* Input */}
        <input
          value={message}
          onChange={e=>setMessage(e.target.value)}
          placeholder="Type a message..."
          style={inputStyle}
        />

        <button onClick={send} style={buttonStyle}>
          Send
        </button>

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
  borderRadius:"6px"
};