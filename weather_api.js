async function showKathmanduWeather() {
  const weatherKey = "b082dfa386ecf8d0f3751b7b781d60aa";
  const locationName = "Kathmandu";

  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${locationName}&appid=${weatherKey}&units=metric`;

  try {
    const apiResponse = await fetch(weatherURL);
    const weatherInfo = await apiResponse.json();

    console.log(`Today's weather in ${locationName}:`);
    console.log(`Temperature: ${weatherInfo.main.temp}°C`);
    console.log(`Condition: ${weatherInfo.weather[0].main}`);
    console.log(`Humidity: ${weatherInfo.main.humidity}%`);
  } catch (err) {
    console.log("Unable to get weather data:", err);
  }
}

showKathmanduWeather();
