const API_KEY = '10c2939ea3e1063af5a0ff64eb3aca80';
const CITY = 'Asuncion';

export async function getTodayWeather() {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}&lang=es`
  );
  return res.json();
}

export async function getWeekWeather() {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&units=metric&appid=${API_KEY}&lang=es`
  );
  return res.json();
}

export async function getWeatherByCity(city: string) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&lang=es`
  );
  return res.json();
}