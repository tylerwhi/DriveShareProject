"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

export default function Home() {

  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/cars")
      .then(res => res.json())
      .then(setCars);
  }, []);

  return (
    <div style={{ background:"#f7f7f7", minHeight:"100vh" }}>
      <Navbar />

      <div style={{ maxWidth:"1000px", margin:"auto", padding:"20px" }}>
        <h1>Find Your Perfect Ride</h1>

        <input
          placeholder="Search cars..."
          onChange={e=>setSearch(e.target.value)}
          style={{
            width:"100%",
            padding:"12px",
            borderRadius:"8px",
            border:"1px solid #ccc",
            marginBottom:"20px"
          }}
        />

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))",
          gap:"20px"
        }}>
          {cars
            .filter(c => c.model.toLowerCase().includes(search.toLowerCase()))
            .map(car => (
              <div key={car.id} style={{
                background:"#fff",
                padding:"15px",
                borderRadius:"10px",
                boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
              }}>
                <h3>{car.model} ({car.year})</h3>

                <p style={{ fontSize:"12px", color:"#666" }}>
                  Owner: {car.owner}
                </p>

                <p> {car.location}</p>
                <p> {car.mileage} miles</p>

                <p style={{ fontWeight:"bold" }}>
                  ${car.price} / day
                </p>

                {car.booked ? (
                  <div style={{
                    marginTop:"10px",
                    padding:"8px",
                    background:"#ffe5e5",
                    color:"#cc0000",
                    borderRadius:"6px",
                    textAlign:"center"
                  }}>
                    Already Booked
                  </div>
                ) : (
                  <a href={`/booking?id=${car.id}`}>
                    <button style={{
                      width:"100%",
                      padding:"10px",
                      marginTop:"10px",
                      background:"#0070f3",
                      color:"white",
                      border:"none",
                      borderRadius:"6px"
                    }}>
                      Book Now
                    </button>
                  </a>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}