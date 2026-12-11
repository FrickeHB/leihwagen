# Hinweise für Claude

- Quelltext liegt in `src/app.html`. Gebaut wird mit `OUT_DIR=_site node src/build.js`; auf GitHub erledigt das `.github/workflows/deploy.yml` bei jedem Push auf `main`.
- Push auf `main` = live auf dem Tablet. Vorher testen, z.B. mit Playwright gegen `python3 -m http.server -d _site`.
- Die automatische Sicherung (Objekt `Sync`) nutzt die GitHub Git-Data-API. Zum Testen einen lokalen Mock verwenden und die API-Adresse per `localStorage.gh_api` umbiegen, nie echte Tokens im Code.
- Öffentliches Repository: keine Kundendaten, Passwörter, Cloud-Links oder E-Mail-Adressen in den Code.
- Daten liegen in IndexedDB `fricke-leihwagen` (Stores: vehicles, rentals, photos, kv). Schemaänderungen nur mit Migration in `onupgradeneeded` und erhöhter Versionsnummer.
- UI-Texte auf Deutsch. Der PDF-Vertrag bildet die Fricke-Vorlage "PKW-Nutzungsvertrag" nach.
