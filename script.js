let apiKey = "dc34231e3379d9bf55ef3c13dfa62294";

async function getWeather() {

    let city = document.getElementById("city").value;

    if(city == ""){
        alert("Please enter city name");
        return;
    }

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    console.log(data);

    document.getElementById("city-name").innerHTML =
    data.name;

    document.getElementById("temp").innerHTML =
    Math.round(data.main.temp) + "°C";

    document.getElementById("weather").innerHTML =
    data.weather[0].main;

    document.getElementById("humidity").innerHTML =
    data.main.humidity + "%";

    document.getElementById("wind").innerHTML =
    data.wind.speed + " km/h";


    let condition = data.weather[0].main;

    if(condition == "Clouds"){

        document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/414/414825.png";

    }

    else if(condition == "Rain"){

        document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";

    }

    else if(condition == "Clear"){

        document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/869/869869.png";

    }

    else{

        document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

    }

}