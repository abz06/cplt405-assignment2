const photoEl = document.getElementById("user-photo");
const nameEl = document.getElementById("user-name");
const emailEl = document.getElementById("user-email");
const countryEl = document.getElementById("user-country");
const statusEl = document.getElementById("status");
const button = document.getElementById("loadUserBtn");

// Fetch random user function
function fetchRandomUser() {
  statusEl.textContent = "Loading user...";

  fetch("https://randomuser.me/api/")
    .then(response => response.json())
    .then(data => {
      const user = data.results[0];

      const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

      photoEl.src = user.picture.large;
      nameEl.textContent = fullName;
      emailEl.textContent = user.email;
      countryEl.textContent = user.location.country;

      statusEl.textContent = "User loaded successfully ✔";
    })
    .catch(error => {
      console.error(error);
      statusEl.textContent = "Failed to load user. Please try again.";
    });
}

// Load user on page load
window.addEventListener("load", fetchRandomUser);

// Button interaction
button.addEventListener("click", fetchRandomUser);
