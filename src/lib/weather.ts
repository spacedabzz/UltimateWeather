const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function fetchCurrentWeather(city: string) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.message || `Failed to fetch weather (${res.status})`
    );
  }

  return res.json();
}

export async function fetchForecast(city: string) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.message || `Failed to fetch forecast (${res.status})`
    );
  }

  return res.json();
}

export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

export function formatTemperature(temp: number): string {
  return `${Math.round(temp)}°C`;
}

export function formatDate(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatTime(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

export function getWindDirection(deg: number): string {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
}

export function getDailyForecast(
  forecastList: { dt: number; dt_txt: string; main: { temp_min: number; temp_max: number }; weather: { icon: string; description: string }[] }[]
): {
  date: string;
  temp_min: number;
  temp_max: number;
  icon: string;
  description: string;
}[] {
  const dailyMap = new Map<
    string,
    { temps: number[]; maxTemps: number[]; icons: string[]; descriptions: string[] }
  >();

  for (const item of forecastList) {
    const dateKey = item.dt_txt.split(" ")[0];
    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, { temps: [], maxTemps: [], icons: [], descriptions: [] });
    }
    const entry = dailyMap.get(dateKey)!;
    entry.temps.push(item.main.temp_min);
    entry.maxTemps.push(item.main.temp_max);
    entry.icons.push(item.weather[0].icon);
    entry.descriptions.push(item.weather[0].description);
  }

  const result: {
    date: string;
    temp_min: number;
    temp_max: number;
    icon: string;
    description: string;
  }[] = [];

  for (const [date, data] of dailyMap) {
    // Use the midday icon if available, otherwise most common
    const middayIndex = Math.floor(data.icons.length / 2);
    result.push({
      date,
      temp_min: Math.min(...data.temps),
      temp_max: Math.max(...data.maxTemps),
      icon: data.icons[middayIndex],
      description: data.descriptions[middayIndex],
    });
  }

  // Skip today, return next 5 days
  return result.slice(1, 6);
}
