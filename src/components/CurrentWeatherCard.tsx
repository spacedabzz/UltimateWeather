import Image from "next/image";
import type { CurrentWeather } from "@/types/weather";
import {
  formatTemperature,
  formatTime,
  getWeatherIconUrl,
  getWindDirection,
} from "@/lib/weather";

interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

export default function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const weather = data.weather[0];

  return (
    <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 md:p-8 text-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Location and condition */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">
            {data.name}, {data.sys.country}
          </h2>
          <p className="text-white/70 capitalize mt-1">{weather.description}</p>
        </div>

        {/* Icon and temperature */}
        <div className="flex items-center gap-2">
          <Image
            src={getWeatherIconUrl(weather.icon)}
            alt={weather.description}
            width={80}
            height={80}
            unoptimized
          />
          <span className="text-5xl md:text-6xl font-light">
            {formatTemperature(data.main.temp)}
          </span>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10">
        <DetailItem
          label="Feels like"
          value={formatTemperature(data.main.feels_like)}
        />
        <DetailItem label="Humidity" value={`${data.main.humidity}%`} />
        <DetailItem
          label="Wind"
          value={`${data.wind.speed} m/s ${getWindDirection(data.wind.deg)}`}
        />
        <DetailItem label="Pressure" value={`${data.main.pressure} hPa`} />
        <DetailItem
          label="Visibility"
          value={`${(data.visibility / 1000).toFixed(1)} km`}
        />
        <DetailItem label="Clouds" value={`${data.clouds.all}%`} />
        <DetailItem
          label="Sunrise"
          value={formatTime(data.sys.sunrise, data.timezone)}
        />
        <DetailItem
          label="Sunset"
          value={formatTime(data.sys.sunset, data.timezone)}
        />
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-white/50 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-medium mt-0.5">{value}</p>
    </div>
  );
}
