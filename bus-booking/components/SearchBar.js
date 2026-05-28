"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SearchBar() {
  const [city, setCity] = useState("")
  const router = useRouter()

  const searchBus = () => {
    if (!city) return alert("Enter destination city")
    router.push(`/buses?city=${city}`)
  }

  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Enter destination city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={searchBus}>Search Bus</button>
    </div>
  )
}