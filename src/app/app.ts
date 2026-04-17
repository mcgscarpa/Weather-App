import { Component, ChangeDetectorRef } from '@angular/core';
import { WeatherService } from './weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  city = '';
  result: any = null;
  error = '';
  loading = false;
  suggestions: any[] = [];
  showSuggestions = false;

  private inputSubject = new Subject<string>();

  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef,
  ) {
    this.inputSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) =>
          query.length >= 2 ? this.weatherService.getSuggestions(query) : of([]),
        ),
      )
      .subscribe((results) => {
        this.suggestions = results;
        this.showSuggestions = results.length > 0;
        this.cdr.detectChanges();
      });
  }

  onInput() {
    this.inputSubject.next(this.city);
  }

  selectSuggestion(suggestion: any) {
    this.city = suggestion.name;
    this.suggestions = [];
    this.showSuggestions = false;
    this.loading = true;
    this.error = '';
    this.result = null;

    // Usa direttamente le coordinate — nessuna seconda chiamata geocoding!
    this.weatherService
      .getWeatherByCoords(
        suggestion.latitude,
        suggestion.longitude,
        suggestion.name,
        suggestion.country,
      )
      .subscribe({
        next: (data) => {
          this.result = { ...data };
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
          this.cdr.detectChanges();
        },
      });
  }

  search() {
    this.error = '';
    this.result = null;
    this.loading = true;
    this.showSuggestions = false;
    if (!this.city.trim()) {
      this.loading = false;
      return;
    }

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.result = { ...data };
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  getWeatherEmoji(code: number): string {
    if (code === 0) return '☀️';
    if (code <= 2) return '⛅';
    if (code <= 3) return '☁️';
    if (code <= 67) return '🌧️';
    if (code <= 77) return '❄️';
    if (code <= 99) return '⛈️';
    return '🌡️';
  }

  getDayLabel(dateStr: string, index: number): string {
    if (index === 0) return 'OGGI';
    const date = new Date(dateStr);
    return date.toLocaleDateString('it-IT', { weekday: 'short' }).toUpperCase();
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  }
}
