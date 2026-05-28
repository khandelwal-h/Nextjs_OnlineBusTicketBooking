"use client"

export default function Filter({setType}){

 return(

  <div style={{margin:"20px"}}>

   <select onChange={(e)=>setType(e.target.value)}>

    <option value="">All Bus</option>
    <option value="AC">AC</option>
    <option value="Non AC">Non AC</option>
    <option value="Sleeper">Sleeper</option>

   </select>

  </div>

 )

}