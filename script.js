function goBooking(movieName, price) {
  localStorage.setItem("movie", movieName);
  localStorage.setItem("price", price);

  window.location.href = "booking.html";
}

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerText = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeBtn.innerText = "🌙";
    localStorage.setItem("theme", "dark");
  }
});

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.innerText = "☀️";
}
