const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const errorMsg = document.getElementById("errorMsg");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const apiKey = "3de87834499d60979f83fc9a8956d630";

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (data.cod !== 200) {
      showError("City not found. Please check the spelling.");
      return;
    }

    displayWeather(data);
  } catch (err) {
    showError("Something went wrong. Please try again.");
  }
}

function displayWeather(data) {
  errorMsg.classList.add("hidden");
  weatherCard.classList.remove("hidden");

  cityName.textContent = data.name;
  temp.textContent = `Temperature: ${data.main.temp}°C`;
  condition.textContent = `Condition: ${data.weather[0].description}`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind Speed: ${data.wind.speed} m/s`;
}

function showError(message) {
  weatherCard.classList.add("hidden");
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    showError("Please enter a city name.");
    return;
  }
  getWeather(city);
});