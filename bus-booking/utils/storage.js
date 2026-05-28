export const getBookedSeats=(busId)=>{

 const data = localStorage.getItem("busSeats_"+busId)

 return data ? JSON.parse(data) : []

}

export const saveBookedSeats=(busId,seats)=>{

 localStorage.setItem(
  "busSeats_"+busId,
  JSON.stringify(seats)
 )

}