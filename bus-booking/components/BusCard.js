import Link from "next/link"

export default function BusCard({bus}){

 return(

  <div className="busCard">

   <h3>{bus.name}</h3>

   <p>{bus.from} → {bus.to}</p>

   <p>Time: {bus.time}</p>

   <p>Lower ₹{bus.lower}</p>

   <p>Upper ₹{bus.upper}</p>

   <Link href={`/buses/${bus.id}`}>
    <button>View Seats</button>
   </Link>

  </div>

 )

}