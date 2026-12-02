# Screen-Konzept

## Priorisierung

### Muss
- Raumübersicht mit Datum, Zeitraum und Filtern
- Raumauswahl mit Details
- Reservierungsformular
- Reservierungsbestätigung
- Eigene Reservierungen

### Sollte
- Stornieren eigener Reservierungen
- Antwort auf keine Treffer
- Erläuterung der Raummerkmale

### Optional
- Dauerhafte Anmeldung
- Projektgruppenverwaltung
- Auswertung und Kalenderexport

Der Kernprozess wird auf eine anonyme Beispielprojektegruppe mit vier Studierenden begrenzt.

## Screen 1: Räume finden

**Zweck:** Verfügbare Räume nach Bedarf eingrenzen.

**Domainobjekte:** Raum, Reservierungszeitraum

**Inhalte:**
- Datum
- Start- und Endzeit
- Teilnehmerzahl
- Optional: Ausstattung
- Liste passender Räume

**Aktionen:**
- Suche durchführen
- Raum auswählen
- Filter zurücksetzen

**Navigation:** Einstiegspunkt der Anwendung.

**Rückmeldungen:**
- Leerzustand bei keinen Treffern
- Hinweis, wenn Datum oder Zeitraum ungültig ist

## Screen 2: Rauminformation

**Zweck:** Geeigneten Raum mit wesentlichen Merkmalen prüfen.

**Domainobjekte:** Raum

**Inhalte:**
- Name und Gebäude
- Kapazität
- Ausstattung
- Gewählter Zeitraum

**Aktionen:**
- Zur Reservierung
- Zurück zur Raumliste

**Rückmeldungen:** Konflikt oder nicht verfügbare Auswahl deutlich kennzeichnen.

## Screen 3: Reservierung bestätigen

**Zweck:** Reservierungsdaten prüfen und verbindlich bestätigen.

**Domainobjekte:** Reservierung, Projektgruppe

**Eingaben:**
- Projektgruppenname
- Teilnehmerzahl
- Gewählter Raum
- Datum und Zeitraum

**Aktionen:**
- Reservierung bestätigen
- Zurück
- Abbrechen

**Rückmeldungen:**
- Erfolgsmeldung nach bestätigter Reservierung
- Fachliche Prüfung bei Überschneidung oder ungültigem Zeitraum

## Screen 4: Meine Reservierungen

**Zweck:** Eigene Reservierungen einsehen und verwalten.

**Domainobjekte:** Reservierung, Raum

**Inhalte:**
- Raum
- Datum
- Zeitraum
- Status

**Aktionen:**
- Reservierung stornieren
- Zur Raumübersicht

**Rückmeldungen:**
- Erfolgreiche Stornierung
- Leerer Zustand, wenn keine Reservierung vorhanden ist

## Prozessübergänge

```mermaid
flowchart LR
    A[Räume finden] --> B[Rauminformation]
    B --> C[Reservierung bestätigen]
    C --> D[Meine Reservierungen]
    D --> A
```

## Erstbenutzer-Hilfen

- Die Aktionsbezeichnungen nennen das nächste Ergebnis: „Räume anzeigen“, „Zur Reservierung“, „Reservierung bestätigen“.
- Raumattribute werden verständlich erklärt, etwa „Plätze“ statt „Kapazität“.
- Beispieldaten für Räume, Zeiten und Projektgruppen sind direkt sichtbar.
- Der Kernprozess ist in drei sichtbaren Schritten durchspielbar.
