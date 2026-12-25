# Solstice

A minimalist, four-page weather app built with Expo and React Native. It uses one consistent, fine-line Lucide icon set across weather and interface controls, paired with more vivid day/night palettes for clear, cloudy, rainy, snowy, thunderstorm, severe-storm, and extreme-wind conditions. On clear and mostly clear days, temperature adds a cool palette below 10°C, a warm palette from 10–25°C, and a deep red heat palette above 25°C. Extreme winds use a hurricane-inspired palette; tsunami data and alerts are not provided by the weather source. Full-screen weather effects animate sunshine, moonlight and stars, drifting clouds, wind, rain, snow, fog, and storm flashes, and respect the device's reduced-motion preference. On the home card, only a clear-weather sun travels in a small circle; other weather symbols remain still. The Today page includes a temperature trend chart, a two-hour daylight window with the lowest forecast rain chance, a sun-safety outlook with UV risk levels and protection guidance, and a shareable current forecast. Navigate between Today, Forecast, Air Quality, and Saved Places. Features include current conditions, a live city-local clock formatted for the selected location's timezone, configurable metric or imperial units, 12- or 24-hour time, optional weather-responsive colors, a 24-hour hourly forecast, daily rain probabilities, tappable 7-day forecasts with per-day hourly details, wind direction and gusts, dew point, visibility, pressure, cloud cover, daylight duration, a rain outlook, local air quality with health guidance, city search, optional current-location weather, and a multi-city weather watchlist.

## Run locally

```sh
npm install
npm start
```

Use the Expo CLI to open the app on a device or simulator. For web, run `npm run web`.

## Weather data

Solstice uses the free Open-Meteo Forecast, Air Quality, and Geocoding APIs. The live city clock formats the current device time for the location's IANA timezone returned by Open-Meteo. No API key is required. Weather data is provided under CC BY 4.0; attribution is shown in the app.

Location access is optional and is requested only when you tap the location button. City search works without location permission.

The city found with **Use my current location**, display preferences, and saved places are stored locally on the device. Search for several cities from Saved Places and add them without changing the saved current-location city. UI components live in `src/components`, with Open-Meteo requests, shared weather types, and formatting helpers kept in separate service, type, and utility modules.
