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

        weatherResult.innerHTML = `
            <h2>📍 ${data.location.name}, ${data.location.country}</h2>
            <p>🌡 Temperature: ${data.current.temp_c} °C</p>
            <p>💧 Humidity: ${data.current.humidity}%</p>
            <p>🌬 Wind: ${data.current.wind_kph} km/h</p>
            <p>☁ Condition: ${data.current.condition.text}</p>
            <img src="https:${data.current.condition.icon}" alt="Weather Icon">
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<p>Something went wrong. Please try again.</p>";

    }

});