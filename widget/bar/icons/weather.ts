export function getWeatherIcon(weather_code: number, is_day?: boolean): string {
    const rain_icon =is_day ? "custom-rain-symbolic" : "custom-night-rain-symbolic";
    const sunny_icon = is_day ? "custom-sunny-symbolic" : "custom-night-symbolic";
    const cloudy_icon = "custom-cloudy-symbolic";
    const drizzle_icon = "custom-drizzle-symbolic";
    const fog_icon = "custom-fog-symbolic";
    const lightning_icon = "custom-lightning-symbolic";
    const snow_icon = "custom-snow-symbolic";

    const weather_icons = {
      0: sunny_icon,
      1: sunny_icon,
      2: cloudy_icon,
      3: cloudy_icon,
      45: fog_icon,
      48: fog_icon,
      51: drizzle_icon,
      53: drizzle_icon,
      55: drizzle_icon,
      56: drizzle_icon,
      57: drizzle_icon,
      61: rain_icon,
      63: rain_icon,
      65: rain_icon,
      66: rain_icon,
      67: rain_icon,
      71: snow_icon,
      73: snow_icon,
      75: snow_icon,
      77: snow_icon,
      80: rain_icon,
      81: rain_icon,
      82: rain_icon,
      85: snow_icon,
      86: snow_icon,
      95: lightning_icon,
      96: lightning_icon,
      99: lightning_icon,
   } as Record<number, any>;

   return weather_icons[weather_code];
}