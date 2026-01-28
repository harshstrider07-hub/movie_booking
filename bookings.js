let bookingData = JSON.parse(localStorage.getItem("finalBooking"));

if (bookingData) {
  document.getElementById("bookingDetails").innerHTML =
    `Movie: <b>${bookingData.movie}</b> <br>
     Seats: <b>${bookingData.seats.join(", ")}</b> <br>
     Total Price: <b>₹${bookingData.total}</b>`;
}
