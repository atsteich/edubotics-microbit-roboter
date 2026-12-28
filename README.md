# edubotics-microbit-roboter

Einfache deutsche MakeCode-Blöcke für das eduBotics Robotic & Coding micro:bit-Set von Betzold (763156), baugleich mit Gigo #1269. Inoffiziell / unofficial.

Benötigt wird ein **micro:bit V2**. Die Blöcke sind noch nicht am echten Set getestet.

## In MakeCode einbinden

In [MakeCode](https://makecode.microbit.org/?lang=de) ein Projekt öffnen, auf **Erweiterungen** klicken und diese Adresse in das Suchfeld kopieren:

```
https://github.com/atsteich/edubotics-microbit-roboter
```

Danach erscheint links die Gruppe **eduBotics**. Die Blöcke erscheinen auf Deutsch, wenn MakeCode auf Deutsch eingestellt ist, sonst auf Englisch.

## Steckplätze

Die Blöcke funktionieren nur, wenn die Teile in diesen Buchsen der Steuerbox stecken:

| Teil | Steckplatz |
|---|---|
| Kraftsensor | Buchse A |
| Lichter | Buchse B, C oder D |
| Rechter Motor | Buchse E |
| Linker Motor | Buchse F |
| Servo, Liniensensor | Steckleiste mit den Metallstiften, am besten P1 oder P12 |

Rechts und links gelten in Fahrtrichtung gesehen. Hat ein Modell nur einen Motor, kommt er in E.

Die Buchsen G und H bleiben leer. Zeigt die Anleitung einen Motor an H (Elliptische Führung), kommt er in F.

**Nicht gleichzeitig benutzen**, weil sie intern denselben Anschluss verwenden:

| Buchse | Verträgt sich nicht mit |
|---|---|
| Licht B | Motor F, Steckleiste P14 |
| Licht C | Steckleiste P2 |
| Licht D | Steckleiste P8 |
| Motor E | Steckleiste P15, P16 |
| Motor F | Licht B, Steckleiste P13, P14 |

## Blöcke

![Die Blöcke der Gruppe eduBotics](bilder/bloecke.png)

| Block | Was er macht |
|---|---|
| `Motor E dreht vorwärts mit 50 %` | Motor läuft, bis ein anderer Block ihn stoppt |
| `Motor E dreht vorwärts mit 50 % für 1 Sekunden` | Motor läuft und stoppt von selbst, erst danach geht das Programm weiter |
| `Stoppe Motor alle` | stoppt einen oder alle Motoren |
| `Servo an P1 auf 90 °` | stellt den Servo auf einen Winkel von 20 bis 160 Grad |
| `Fahre vorwärts mit 50 %` | für Fahrzeuge mit rechtem Motor an E und linkem Motor an F: vorwärts, rückwärts, links, rechts |
| `Licht D an` | schaltet ein Licht an, aus oder um |
| `Kraftsensor ist gedrückt` | ja oder nein, zum Einsetzen in `wenn ... dann` |
| `Wenn Kraftsensor gedrückt wird` | startet bei jedem Drücken einmal |
| `Liniensensor P1 sieht schwarz` | ja oder nein, zum Einsetzen in `wenn ... dann`; "weiß" und "Objekt" bedeuten für den Sensor dasselbe |
| `Drehrichtung von Motor E umkehren` | unter **mehr**: wenn ein Motor verkehrt herum läuft, in `beim Start` einsetzen |

## Testprogramme

[Motortest](motortest/) und [Sensortest](sensortest/)

## Lizenz

MIT

#### Metadaten (für Suche und Darstellung)

* for PXT/microbit
