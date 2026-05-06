// https://geocoding-api.open-meteo.com/v1/search?name=Jalgaon&count=1&language=en&format=json

// https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m
const cityInput = document.getElementById("city-input");
const searchCitybtn = document.getElementById("search-city-btn");
const cityName = document.getElementById("city-name");
const tempDisplay = document.getElementById("temp");
const humidityDisplay = document.getElementById("humidity");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

async function getCity(city) {
  try {
    loading.classList.remove("none");
    loading.classList.add("active");
    result.classList.add("none");
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();
    const { longitude, latitude, name } = geoData.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();
    const current = weatherData.current;
    const { temperature_2m, relative_humidity_2m } = current;

    tempDisplay.textContent = temperature_2m;
    humidityDisplay.textContent = relative_humidity_2m;
    cityName.textContent = name;

    result.classList.remove("none");
    result.classList.add("active");
  } catch (error) {
    console.error("Error fetching" + error);
    loading.textContent = "Error fetching";
  } finally {
    loading.classList.add("none");
  }
}

searchCitybtn.addEventListener("click", () => {
  const cityName = cityInput.value.trim();
  if (cityName) {
    getCity(cityName);
  } else {
    console.log("city not found");
    loading.textContent = "city not found";
  }
});
