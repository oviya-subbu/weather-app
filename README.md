# 🌦️ Weather Forecast App

A responsive and interactive weather forecasting web application built using **HTML**, **CSS (TailwindCSS)**, and **JavaScript**. This app allows users to search for the current weather and a 5-day forecast for any city, or use their current location to fetch weather data using the **OpenWeatherMap API**.

---

## GitHub Link

> https://github.com/oviya-subbu/weather-app

---

## 📸 Screenshots

![Weather App Screenshot](./screenshots/) 

---

## 🚀 Features

- 🔍 Search weather by **city name**
- 📍 Get weather by **current location** using Geolocation API
- 🌡️ Toggle between **Celsius** and **Fahrenheit**
- 🌦️ View current weather conditions including:
  - Temperature
  - Wind Speed
  - Humidity
  - Weather Icon
- 📅 Display **5-day forecast**
- 📜 Auto-suggestion of recent city searches (max 5)
- 🌧️ Special **rain animation** if the weather condition is Rain
- 📱 Fully responsive UI with **Tailwind CSS**
- 🔒 LocalStorage integration for storing recent searches

---

## 🛠️ Tech Stack

- HTML5
- TailwindCSS
- JavaScript
- OpenWeatherMap API
- Geolocation API
- LocalStorage

---

## 🧩 Project Structure

```
weather-app/
│
├── weather.html            # Main HTML file
├── weather.js              # JavaScript logic
├── src/
│   ├── input.css           # Tailwind + custom styles
│   └── output.css          # Compiled Tailwind CSS
├── cloudy.png              # Favicon
├── screenshots/            # Screenshots folder
└── README.md               # You're here!
```

---

## 📦 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/oviya-subbu/weather-app.git
cd weather-app
```

### 2. Install Dependencies
Make sure you have Node.js and Tailwind CSS CLI installed.

```bash
npm install tailwindcss @tailwindcss/cli
```

### 3. Compile Tailwind CSS
In tailwind.config.js, configure content paths if necessary. Then compile:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

This compiles input.css into usable CSS in src/output.css.

### 4. Open the App
Simply open weather.html in your browser.

## 🔑 OpenWeatherMap API Key
This app uses the OpenWeatherMap API. To use it:

1. Create a free account at https://openweathermap.org.
2. Get your API key.
3. Replace the value of API_KEY in weather.js:

```bash
const API_KEY = 'YOUR_API_KEY_HERE';
```

## 📂 Recent Search Functionality
1. Recent cities are stored in localStorage (up to 5).
2. They appear in a dropdown when the input field is focused.
3. Click a recent city to autofill the input.

## 🧪 Development Notes
1. TailwindCSS is used directly through CLI build, not via CDN or a framework.
2. Rain animation is created using simple CSS animations.
3. Temperature units are toggled using a custom toggle UI and updated via JS logic.

## 🙌 Acknowledgements

- [OpenWeatherMap API](https://openweathermap.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 💬 Contact

For feedback, suggestions, or bug reports, feel free to open an issue or reach out via GitHub.