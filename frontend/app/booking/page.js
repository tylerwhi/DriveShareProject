"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Session from "../utils/session";

export default function Booking() {

  const [cars,setCars] = useState([]);
  const [selectedCar,setSelectedCar] = useState(null);
  const [from,setFrom] = useState("");
  const [to,setTo] = useState("");
  const [total,setTotal] = useState(0);

  const user = Session.getUser();

  useEffect(()=>{
    fetch("http://localhost:5000/cars")
      .then(res=>res.json())
      .then(setCars);
  },[]);

  function calculateTotal() {
    if (!from || !to || !selectedCar) return;

    const start = new Date(from);
    const end = new Date(to);

    const days = (end - start) / (1000*60*60*24);

    if (days > 0) {
      setTotal(days * selectedCar.price);
    }
  }

  useEffect(()=>{
    calculateTotal();
  },[from,to,selectedCar]);

  async function book() {

    if (!from || !to) {
      return alert("Select dates");
    }

    const today = new Date().toISOString().split("T")[0];

    if (from < today || to < today) {
      return alert("Dates cannot be in the past");
    }

    if (from < selectedCar.availableFrom || to > selectedCar.availableTo) {
      return alert("Outside availability range");
    }

    const res = await fetch("http://localhost:5000/book",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ carId:selectedCar.id })
    });

    const text = await res.text();
    alert(text);
  }

  async function pay() {
    const res = await fetch("http://localhost:5000/pay",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ amount: total })
    });

    const text = await res.text();
    alert(text);
  }

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{
        maxWidth:"600px",
        margin:"auto",
        marginTop:"40px",
        background:"#fff",
        padding:"30px",
        borderRadius:"10px",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ textAlign:"center" }}>Book a Car</h1>

        {/* SELECT CAR */}
        <select
          onChange={e=>{
            const car = cars.find(c=>c.id == e.target.value);
            setSelectedCar(car);
          }}
          style={inputStyle}
        >
          <option>Select a car</option>
          {cars.map(c=>(
            <option key={c.id} value={c.id}>
              {c.model} (${c.price}/day)
            </option>
          ))}
        </select>

        {/* DATE PICKERS */}
        <input
          type="date"
          value={from}
          onChange={e=>setFrom(e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={to}
          onChange={e=>setTo(e.target.value)}
          style={inputStyle}
        />

        {/* TOTAL */}
        <h3 style={{ marginTop:"10px" }}>
          Total: ${total}
        </h3>

        {/* BUTTONS */}
        <button onClick={book} style={buttonStyle}>
          Book Car
        </button>

        <button onClick={pay} style={{...buttonStyle, marginTop:"10px", background:"#28a745"}}>
          Pay
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width:"100%",
  padding:"12px",
  marginBottom:"12px",
  border:"1px solid #ccc",
  borderRadius:"6px",
  boxSizing:"border-box"
};

const buttonStyle = {
  width:"100%",
  padding:"12px",
  background:"#0070f3",
  color:"white",
  border:"none",
  borderRadius:"6px",
  cursor:"pointer",
  boxSizing:"border-box"
};