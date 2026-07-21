const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "d0b797e29907b02af45b04cad76299e9";

searchBtn.addEventListener("click", async function () {

    const city = cityInput.value;

    if (city === "") {
        weatherResult.innerHTML = "<p>Please enter a city.</p>";
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
            <p>Condition: ${data.weather[0].main}</p>
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<p>City not found or something went wrong.</p>";

    }

});