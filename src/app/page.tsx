"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import CurrentWeatherCard from "@/components/CurrentWeatherCard";
import ForecastCard from "@/components/ForecastCard";
import type { WeatherData } from "@/types/weather";

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSearch(city: string) {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch weather data");
      }

      setWeather(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 md:py-20 gap-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          UltimateWeather
        </h1>
        <p className="text-white/60 mt-2 text-lg">
          Real-time weather forecasts for any city
        </p>
      </div>

      {/* Search */}
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      {/* Error */}
      {error && (
        <div className="w-full max-w-md bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl px-4 py-3 text-red-200 text-sm text-center">
          {error}
        </div>
      )}

      {/* Weather Display */}
      {weather && (
        <div className="flex flex-col items-center gap-6 w-full animate-fade-in">
          <CurrentWeatherCard data={weather.current} />
          <ForecastCard forecast={weather.forecast} />
        </div>
      )}

      {/* Empty state */}
      {!weather && !error && !isLoading && (
        <div className="text-white/40 text-center mt-8">
          <svg
            className="w-16 h-16 mx-auto mb-4 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
            />
          </svg>
          <p>Search for a city to see the weather</p>
        </div>
      )}
    </main>
  );
}
