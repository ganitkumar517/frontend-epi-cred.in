import dayjs from 'dayjs';

const weatherGradients: { [key: number]: string } = {
    1000: "linear-gradient(to right, #f8b500, #ffec61)",  // Sunny
    1003: "linear-gradient(to right, #6dd5ed, #2193b0)",  // Partly cloudy
    1006: "linear-gradient(to right, #757f9a, #d7dde8)",  // Cloudy
    1009: "linear-gradient(to right, #3f4c6b, #606c88)",  // Overcast
    1030: "linear-gradient(to right, #d3cce3, #e9e4f0)",  // Mist
    1063: "linear-gradient(to right, #a1c4fd, #c2e9fb)",  // Patchy rain possible
    1066: "linear-gradient(to right, #e6dada, #274046)",  // Patchy snow possible
    1069: "linear-gradient(to right, #6190e8, #a7bfe8)",  // Patchy sleet possible
    1072: "linear-gradient(to right, #536976, #292e49)",  // Patchy freezing drizzle possible
    1087: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",  // Thundery outbreaks possible
    1114: "linear-gradient(to right, #74ebd5, #ACB6E5)",  // Blowing snow
    1117: "linear-gradient(to right, #bdc3c7, #2c3e50)",  // Blizzard
    1135: "linear-gradient(to right, #3a7bd5, #3a6073)",  // Fog
    1147: "linear-gradient(to right, #73c8a9, #373b44)",  // Freezing fog
    1150: "linear-gradient(to right, #bdc3c7, #2c3e50)",  // Patchy light drizzle
    1153: "linear-gradient(to right, #536976, #292e49)",  // Light drizzle
    1168: "linear-gradient(to right, #74ebd5, #ACB6E5)",  // Freezing drizzle
    1171: "linear-gradient(to right, #bdc3c7, #2c3e50)",  // Heavy freezing drizzle
    1180: "linear-gradient(to right, #a1c4fd, #c2e9fb)",  // Patchy light rain
    1183: "linear-gradient(to right, #2193b0, #6dd5ed)",  // Light rain
    1186: "linear-gradient(to right, #00c6ff, #0072ff)",  // Moderate rain at times
    1189: "linear-gradient(to right, #2980b9, #2c3e50)",  // Moderate rain
    1192: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",  // Heavy rain at times
    1195: "linear-gradient(to right, #3a6073, #3a7bd5)",  // Heavy rain
    1198: "linear-gradient(to right, #757f9a, #d7dde8)",  // Light freezing rain
    1201: "linear-gradient(to right, #3a6073, #3a7bd5)",  // Moderate or heavy freezing rain
    1204: "linear-gradient(to right, #abbaab, #ffffff)",  // Light sleet
    1207: "linear-gradient(to right, #536976, #292e49)",  // Moderate or heavy sleet
    1210: "linear-gradient(to right, #73c8a9, #373b44)",  // Patchy light snow
    1213: "linear-gradient(to right, #abbaab, #ffffff)",  // Light snow
    1216: "linear-gradient(to right, #757f9a, #d7dde8)",  // Patchy moderate snow
    1219: "linear-gradient(to right, #6190e8, #a7bfe8)",  // Moderate snow
    1222: "linear-gradient(to right, #c9d6ff, #e2e2e2)",  // Patchy heavy snow
    1225: "linear-gradient(to right, #bdc3c7, #2c3e50)",  // Heavy snow
    1237: "linear-gradient(to right, #e6dada, #274046)",  // Ice pellets
    1240: "linear-gradient(to right, #2193b0, #6dd5ed)",  // Light rain shower
    1243: "linear-gradient(to right, #0072ff, #00c6ff)",  // Moderate or heavy rain shower
    1246: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",  // Torrential rain shower
    1249: "linear-gradient(to right, #abbaab, #ffffff)",  // Light sleet showers
    1252: "linear-gradient(to right, #3a6073, #3a7bd5)",  // Moderate or heavy sleet showers
    1255: "linear-gradient(to right, #73c8a9, #373b44)",  // Light snow showers
    1258: "linear-gradient(to right, #536976, #292e49)",  // Moderate or heavy snow showers
    1261: "linear-gradient(to right, #757f9a, #d7dde8)",  // Light showers of ice pellets
    1264: "linear-gradient(to right, #6190e8, #a7bfe8)",  // Moderate or heavy showers of ice pellets
    1273: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",  // Patchy light rain with thunder
    1276: "linear-gradient(to right, #3a6073, #3a7bd5)",  // Moderate or heavy rain with thunder
    1279: "linear-gradient(to right, #3f4c6b, #606c88)",  // Patchy light snow with thunder
    1282: "linear-gradient(to right, #6190e8, #a7bfe8)",  // Moderate or heavy snow with thunder
};

export const convertForecastWeatherData = (data: any) => {
    return {
        id: 1, // Static or dynamic ID if required
        name: data.location.name, // City name
        country: data.location.country, // Country name
        time: dayjs(data.forecast.forecastday[0].hour[0].time).format('dddd, MMMM D, hA'), // Format date
        weather: data.forecast.forecastday[0].hour[0].condition.text === 'clear' ? "Night" : data.forecast.forecastday[0].hour[0].condition.text, // Forecast weather condition (e.g., "Sunny")
        temperature: `${data.forecast.forecastday[0].hour[0].temp_c}° C`, // Max and Min temperatures in Celsius
        feelsLike: "Feels Like", // Average temperature for the day
        precipitation: `${data.forecast.forecastday[0].hour[0].chance_of_rain}%`, // Precipitation percentage
        humidity: `${data.forecast.forecastday[0].hour[0].humidity}%`, // Average humidity percentage
        windSpeed: `${data.forecast.forecastday[0].hour[0].wind_kph} Km/h`, // Max wind speed in kilometers per hour
        bgGradient: data.forecast.forecastday[0].hour[0].condition.text === 'clear' ? "linear-gradient(to right, #0f2027, #203a43, #2c5364)" : weatherGradients[data.forecast.forecastday[0].hour[0].condition.code], // Custom background gradient
        boxShadow: "4px 4px 48px 0px #407BFF29",
        weatherIcon: `https:${data.forecast.forecastday[0].hour[0].condition.icon}`, // Custom weather icon (Sunny => ClearSky)
    };
};
