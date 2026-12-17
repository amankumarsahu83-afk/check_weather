const apikey = "a0a3f62b139d2487a47d084379df4d60";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const weatherIcon = document.querySelector("#weather-icon");
const descrp = document.querySelector("#description");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`); //(delhi,IN)

    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather-box").style.display = "none";

    }

    else {

        let data = await response.json();

        // console.log(data);

        document.getElementById("city").innerHTML = data.name + " , " + data.sys.country;
        document.getElementById("temp").innerHTML = Math.round(data.main.temp) + " ℃";
        document.getElementById("humidity").innerHTML = data.main.humidity + " %";
        // document.getElementById("wind").innerHTML=data.wind;
        document.querySelector("#wind").innerHTML = data.wind.speed + " km/h";
        document.querySelector("#feels-like").innerHTML = Math.round(data.main.feels_like) + " ℃";;


        if (data.weather[0].main == "Clouds") {
            descrp.textContent = data.weather[0].description
            weatherIcon.src = "img/cloudy.png";
        }
        else if (data.weather[0].main == "Clear") {
            descrp.innerHTML = data.weather[0].description
            weatherIcon.src = "img/sun.png";
        }
        else if (data.weather[0].main == "Rain") {
            descrp.textContent = data.weather[0].description
            weatherIcon.src = "img/Rainy.png";
        }
        else if (data.weather[0].main == "Mist") {
            descrp.innerHTML = data.weather[0].description
            weatherIcon.src = "img/fog.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            descrp.innerHTML = data.weather[0].description
            weatherIcon.src = "img/dizzle.png";
        }
        else if (data.weather[0].main == "Snow") {
            descrp.innerHTML = data.weather[0].description
            weatherIcon.src = "img/snowfall.png";
        }
        else {
            descrp.innerHTML = data.weather[0].description
            weatherIcon.src = "img/sun.png";
        }
        document.querySelector(".error").style.display = "none";
        document.querySelector(".weather-box").style.display = "block";
    }
}
searchBtn.addEventListener("click", () => { checkWeather(searchBox.value); })
searchBox.addEventListener("keydown", () => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }

});

const dateElement = document.querySelector("#date");

const today = new Date();

// Get day name
const day = today.toLocaleDateString("en-US", {
    weekday: "long"
});

// Get date, month and year
const date = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

// Display current day and date
dateElement.innerHTML = `${day}, ${date}`;
