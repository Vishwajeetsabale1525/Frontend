// ---------------- MOVIE SEARCH ----------------
const searchBox = document.getElementById("searchBox");
const movieList = document.getElementById("movieList");

// Load movies on page load
window.addEventListener("load", () => {
  const last = localStorage.getItem("lastSearch");
  if (last) searchBox.value = last;
  filterMovies();
});

// Filter movies as user types
searchBox.addEventListener("input", () => {
  localStorage.setItem("lastSearch", searchBox.value);
  filterMovies();
});

function filterMovies() {
  const query = searchBox.value.toLowerCase();
  const filtered = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(query) ||
      m.genre.toLowerCase().includes(query)
  );
  renderMovies(filtered);
}

function renderMovies(movieArray) {
  movieList.innerHTML = "";
  if (movieArray.length === 0) {
    movieList.innerHTML = "<p>No movies found.</p>";
    return;
  }

  movieArray.forEach(({ title, genre, rating }) => {
    const div = document.createElement("div");
    div.className = "movie";
    div.innerHTML = `
      <strong>${title}</strong><br>
      Genre: ${genre}<br>
      Rating: ⭐ ${rating}
    `;
    movieList.appendChild(div);
  });
}

// ---------------- USER FETCH & FILTER ----------------
const fetchBtn = document.getElementById("fetchUsers");
const sortBtn = document.getElementById("sortUsers");
const cityFilter = document.getElementById("cityFilter");
const userList = document.getElementById("userList");

let users = [];

fetchBtn.addEventListener("click", async () => {
  userList.innerHTML = "<p>Loading users...</p>";
  users = await fetchUsers();
  renderUsers(users);
});

sortBtn.addEventListener("click", () => {
  users.sort((a, b) => a.name.localeCompare(b.name));
  renderUsers(users);
});

cityFilter.addEventListener("input", (e) => {
  const cityQuery = e.target.value.toLowerCase();
  const filtered = users.filter((u) =>
    u.address.city.toLowerCase().includes(cityQuery)
  );
  renderUsers(filtered);
});

function renderUsers(userArray) {
  userList.innerHTML = "";
  if (userArray.length === 0) {
    userList.innerHTML = "<p>No users found.</p>";
    return;
  }

  userArray.forEach(({ name, email, address }) => {
    const div = document.createElement("div");
    div.className = "user";
    div.innerHTML = `
      <strong>${name}</strong><br>
      📧 ${email}<br>
      🏙️ ${address.city}
    `;
    userList.appendChild(div);
  });
}
