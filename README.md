````markdown
# ⛅ Weather App - Angular (Open-Meteo)

Questa è un'applicazione web reattiva e moderna sviluppata con **Angular**, progettata per fornire previsioni meteorologiche accurate in tempo reale. L'interfaccia è caratterizzata da un design vivace in stile "comic/brutalism" con un'esperienza utente fluida grazie alla ricerca predittiva.

---

## 🚀 Funzionalità Principali

- **Ricerca Predittiva (Autocompletamento):** Mentre l'utente digita, l'app suggerisce le città corrispondenti utilizzando l'API di geocodifica.
- **Meteo in Tempo Reale:** Visualizzazione immediata di temperatura, umidità, velocità del vento e precipitazioni.
- **Previsioni a 6 Giorni:** Una sezione dedicata mostra l'andamento del tempo per la settimana successiva.
- **Design Responsive:** Layout ottimizzato per ogni dispositivo con animazioni fluide e colori accesi.

---

## 🛠 Tech Stack

- **Framework:** Angular (Standalone Components)
- **API Esterne:** [Open-Meteo API](https://open-meteo.com/)
- **State Management:** Gestione reattiva tramite `RxJS` (DebounceTime, SwitchMap)
- **Styling:** CSS3 personalizzato con Google Fonts (_Bangers_ e _Nunito_)

---

## 📁 Struttura dei File Principali

- `src/app/app.ts`: Gestisce la logica della UI e la cattura dell'input utente tramite `Subject`.
- `src/app/weather.ts`: Il cuore dei dati. Gestisce le chiamate HTTP e la formattazione delle risposte API.
- `src/app/app.html`: Template dichiarativo che utilizza la nuova sintassi dei control flow (`@if`, `@for`).
- `src/app/app.css`: Gestisce l'identità visiva dell'app, incluse le animazioni `popIn` per i risultati.

---

## ⚙️ Dettagli Tecnici per Sviluppatori

### Performance della Ricerca

Per evitare chiamate API eccessive, la ricerca utilizza un operatore di **debounce**:

```typescript
this.inputSubject.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(query => ...)
)
```
````

### Formattazione Dati

Il `WeatherService` non si limita a scaricare i dati, ma calcola l'umidità media giornaliera e mappa i codici WMO in emoji intuitive tramite la funzione `getWeatherEmoji()`.

---

## 🔧 Installazione e Avvio

1. **Clona il repository:**

   ```bash
   git clone [https://github.com/tuo-username/weather-app.git](https://github.com/tuo-username/weather-app.git)
   ```

2. **Installa le dipendenze:**

   ```bash
   npm install
   ```

3. **Avvia il server di sviluppo:**
   ```bash
   ng serve
   ```
   L'app sarà disponibile all'indirizzo `http://localhost:4200/`.
