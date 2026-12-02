# Fachliches Domainmodell

## POV und Annahmen

**POV:** Studierende brauchen Reservierungsmöglichkeiten, damit sie gemeinsam und in Ruhe an Projekten in leeren Räumen arbeiten können.

**Voraussetzung:** Die Räume werden von einer Hochschule verwaltet. Studierende melden sich an und wählen einen verfügbaren Raum für einen bestimmten Zeitraum.

**Ausdrücklich angenommene Details:**
- Ein Raum ist für eine begrenzte Personenzahl vorgesehen.
- Reservierungen haben einen festen Start- und Endzeitpunkt.
- Eine Reservierung kann bis kurz vor Beginn geändert oder storniert werden.
- Konfliktfreie Reservierungen dürfen nicht zeitlich überlappen.
- Zu prüfende Räume: Projekträume, Seminar- und stille Arbeitsräume.

## Glossar

| Fachbegriff | Definition |
|---|---|
| Raum | Physisch nutzbarer Hochschulraum, der reservierbar ist. |
| Reservierung | Eine verbindliche Zuordnung eines Raums an eine Gruppe für einen Zeitraum. |
| Projektgruppe | Gruppe aus Studierenden, die gemeinsam an einem Projekt arbeitet. |
| Verfügbarkeit | Zeitraum, in dem ein Raum buchbar ist und keine Reservierung besteht. |
| Reservierungszeitraum | Start- und Endzeitpunkt einer Reservierung. |

## Entitäten

### Raum

- **Typ:** Entität
- **Attribute:** ID, Name, Gebäude, Etage, Ausstattung, maximale Teilnehmerzahl, Status
- **Zustände:** verfügbar, teilweise verfügbar, nicht verfügbar
- **Aktionen:** suchen, filtern, Details anzeigen
- **Beziehungen:** hat Öffnungszeiten und Reservierungen

### Reservierung

- **Typ:** Entität
- **Attribute:** ID, Raum-ID, Projektgruppen-ID, Start, Ende, Status
- **Zustände:** Entwurf, bestätigt, storniert
- **Aktionen:** erstellen, ändern, stornieren
- **Beziehungen:** gehört zu einem Raum und einer Projektgruppe
- **Invarianten:** Start vor Ende; keine Überschneidung mit einer bestätigten Reservierung; Teilnehmerzahl nicht größer als Raumkapazität

### Projektgruppe

- **Typ:** Entität
- **Attribute:** ID, Name, Teilnehmende
- **Zustände:** aktiv, archiviert
- **Aktionen:** erstellen, Teilnehmende verwalten
- **Beziehungen:** besitzt Reservierungen

### Reservierungszeitraum

- **Typ:** Wertobjekt
- **Attribute:** Startzeitpunkt, Endzeitpunkt
- **Regel:** Das Ende muss nach dem Start liegen.

## Fachliche Beziehungen

```mermaid
erDiagram
    STUDIERENDER ||--o{ GRUPPENMITGLIEDSCHAFT : besitzt
    PROJEKTGRUPPE ||--o{ GRUPPENMITGLIEDSCHAFT : umfasst
    PROJEKTGRUPPE ||--o{ RESERVIERUNG : erstellt
    RAUM ||--o{ RESERVIERUNG : wird_gebucht_in
    RAUM }o--o{ AUSRUESTUNG : bietet
    RESERVIERUNG ||--|| RESERVIERUNGSZEITRAUM : hat
```

Für den ersten Prototyp werden Studierende und Projektgruppen vereinfacht dargestellt; eine zentrale Benutzerverwaltung wird nicht umgesetzt.
