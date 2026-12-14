# Hinweise für Claude

- Quelltext liegt in `src/app.html`. Gebaut wird mit `OUT_DIR=_site node src/build.js`; auf GitHub erledigt das `.github/workflows/deploy.yml` bei jedem Push auf `main`.
- Push auf `main` = live auf dem Tablet. Vorher testen, z.B. mit Playwright gegen `python3 -m http.server -d _site`.
- Die automatische Sicherung (Objekt `Sync`) nutzt die GitHub Git-Data-API. Zum Testen einen lokalen Mock verwenden und die API-Adresse per `localStorage.gh_api` umbiegen, nie echte Tokens im Code.
- Öffentliches Repository: keine Kundendaten, Passwörter, Cloud-Links oder E-Mail-Adressen in den Code.
- Daten liegen in IndexedDB `fricke-leihwagen` (Stores: vehicles, rentals, photos, kv). Schemaänderungen nur mit Migration in `onupgradeneeded` und erhöhter Versionsnummer.
- UI-Texte auf Deutsch. Der PDF-Vertrag bildet die Fricke-Vorlage "PKW-Nutzungsvertrag" nach.
- Büro-PC-Modus (`localStorage.modus = 'buero'`, Objekt `Buero`): liest den Tablet-Stand aus GitHub, schreibt nie `daten.json`. Vormerkungen vom PC landen in `vormerkungen.json`, das Tablet übernimmt sie in `Sync.up()` und löscht die Datei. Konflikterkennung läuft über den Git-Hash von `daten.json` (`datenSha`), nicht über den Commit.
- Cloud-Ablage: `Sync.makePdfs()` legt Verträge (letzte 30 Tage, noch nicht in der Cloud) als `pdfs/<Name>.pdf` ins Daten-Repo. Der Job `.github/workflows/cloud.yml` im Daten-Repo lädt sie per WebDAV hoch und schreibt `cloud-hochgeladen.json`; `Sync.applyCloud()` setzt daraus `out_cloud`/`in_cloud`.
- Kundenänderungen vom Büro-PC landen in `kunden-aenderungen.json` (Einträge mit `base` und `neu`). Das Tablet wendet sie in `Sync.importCustomerEdits()` feldweise an (`mergeCustomerEdit`, Fahrer nach Namen) und löscht die Datei.
- Vormerkungen, die schon auf dem Tablet liegen, ändert/löscht der PC über Einträge mit `rental_id` und `op` ('put'/'del') in `vormerkungen.json`. Das Tablet übernimmt sie nur, solange die Vormerkung dort noch `reserviert` ist.
- Kostenlose Vermietung: Feld `kostenlos` am Vorgang (Schalter oben in Check-Out/Vormerken und Check-In). Der Vertrag nennt dann statt der Tagesgebühr "kostenlos" (`gebuehrText`).
- Auswertung (`#/auswertung?m=JJJJ-MM&ansicht=kalender|liste`, `viewReport`): zählt Ausgaben, die den Monat berühren, Tage = Kalendertage im Monat, Kunden nach Namen zusammengefasst.
- Nachträglich kostenlos: Schalter im Vorgang. Am Tablet direkt (`setKostenlos` friert den Vertragstext in `kostenlos_vertrag` ein), am PC über `vormerkungen.json` mit `op: 'kostenlos'`.
- Fehlende Auftragsnummer: roter Knopf auf der Kachel, nachtragen im Vorgang (Tablet direkt, PC über `vormerkungen.json` mit `op: 'auftrag'`).
- Überfällig: `verspaetung(r)` = ganze Kalendertage nach dem Tag von geplant_bis (offen = heute, abgeschlossen = in_at; Stunden zählen nicht, gleicher Tag = pünktlich), `dauerText(tage)`. Gilt auch für Kachel und Vorgang. Roter Kasten `.overdue-box` oben in der Übersicht (Tablet und PC). Auswertung: Spalte und Kachel "verspätet", Badge "X zu spät", CSV-Spalte Verspätung.
- Kosten (nur intern, netto): `kosten(r, st)` = angebrochene Kalendertage (`in_tage`, sonst `kalendertage`) x Tagessatz (`r.tagessatz`, beim Check-Out festgehalten, sonst Einstellung) + `r.zusatz` (tankpauschale, tankrechnung, reinigung, waesche, sonstiges, text). Kostenlos = Miete 0, Zusatzkosten zählen trotzdem. Karte im Vorgang (`kostenCard`), PC über `vormerkungen.json` mit `op: 'kosten'`. Nicht im Vertrag. Auswertung: Betrag netto je Vermietung/Kunde/Monat, CSV-Spalten.
- Check-In: ohne `auftrag_nr` gesperrt (Pflichtfeld `#aufCheckin` im Check-In). Haken "Schlüssel abgegeben" schlägt Rückgabe Vortag 23:59 vor (nicht vor der Ausgabe; Abwählen stellt zurück, solange nicht von Hand geändert). Vorgänge-Liste: Spalte "Kosten netto" ab Check-In.
