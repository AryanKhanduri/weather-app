const form = document.querySelector('form');
const cityInput = document.querySelector('#search-input');
const city = document.querySelector('#city');

const temperatureElement = document.querySelector('#temperature');
const humidityElement = document.querySelector('#humidity');
const windElement = document.querySelector('#wind');
const timeElement = document.querySelector('#time');
const conditionElement = document.querySelector('#condition');
const toggleBtn = document.querySelector('#unit-toggle');

let currentTemperature = 0;
let isCelsius = true;

form.addEventListener('submit', function (e) {

    e.preventDefault();

    const cityName = cityInput.value.trim();

    if (!cityName) {
        alert('Please enter a city');
        return;
    }

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`;

    fetch(url)

        .then(response => response.json())

        .then(data => {

            if (!data.results) {
                throw new Error('City not found');
            }

            const lat = data.results[0].latitude;
            const lon = data.results[0].longitude;

            const weatherUrl =
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;

            return fetch(weatherUrl);
        })

        .then(response => response.json())

        .then(weatherdata => {

            currentTemperature =
                weatherdata.current.temperature_2m;

            const humidity =
                weatherdata.current.relative_humidity_2m;

            const windSpeed =
                weatherdata.current.wind_speed_10m;

            city.textContent =
                cityName.toUpperCase();

            temperatureElement.textContent =
                `${currentTemperature}°C`;

            humidityElement.textContent =
                `${humidity}%`;

            windElement.textContent =
                `${windSpeed} km/h`;

            timeElement.textContent =
                new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                });

            if (currentTemperature > 30) {

                conditionElement.textContent =
                    '☀️ Hot';

            } else if (currentTemperature > 20) {

                conditionElement.textContent =
                    '⛅ Warm';

            } else if (currentTemperature > 10) {

                conditionElement.textContent =
                    '🌧️ Cool';

            } else {

                conditionElement.textContent =
                    '❄️ Cold';
            }

            cityInput.value = '';
            isCelsius = true;

        })

        .catch(error => {

            console.log(error);

            alert('City not found');
        });

});

toggleBtn.addEventListener('click', function () {

    if (currentTemperature === 0) return;

    if (isCelsius) {

        const fahrenheit =
            (currentTemperature * 9 / 5) + 32;

        temperatureElement.textContent =
            `${fahrenheit.toFixed(1)}°F`;

        toggleBtn.textContent = 'Show °C';

        isCelsius = false;

    } else {

        temperatureElement.textContent =
            `${currentTemperature}°C`;

        toggleBtn.textContent = 'Show °F';

        isCelsius = true;
    }

});