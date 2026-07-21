const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "68d341a0c2f441bc9a1155054262107 ";

searchBtn.addEventListener("click", async function () {

    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = "<p>Please enter a city.</p>";
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            weatherResult.innerHTML = `<p>${data.error.message}</p>`;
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


    } catch (error) {

        weatherResult.innerHTML =
            "<p>Something went wrong. Please try again.</p>";

    }

});