const API_KEY = "f64cdc1e0c3281017ee7fdb231cf7135";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

async function getWeather(city) {

    try {

        searchBtn.textContent = "Searching...";
        searchBtn.disabled = true;

        description.textContent = "Loading...";

        const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {

            alert("City not found!");

            searchBtn.textContent = "Search";
            searchBtn.disabled = false;

            return;
        }

        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        description.textContent = data.weather[0].description;

        humidity.textContent = `Humidity: ${data.main.humidity}%`;
        windSpeed.textContent = `Wind Speed: ${data.wind.speed} m/s`;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        searchBtn.textContent = "Search";
        searchBtn.disabled = false;

        cityInput.value = "";

    } catch (error) {

        alert("Something went wrong!");

        searchBtn.textContent = "Search";
        searchBtn.disabled = false;

        console.error(error);
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        if (city === "") {
            alert("Please enter a city name!");
            return;
        }

        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

