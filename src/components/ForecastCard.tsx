import Image from "next/image";
import { formatTemperature, getDailyForecast, getWeatherIconUrl } from "@/lib/weather";
import type { ForecastItem } from "@/types/weather";

interface ForecastCardProps {
  forecast: ForecastItem[];
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const daily = getDailyForecast(forecast);

  if (daily.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl">
      <h3 className="text-lg font-semibold text-white/90 mb-3">
        5-Day Forecast
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {daily.map((day) => {
          const date = new Date(day.date + "T12:00:00Z");
          const dayName = date.toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "UTC",
          });
          const monthDay = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            timeZone: "UTC",
          });

          return (
            <div
              key={day.date}
              className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 p-4 text-center text-white"
            >
              <p className="font-medium text-sm">{dayName}</p>
              <p className="text-xs text-white/50">{monthDay}</p>
              <Image
                src={getWeatherIconUrl(day.icon)}
                alt={day.description}
                width={48}
                height={48}
                className="mx-auto my-1"
                unoptimized
              />
              <p className="text-sm capitalize text-white/70 mb-2 truncate">
                {day.description}
              </p>
              <div className="flex justify-center gap-2 text-sm">
                <span className="font-medium">
                  {formatTemperature(day.temp_max)}
                </span>
                <span className="text-white/50">
                  {formatTemperature(day.temp_min)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
