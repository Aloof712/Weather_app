const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const loading = document.getElementById("loading");

const apiKey = "68d341a0c2f441bc9a1155054262107 ";

searchBtn.addEventListener("click", async function () {

    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = "<p>Please enter a city.</p>";
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {
        loading.textContent = "⏳ Loading weather...";

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            loading.textContent = "";

            weatherResult.innerHTML = `
            <h2>❌ City Not Found</h2>
            <p>Please enter a valid city name.</p>
        `;
            return;
        }

        document.getElementById("weatherIcon").src =
            "https:" + data.current.condition.icon;

        document.getElementById("cityName").textContent =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temperature").textContent =
            `${data.current.temp_c}°C`;

        document.getElementById("condition").textContent =
            data.current.condition.text;

        document.getElementById("humidity").textContent =
            `💧 Humidity: ${data.current.humidity}%`;

        document.getElementById("wind").textContent =
            `🌬 Wind: ${data.current.wind_kph} km/h`;
        loading.textContent = "";


    } catch (error) {

        loading.textContent = "";
        alert("Something went wrong!");
    }

});