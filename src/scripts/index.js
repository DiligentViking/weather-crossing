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


// Controller //

const cityInput = document.querySelector('#city');
const submitButton = document.querySelector('#submit');

submitButton.addEventListener('click', () => {
  fetchWeatherDataset(cityInput.value).then((weatherData) => {
    console.log(weatherData);
    renderWeatherStats(weatherData);
  });
});
