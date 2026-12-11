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
| `.github/workflows/deploy.yml` | Baut die App bei jedem Push auf `main` und veröffentlicht sie |

## Ändern und veröffentlichen

Änderungen in `src/` committen und auf `main` pushen. GitHub baut die App (`OUT_DIR=_site node src/build.js`)
und veröffentlicht sie, die Fußzeile der App zeigt den Commit. Das Tablet lädt die neue Version beim nächsten Öffnen mit Internet.
Die Daten auf dem Tablet bleiben erhalten.

Voraussetzung (einmalig): Settings, Pages, Source: **GitHub Actions**.

Lokal testen: `OUT_DIR=_site node src/build.js`, dann `python3 -m http.server -d _site`.

## Automatische Sicherung

In der App unter Einstellungen, "Automatische Sicherung (GitHub)":

1. Privates Repository anlegen, z.B. `frickehb/leihwagen-daten` (**Private**, "Add a README" egal).
2. Token anlegen: GitHub, Settings, Developer settings, Personal access tokens, **Fine-grained tokens**, Generate new token.
   Repository access: **Only select repositories**, nur `leihwagen-daten`. Permissions: **Contents: Read and write**.
3. Repository und Token in der App eintragen, "Speichern und testen".

Ablage im Daten-Repo: `daten.json` (ohne Bilder), `fotos/`, `unterschriften/`. Jede Sicherung ist ein Commit, alte Stände bleiben in der Historie.
Die App verweigert die Sicherung in ein öffentliches Repository.

## Wichtig

- Das Repository ist öffentlich: keine Kundendaten, Passwörter oder Zugangsdaten einchecken. Empfänger-Mail und Cloud-Link werden am Tablet in den Einstellungen eingetragen.
- Den IndexedDB-Namen (`fricke-leihwagen`) und die Datenstrukturen nicht ändern, ohne eine Migration einzubauen. Sonst sind die Daten auf dem Tablet nicht mehr erreichbar.
- Repository oder Benutzer nicht umbenennen: Dann ändert sich die Adresse und die App startet am Tablet leer.
