# edubotics-microbit-roboter
Einfache deutsche MakeCode-Blöcke für das eduBotics Robotic &amp; Coding micro:bit-Set von Betzold (763156), baugleich mit Gigo #1269. Inoffiziell / unofficial.

Für den **micro:bit V2**. Stand: Motoren und Fahren. Servo, Licht, Kraftsensor und Liniensensor folgen.

## Blöcke

| Block | Was er macht |
|---|---|
| `Motor [E] dreht [vorwärts] mit [50] %` | Motor läuft weiter, bis ein neuer Befehl kommt |
| `Motor [E] dreht [vorwärts] mit [50] % für [1] Sekunden` | Programm wartet, dann stoppt der Motor |
| `Stoppe Motor [alle]` | stoppt einen Motor oder alle bisher benutzten |
| `Fahre [vorwärts] mit [50] %` | fährt mit den Motoren E und F |
| `Drehrichtung von Motor [E] umkehren` (unter "mehr") | vertauscht vorwärts und rückwärts, gehört in "beim Start" |

## Buchsen und Pins

| Motor | Richtung | Tempo |
|---|---|---|
| E | P15 | P16 |
| F | P13 | P14 |
| G | P12 | P2 |
| H | P1 | P8 |

Manche Buchsen teilen sich einen Pin und dürfen nicht gleichzeitig benutzt werden:
B und F (P14), C und G (P2), D und H (P8). Auch die DuPont-Leiste nutzt diese Pins.

## Motortest

Nur Motoren anschließen, sonst nichts. `motortest/eduBotics-Motortest.hex` auf das Laufwerk `MICROBIT` ziehen
oder die `.mkcd`-Datei in MakeCode importieren. Das Programm steht auch in `test.ts`.

| Taste | Was passieren soll |
|---|---|
| A (mehrmals) | V vorwärts, R rückwärts, Pfeil links, Pfeil rechts, X Stopp |
| B | Motor E läuft 3 Sekunden vorwärts, dann Haken |
| A+B | alles stoppt |
| Logo berühren | Motor G, dann Motor H, je 2 Sekunden |

- [ ] Vorwärts und rückwärts stimmen
- [ ] Links und rechts stimmen (in Fahrtrichtung gesehen)
- [ ] A+B stoppt alle Motoren
- [ ] B stoppt Motor E nach 3 Sekunden
- [ ] Erst A+B, dann B und gleich danach A drücken: Das Fahrzeug fährt vorwärts und bleibt nach 3 Sekunden **nicht** stehen
- [ ] Motor G und H drehen sich

## Lizenz

MIT

#### Metadaten (für Suche und Darstellung)

* for PXT/microbit
