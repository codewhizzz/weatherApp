// Weather Dashboard JavaScript

// City coordinates for Open-Meteo API
const CITIES = {
    'new-york': {
        name: 'New York',
        lat: 40.7128,
        lon: -74.0060
    },
    'london': {
        name: 'London',
        lat: 51.5074,
        lon: -0.1278
    },
    'tokyo': {
        name: 'Tokyo',
        lat: 35.6762,
        lon: 139.6503
    }
};

// Current active cities for each tab
let currentCity = 'new-york';
let forecastCity = 'new-york';

// DOM Elements - will be set after DOM loads
let currentTab, forecastTab, currentWeatherSection, forecastWeatherSection, cityButtons, forecastCityButtons;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Set DOM elements after DOM is loaded
    currentTab = document.getElementById('current-tab');
    forecastTab = document.getElementById('forecast-tab');
    currentWeatherSection = document.getElementById('current-weather');
    forecastWeatherSection = document.getElementById('forecast-weather');
    cityButtons = document.querySelectorAll('.city-btn');
    forecastCityButtons = document.querySelectorAll('.city-btn-forecast');

    initializeEventListeners();
    loadCurrentWeather(currentCity);
});

// Set up event listeners
function initializeEventListeners() {
    // Tab switching
    if (currentTab) {
        currentTab.addEventListener('click', () => switchTab('current'));
    }
    if (forecastTab) {
        forecastTab.addEventListener('click', () => switchTab('forecast'));
    }

    // City selection for current weather
    cityButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const city = e.target.dataset.city;
            switchCurrentCity(city);
            loadCurrentWeather(city);
        });
    });

    // City selection for forecast
    forecastCityButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const city = e.target.dataset.city;
            switchForecastCity(city);
            loadForecast(city);
        });
    });
}

// Switch between tabs
function switchTab(tab) {
    if (tab === 'current') {
        currentTab.classList.add('active');
        forecastTab.classList.remove('active');
        currentWeatherSection.classList.add('active');
        forecastWeatherSection.classList.remove('active');
    } else {
        forecastTab.classList.add('active');
        currentTab.classList.remove('active');
        forecastWeatherSection.classList.add('active');
        currentWeatherSection.classList.remove('active');

        // Load forecast data when switching to forecast tab
        if (!forecastWeatherSection.dataset.loaded) {
            loadForecast(forecastCity);
            forecastWeatherSection.dataset.loaded = 'true';
        }
    }
}

// Switch current weather city
function switchCurrentCity(city) {
    currentCity = city;
    cityButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-city="${city}"]`).classList.add('active');
    document.getElementById('current-city').textContent = CITIES[city].name;
}

// Switch forecast city
function switchForecastCity(city) {
    forecastCity = city;
    forecastCityButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.city-btn-forecast[data-city="${city}"]`).classList.add('active');
    document.getElementById('forecast-city').textContent = `${CITIES[city].name} - Historical Weather`;
}

// Fetch current weather data - Using Current Weather API endpoint
async function loadCurrentWeather(city) {
    const cityData = CITIES[city];
    const loadingEl = document.getElementById('current-loading');
    const errorEl = document.getElementById('current-error');
    const dataEl = document.getElementById('current-data');

    try {
        // Show loading state
        loadingEl.classList.remove('hidden');
        errorEl.classList.add('hidden');
        dataEl.style.opacity = '0.5';

        // ENDPOINT 1: Forecast API for current weather data
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.lat}&longitude=${cityData.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayCurrentWeather(data, city);

        // Hide loading state
        loadingEl.classList.add('hidden');
        dataEl.style.opacity = '1';

    } catch (error) {
        console.error('Error fetching current weather:', error);
        loadingEl.classList.add('hidden');
        errorEl.classList.remove('hidden');
        errorEl.textContent = `Failed to load weather data: ${error.message}`;
        dataEl.style.opacity = '0.5';
    }
}

// Display current weather data
function displayCurrentWeather(data, city) {
    const current = data.current;

    document.getElementById('current-city').textContent = CITIES[city].name;
    document.getElementById('current-temp').textContent = Math.round(current.temperature_2m);
    document.getElementById('current-condition').textContent = getWeatherDescription(current.weather_code);
    document.getElementById('feels-like').textContent = Math.round(current.apparent_temperature);
    document.getElementById('humidity').textContent = Math.round(current.relative_humidity_2m);
    document.getElementById('wind-speed').textContent = Math.round(current.wind_speed_10m);
}

// Fetch historical weather data - Using Historical Weather API endpoint
async function loadForecast(city) {
    const cityData = CITIES[city];
    const loadingEl = document.getElementById('forecast-loading');
    const errorEl = document.getElementById('forecast-error');
    const containerEl = document.getElementById('forecast-container');

    try {
        // Show loading state
        loadingEl.classList.remove('hidden');
        errorEl.classList.add('hidden');
        containerEl.style.opacity = '0.5';

        // Calculate date range for past 7 days (excluding recent days with no data)
        const endDate = new Date();
        endDate.setDate(endDate.getDate() - 3); // End 3 days ago (historical data has delay)
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - 6); // Start 6 days before end date

        const endDateStr = endDate.toISOString().split('T')[0];
        const startDateStr = startDate.toISOString().split('T')[0];

        // ENDPOINT 2: Historical Weather API - completely different from forecast API
        const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${cityData.lat}&longitude=${cityData.lon}&start_date=${startDateStr}&end_date=${endDateStr}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayForecast(data, city);

        // Hide loading state
        loadingEl.classList.add('hidden');
        containerEl.style.opacity = '1';

    } catch (error) {
        console.error('Error fetching historical weather:', error);
        loadingEl.classList.add('hidden');
        errorEl.classList.remove('hidden');
        errorEl.textContent = `Failed to load historical data: ${error.message}`;
        containerEl.style.opacity = '0.5';
    }
}

// Display historical weather data
function displayForecast(data, city) {
    const daily = data.daily;
    const container = document.getElementById('forecast-container');

    document.getElementById('forecast-city').textContent = `${CITIES[city].name} - Historical Weather`;

    // Clear existing cards
    container.innerHTML = '';

    // Create cards for each historical day (filter out days with no data)
    for (let i = 0; i < daily.time.length; i++) {
        // Skip days with missing temperature data
        if (daily.temperature_2m_max[i] == null || daily.temperature_2m_min[i] == null) {
            continue;
        }

        const date = new Date(daily.time[i]);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';

        forecastCard.innerHTML = `
            <div class="forecast-date">${dayName}</div>
            <div class="forecast-date">${monthDay}</div>
            <div class="forecast-temp">${Math.round(daily.temperature_2m_max[i])}°</div>
            <div class="forecast-condition">${getWeatherDescription(daily.weather_code[i])}</div>
            <div class="temp-range">${Math.round(daily.temperature_2m_min[i])}° - ${Math.round(daily.temperature_2m_max[i])}°</div>
        `;

        container.appendChild(forecastCard);
    }
}

// Convert weather code to description
function getWeatherDescription(code) {
    const weatherCodes = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        56: 'Light freezing drizzle',
        57: 'Dense freezing drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        66: 'Light freezing rain',
        67: 'Heavy freezing rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail'
    };

    return weatherCodes[code] || 'Unknown';
}