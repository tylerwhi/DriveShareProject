"use client";

import { useEffect, useState } from "react";
import Session from "../utils/session";
import mediator from "../utils/mediator";

export default function Navbar() {

  const [user,setUser] = useState(null);

  useEffect(() => {
    setUser(Session.getUser());

    mediator.register("navbar", {
      update: () => setUser(Session.getUser())
    });
  }, []);

  function logout() {
    Session.logout();
    window.location.href="/login";
  }

  return (
    <div style={{
      display:"flex",
      justifyContent:"space-between",
      padding:"15px",
      background:"#fff",
      borderBottom:"1px solid #eee"
    }}>
      <h2>DriveShare</h2>

      <div>
        <a href="/" style={{marginRight:"10px"}}>Home</a>
        <a href="/dashboard" style={{marginRight:"10px"}}>Dashboard</a>
        <a href="/messages" style={{marginRight:"10px"}}>Messages</a>

        {user ? (
          <>
            <span style={{marginRight:"10px"}}>{user}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
          </>
        )}
      </div>
    </div>
  );
}