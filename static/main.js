let chart = null;
let cityData = {};

const citySelect = document.getElementById("citySelect");
const forecastDiv = document.getElementById("forecast");
const statusDiv = document.getElementById("status");
const recommendationsDiv = document.getElementById("recommendations");

// Load from CSV file
async function loadCities() {
  const csv = await fetch("cities.csv").then(r => r.text());
  csv.split("\n").slice(1).forEach(line => {
    const [lat, lon, city, country] = line.split(",");
    if (!city) return;
    cityData[city] = { lat, lon, country };

    const option = document.createElement("option");
    option.value = city;
    option.textContent = `${city}, ${country}`;
    citySelect.appendChild(option);
  });
}

// Fetch + render forecast
async function loadForecast() {
  const city = citySelect.value;
  if (!city) return;
  const { lat, lon } = cityData[city];

  statusDiv.textContent = `Loading forecast for ${city}...`;

  const url = `https://www.7timer.info/bin/civillight.php?lon=${lon}&lat=${lat}&unit=metric&output=json&tzshift=0`;

  try {
    const data = await fetch(url).then(r => r.json());
    displayForecast(data);
    drawChart(data);
    showRecommendations(data);
    statusDiv.textContent = `Showing forecast for ${city}`;
  } catch (err) {
    statusDiv.textContent = "Error loading data.";
    console.error(err);
  }
}

// Display cards
function displayForecast(data) {
  forecastDiv.innerHTML = "";
  data.dataseries.forEach(day => {
    const icon = getWeatherIcon(day.weather);
    forecastDiv.innerHTML += `
      <div class="day">
        <img src="${icon}">
        <div>${formatDate(day.date)}</div>
        <div>${day.weather.toUpperCase()}</div>
        <div>${day.temp2m.min}°C – ${day.temp2m.max}°C</div>
      </div>`;
  });
}

// Local icons
function getWeatherIcon(w) {
  const icons = {
    clear: "images/clear.png",
    pcloudy: "images/pcloudy.png",
    mcloudy: "images/mcloudy.png",
    cloudy: "images/cloudy.png",
    rain: "images/rain.png",
    lightrain: "images/lightrain.png",
    oshower: "images/oshower.png",
    ishower: "images/ishower.png",
    snow: "images/snow.png",
    lightsnow: "images/lightsnow.png",
    rainsnow: "images/rainsnow.png",
    ts: "images/tstorm.png",
    tsrain: "images/tsrain.png",
    windy: "images/windy.png",
    fog: "images/fog.png",
    humid: "images/humid.png"
  };
  return icons[w] || "images/cloudy.png";
}

// Chart
function drawChart(data) {
  const labels = data.dataseries.map(d => formatDateShort(d.date));
  const maxT = data.dataseries.map(d => d.temp2m.max);
  const minT = data.dataseries.map(d => d.temp2m.min);

  const ctx = document.getElementById("tempChart");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Max Temp (°C)", data: maxT, borderColor: "#ff595e" },
        { label: "Min Temp (°C)", data: minT, borderColor: "#4cc9f0" }
      ]
    }
  });
}

// Recommendations
function showRecommendations(data) {
  const first = data.dataseries[0];
  recommendationsDiv.style.display = "block";

  if (first.weather.includes("rain"))
    recommendationsDiv.textContent = "🌧 Great time for museums, cafés & indoor tours.";
  else if (first.weather.includes("snow"))
    recommendationsDiv.textContent = "❄ Perfect for cozy winter trips & mountain scenery.";
  else if (first.temp2m.max > 20)
    recommendationsDiv.textContent = "☀ Amazing weather for sightseeing & outdoor dining.";
  else
    recommendationsDiv.textContent = "🌍 Mixed weather – plan balanced indoor/outdoor activities.";
}

// Date helpers
function formatDate(n) {
  return new Date(`${n}`).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}
function formatDateShort(n) {
  return new Date(`${n}`).toLocaleDateString(undefined, { weekday: "short" });
}

// Init
document.getElementById("loadBtn").addEventListener("click", loadForecast);
loadCities();
