import { NextRequest } from "next/server";
import { fetchCurrentWeather, fetchForecast } from "@/lib/weather";
import type { CurrentWeather, ForecastResponse } from "@/types/weather";

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city");

  if (!city) {
    return Response.json(
      { message: "City parameter is required" },
      { status: 400 }
    );
  }

  if (!process.env.OPENWEATHER_API_KEY) {
    return Response.json(
      { message: "Weather API key is not configured" },
      { status: 500 }
    );
  }

  try {
    const [current, forecast]: [CurrentWeather, ForecastResponse] =
      await Promise.all([fetchCurrentWeather(city), fetchForecast(city)]);

    return Response.json({
      current,
      forecast: forecast.list,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch weather data";
    return Response.json({ message }, { status: 500 });
  }
}
