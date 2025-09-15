
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submit");


async function getWeather(city) {
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=cb1206236d3f44de929152739251409&q=${city}&days=3`
    );
    let data = await response.json();

    console.log("Weather 3 days:", data);
    displayWeather(data)

  } catch (err) {
    console.error("Error fetching weather:", err);
  }
}


function displayWeather(data) {
  let cartoona = ``;

  data.forecast.forecastday.forEach(function (day, index) {
    let date = new Date(day.date);
    let dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    let fullDate = `${date.getDate()} ${date.toLocaleDateString("en-US", {
      month: "long",
    })}`;

    cartoona += `
      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <div class="card-header text-white d-flex justify-content-between">
            ${
              index === 0 ? `<div><h4>${dayName}</h4></div><div><h4>${fullDate}</h4></div>`
                : dayName
            }
          </div>
          <div class="card-body">
            ${
              index === 0
                ? `<h5 class="card-title">${data.location.name}</h5>`
                : ""
            }
            <div class="d-flex align-items-center justify-content-center mb-2">
              <h3 class="me-2">${day.day.maxtemp_c}<sup>°</sup>C</h3>
            </div>
            <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" width="60">
            <p class="card-text">${day.day.condition.text}</p>
            ${
              index === 0
                ? `
              <div class="cc d-flex justify-content-around">
                <div><p class="mb-1"><img src="img/imageye___-_imgi_3_icon-umberella@2x.png" alt=""> ${day.day.daily_chance_of_rain}%</p></div>
                <div><p class="mb-1"><img src="img/imageye___-_imgi_4_icon-wind@2x.png" alt=""> ${day.day.maxwind_kph} km/h</p></div>
                <div><p><img src="img/imageye___-_imgi_5_icon-compass@2x.png" alt=""> ${day.day.condition.text}</p></div>
              </div>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  });

  document.querySelector(".row").innerHTML = cartoona;
}

searchInput.addEventListener("input", function (e) {
  let query = searchInput.value.trim();
  if (query.length > 2) {
    getWeather(query);
  }
});

submitBtn.addEventListener("click", function (e) {
  e.preventDefault();
  let query = searchInput.value.trim();
  if (query !== "") {
    getWeather(query);
  }
});

