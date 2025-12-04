// OPENWEATHER API
const apiKey = "28af84ab326b0902864970875564e7dc";
const currentWeatherAPI = "https://api.openweathermap.org/data/2.5/weather?";
const forecastAPI = "https://api.openweathermap.org/data/2.5/forecast?";


const searchInput = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const cityName = document.querySelector(".city");
const temperature = document.querySelector(".temp");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const weatherDesc = document.querySelector(".weather-desc");
const weatherIcon = document.querySelector(".weather-icon");
const weatherSection = document.querySelector(".weather");

const loader = document.querySelector(".loader");
const errorBox = document.querySelector(".error");
const forecastContainer = document.querySelector(".forecast-cards");

const historyList = document.querySelector(".history-list");
const themeToggle = document.getElementById("themeToggle");

// CELSIUS / FAHRENHEIT
let currentUnit = "metric";

// MAIN WEATHER FUNCTION

async function getWeather(city) {
    if (!city) return;
    showLoader();

    try {
        const response = await fetch(
            `${currentWeatherAPI}q=${city}&units=${currentUnit}&appid=${apiKey}`
        );

        if (!response.ok) return showError();

        const data = await response.json();

        updateWeatherUI(data);
        saveSearch(city);
        getForecast(city);

    } catch (error) {
        showError();
    }
}


// UPDATE WEATHER UI
function updateWeatherUI(data) {
    hideError();
    weatherSection.style.display = "block";

    cityName.textContent = data.name;

    // SMOOTH TEMP TRANSITION
    temperature.style.opacity = "0";
    setTimeout(() => {
        temperature.textContent =
            Math.round(data.main.temp) + (currentUnit === "metric" ? "°C" : "°F");
        temperature.style.opacity = "1";
    }, 150);

    humidity.textContent = data.main.humidity + "%";
    wind.textContent =
        data.wind.speed + (currentUnit === "metric" ? " km/h" : " mph");

    const icons = {
        Clouds: "images/clouds.png",
        Clear: "images/clear.png",
        Rain: "images/rain.png",
        Drizzle: "images/drizzle.png",
        Mist: "images/mist.png",
        Snow: "images/snow.png",
    };

    weatherIcon.src = icons[data.weather[0].main] || "images/clear.png";
    weatherDesc.textContent = data.weather[0].description;

    hideLoader();
}


// FORECAST
async function getForecast(city) {
    const response = await fetch(
        `${forecastAPI}q=${city}&units=${currentUnit}&appid=${apiKey}`
    );
    const data = await response.json();

    forecastContainer.innerHTML = "";

    const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.slice(0, 5).forEach(day => {
        const div = document.createElement("div");
        div.classList.add("forecast-card");

        div.innerHTML = `
            <p>${new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}</p>
            <img src="images/${day.weather[0].main.toLowerCase()}.png">
            <p>${Math.round(day.main.temp)}°</p>
        `;
        forecastContainer.appendChild(div);
    });
}

// SEARCH HISTORY
function saveSearch(city) {
    let history = JSON.parse(localStorage.getItem("weather-history")) || [];

    if (!history.includes(city)) {
        history.unshift(city);
        history = history.slice(0, 5);
        localStorage.setItem("weather-history", JSON.stringify(history));
    }
}

function showHistoryMatches(value) {
    let history = JSON.parse(localStorage.getItem("weather-history")) || [];
    historyList.innerHTML = "";

    const matches = history.filter(city =>
        city.toLowerCase().startsWith(value.toLowerCase())
    );

    if (matches.length === 0 || value.length === 0) {
        historyList.style.display = "none";
        return;
    }

    historyList.style.display = "block";

    matches.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;
        li.onclick = () => {
            searchInput.value = city;
            getWeather(city);
            historyList.style.display = "none";
        };
        historyList.appendChild(li);
    });
}


// LOADER + ERROR
function showLoader() {
    loader.style.display = "block";
    weatherSection.style.display = "none";
    errorBox.style.display = "none";
}

function hideLoader() {
    loader.style.display = "none";
}

function showError() {
    loader.style.display = "none";
    errorBox.style.display = "block";
    weatherSection.style.display = "none";
}

function hideError() {
    errorBox.style.display = "none";
}


// EVENTS

// Search button
searchBtn.addEventListener("click", () => {
    getWeather(searchInput.value.trim());
});

// Typing in search → show autocomplete
searchInput.addEventListener("input", () => {
    showHistoryMatches(searchInput.value.trim());
});

// Enter search
searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        historyList.style.display = "none";
        getWeather(searchInput.value.trim());
    }
});

// Close autocomplete if clicked outside
document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) {
        historyList.style.display = "none";
    }
});

// Unit toggle
document.getElementById("celsiusBtn").addEventListener("click", () => {
    currentUnit = "metric";
    setActiveUnit("celsiusBtn");
    getWeather(searchInput.value.trim());
});

document.getElementById("fahrenheitBtn").addEventListener("click", () => {
    currentUnit = "imperial";
    setActiveUnit("fahrenheitBtn");
    getWeather(searchInput.value.trim());
});

function setActiveUnit(id) {
    document.getElementById("celsiusBtn").classList.remove("active");
    document.getElementById("fahrenheitBtn").classList.remove("active");
    document.getElementById(id).classList.add("active");
}

// Theme toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
});
