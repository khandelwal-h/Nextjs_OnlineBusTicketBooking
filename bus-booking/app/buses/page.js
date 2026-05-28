"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import busesData from "../../data/buses"

export default function BusesPage() {
  const searchParams = useSearchParams()
  const city = searchParams.get("city") || ""

  const filteredBuses = city
    ? busesData.filter(
        (bus) =>
          bus.from.toLowerCase() === city.toLowerCase() ||
          bus.to.toLowerCase() === city.toLowerCase()
      )
    : busesData

  return (
    <div style={{ padding: "20px" }}>
      <h1>Buses {city && `to/from ${city}`}</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {filteredBuses.map((bus) => (
          <Link
            href={`/buses/${bus.id}`}
            key={bus.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              textDecoration: "none",
              color: "black",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <img
                src={bus.image}
                alt={bus.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "10px" }}>
              <h3>{bus.name}</h3>
              <p>
                <strong>{bus.from}</strong> → <strong>{bus.to}</strong>
              </p>
              <p>Departure: {bus.time}</p>
              <p>Price: ₹{bus.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}