"use client"

import {useState} from "react"
import {useRouter} from "next/navigation"

export default function PassengerForm({bus,seats,date,totalPrice}){

 const router = useRouter()

 const [passengers,setPassengers] = useState([
  {name:"",age:""}
 ])

 const addPassenger=()=>{

  setPassengers([
   ...passengers,
   {name:"",age:""}
  ])

 }

 const handleChange=(index,field,value)=>{

  const updated=[...passengers]

  updated[index][field] = value

  setPassengers(updated)

 }

 const bookTicket=()=>{

  const ticket = {

   busName: bus.name,
   from: bus.from,
   to: bus.to,
   time: bus.time,
   date: date,
   seats: seats,
   passengers: passengers,
   totalPrice: totalPrice

  }

  localStorage.setItem(
   "latest_ticket",
   JSON.stringify(ticket)
  )

  router.push("/ticket")

 }

 return(

  <div style={{marginTop:"30px"}}>

   <h3>Passenger Details</h3>

   {passengers.map((p,i)=>(

    <div key={i}>

     <input
      placeholder="Name"
      onChange={(e)=>handleChange(i,"name",e.target.value)}
     />

     <input
      placeholder="Age"
      onChange={(e)=>handleChange(i,"age",e.target.value)}
     />

    </div>

   ))}

   <button onClick={addPassenger}>
    Add Passenger
   </button>

   <button onClick={bookTicket}>
    Book Ticket
   </button>

  </div>

 )

}