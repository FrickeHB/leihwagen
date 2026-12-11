# Hinweise für Claude

- Quelltext liegt in `src/app.html`. Die Dateien im Root (`index.html`, `sw.js`, `manifest.json`, Icons) sind Build-Ergebnis: nie direkt bearbeiten, sondern nach jeder Änderung `node src/build.js` ausführen und mitcommitten.
- Push auf `main` = sofort live auf dem Tablet (GitHub Pages). Vor dem Push testen, z.B. mit Playwright gegen `python3 -m http.server` im Root.
- Öffentliches Repository: keine Kundendaten, Passwörter, Cloud-Links oder E-Mail-Adressen in den Code.
- Daten liegen in IndexedDB `fricke-leihwagen` (Stores: vehicles, rentals, photos, kv). Schemaänderungen nur mit Migration in `onupgradeneeded` und erhöhter Versionsnummer.
- UI-Texte auf Deutsch. Der PDF-Vertrag bildet die Fricke-Vorlage "PKW-Nutzungsvertrag" nach.
