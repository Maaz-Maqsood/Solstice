# ☀️ Solstice

### Weather, with a little more atmosphere.

A minimalist weather experience built with **Expo** and **React Native**.

Beautiful day-and-night palettes, subtle animated weather effects, detailed forecasts, air-quality insights, and a multi-city watchlist — all in one calm, carefully considered interface.

**Expo · React Native · Open-Meteo · No API key required**

---

## ✨ Overview

Solstice is a four-page weather app designed to make everyday forecasts feel clear, useful, and a little more alive.

Its visual language adapts to the weather: distinct day and night palettes respond to clear skies, clouds, rain, snow, thunderstorms, severe storms, and extreme winds. Full-screen atmospheric effects bring those conditions to life with sunshine, moonlight, stars, drifting clouds, wind, rain, snow, fog, and storm flashes.

The interface stays intentionally restrained. Weather and controls share one consistent, fine-line **Lucide** icon set, while motion respects the device's reduced-motion preference.

## 🌤️ Features

### Weather at a glance

- Current weather conditions and temperature.
- A live clock showing the selected city's local time.
- Optional weather-responsive interface colors.
- Metric or imperial units.
- 12-hour or 24-hour time display.
- Optional weather for your current location.

### Forecasts with more detail

- 24-hour hourly forecast.
- Seven-day forecast with tappable daily details and per-day hourly forecasts.
- Daily precipitation probabilities and a dedicated rain outlook.
- Temperature trend chart.
- Wind direction and gusts.
- Dew point, visibility, pressure, and cloud cover.
- Daylight duration and a two-hour daylight window with the lowest forecast rain chance.

### Sun and air quality

- UV outlook with risk levels and practical protection guidance.
- Local air-quality information with health guidance.

### Your places

- Search for cities without granting location permission.
- Save and follow multiple cities in one weather watchlist.
- Add cities from **Saved Places** without replacing the city selected through **Use my current location**.
- Keep your selected current-location city, display preferences, and saved places stored locally on your device.

### Atmospheric details

- Weather-aware day and night color palettes.
- Temperature-based palettes for clear and mostly clear conditions:
  - Cool below **10°C**.
  - Warm from **10–25°C**.
  - Deep red above **25°C**.
- A hurricane-inspired palette for extreme winds.
- Animated sunshine, moonlight and stars, clouds, wind, rain, snow, fog, and storm flashes.
- Reduced-motion support.
- On the home card, only the clear-weather sun moves in a small circle; other weather symbols remain still.

> **Note:** Tsunami data and alerts are not provided by the weather data source.

## 🧭 App sections

Solstice is organized into four main pages:

| Page | What you'll find |
| --- | --- |
| **Today** | Current conditions, temperature trend, daylight window, UV outlook, and a shareable forecast. |
| **Forecast** | Hourly and seven-day forecasts, including daily details. |
| **Air Quality** | Local air-quality information and health guidance. |
| **Saved Places** | City search and your multi-city weather watchlist. |

## 🚀 Getting started

### Requirements

- Node.js and npm.
- An Android or iOS device, simulator, or web browser.
- Expo Go or a suitable development environment.

### Run locally

Install the dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Use the Expo CLI prompts to open Solstice on a device or simulator.

To run the web version:

```bash
npm run web
```

## 🌍 Weather data

Solstice is powered by the free **Open-Meteo** APIs:

- Forecast API
- Air Quality API
- Geocoding API

**No API key is required.**

The live city clock uses the device's current time, formatted for the selected location's IANA timezone returned by Open-Meteo.

Weather data is provided under **CC BY 4.0**, and attribution is displayed in the app.

### Location and privacy

Location access is optional. Solstice requests location permission only when you tap the location button.

You can search for cities without granting location access. Your selected current-location city, display preferences, and saved places are stored locally on your device.

## 🗂️ Project structure

Solstice keeps the app entry point, reusable interface components, platform hooks, weather services, settings, theme, types, and utility functions organized into separate modules.

```text
Solstice/
├── assets/                         # App icons and splash-screen assets
├── src/
│   ├── components/                 # Screens and reusable UI components
│   │   ├── AirQualityCard.tsx
│   │   ├── AirQualityPage.tsx
│   │   ├── CityLocalTime.tsx
│   │   ├── DayDetailPage.tsx
│   │   ├── ErrorBanner.tsx
│   │   ├── ForecastPage.tsx
│   │   ├── HourlyForecast.tsx
│   │   ├── OutdoorWindowCard.tsx
│   │   ├── PageHeading.tsx
│   │   ├── PageTabBar.tsx
│   │   ├── PollutantMetric.tsx
│   │   ├── RainOutlook.tsx
│   │   ├── SavedCityWeather.tsx
│   │   ├── SavedPlacesPage.tsx
│   │   ├── SearchModal.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── SettingsModal.tsx
│   │   ├── SolarPath.tsx
│   │   ├── SolsticeLogo.tsx
│   │   ├── SunSafetyCard.tsx
│   │   ├── TemperatureTrendChart.tsx
│   │   ├── TodayPage.tsx
│   │   ├── TopBar.tsx
│   │   ├── WatchedCitiesSection.tsx
│   │   ├── WeatherBackdrop.tsx
│   │   ├── WeatherDetails.tsx
│   │   ├── WeatherHero.tsx
│   │   ├── WeatherMetricCard.tsx
│   │   ├── WeatherScene.tsx
│   │   ├── WeatherSymbol.tsx
│   │   └── WeeklyForecast.tsx
│   ├── hooks/
│   │   └── useReducedMotion.ts    # Reduced-motion preference
│   ├── services/
│   │   └── openMeteo.ts           # Open-Meteo API requests
│   ├── settings/
│   │   └── SettingsContext.tsx    # App settings and preferences
│   ├── theme/
│   │   └── WeatherTheme.tsx       # Weather-responsive theme
│   ├── types/
│   │   └── weather.ts             # Shared weather types
│   └── utils/
│       └── weather.ts             # Weather and formatting helpers
├── App.tsx                        # Root app component
├── index.ts                       # App entry registration
├── app.json                       # Expo configuration
├── eas.json                       # EAS Build configuration
├── package.json                   # Dependencies and npm scripts
├── tsconfig.json                  # TypeScript configuration
├── eslint.config.js               # ESLint configuration
├── LICENSE
└── README.md
```


## 🛠️ Built with

- **Expo** — app development and tooling.
- **React Native** — cross-platform mobile interface.
- **Lucide** — consistent, fine-line icons.
- **Open-Meteo** — weather forecasts, air quality, and geocoding.

---

**Solstice** · A clearer view of the weather.
