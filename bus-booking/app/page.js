"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const [city, setCity] = useState("")
  const router = useRouter()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!city) return alert("Enter city")
    router.push(`/buses?city=${city}`)
  }

  return (
    <div style={{ position: "relative", textAlign: "center" }}>
      {/* Hero Bus Image from public folder */}
      <img
        src="/volvo1.avif"
        alt="Bus"
        style={{
          width: "100%",
          height: "60vh",
          objectFit: "cover",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          backgroundColor: "rgba(0,0,0,0.5)",
          padding: "30px",
          borderRadius: "10px",
          width: "90%",
          maxWidth: "500px",
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>Book Your Bus Tickets</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "5px",
              border: "none",
              fontSize: "16px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#ff4d4f",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </form>
      </div>
    </div>
  )
}