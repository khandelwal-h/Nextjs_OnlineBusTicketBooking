import jsPDF from "jspdf"

export const generatePDF=(data)=>{

 const doc = new jsPDF()

 doc.text("Bus Ticket",20,20)

 doc.text(`Bus: ${data.busName}`,20,40)

 doc.text(`Seats: ${data.seats}`,20,50)

 doc.text(`Price: ₹${data.totalPrice}`,20,60)

 doc.save("ticket.pdf")

}