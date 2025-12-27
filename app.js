const elements = {
    button: document.querySelector('#check'),
    input: document.querySelector('input'),
    forcastArea: document.querySelector('#forcastArea'),
    arr: []
};

async function geoCatch() {
    let city = elements.input.value;
    console.log(city)

    if (!city) {
        alert('Error Input Empty')
    } else {
        try {
        const responce = await fetch (`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)

        // const responce = await fetch("geoInfo.json")

        if (!responce.ok) throw new Error("Couldn't Get the name of the city")

        const resData = await responce.json();

        getWeather(resData.results[0].longitude, resData.results[0].latitude, resData.results[0].name)

        } catch (error) {
            alert(error)
        }
    }

    
}

async function getWeather(lat, long, name) {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m,relative_humidity_2m,apparent_temperature&forecast_days=1`

    // if (!elements.input.value) alert('Error Input Empty')

    console.log(lat, long, name)

    try {
        const responce = await fetch(url);

        if (!responce.ok) throw new Error("Could not connect Try again")

        const resData = await responce.json();

        elements.forcastArea.innerHTML = cardContent(resData, name);
        
    } catch (error) {
        elements.forcastArea.innerHTML = `<p>${error}</p>`;

        setTimeout(() => {
            elements.forcastArea.innerHTML = '';
        }, 1000);
    }
}

elements.button.addEventListener('click', geoCatch)

// elements.button.addEventListener('click', async () => {
//     const geoObj = geoCatch();
//     console.log(geoObj);

//     // const url = `https://api.open-meteo.com/v1/forecast?latitude=6.4541&longitude=3.3947&hourly=temperature_2m,relative_humidity_2m,apparent_temperature&forecast_days=1`;

    

    
// });


function average (arr) {
    const sum = arr.reduce((a, b) => a + b, 0);
    return sum / arr.length;
};

function getTodaysDate () {
    const now = new Date();

    const options = { 
        weekday: 'long', // "Saturday"
        year: 'numeric', // "2025"
        month: 'long',   // "December"
        day: 'numeric'   // "27"
    };

    const formattedDate = now.toLocaleDateString('en-GB', options);

    return formattedDate;
}

function cardContent (obj, name) {
    const tempArr = obj.hourly.temperature_2m;
    const humidityAverage = obj.hourly.relative_humidity_2m;
    const appTempArr = obj.hourly.apparent_temperature;

    return `<div id="card" class="container m-4 bg-white rounded"><h2 id="location" class="mb-4 mt-4">${name}</h2><div id="forcast"><div id="currentDay" class="flex flex-col border-t-2"><p id="day">Date: ${getTodaysDate()}</p><p id="temp">Average Temperature: ${Math.floor(average(tempArr))}°C</p><p id="aparentTemp">Apparent Temperature: ${Math.floor(average(appTempArr))}°C</p><p id="humidity">Humidity: ${Math.floor(average(humidityAverage))}%</p></div></div></div>`;
};