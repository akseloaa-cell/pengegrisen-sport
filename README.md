# Pengegrisen Sport

En moderne, mobilvennlig sportsplattform for sportsdata, prediksjoner og statistikk.

## Teknologi

- **React** bygger brukergrensesnittet.
- **Vite** starter utviklingsserveren og bygger appen.
- **CSS** styrer design og responsiv tilpasning.

## Kjør prosjektet lokalt

1. Installer [Node.js](https://nodejs.org/) (velg LTS-versjonen).
2. Klon repoet fra GitHub, eller last det ned som ZIP.
3. Åpne prosjektmappen i en terminal.
4. Installer prosjektavhengighetene:

   ```bash
   npm install
   ```

5. Start utviklingsserveren:

   ```bash
   npm run dev
   ```

6. Åpne adressen Vite viser i terminalen (vanligvis http://localhost:5173).

## Nyttige kommandoer

- `npm run dev` – start appen lokalt.
- `npm run build` – bygg appen for publisering.
- `npm run preview` – forhåndsvis produksjonsbygget.

## Status

Dette er en tidlig frontend-prototype. Kampene som vises nå er eksempeldata, ikke live sportsdata. Prediksjoner lagres foreløpig bare i appens minne og forsvinner ved oppdatering.

Senere steg er å koble til sportsdatakilder, lagring og brukerprofiler. API-nøkler skal ligge på serversiden og aldri legges direkte i frontend-koden.
