import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { switchMap, map, catchError } from 'rxjs/operators';
import { throwError, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  getSuggestions(query: string) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=it&format=json`;
    return this.http.get<any>(url).pipe(
      map((data) => data.results || []),
      catchError(() => of([])),
    );
  }

  getWeatherByCoords(lat: number, lon: number, cityName: string, country: string) {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lon}` +
      `&current_weather=true` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,weathercode` +
      `&hourly=relativehumidity_2m` +
      `&timezone=auto` +
      `&forecast_days=7`;

    return this.http.get<any>(url).pipe(
      map((data) => {
        const cw = data.current_weather;

        // Umidità media del giorno corrente (prime 24 ore)
        const humidityArr: number[] = data.hourly.relativehumidity_2m.slice(0, 24);
        const humidity = Math.round(
          humidityArr.reduce((a: number, b: number) => a + b, 0) / humidityArr.length,
        );

        const daily = data.daily;
        const forecast = daily.time.map((date: string, i: number) => ({
          date,
          tempMax: daily.temperature_2m_max[i],
          tempMin: daily.temperature_2m_min[i],
          precipitation: daily.precipitation_sum[i],
          windspeed: daily.windspeed_10m_max[i],
          weathercode: daily.weathercode[i],
        }));

        return {
          city: cityName,
          country,
          temperature: cw.temperature,
          windspeed: cw.windspeed,
          humidity,
          precipitation: forecast[0].precipitation,
          forecast,
          updatedAt: new Date(),
        };
      }),
      catchError((err) => throwError(() => new Error(err.message))),
    );
  }

  getWeather(city: string) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    return this.http.get<any>(geoUrl).pipe(
      switchMap((geoData) => {
        if (!geoData.results?.length) {
          return throwError(() => new Error(`Città "${city}" non trovata`));
        }
        const { latitude, longitude, name, country } = geoData.results[0];
        return this.getWeatherByCoords(latitude, longitude, name, country);
      }),
      catchError((err) => throwError(() => new Error(err.message))),
    );
  }
}
