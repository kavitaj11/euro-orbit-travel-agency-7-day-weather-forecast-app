# 🌍 Euro Orbit - European Weather Forecast App

A modern, interactive web application providing 7-day weather forecasts for major European cities. Built with vanilla JavaScript, jQuery, and Bootstrap, featuring dynamic temperature unit conversion, country-grouped city selection, and beautiful gradient weather cards.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-purple.svg)

## ✨ Features

- **🌡️ 7-Day Weather Forecast**: Get detailed weather predictions for the week ahead
- **🔄 Temperature Unit Toggle**: Seamlessly switch between Celsius and Fahrenheit
- **🌍 50+ European Cities**: Comprehensive coverage across 25+ countries
- **📊 Grouped Dropdown**: Cities organized by country for easy navigation
- **🎨 Dynamic Weather Cards**: Color-coded cards with weather-specific gradients
- **📱 Responsive Design**: Fully mobile-friendly interface
- **⚡ Real-time Data**: Powered by 7Timer! API for accurate forecasts

## 🚀 Demo

Run a local server (see [Installation](#-installation)) and navigate to `http://localhost:8000` to start exploring European weather forecasts!

**⚠️ Important**: This app requires a local HTTP server to load city data - opening `index.html` directly won't work.

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Technologies Used](#-technologies-used)
- [How It Works](#-how-it-works)
- [Browser Compatibility](#-browser-compatibility)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

## 🔧 Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for CDN resources and API calls

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd euro-orbit-travel-agency-7-day-weather-forecast-app
   ```

3. **Run a local server** (Required for loading CSV data)
   
   The application must be served via HTTP due to CORS restrictions on file loading.
   
   **Option 1: Python 3**
   ```bash
   python -m http.server 8000
   ```
   
   **Option 2: Node.js (http-server)**
   ```bash
   npx http-server
   ```
   
   **Option 3: VS Code Live Server Extension**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

4. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`
   - The weather forecast app should load with the city dropdown populated
   
   ⚠️ **Note**: Opening `index.html` directly as a file (`file://`) will NOT work due to browser security restrictions preventing local file access via AJAX.

## 💻 Usage

### Basic Usage

1. **Select a City**: Open the dropdown menu and choose from 50+ European cities
2. **View Forecast**: The 7-day weather forecast loads automatically
3. **Toggle Units**: Click the "Switch to °F" or "Switch to °C" link to change temperature units
4. **Explore**: Try different cities to compare weather across Europe

### Understanding the Weather Cards

Each weather card displays:
- **Date**: Full date for the forecast day
- **Weather Icon**: Visual representation of conditions
- **Weather Emoji**: Quick-glance weather indicator
- **Condition**: Text description (e.g., CLEAR, CLOUDY, RAIN)
- **High Temperature**: Maximum temperature for the day
- **Low Temperature**: Minimum temperature for the day

### Temperature Units

- Default: **Celsius (°C)**
- Toggle: Click the unit switcher to convert to **Fahrenheit (°F)**
- Conversion: Automatic re-rendering of all temperature values

## 📁 Project Structure

```
euro-orbit-travel-agency-7-day-weather-forecast-app/
│
├── index.html                 # Main HTML file
├── README.md                  # Project documentation
├── LICENSE                    # MIT License
├── city_coordinates.csv       # CSV data for 50+ European cities
│
├── css/
│   └── master.css            # Main stylesheet with modern gradients
│
├── js/
│   ├── main.js               # Core application logic
│   └── constant.js           # API endpoints and error messages
│
├── images/                   # Weather condition icons
│   ├── clear.png
│   ├── cloudy.png
│   ├── rain.png
│   └── [other weather icons]
│
└── static/                   # Static build files (if applicable)
    ├── index.html
    └── main.js
```

## 🌐 API Reference

### 7Timer! API

The application uses the [7Timer!](https://www.7timer.info) Civil Light API for weather forecasts.

**Endpoint:**
```
https://www.7timer.info/bin/civillight.php
```

**Parameters:**
- `lon`: Longitude coordinate (required)
- `lat`: Latitude coordinate (required)
- `ac`: Altitude correction (0 = disabled)
- `unit`: Temperature unit (metric/imperial)
- `output`: Response format (json)
- `tzshift`: Timezone shift (0 = UTC)

**Example Request:**
```
https://www.7timer.info/bin/civillight.php?lon=2.352&lat=48.856&ac=0&unit=metric&output=json&tzshift=0
```

**Response Structure:**
```json
{
  "product": "civil",
  "init": "2025111600",
  "dataseries": [
    {
      "date": 20251116,
      "weather": "clear",
      "temp2m": {
        "max": 12,
        "min": 5
      },
      "wind10m_max": 3
    }
  ]
}
```

### Weather Conditions

| Code | Description | Emoji |
|------|-------------|-------|
| `clear` | Clear sky | ☀️ |
| `pcloudy` | Partly cloudy | 🌤️ |
| `mcloudy` | Mostly cloudy | ⛅ |
| `cloudy` | Overcast | ☁️ |
| `rain` | Rain | 🌧️ |
| `lightrain` | Light rain | 🌦️ |
| `oshower` | Occasional showers | 🌦️ |
| `snow` | Snow | ❄️ |
| `lightsnow` | Light snow | 🌨️ |
| `ts` | Thunderstorm | ⛈️ |
| `fog` | Fog | 🌫️ |

## 🛠 Technologies Used

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Custom properties, flexbox, grid, gradients
- **JavaScript (ES6+)**: Modern async/await, arrow functions, template literals
- **jQuery 3.6.0**: DOM manipulation and AJAX requests
- **Bootstrap 5.3.3**: Responsive grid system and utilities

### APIs
- **7Timer! API**: Weather forecast data
- **CSV Parsing**: Custom JavaScript CSV to JSON conversion

### Design
- **Google Fonts**: Modern typography
- **Emoji Flags**: Country representation
- **Custom CSS Variables**: Consistent theming
- **Gradient Backgrounds**: Weather-specific color schemes

## ⚙️ How It Works

### 1. Data Loading Flow

```
Page Load → loadCities() → Parse CSV → Group by Country → Build Dropdown
```

The `city_coordinates.csv` file contains:
```csv
latitude,longitude,city,country
52.367,4.904,Amsterdam,Netherlands
48.856,2.352,Paris,France
```

### 2. City Selection Flow

```
User Selects City → Parse Coordinates → AJAX Request → Render Cards
```

### 3. Temperature Conversion

```javascript
// Celsius to Fahrenheit
fahrenheit = (celsius × 9/5) + 32

// Fahrenheit to Celsius
celsius = (fahrenheit - 32) × 5/9
```

### 4. Key Functions

**`loadCities()`**
- Fetches and parses `city_coordinates.csv`
- Converts CSV to JavaScript objects
- Sorts cities alphabetically by country then city name
- Groups cities by country for organized dropdown

**`loadCityWeatherForecast()`**
- Retrieves selected city coordinates
- Constructs API request URL
- Fetches 7-day forecast data
- Passes data to rendering function

**`renderWeatherCards(data)`**
- Iterates through forecast days
- Applies temperature unit conversion
- Generates HTML cards with weather data
- Applies dynamic styling based on conditions

**`toggleUnit()`**
- Switches between Celsius and Fahrenheit
- Updates UI labels
- Re-renders all weather cards with new units

### 5. Dynamic Styling

Weather cards receive conditional CSS classes:
- `weather-clear` → Sunny gradient (yellow/orange)
- `weather-cloud` → Cloudy gradient (gray/blue)
- `weather-rain` → Rainy gradient (blue/indigo)
- `weather-snow` → Snowy gradient (light blue/white)
- `weather-storm` → Storm gradient (dark purple/gray)

## 🌍 Supported Cities & Countries

The application covers **50+ cities** across **25+ European countries**:

| Country | Cities | Flag |
|---------|--------|------|
| **Austria** | Vienna | 🇦🇹 |
| **Belgium** | Brussels | 🇧🇪 |
| **Bulgaria** | Sofia | 🇧🇬 |
| **Czech Republic** | Prague | 🇨🇿 |
| **Denmark** | Copenhagen | 🇩🇰 |
| **Estonia** | Tallinn | 🇪🇪 |
| **Finland** | Helsinki | 🇫🇮 |
| **France** | Paris, Marseille, French Riviera | 🇫🇷 |
| **Germany** | Berlin, Hamburg, Munich, Frankfurt, Cologne | 🇩🇪 |
| **Gibraltar** | Gibraltar | 🇬🇮 |
| **Greece** | Athens | 🇬🇷 |
| **Hungary** | Budapest | 🇭🇺 |
| **Iceland** | Reykjavík | 🇮🇸 |
| **Ireland** | Dublin, Cork | 🇮🇪 |
| **Italy** | Rome, Milan, Florence, Naples | 🇮🇹 |
| **Latvia** | Riga | 🇱🇻 |
| **Netherlands** | Amsterdam | 🇳🇱 |
| **Northern Ireland** | Belfast | (🇬🇧) |
| **Norway** | Oslo, Lillehammer | 🇳🇴 |
| **Poland** | Warsaw | 🇵🇱 |
| **Portugal** | Lisbon, Funchal, Santa Cruz das Flores | 🇵🇹 |
| **Romania** | Bucharest | 🇷🇴 |
| **Scotland** | Edinburgh, Skye | (🇬🇧) |
| **Spain** | Madrid, Barcelona, Bilbao, Ibiza, Mallorca, Tenerife | 🇪🇸 |
| **Sweden** | Stockholm, Gothenburg, Åstorp | 🇸🇪 |
| **Switzerland** | Bern | 🇨🇭 |
| **Turkey** | Ankara | 🇹🇷 |
| **Ukraine** | Kyiv | 🇺🇦 |
| **United Kingdom** | London, Manchester, Cardiff, Gibraltar | 🇬🇧 |
| **Wales** | Cardiff | (🇬🇧) |

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

**Requirements:**
- ES6+ JavaScript support
- CSS Grid and Flexbox
- Fetch API or jQuery AJAX
- CSS Custom Properties

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Adding New Cities

1. Open `city_coordinates.csv`
2. Add a new row with format: `latitude,longitude,city,country`
3. Update the flag emoji in `main.js` `getFlag()` function if needed
4. Test the dropdown and forecast functionality

### Improving Weather Icons

- Add custom weather icons to the `images/` directory
- Ensure icons are named to match API weather codes
- Maintain consistent sizing (recommended: 128x128px)

### Code Contributions

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Open a Pull Request

### Reporting Issues

Found a bug? Have a suggestion?
- Open an issue on GitHub
- Provide detailed description
- Include browser and OS information
- Add screenshots if applicable

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 Kavita Jadhav

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👩‍💻 Author

**Kavita Jadhav**

- GitHub: [@kavitaj11](https://github.com/kavitaj11)
- Repository: [euro-orbit-travel-agency-7-day-weather-forecast-app](https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app)

---

## 🙏 Acknowledgments

- **7Timer!** - Weather forecast API provider ([7timer.info](https://www.7timer.info))
- **Bootstrap** - Responsive framework
- **jQuery** - JavaScript library
- **OpenEmoji** - Weather emoji icons
- **European Cities** - Geographic data sources

---

## 📝 Changelog

### Version 2.0 (Current)
- ✨ Added temperature unit toggle (Celsius/Fahrenheit)
- 🚩 Implemented country flags in dropdown
- 📊 Grouped cities by country
- 🎨 Enhanced weather card gradients
- 🔄 Improved async data loading
- 📱 Better mobile responsiveness

### Version 1.0
- 🌍 Initial release
- 📍 50+ European cities support
- 🌤️ 7-day weather forecast
- 🎨 Basic weather cards

---

## 🚧 Future Enhancements

- [ ] Add hourly forecasts
- [ ] Implement geolocation for nearest city
- [ ] Add wind speed and humidity data
- [ ] Create dark/light theme toggle
- [ ] Add weather alerts and notifications
- [ ] Implement city search functionality
- [ ] Add weather comparison between cities
- [ ] Create PWA for offline functionality
- [ ] Add historical weather data
- [ ] Implement multi-language support

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the [documentation](#-table-of-contents)
2. Search [existing issues](https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app/issues)
3. Open a [new issue](https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app/issues/new)

---

<div align="center">

**Made with ❤️ for European Travelers**

⭐ Star this repo if you find it helpful!

[Report Bug](https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app/issues) · [Request Feature](https://github.com/kavitaj11/euro-orbit-travel-agency-7-day-weather-forecast-app/issues)

</div>