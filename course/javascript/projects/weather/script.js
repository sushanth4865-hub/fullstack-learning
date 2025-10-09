document.addEventListener('DOMContentLoaded', ()=>{
  const cityInput = document.getElementById("city-input");
  const getWeatherButton = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const cityTempDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  // it shouldn't be here in real time, either stored in env variables or some other way
  const API_KEY = "df4310b34739db0d5de371ccee418ff2";

  getWeatherButton.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if(!city) return "";

    //making a web request with city
    //server might throw an error
    try{
      const weatherData = await fetchWeatherData(city); // await since it can take some time
      displayWeatherData(weatherData);
    }catch(error){
      showError();
    }

  })

  async function fetchWeatherData(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

    const response = await fetch(url)// using fetch API to call htttp, also if we dont use await we will get Promise in the log since it is still pending, await makes to log after request is done
    console.log(typeof response)
    console.log("RESPONSE", response);

    if(!response.ok) {
      throw new Error("City Not Found");
    }

    const data = await response.json(); // await again because .json also takes some time
    return data;
  }

  function displayWeatherData(data){
    console.log(data);
    const {name, main, weather} = data;
    cityNameDisplay.textContent = name;

    cityTempDisplay.textContent = `Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;
    //unlock the display
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');

  }

  function showError(){
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  }
})