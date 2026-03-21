# UltimateWeather

A modern weather application built with Next.js, TypeScript, and Tailwind CSS. Get real-time weather conditions and 5-day forecasts for any city in the world.

## Features

- Search weather by city name
- Current weather conditions (temperature, humidity, wind, pressure, visibility)
- 5-day forecast with daily highs and lows
- Sunrise and sunset times
- Responsive design with a clean glassmorphism UI
- Server-side API route to protect your API key

## Getting Started

### Prerequisites

- Node.js 18+
- An [OpenWeatherMap](https://openweathermap.org/api) API key (free tier works)

### Setup

1. Clone the repository:

```bash
git clone https://github.com/spacedabzz/UltimateWeather.git
cd UltimateWeather
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the project root with your API key:

```bash
cp .env.example .env.local
# Then edit .env.local and add your OpenWeatherMap API key
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **API**: OpenWeatherMap (current weather + 5-day forecast)

## Project Structure

```
src/
  app/
    api/weather/route.ts   # API route handler
    globals.css             # Global styles
    layout.tsx              # Root layout
    page.tsx                # Main page (client component)
  components/
    SearchBar.tsx           # City search input
    CurrentWeatherCard.tsx  # Current weather display
    ForecastCard.tsx        # 5-day forecast display
  lib/
    weather.ts              # Weather API helpers and formatters
  types/
    weather.ts              # TypeScript type definitions
```
