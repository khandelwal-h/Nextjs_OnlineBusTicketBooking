"use client"

import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import busesData from "../../../data/buses"
import { jsPDF } from "jspdf"

export default function BusDetail() {
  const params = useParams()
  const bus = busesData.find(b => b.id === parseInt(params.id))

  const [passengerName, setPassengerName] = useState("")
  const [age, setAge] = useState("")
  const [mobile, setMobile] = useState("")
  const [journeyDate, setJourneyDate] = useState("")
  const [selectedSeats, setSelectedSeats] = useState([])
  const [bookedSeats, setBookedSeats] = useState([])

  const totalSeats = 20 // Example seats per bus

  useEffect(() => {
    const stored = localStorage.getItem(`bus-${bus?.id}-seats`)
    if (stored) setBookedSeats(JSON.parse(stored))
  }, [bus?.id])

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat))
    } else {
      setSelectedSeats([...selectedSeats, seat])
    }
  }

  const downloadPDF = (bookingInfo) => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text("Bus Ticket", 20, 20)
    doc.setFontSize(12)
    doc.text(`Bus Name: ${bookingInfo.busName}`, 20, 40)
    doc.text(`From: ${bus.from}`, 20, 50)
    doc.text(`To: ${bus.to}`, 20, 60)
    doc.text(`Passenger Name: ${bookingInfo.passengerName}`, 20, 70)
    doc.text(`Age: ${bookingInfo.age}`, 20, 80)
    doc.text(`Mobile: ${bookingInfo.mobile}`, 20, 90)
    doc.text(`Journey Date: ${bookingInfo.journeyDate}`, 20, 100)
    doc.text(`Seats: ${bookingInfo.seats.join(", ")}`, 20, 110)
    doc.save(`Ticket-${bookingInfo.passengerName}.pdf`)
  }

  const bookSeats = () => {
    if (!passengerName || !age || !mobile || !journeyDate)
      return alert("Please fill all passenger details")
    if (selectedSeats.length === 0)
      return alert("Select at least one seat")

    const newBookedSeats = [...bookedSeats, ...selectedSeats]
    localStorage.setItem(`bus-${bus.id}-seats`, JSON.stringify(newBookedSeats))

    const bookingInfo = {
      busId: bus.id,
      busName: bus.name,
      passengerName,
      age,
      mobile,
      journeyDate,
      seats: selectedSeats
    }

    const allBookings = JSON.parse(localStorage.getItem("allBookings") || "[]")
    localStorage.setItem("allBookings", JSON.stringify([...allBookings, bookingInfo]))

    // Download PDF automatically
    downloadPDF(bookingInfo)

    // Reset form
    setPassengerName("")
    setAge("")
    setMobile("")
    setJourneyDate("")
    setSelectedSeats([])
    setBookedSeats(newBookedSeats)
    alert(`Booking confirmed for ${bookingInfo.passengerName}! PDF downloaded.`)
  }

  if (!bus) return <div>Bus not found</div>

  return (
    <div>
      <h1>{bus.name}</h1>
      <p>From: {bus.from}</p>
      <p>To: {bus.to}</p>

      <hr />

      <h2>Passenger Details & Seat Booking</h2>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: "300px", gap: "10px" }}>
        <input
          type="text"
          placeholder="Passenger Name"
          value={passengerName}
          onChange={(e) => setPassengerName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
        <input
          type="date"
          value={journeyDate}
          onChange={(e) => setJourneyDate(e.target.value)}
        />
      </div>

      <h3>Select Seats</h3>
      <div style={{ display: "flex", flexWrap: "wrap", width: "220px", margin: "10px 0" }}>
        {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => (
          <div
            key={seat}
            onClick={() => toggleSeat(seat)}
            style={{
              width: "40px",
              height: "40px",
              margin: "5px",
              lineHeight: "40px",
              textAlign: "center",
              cursor: bookedSeats.includes(seat) ? "not-allowed" : "pointer",
              backgroundColor: bookedSeats.includes(seat)
                ? "red"
                : selectedSeats.includes(seat)
                ? "green"
                : "lightgray",
            }}
          >
            {seat}
          </div>
        ))}
      </div>

      <button onClick={bookSeats} style={{ marginTop: "10px", padding: "10px 20px" }}>
        Confirm & Download Ticket
      </button>
    </div>
  )
}