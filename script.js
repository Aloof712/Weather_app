const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", function () {

    const city = cityInput.value;
    weatherResult.innerHTML =
        `
    <h2>${city}</h2>
    <p>Searching weather .... </p>
    `;
}
);