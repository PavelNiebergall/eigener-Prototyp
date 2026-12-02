# Kernprozess: Raum reservieren

## Beteiligte und Ausgangszustand

- **Auslöser:** Eine Projektgruppe benötigt einen ruhigen gemeinsamen Arbeitsraum.
- **Rolle:** Studierende Person
- **Ausgangszustand:** Kein passender Raum ist reserviert.

## Prozessschritte

1. Die studierende Person öffnet die Raumübersicht.
2. Sie wählt Datum, Zeitraum und optional gewünschte Kapazität oder Ausstattung.
3. Das System zeigt nur freie Räume an.
4. Die Person öffnet einen Raum und prüft Details und Verfügbarkeit.
5. Sie bestätigt den Raum, das Datum und den Zeitraum.
6. Das System prüft Überschneidung, Kapazität und Zeitraum.
7. Bei Erfolg wird eine Reservierung mit dem Status „bestätigt“ angelegt.
8. Das System zeigt eine Reservierungsbestätigung und eine Übersicht der eigenen Reservierungen.

## Zustandsänderungen

- Vorher: Raum ist für den Zeitraum verfügbar.
- Aktion: Reservierung wird bestätigt.
- Danach: Raum ist für den Zeitraum reserviert.

## Fehler- und Abbruchfälle

- Kein Raum passt zu den ausgewählten Kriterien.
- Der gewählte Zeitraum ist nicht mehr verfügbar.
- Startzeit liegt nicht vor Endzeit.
- Raumkapazität ist kleiner als die Teilnehmerzahl.
- Reservierung wird vor der Bestätigung abgebrochen.

## Ergebnis

Eine bestätigte Reservierung ist sichtbar und kann später über die Übersicht eingesehen, geändert oder storniert werden.
