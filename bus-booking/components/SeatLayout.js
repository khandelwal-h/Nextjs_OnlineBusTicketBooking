"use client"

import {useState,useEffect} from "react"

export default function SeatLayout({bus}){

 const [booked,setBooked] = useState([])
 const [selected,setSelected] = useState([])

 useEffect(()=>{

  const data = JSON.parse(
   localStorage.getItem("busSeats_"+bus.id)
  ) || []

  setBooked(data)

 },[bus.id])


 const selectSeat=(seat)=>{

  if(booked.includes(seat)) return

  if(selected.includes(seat)){

   setSelected(selected.filter(s=>s!==seat))

  }else{

   setSelected([...selected,seat])

  }

 }


 const bookSeats=()=>{

  const allSeats = [...booked,...selected]

  localStorage.setItem(
   "busSeats_"+bus.id,
   JSON.stringify(allSeats)
  )

  alert("Seat Booked")

 }


 return(

  <div>

   <h3>Select Seats</h3>

   <div className="seatGrid">

   {Array.from({length:40}).map((_,i)=>{

    const isBooked = booked.includes(i)
    const isSelected = selected.includes(i)

    return(

     <div
      key={i}
      className={
       isBooked
       ? "seat booked"
       : isSelected
       ? "seat selected"
       : "seat"
      }
      onClick={()=>selectSeat(i)}
     >
      {i+1}
     </div>

    )

   })}

   </div>

   {selected.length > 0 && (

    <button onClick={bookSeats}>
     Confirm Seats
    </button>

   )}

  </div>

 )

}