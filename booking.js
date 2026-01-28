let seatContainer = document.getElementById("seatContainer");

let selected = [];

let movie = localStorage.getItem("movie");
let price = localStorage.getItem("price");

document.getElementById("movieTitle").innerText =
  "Movie: " + movie;

let bookedSeats = JSON.parse(localStorage.getItem(movie)) || [];

function createSeats() {
  for (let i = 1; i <= 40; i++) {

    let seat = document.createElement("div");
    seat.classList.add("seat");
    seat.innerText = i;

    if (bookedSeats.includes(i)) {
      seat.classList.add("booked");
    }

    seat.addEventListener("click", () => {

      if (seat.classList.contains("booked")) return;

      seat.classList.toggle("selected");

      if (selected.includes(i)) {
        selected = selected.filter(s => s !== i);
      } else {
        selected.push(i);
      }

      updateSummary();
    });

    seatContainer.appendChild(seat);
  }
}

function updateSummary() {
  document.getElementById("selectedSeats").innerText =
    "Selected Seats: " + selected.join(", ");

  document.getElementById("totalPrice").innerText =
    "Total Price: ₹" + (selected.length * price);
}

function confirmBooking() {

  bookedSeats = [...bookedSeats, ...selected];

  localStorage.setItem(movie, JSON.stringify(bookedSeats));


  localStorage.setItem("finalBooking", JSON.stringify({
    movie: movie,
    seats: selected,
    total: selected.length * price
  }));

  alert("Booking Confirmed!");

  window.location.href = "bookings.html";
}

createSeats();

function resetAllMovies() {
  localStorage.removeItem("Avengers");
  localStorage.removeItem("Interstellar");
  localStorage.removeItem("Joker");

  alert("All movies bookings cleared!");
  location.reload();
}
