import './App.css'
import SearchIcon from './assets/search.png'
import CloudIcon from  './assets/cloud.png'
import DrizzleIcon from './assets/drizzle.png'
import RainIcon from './assets/rain.png'
import SnowIcon from './assets/snow.png'
import WindIcon from './assets/wind.png'
import SunnyIcon from './assets/sunny.png'
import ThunderIcon from './assets/thunder.webp'
import Humicon from './assets/humidi.png'
import { useEffect, useState } from 'react'
import windIcon from './assets/windicon.png'



const WeatherDetails = ({icon, temp, city, humidity, wind, country, log ,lat}) =>
{
  return(
    <>
    <div className='image'>
      <img src={icon} alt="sunny" />
      </div>
      <div className='temp'>{temp}°c</div> 
      <div className='location'>{city}</div>
      <div className='country'>{country}</div>
      <div className='cord'>
        <div>
          
        <span className='lat'>lattitude</span>
        <span>{lat}</span>
      
        </div>
        <div>
        <span className='log'>longitude</span>
        <span>{log}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <img src={Humicon} alt="humidity" className='iconic' />
          <div className='data'>
          <div className='humidity-per'>{humidity}%</div>
          <div className='text'>Humidity</div>
          </div>
        </div>
<div className='element'>
          <img src={windIcon} alt="humidity" className='iconic' />
          <div className='data'>
          <div className='wind-per'>{wind} km/h</div>
          <div className='text'>Wind Speed</div>
          </div>
        </div>        

      </div>
      </>
  )
}
function App() {
let api_key = `7823f8b29e91f3df8e2193cc06115d48`;
const [text, setText] = useState("chennai");
  const [icon, setIcon] = useState(SunnyIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("Chennai");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [humidity, setHumidity] =useState(0);
  const [wind, setWind] = useState(0);
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

const weatherIconMap ={
  "01d": SunnyIcon,
  "01n": SunnyIcon,
  "02d": CloudIcon,
  "02n": CloudIcon,
  "03d": RainIcon,
 "03n":RainIcon,
 "04d": DrizzleIcon,
 "04n": DrizzleIcon,
 "09d": RainIcon,
 "09n": RainIcon,
 "10d": RainIcon,
 "10n": RainIcon,
 "11d": ThunderIcon,
 "11n" :ThunderIcon,
 "13d": SnowIcon,
 "13n": SnowIcon, 
 "50d": WindIcon,
 "50n": WindIcon,
};



  const search = async () =>
{
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=metric`;
   
  setLoading(true);

  try{
    let res = await fetch(url);
    let data = await res.json();

    if(data.cod === "404" || data.cod === 404){
      console.error("city not found");
      setCityNotFound(true);
      return;
    }

    if (!data.weather || !data.weather[0]?.icon) {
        console.error('Invalid weather data:', data);
        setError('Failed to retrieve weather icon');
        return;
      }


    console.log("API returned icon:", data.weather[0].icon);


    setHumidity(data.main.humidity);
    setWind(data.wind.speed);
    setTemp(Math.floor(data.main.temp));
    setCity(data.name);
    setCountry(data.sys.country);
    setLat(data.coord.lat);
    setLog(data.coord.lon);

    const weatherIconCode = data.weather[0].icon;

    setIcon(weatherIconMap[weatherIconCode] || SunnyIcon);
    console.log("mapped icons:", weatherIconMap[weatherIconCode]);
    setCityNotFound(false);
  }
  catch(error) {
    console.error("An error occurred:", error.message);
  }
  finally{
    setLoading(false);

  }
};

const handleCity = (e) => {
setText(e.target.value);
}
const handleKeyDown = (e) => {
  if (e.key === "Enter")
  {
    search();
  }
};
useEffect(function () {
  search();
},[]); 

  return (
    <>
     <div className='container'>
      <div className='input-container'>
        <input type="text" 
        className='searchbox'
        onChange={handleCity} 
        placeholder='Search a City...'
        value={text}
        onKeyDown={handleKeyDown}/>
      <div className='searchicon' onClick={()=> search()}>
        <img src={SearchIcon} alt="searchicon" />

      </div>
      
      </div>
<WeatherDetails humidity ={humidity} wind= {wind} icon={icon} temp= {temp} city={city} country={country} lat={lat} log={log} />
     </div>
     
    </>
  )

}
export default App
 