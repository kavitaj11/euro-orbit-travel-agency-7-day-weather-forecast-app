/************************************************************
 * Euro Orbit Weather App
 * FULL modernized version of main.js
 * CSV → JSON + flags + sorted + grouped dropdown
 ************************************************************/

const cities = [];         // raw list
let groupedCities = {};    // country → [{city, lat, lon}]
let currentWeatherData = null; // Store current weather data for unit toggle

/************************************************************
 * CSV Loader + Conversion + UI Population
 ************************************************************/
async function loadCities() {
    const $citySelect = $("#citySelect");

    try {
        const csv = await $.get(API_URL.GET_CITY_COORDINATES);
        const lines = csv.trim().split("\n");
        lines.shift(); // remove header line

        // Convert CSV → JS objects
        lines.forEach(row => {
            const [lat, lon, city, country] = row.split(",");
            if (!city || !country) return;

            cities.push({
                lat: lat.trim(),
                lon: lon.trim(),
                city: city.trim(),
                country: country.trim()
            });
        });

        // Sort ALPHABETICALLY by country then city
        cities.sort((a, b) =>
            a.country.localeCompare(b.country) ||
            a.city.localeCompare(b.city)
        );

        // Group by country
        groupedCities = {};
        for (const c of cities) {
            if (!groupedCities[c.country]) groupedCities[c.country] = [];
            groupedCities[c.country].push(c);
        }

        buildDropdown($citySelect);
        console.log("✔ CSV loaded & converted:", cities);

    } catch (err) {
        alert(ERROR_MESSAGES.LOADING_CITIES_ERROR);
        console.error(err);
    }
}

/************************************************************
 * Build Dropdown with <optgroup> + flags
 ************************************************************/
function buildDropdown($select) {
    $select.html(`<option disabled selected value="">-- Select a city --</option>`);

    Object.keys(groupedCities).forEach(country => {
        const flag = getFlag(country);
        const optGroup = $(`<optgroup label="${flag} ${country}"></optgroup>`);

        groupedCities[country].forEach(c => {
            optGroup.append(
                `<option value='${JSON.stringify({lat: c.lat, lon: c.lon})}'>
                    ${flag} ${c.city}
                </option>`
            );
        });

        $select.append(optGroup);
    });
}

/************************************************************
 * Flag Helper
 ************************************************************/
function getFlag(country) {
    const flags = {
        "Germany": "🇩🇪",
        "Spain": "🇪🇸",
        "France": "🇫🇷",
        "Italy": "🇮🇹",
        "Portugal": "🇵🇹",
        "Portugual": "🇵🇹",
        "England": "🇬🇧",
        "Scotland": "🇬🇧",
        "Wales": "🇬🇧",
        "Northern Ireland": "🇬🇧",
        "Ireland": "🇮🇪",
        "Netherlands": "🇳🇱",
        "Sweden": "🇸🇪",
        "Norway": "🇳🇴",
        "Finland": "🇫🇮",
        "Greece": "🇬🇷",
        "Denmark": "🇩🇰",
        "Belgium": "🇧🇪",
        "Switzerland": "🇨🇭",
        "Romania": "🇷🇴",
        "Czech Republic": "🇨🇿",
        "Iceland": "🇮🇸",
        "Latvia": "🇱🇻",
        "Estonia": "🇪🇪",
        "Austria": "🇦🇹",
        "Poland": "🇵🇱",
        "Ukraine": "🇺🇦",
        "Bulgaria": "🇧🇬",
        "Hungary": "🇭🇺",
        "Turkey": "🇹🇷",
        "United Kingdom": "🇬🇧",
        "Gibraltar": "🇬🇮"
    };
    return flags[country] || "🌍";
}

/************************************************************
 * Load Weather Forecast
 ************************************************************/
function loadCityWeatherForecast() {
    var $citySelect = $("#citySelect");
    var $cityForecast = $("#cityForecast");
    var $resultsHeading = $("#get-results-heading");

    if ($citySelect.val() === "") {
        $cityForecast.empty();
        return;
    }

    $resultsHeading.html(`<div class="spinner-border text-primary"></div>`);
    $cityForecast.empty();

    const coords = JSON.parse($citySelect.val());
    const externalUrl =
        `${API_URL.GET_CITY_WEATHER_FORECAST}lon=${coords.lon}&lat=${coords.lat}&ac=0&unit=metric&output=json&tzshift=0`;

    $.ajax({
        type: API_VERBS.GET,
        url: externalUrl,
        dataType: API_RETURN_DATA_TYPE.TEXT,
        success: (response) => {
            $resultsHeading.empty();
            renderWeatherCards(JSON.parse(response));
        },
        error: () => {
            $resultsHeading.empty();
            alert(ERROR_MESSAGES.LOADING_WEATHER_FORECAST_ERROR);
        }
    });
}

/************************************************************
 * Weather Emoji Mapper
 ************************************************************/
function getWeatherEmoji(weather) {
    const emojis = {
        "clear": "☀️",
        "pcloudy": "🌤️",
        "mcloudy": "⛅",
        "cloudy": "☁️",
        "rain": "🌧️",
        "lightrain": "🌦️",
        "oshower": "🌦️",
        "ishower": "🌦️",
        "lightsnow": "🌨️",
        "rainsnow": "🌨️",
        "snow": "❄️",
        "rainsnow": "🌨️",
        "ts": "⛈️",
        "tsrain": "⛈️",
        "tstorm": "⛈️",
        "fog": "🌫️",
        "humid": "💧",
        "windy": "💨"
    };
    return emojis[weather] || "🌡️";
}

/************************************************************
 * Get Weather Card Class for Gradients
 ************************************************************/
function getWeatherClass(weather) {
    if (weather.includes("rain") || weather.includes("shower")) return "weather-rain";
    if (weather.includes("snow")) return "weather-snow";
    if (weather.includes("storm") || weather.includes("ts")) return "weather-storm";
    if (weather.includes("clear")) return "weather-clear";
    return "weather-cloud";
}

/************************************************************
 * Render forecast cards
 ************************************************************/
function renderWeatherCards(data) {
    const $cityForecast = $("#cityForecast");
    currentWeatherData = data; // Store for re-rendering on unit toggle

    data.dataseries.forEach(day => {
        const date = parseDate(day.date);
        const icon = `images/${day.weather}.png`;
        const emoji = getWeatherEmoji(day.weather);
        const weatherClass = getWeatherClass(day.weather);
        
        let maxTemp = day.temp2m.max;
        let minTemp = day.temp2m.min;
        let unit = "ºC";
        
        if (!isCelsius) {
            maxTemp = Math.round((maxTemp * 9/5) + 32);
            minTemp = Math.round((minTemp * 9/5) + 32);
            unit = "ºF";
        }

        $cityForecast.append(`
            <div class="col bm-2">
                <div class="card h-100 ${weatherClass}">
                    <p class="weather-date">${date.toDateString()}</p>
                    <div class="weather-icon-div">
                        <img class="weather-icon" src="${icon}" alt="${day.weather}">
                    </div>
                    <div class="card-body">
                        <p class="weather-description"><span class="weather-emoji">${emoji}</span>${day.weather.toUpperCase()}</p>
                        <p class="weather-temperatures">High: ${maxTemp}${unit}</p>
                        <p class="weather-temperatures">Low: ${minTemp}${unit}</p>
                    </div>
                </div>
            </div>
        `);
    });
}

/************************************************************
 * Unit Toggle (Celsius ↔ Fahrenheit)
 ************************************************************/
let isCelsius = true;

function toggleUnit() {
    isCelsius = !isCelsius;
    console.log("Unit toggled to:", isCelsius ? "Celsius" : "Fahrenheit");
    
    const $unitLabel = document.getElementById("unitLabel");
    const $toggleLink = document.getElementById("toggleUnit");
    
    if (isCelsius) {
        $unitLabel.textContent = "Celsius";
        $toggleLink.textContent = "Switch to °F";
    } else {
        $unitLabel.textContent = "Fahrenheit";
        $toggleLink.textContent = "Switch to °C";
    }
    
    // Re-render cards if any are displayed
    if (currentWeatherData) {
        document.getElementById("cityForecast").innerHTML = "";
        renderWeatherCards(currentWeatherData);
    }
}

/************************************************************
 * Date Helper
 ************************************************************/
function parseDate(num) {
    const y = num.toString().slice(0, 4);
    const m = num.toString().slice(4, 6);
    const d = num.toString().slice(6, 8);
    return new Date(`${y}-${m}-${d}`);
}

/************************************************************
 * INIT
 ************************************************************/
document.addEventListener("DOMContentLoaded", () => {
    loadCities(); // builds dropdown UI automatically
    console.log(JSON.stringify(cities, null, 2));

    $("#citySelect").on("change", loadCityWeatherForecast);
    
    // Toggle unit link handler - attach directly to element
    setTimeout(() => {
        const toggleLink = document.getElementById("toggleUnit");
        console.log("Looking for toggleUnit...", toggleLink);
        if (toggleLink) {
            toggleLink.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log("✓ Toggle clicked! isCelsius =", isCelsius);
                toggleUnit();
                return false;
            };
            console.log("✔ Toggle unit onclick handler attached successfully");
        } else {
            console.error("✗ ERROR: toggleUnit element not found!");
        }
    }, 100);
});
