const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const errorMsg = document.getElementById("errorMsg");
const movieCard = document.getElementById("movieCard");

const poster = document.getElementById("poster");
const movieTitle = document.getElementById("movieTitle");
const year = document.getElementById("year");
const rating = document.getElementById("rating");
const plot = document.getElementById("plot");

const apiKey = "e26d67d7";

async function getMovie(title) {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?t=${title}&apikey=${apiKey}`
    );
    const data = await response.json();

    if (data.Response === "False") {
      showError("Movie not found. Please check the title.");
      return;
    }

    displayMovie(data);
  } catch (err) {
    showError("Something went wrong. Please try again.");
  }
}

function displayMovie(data) {
  errorMsg.classList.add("hidden");
  movieCard.classList.remove("hidden");

  poster.src = data.Poster !== "N/A" ? data.Poster : "";
  movieTitle.textContent = data.Title;
  year.textContent = `Year: ${data.Year}`;
  rating.textContent = `IMDb Rating: ${data.imdbRating}`;
  plot.textContent = data.Plot;
}

function showError(message) {
  movieCard.classList.add("hidden");
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

searchBtn.addEventListener("click", () => {
  const title = movieInput.value.trim();
  if (title === "") {
    showError("Please enter a movie title.");
    return;
  }
  getMovie(title);
});