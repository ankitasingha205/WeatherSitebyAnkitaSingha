async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "7b323c34dc372cd45cb420367ca6bd67";

  const current = document.getElementById("current");
  const yesterday = document.getElementById("yesterday");
  const tomorrow = document.getElementById("tomorrow");
  const error = document.getElementById("error");

  current.innerHTML = "";
  yesterday.innerHTML = "";
  tomorrow.innerHTML = "";
  error.innerText = "";

  if (!city) {
    error.innerText = "Enter city name";
    return;
  }
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();

    if (data.cod != 200) {
      error.innerText = "City not found";
      return;
    }
    document.body.className = data.weather[0].main.toLowerCase();

    current.innerHTML = `
      <h3>${data.name} (Today)</h3>
      <h1>${data.main.temp}°C</h1>
      <p>${data.weather[0].description}</p>

      <div class="details">
        <p>🌡 Feels: ${data.main.feels_like}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} km/h</p>
        <p>ضغط Pressure: ${data.main.pressure} hPa</p>
        <p>👁 Visibility: ${data.visibility / 1000} km</p>
      </div>
    `;
    const fRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const fData = await fRes.json();

    const tom = fData.list[8];
    const yes = fData.list[0];

    tomorrow.innerHTML = `
      <h3>Tomorrow</h3>
      <h4>🌡 ${tom.main.temp}°C</h4>
      <p>${tom.weather[0].main}</p>
      <p>Humidity: ${tom.main.humidity}%</p>
      <p>Wind: ${tom.wind.speed} km/h</p>
    `;

    yesterday.innerHTML = `
      <h3>Recent</h3>
      <h4>🌡 ${yes.main.temp}°C</h4>
      <p>${yes.weather[0].main}</p>
      <p>Humidity: ${yes.main.humidity}%</p>
      <p>Wind: ${yes.wind.speed} km/h</p>
    `;

  } catch {
    error.innerText = "Something went wrong";
  }
}