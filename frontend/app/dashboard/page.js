"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {

  const [user,setUser] = useState("");
  const [cars,setCars] = useState([]);

  const [model,setModel] = useState("");
  const [year,setYear] = useState("");
  const [mileage,setMileage] = useState("");
  const [location,setLocation] = useState("");
  const [price,setPrice] = useState("");
  const [from,setFrom] = useState("");
  const [to,setTo] = useState("");

  useEffect(()=>{
    const u = sessionStorage.getItem("user");

    if(!u){
      window.location.href="/login";
      return;
    }

    setUser(u);

    fetch(`http://localhost:5000/mycars/${u}`)
      .then(res=>res.json())
      .then(setCars);
  },[]);

  async function addCar(){

    if (!model || !year || !mileage || !location || !price || !from || !to) {
      alert("Please fill out all fields");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    if (from < today || to < today) {
      alert("Dates cannot be in the past");
      return;
    }

    if (to < from) {
      alert("Invalid date range");
      return;
    }

    await fetch("http://localhost:5000/cars",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        owner:user,
        model,
        year,
        mileage,
        location,
        price,
        availableFrom:from,
        availableTo:to
      })
    });

    alert("Car added!");
    location.reload();
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{ maxWidth:"800px", margin:"auto", padding:"20px" }}>

        <h1>My Listings</h1>

        {cars.length === 0 ? (
          <p>No cars yet</p>
        ) : (
          cars.map(c=>(
            <div key={c.id} style={cardStyle}>
              <h3>{c.model}</h3>
              <p>${c.price}</p>
              <p> {c.availableFrom} → {c.availableTo}</p>
            </div>
          ))
        )}

        <h2>Add New Car</h2>

        <div style={{ display:"grid", gap:"10px" }}>
          <input placeholder="Model" onChange={e=>setModel(e.target.value)} style={inputStyle}/>
          <input placeholder="Year" onChange={e=>setYear(e.target.value)} style={inputStyle}/>
          <input placeholder="Mileage" onChange={e=>setMileage(e.target.value)} style={inputStyle}/>
          <input placeholder="Location" onChange={e=>setLocation(e.target.value)} style={inputStyle}/>
          <input placeholder="Price" onChange={e=>setPrice(e.target.value)} style={inputStyle}/>

          <label>Available From:</label>
          <input type="date" onChange={e=>setFrom(e.target.value)} style={inputStyle}/>

          <label>Available To:</label>
          <input type="date" onChange={e=>setTo(e.target.value)} style={inputStyle}/>

          <button onClick={addCar} style={buttonStyle}>
            Add Car
          </button>
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  background:"#fff",
  padding:"15px",
  borderRadius:"8px",
  marginBottom:"10px",
  boxShadow:"0 2px 5px rgba(0,0,0,0.1)"
};

const inputStyle = {
  width:"100%",
  padding:"10px",
  border:"1px solid #ccc",
  borderRadius:"6px"
};

const buttonStyle = {
  padding:"10px",
  background:"#0070f3",
  color:"white",
  border:"none",
  borderRadius:"6px"
};