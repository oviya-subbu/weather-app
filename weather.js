// OpenWeatherMap API Key
const API_KEY = '2bbd49ccd3945ae60038ca95772d1154';

let current_weather_data;
let forecast_data;
let city_name;
let recentCities = [];
const today = new Date();
let current_month = (today.getMonth() + 1).toString();
if (current_month.length == 1) {
    current_month = '0' + current_month;
}
let tempInKelvin;
let tempInCelsius;
let fahrenheit;
let isUsingCurrentLocation = false;

const city_input = document.querySelector('#city-name');
const dropdown = document.getElementById('dropdown');
const search_btn = document.querySelector('.search-btn');
const current_location_btn = document.querySelector('.current-location-btn');
const current_weather_container = document.getElementById('current-weather');
const forecast_container = document.getElementById('five-day-forecast');
const forecast_heading = document.getElementsByClassName('forecast-heading')[0];
const toggle = document.querySelector('.toggle');

// Function: Show recent cities in the dropdown when input is focused
function showRecentCities() {
    dropdown.innerHTML = '';
    if (recentCities.length > 0) {
        recentCities.forEach(city => {
            const cityItem = document.createElement('div');
            cityItem.innerHTML = city;
            cityItem.onclick = () => {
                city_input.value = city;
                toggleDropdown(false);
            };
            cityItem.classList.add('p-[8px]', 'cursor-pointer', 'hover:bg-[#44457a]');
            dropdown.appendChild(cityItem);
        });
        toggleDropdown(true);
    } else {
        toggleDropdown(false);
    }
}

// Hide recent cities dropdown on clicking outside
document.addEventListener('click', function (event) {
    if (!city_input.contains(event.target) && !dropdown.contains(event.target)) {
        setTimeout(() => toggleDropdown(false), 0);
    }
});

function toggleDropdown(show) {
    dropdown.style.display = show ? 'block' : 'none';
}

// Add valid city name to localStorage and limit recent list to latest 5 searches
function addRecentCity(city) {
    if (!recentCities.includes(city)) {
        recentCities.push(city);
        if (recentCities.length > 5) {
            recentCities.shift();
        }
        localStorage.setItem('recentCities', JSON.stringify(recentCities));
    }
}

// Calling validateCity function, Changing first letter of city input to Capital
function processCityInput(){
    city_name = city_input.value.trim();
    if (validateCity(city_name)) {
        const city_name_array = city_name.split(" ");
        city_name = "";
        for (let word of city_name_array) {
            city_name = city_name + word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() + " ";
        }
        city_name.trim();
        fetchWeather();
    } else {
        displayCurrentWeather({ error: "No Data! Enter valid city name with letters and spaces only" });
        forecast_heading.classList.add('hidden');
        forecast_container.innerHTML = '';
    }
}

// Event: Search button click
search_btn.addEventListener('click', function () {
    isUsingCurrentLocation = false;
    processCityInput();
});

// Event: Enter key press in input area
city_input.addEventListener('keydown', function (event) {
    isUsingCurrentLocation = false;
    if (event.key === "Enter") {
        toggleDropdown(false);
        processCityInput();
    }
});

// Event: Clicking input area
city_input.addEventListener('click', function (event) {
    if(recentCities.length > 0) toggleDropdown(true);
})

// Event: Current Location button click
current_location_btn.addEventListener('click', function () {
    isUsingCurrentLocation = true;
    city_input.value = '';
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("Geolocation not supported");
    }
});

// Validate city using regex
function validateCity(city_name) {
    const regex = /^[A-Za-z\s]+$/;
    return regex.test(city_name);
}

// Handle toggle switch for temperature unit
toggle.addEventListener('click', function () {
    toggle.firstElementChild.classList.toggle('translate-x-4');
    toggle.firstElementChild.classList.toggle('to-f');
    changeTempUnit();
});

// Display current weather in the UI
function displayCurrentWeather(weather_obj) {
    current_weather_container.innerHTML = "";
    const div = document.createElement('div');

    if (!weather_obj) {
        div.innerHTML = `<p class='m-2 p-2 text-red-700'>No Data! Please enter a City Name or Use Current location</p>`;
        current_weather_container.append(div);
        return;
    }

    if (weather_obj.error) {
        div.innerHTML = `<p class='m-2 p-2 text-red-700'>${weather_obj.error}</p>`;
        current_weather_container.append(div);
        return;
    }

    tempInKelvin = weather_obj.temp;
    tempInCelsius = (tempInKelvin - 273.15).toFixed(1);
    fahrenheit = ((tempInKelvin - 273.15) * 9 / 5 + 32).toFixed(1);

    div.innerHTML = `
        <h2 class="font-semibold"> &#x1F4CD ${weather_obj.city} - (${today.getFullYear()}-${current_month}-${today.getDate()}) </h2>
        <p id='current-temp'> &#x1F321 Temperature: ${tempInCelsius}&degC </p>
        <p> &#x1F32C Wind Speed: ${weather_obj.windSpeed} </p>
        <p> &#x1F4A7 Humidity: ${weather_obj.humidity} </p>
        <div class="absolute top-10 md:top-0 right-0 text-center">
            <img class="hover:scale-110 transition-all duration-300 md:w-[80px]" src="http://openweathermap.org/img/wn/${weather_obj.weather_icon}.png" alt="${weather_obj.weather}" />
            <p class="mt-[-10px]">${weather_obj.weather}</p>
        </div>
    `;
    div.classList.add('p-5', 'relative')
    Array.from(div.children).forEach((el) => {
        el.classList.add('p-2')
    })

    if (weather_obj.weather === "Rain") {
        addRainAnimation(current_weather_container);
    }

    current_weather_container.append(div);
    changeTempUnit();
}

// Add rain animation if weather is Rain
function addRainAnimation(container) {
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.classList.add('raindrop');
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.top = `-${Math.random() * 200}px`;
        drop.style.animationDuration = `${Math.random() * 2 + 1}s`;
        drop.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(drop);
    }
}

// Toggle temperature unit display in Today's weather data
function changeTempUnit() {
    const current_temp = document.getElementById('current-temp');
    if (toggle.firstElementChild.classList.contains('to-f')) {
        current_temp.innerHTML = `&#x1F321 Temperature: ${fahrenheit}&degF`;
    } else {
        current_temp.innerHTML = `&#x1F321 Temperature: ${tempInCelsius}&degC`;
    }
}

// Fetch current weather using city name
async function fetchWeather() {
    // console.log('city', city_name);
    try {
        const res = await fetch(`http://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}`);
        current_weather_data = await res.json();

        if (current_weather_data.cod !== 200) {
            displayCurrentWeather({ error: `${current_weather_data.message.toUpperCase()}!! Please enter valid City Name.` });
            forecast_heading.classList.add('hidden');
            forecast_container.classList.add('hidden');
            return;
        }

        const weather_obj = {
            city: city_name,
            temp: current_weather_data.main.temp,
            humidity: current_weather_data.main.humidity,
            windSpeed: current_weather_data.wind.speed,
            weather: current_weather_data.weather[0].main,
            weather_icon: current_weather_data.weather[0].icon,
        };

        displayCurrentWeather(weather_obj);
        fetchingForecast();

    } catch (err) {
        console.log(city_name, err);
        displayCurrentWeather({ error: "SOMETHING WENT WRONG!! Please try again." });
    }
}

// Fetch 5-day forecast using city name
async function fetchingForecast() {
    const forecast_array = [];
    if (current_weather_data.cod !== 200) {
        return;
    }
    try {
        const res = await fetch(`http://api.openweathermap.org/data/2.5/forecast?q=${city_name}&appid=${API_KEY}`);
        const forecast = await res.json();

        forecast.list.forEach(item => {
            if (item.dt_txt.split(" ")[1].includes("12:00:00")) {
                forecast_array.push({
                    temp: (item.main.temp - 273.15).toFixed(1),
                    humidity: item.main.humidity,
                    windSpeed: item.wind.speed,
                    weather: item.weather[0].main,
                    weather_icon: item.weather[0].icon,
                    date: item.dt_txt.split(" ")[0]
                });
            }
        });

        // console.log("Forecast Array: ", forecast_array);
        displayForecast(forecast_array);
        if (!isUsingCurrentLocation) {
            addRecentCity(city_name);
        }

    } catch (err) {
        alert("Error fetching forecast");
    }
}

// Display forecast data
function displayForecast(forecast_weather) {
    forecast_container.innerHTML = "";
    if (forecast_weather) {
        forecast_heading.classList.remove('hidden');
        forecast_container.classList.remove('hidden');

        forecast_weather.forEach(forecast => {
            const div = document.createElement('div');
            div.classList.add('bg-[#2a2a4d]', 'w-[80vw]', 'md:w-[300px]', 'lg:w-[200px]', 'h-[210px]', 'hover:scale-105', 'transition-transform', 'duration-300', 'rounded-[10px]', 'm-2', 'p-2', 'relative');

            div.innerHTML = `
                <h2 class="font-semibold mb-7"> &#x1F4CD ${forecast.date} </h2>
                <p> &#x1F321 ${forecast.temp}&degC </p>
                <p> &#x1F32C ${forecast.windSpeed} </p>
                <p> &#x1F4A7 ${forecast.humidity} </p>
                <p class="text-center"><img class="inline absolute top-0 right-0 w-[50px]" src='http://openweathermap.org/img/wn/${forecast.weather_icon}.png' alt='${forecast.weather}' /></p>
            `;
            Array.from(div.children).forEach((el) => {
                el.classList.add('p-1', 'mb-2')
            })
            forecast_container.appendChild(div);
        });
    }
}

// Fetch weather using geolocation
async function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        city_name = data.name;
    } catch (err) {
        alert("Unable to fetch weather data.");
    }
    fetchWeather();
}

// Handle geolocation errors
function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            alert("You denied the request for location.");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Location info unavailable.");
            break;
        case error.TIMEOUT:
            alert("Request to get location timed out.");
            break;
        default:
            alert("An unknown error occurred.");
    }
}

// On page load, restore recent cities
window.onload = function () {
    const storedCities = localStorage.getItem('recentCities');
    if (storedCities) {
        recentCities = JSON.parse(storedCities);
    }
};
