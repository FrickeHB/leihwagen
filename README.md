# Fricke Leihwagen

Tablet-App für die Ausgabe und Rücknahme der Leih-PKW von Fricke Nutzfahrzeuge.

**App:** https://frickehb.github.io/leihwagen/

- Fahrzeuge verwalten, Check-Out und Check-In mit Fotos, Km-Stand, Tank, Sauberkeit und Schäden
- Unterschrift von Kunde/Fahrer und Vermieter am Tablet
- Ausgefüllter PKW-Nutzungsvertrag als PDF, Versand per Mail-App und Ablage in der Fricke-Cloud
- Läuft komplett im Browser, Daten bleiben auf dem Tablet (IndexedDB), offline nutzbar

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/app.html` | Quelltext der App (HTML, CSS, JS) |
| `src/build.js` | Baut die App in den Root |
| `src/assets/` | Logo-Kopfzeile, TÜV-Siegel, App-Icons |
| `src/jspdf.umd.min.js` | PDF-Bibliothek jsPDF 2.5.2 (MIT) |
| `index.html`, `sw.js`, `manifest.json`, `icon-*.png` | **Gebaute Dateien**, werden von GitHub Pages ausgeliefert |

## Ändern und veröffentlichen

```bash
node src/build.js
```

Danach alles committen und auf `main` pushen. GitHub Pages veröffentlicht automatisch, das Tablet lädt die neue Version beim nächsten Öffnen mit Internet. Die Daten auf dem Tablet bleiben erhalten.

## Wichtig

- Das Repository ist öffentlich: keine Kundendaten, Passwörter oder Zugangsdaten einchecken. Empfänger-Mail und Cloud-Link werden am Tablet in den Einstellungen eingetragen.
- Den IndexedDB-Namen (`fricke-leihwagen`) und die Datenstrukturen nicht ändern, ohne eine Migration einzubauen. Sonst sind die Daten auf dem Tablet nicht mehr erreichbar.
- Repository oder Benutzer nicht umbenennen: Dann ändert sich die Adresse und die App startet am Tablet leer.
