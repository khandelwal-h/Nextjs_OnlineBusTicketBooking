"use client"

import { useEffect, useState } from "react"
import busesData from "../../data/buses"

export default function Dashboard() {
  const [bookings, setBookings] = useState([])
  const [search, setSearch] = useState("")
  const [dateFilter, setDateFilter] = useState("")
  const TOTAL_SEATS = 40

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("allBookings") || "[]")
    setBookings(data)
  }, [])

  const getBookedSeats = (busId) => {
    const busBookings = bookings.filter(b => b.busId === busId)
    let seats = []
    busBookings.forEach(b => {
      seats = seats.concat(b.seats)
    })
    return seats
  }

  // Filtered bookings based on search / date
  const filteredBookings = bookings.filter((b) => {
    const bus = busesData.find(bus => bus.id === b.busId)
    const matchesBus = bus?.name.toLowerCase().includes(search.toLowerCase())
    const matchesPassenger = b.passengerName.toLowerCase().includes(search.toLowerCase())
    const matchesDate = dateFilter ? b.journeyDate === dateFilter : true

    return (matchesBus || matchesPassenger) && matchesDate
  })

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard - All Bookings</h1>

      {/* Search & Filter */}
      <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search by bus or passenger"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", flex: 1, borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          onClick={() => { setSearch(""); setDateFilter("") }}
          style={{ padding: "8px 12px", borderRadius: "5px", border: "none", backgroundColor: "#ff4d4f", color: "white", cursor: "pointer" }}
        >
          Reset
        </button>
      </div>

      {filteredBookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Bus Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>From → To</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Passenger Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Age</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Mobile</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Journey Date</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Seats (Booked / Available)</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Ticket Price</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((b, idx) => {
              const bus = busesData.find(bus => bus.id === b.busId)
              const bookedSeats = getBookedSeats(b.busId)
              const availableSeats = TOTAL_SEATS - bookedSeats.length

              return (
                <tr key={idx}>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{b.busName}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {bus?.from} → {bus?.to}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{b.passengerName}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{b.age}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{b.mobile}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{b.journeyDate}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {b.seats.length} booked / {availableSeats} available
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    ₹{bus ? bus.price * b.seats.length : "-"}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}