"use client"

import {useEffect,useState} from "react"
import {generatePDF} from "../../utils/pdf"

export default function Ticket(){

 const [ticket,setTicket] = useState(null)

 useEffect(()=>{

  const data = localStorage.getItem("latest_ticket")

  if(data){
   setTicket(JSON.parse(data))
  }

 },[])

 if(!ticket){
  return <h2>No Ticket Found</h2>
 }

 return(

  <div>

   <h1>Bus Ticket</h1>

   <p>Bus: {ticket.busName}</p>

   <p>Date: {ticket.date}</p>

   <p>Seats: {ticket.seats.join(",")}</p>

   <p>Total: ₹{ticket.totalPrice}</p>

   <button onClick={()=>generatePDF(ticket)}>
    Download PDF
   </button>

  </div>

 )

}