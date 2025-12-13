import '../styles/index.css';

console.log('Weather App');

// Functions //

async function fetchWeatherDataset(city) {
  const dataJSON = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=KEYJZBG4DBZ52AG7DU9QE9456&contentType=json`);
  const data = await dataJSON.json();

  const desiredData = {
    alerts: data.alerts,
    days: data.days,
    description: data.description,
    resolvedAddress: data.resolvedAddress,
  };

  return desiredData;
}

function renderWeatherStats(weatherData) {
  const addressP = document.createElement('p');
  addressP.classList.add('address');
  addressP.textContent = weatherData.resolvedAddress;

  const statsUl = document.createElement('ul');
  statsUl.classList.add('stats');

  const weatherStats = {temp: '🌡️Temp', tempmax: '🔥Hi', tempmin: '🧊Lo', windspeed: '🌀Wind', conditions: '🌫️Sky'}
  Object.keys(weatherStats).forEach((stat) => {
    const statName = weatherStats[stat];
    const statValue = weatherData.days[0][stat];

    const statElem = document.createElement('li');
    statElem.textContent = `${statName}: ${statValue}`;

    statsUl.appendChild(statElem);
  });

  document.body.appendChild(addressP);
  document.body.appendChild(statsUl);
}

function renderHourBar(weatherData) {
  const hours = weatherData.days[0].hours;

  let moveAmount = 44;

  for (const hour of hours) {    
    const hourItemDiv = document.createElement('div');
    hourItemDiv.classList.add('hour-item');

    hourItemDiv.style.translate = `${moveAmount}px`;
    moveAmount += 44;

    const timeDiv = document.createElement('div');
    const hourString = hour.datetime.slice(0, 2);
    timeDiv.textContent = hourString;
  
    const skyDiv = document.createElement('div');
    skyDiv.textContent = '☀️';
  
    const tempDiv = document.createElement('div');
    tempDiv.textContent = hour.temp;
  
    hourItemDiv.append(timeDiv, skyDiv, tempDiv);
    hourBarDiv.appendChild(hourItemDiv);
  }
}

function moveHourItems() {
  const hourItemDivs = hourBarDiv.querySelectorAll('.hour-item');

  for (const hourItemDiv of hourItemDivs) {
    const newTranslateAmount = +hourItemDiv.style.translate.slice(0, -2) - 44*4;
    hourItemDiv.style.translate = `${newTranslateAmount}px`;
  }
}


// Controller //

const cityInput = document.querySelector('#city');
const submitButton = document.querySelector('#submit');
const hourBarDiv = document.querySelector('.hour-bar');

submitButton.addEventListener('click', () => {
  fetchWeatherDataset(cityInput.value).then((weatherData) => {
    console.log(weatherData);
    renderHourBar(weatherData);
    renderWeatherStats(weatherData);
  });
});

setInterval(moveHourItems, 2 * 1000);
