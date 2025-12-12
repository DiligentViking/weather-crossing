import '../styles/index.css';

console.log('Weather App');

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

fetchWeatherDataset('montevallo').then((data) => console.log(data));
