# ⛅ Weather App - Angular

Questa è un'applicazione web reattiva e moderna sviluppata con **Angular**, progettata per fornire previsioni meteorologiche accurate in tempo reale. L'interfaccia è caratterizzata da un design vivace in stile "cartoon/comic" con un'esperienza utente fluida grazie alla ricerca predittiva.

## 🚀 Funzionalità Principali

* **Ricerca Predittiva (Autocompletamento):** Mentre l'utente digita, l'app suggerisce le città corrispondenti utilizzando l'endpoint di geocodifica.
* **Meteo in Tempo Reale:** Visualizzazione immediata di temperatura, umidità, velocità del vento e precipitazioni della città selezionata.
* **Previsioni a 6 Giorni:** Una sezione dedicata mostra l'andamento del tempo per la settimana successiva, incluse le temperature minime e massime.
* **Geocodifica Integrata:** Converte i nomi delle città in coordinate (latitudine/longitudine) per interrogare i dati meteo.
* **Design Responsive:** Layout ottimizzato per dispositivi mobili e desktop con uno stile visivo unico basato su ombre marcate e colori accesi.

## 🛠 Tech Stack

* **Framework:** Angular (Standalone Components)
* **Linguaggio:** TypeScript
* **Styling:** CSS3 (con Google Fonts: *Bangers* e *Nunito*)
* **API Esterne:** [Open-Meteo API](https://open-meteo.com/) (Geocoding & Forecast)
* **State Management:** Gestione reattiva tramite `RxJS` (Subjects, DebounceTime, SwitchMap)

## 📁 Struttura del Progetto

Il cuore dell'applicazione si trova nella cartella `src/app/`:

* `app.ts`: Componente principale (`AppComponent`). Gestisce la logica della UI, la cattura dell'input utente e la sottoscrizione ai servizi.
* `weather.ts`: `WeatherService`. Incapsula tutte le chiamate HTTP verso le API esterne.
* `app.html` / `app.css`: Template e stili personalizzati.
* `app.config.ts`: Configurazione dell'applicazione (routing e provider globali).

## ⚙️ Dettagli Tecnici per Sviluppatori

### 1. Gestione della Ricerca (Performance)
Per evitare chiamate API eccessive ad ogni pressione di un tasto, è stato implementato un sistema basato su **RxJS**:
```typescript
this.inputSubject.pipe(
  debounceTime(300),          // Attende 300ms di inattività
  distinctUntilChanged(),     // Esegue la chiamata solo se l'input è cambiato
  switchMap(query => ...)     // Annulla le chiamate precedenti se ne inizia una nuova
)
```

### 2. Integrazione API
Il servizio `WeatherService` esegue due operazioni principali:
1.  **Geocoding:** Trasforma una stringa (es: "Roma") in dati strutturati (lat, lon, nazione).
2.  **Forecast:** Utilizza le coordinate per ottenere i dati meteorologici correnti e le previsioni giornaliere.

### 3. Logica delle Emoji
L'app mappa i `weathercode` numerici restituiti dall'API (standard WMO) in emoji corrispondenti tramite la funzione `getWeatherEmoji(code)`, rendendo l'interfaccia intuitiva.

## 🔧 Installazione e Avvio

1.  **Clona il repository:**
    ```bash
    git clone [url-del-tuo-repo]
    cd weather-app
    ```

2.  **Installa le dipendenze:**
    ```bash
    npm install
    ```

3.  **Avvia il server di sviluppo:**
    ```bash
    ng serve
    ```
    L'app sarà disponibile all'indirizzo `http://localhost:4200/`.

## 🧪 Testing
Per eseguire i test unitari (Karma/Jasmine):
```bash
ng test
```
I test coprono la creazione del componente (`app.spec.ts`) e l'iniezione corretta del servizio meteo (`weather.spec.ts`).
