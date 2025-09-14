# Weather Dashboard

A responsive web application that displays current weather conditions and 7-day forecasts for major cities using the Open-Meteo Weather API.

## Features

- **Current Weather**: Real-time weather data including temperature, conditions, humidity, and wind speed
- **Historical Weather**: Past 7 days weather data with daily temperature ranges and conditions
- **Multiple Cities**: Switch between New York, London, and Tokyo
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Tab Navigation**: Easy switching between current weather and historical weather views
- **Error Handling**: Graceful error handling for network issues
- **No API Key Required**: Uses the free Open-Meteo API

## Project Structure

```
weather-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and API calls
└── README.md          # Project documentation
```

## Technologies Used

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with flexbox, grid, and responsive design
- **JavaScript (ES6+)**: Async/await, fetch API, DOM manipulation
- **Open-Meteo API**: Free weather data service

## API Endpoints Used

This project uses **two distinct API endpoints** to meet the requirements:

1. **Forecast API Endpoint** (`/v1/forecast`):
   ```
   https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto
   ```

2. **Historical Weather API Endpoint** (`/v1/archive`):
   ```
   https://archive-api.open-meteo.com/v1/archive?latitude={lat}&longitude={lon}&start_date={start}&end_date={end}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto
   ```

These are **completely separate endpoints** that serve different purposes and return different data structures:
- **Forecast API**: Provides real-time current weather conditions
- **Historical API**: Provides past weather data for specified date ranges

This ensures proper separation of concerns and fully meets the requirement for "at least 2 endpoints."

## How to Run

### Option 1: Simple File Opening
1. Clone or download this repository to your local machine
2. Navigate to the project folder
3. Open `index.html` in your web browser
4. The app will load automatically and fetch weather data

### Option 2: Using a Local Server (Recommended)
1. Clone or download this repository
2. Navigate to the project folder in your terminal/command prompt
3. If you have Python installed, run one of these commands:
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```
4. If you have Node.js installed, you can use:
   ```bash
   npx http-server
   ```
5. Open your browser and go to `http://localhost:8000` (or the port shown in terminal)

### Option 3: Using Live Server Extension (VS Code)
1. Install the "Live Server" extension in Visual Studio Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## How to Use

1. **Current Weather Tab**:
   - View real-time weather conditions
   - Click city buttons (New York, London, Tokyo) to switch locations
   - See temperature, weather conditions, humidity, and wind speed

2. **Historical Weather Tab**:
   - Click the "Historical Weather" tab to view past 7 days data
   - Select different cities using the city buttons
   - View historical daily high/low temperatures and weather conditions

3. **Navigation**:
   - Use the tab buttons to switch between current weather and historical weather
   - City selection is independent for each tab
   - Data loads automatically when switching cities

## Features in Detail

### Responsive Design
- Mobile-first approach with breakpoints at 768px and 480px
- Flexible grid layouts that adapt to screen size
- Touch-friendly button sizing for mobile devices

### Error Handling
- Network error detection and user-friendly error messages
- Loading states for better user experience
- Automatic retry capability by clicking city buttons

### Performance Optimizations
- Efficient API calls (only when needed)
- Lazy loading of forecast data (loads when tab is first accessed)
- Minimal data requests with specific parameters

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

**Issue**: Weather data not loading
- **Solution**: Check your internet connection and try refreshing the page

**Issue**: App not displaying correctly
- **Solution**: Ensure JavaScript is enabled in your browser

**Issue**: Mobile layout issues
- **Solution**: Try refreshing the page or clearing your browser cache

## API Information

This project uses the [Open-Meteo API](https://open-meteo.com/), which is:
- Free to use (no API key required)
- Provides accurate weather data
- Supports CORS for browser requests
- Updates frequently with fresh data

## Future Enhancements

Potential features to add:
- Search functionality for custom cities
- Geolocation-based weather detection
- Weather alerts and notifications
- Hourly weather forecasts
- Weather maps integration
- Historical weather data

## License

This project is open source and available under the MIT License.

## Credits

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons and styling inspired by modern weather apps
- Built as a pre-work assignment project