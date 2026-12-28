enum EduMotor {
    //% block="E"
    E,
    //% block="F"
    F
}

enum EduMotorStopp {
    //% block="E"
    E,
    //% block="F"
    F,
    //% block="alle"
    Alle
}

enum EduRichtung {
    //% block="vorwärts"
    Vorwaerts,
    //% block="rückwärts"
    Rueckwaerts
}

enum EduFahrt {
    //% block="vorwärts"
    Vorwaerts,
    //% block="rückwärts"
    Rueckwaerts,
    //% block="links"
    Links,
    //% block="rechts"
    Rechts
}

enum EduLeiste {
    //% block="P1"
    P1,
    //% block="P8"
    P8,
    //% block="P12"
    P12,
    //% block="P2"
    P2,
    //% block="P13"
    P13,
    //% block="P14"
    P14,
    //% block="P15"
    P15,
    //% block="P16"
    P16
}

enum EduLicht {
    //% block="B"
    B,
    //% block="C"
    C,
    //% block="D"
    D
}

enum EduLichtZustand {
    //% block="an"
    An,
    //% block="aus"
    Aus,
    //% block="umschalten"
    Umschalten
}

enum EduLinie {
    //% block="schwarz"
    Schwarz,
    //% block="weiß"
    Weiss,
    //% block="Objekt"
    Objekt
}

/**
 * Blöcke für das eduBotics micro:bit-Set
 */
//% color=#0078A0 icon="\uf085" block="eduBotics" weight=90
//% groups=['Motoren', 'Fahren', 'Licht', 'Sensoren']
namespace edubotics {
    // Reihenfolge überall: E, F
    const richtungsPins = [DigitalPin.P15, DigitalPin.P13]
    const tempoPins = [AnalogPin.P16, AnalogPin.P14]
    // Pegel am Richtungs-Pin für "vorwärts". E und F sitzen spiegelverkehrt.
    const vorwaertsPegel = [1, 0]

    const umgekehrt = [false, false]
    const benutzt = [false, false]
    // Zählt die Befehle je Motor. So erkennt "für Sekunden" nach dem Warten,
    // ob inzwischen ein neuer Befehl gekommen ist.
    const befehlNr = [0, 0]

    // Reihenfolge wie in EduLeiste
    const leisteDigital = [DigitalPin.P1, DigitalPin.P8, DigitalPin.P12, DigitalPin.P2, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15, DigitalPin.P16]
    const leisteAnalog = [AnalogPin.P1, AnalogPin.P8, AnalogPin.P12, AnalogPin.P2, AnalogPin.P13, AnalogPin.P14, AnalogPin.P15, AnalogPin.P16]

    // Reihenfolge: B, C, D
    const lichtPins = [DigitalPin.P14, DigitalPin.P2, DigitalPin.P8]
    const lichtAn = [false, false, false]

    const KRAFT_EREIGNIS = 9163
    let kraftBereit = false
    let kraftWaechter = false

    function starte(motor: number, vorwaerts: boolean, tempo: number): void {
        befehlNr[motor]++
        benutzt[motor] = true
        const pegel = vorwaertsPegel[motor]
        pins.digitalWritePin(richtungsPins[motor], vorwaerts != umgekehrt[motor] ? pegel : 1 - pegel)
        const prozent = Math.max(0, Math.min(100, tempo))
        pins.analogWritePin(tempoPins[motor], Math.round(prozent * 1023 / 100))
    }

    function stoppe(motor: number): void {
        befehlNr[motor]++
        pins.analogWritePin(tempoPins[motor], 0)
    }

    /**
     * Lässt einen Motor laufen, bis ein neuer Befehl kommt.
     * @param motor Buchse des Motors
     * @param richtung Drehrichtung
     * @param tempo Tempo von 0 bis 100 %, eg: 50
     */
    //% blockId=edubotics_motor_dreht
    //% block="Motor $motor dreht $richtung mit $tempo \\%"
    //% tempo.min=0 tempo.max=100 tempo.defl=50
    //% group="Motoren" weight=100
    export function motorDreht(motor: EduMotor, richtung: EduRichtung, tempo: number): void {
        starte(motor, richtung == EduRichtung.Vorwaerts, tempo)
    }

    /**
     * Lässt einen Motor eine bestimmte Zeit laufen und stoppt ihn dann.
     * Das Programm wartet so lange.
     * @param motor Buchse des Motors
     * @param richtung Drehrichtung
     * @param tempo Tempo von 0 bis 100 %, eg: 50
     * @param sekunden Dauer in Sekunden, eg: 1
     */
    //% blockId=edubotics_motor_dreht_sekunden
    //% block="Motor $motor dreht $richtung mit $tempo \\% für $sekunden Sekunden"
    //% tempo.min=0 tempo.max=100 tempo.defl=50
    //% sekunden.min=0 sekunden.max=10 sekunden.defl=1
    //% inlineInputMode=inline
    //% group="Motoren" weight=90
    export function motorDrehtSekunden(motor: EduMotor, richtung: EduRichtung, tempo: number, sekunden: number): void {
        starte(motor, richtung == EduRichtung.Vorwaerts, tempo)
        const meineNr = befehlNr[motor]
        basic.pause(Math.max(0, sekunden) * 1000)
        if (befehlNr[motor] == meineNr) stoppe(motor)
    }

    /**
     * Stoppt einen Motor oder alle Motoren, die schon benutzt wurden.
     * @param motor Buchse des Motors
     */
    //% blockId=edubotics_stoppe_motor
    //% block="Stoppe Motor $motor"
    //% motor.defl=EduMotorStopp.Alle
    //% group="Motoren" weight=80
    export function stoppeMotor(motor: EduMotorStopp): void {
        if (motor != EduMotorStopp.Alle) {
            stoppe(motor)
            return
        }
        // Unbenutzte Motoren auslassen: Ihre Pins können zu Licht, Servo oder Sensor gehören.
        for (let i = 0; i < benutzt.length; i++) {
            if (benutzt[i]) stoppe(i)
        }
    }

    /**
     * Dreht einen Servo auf einen Winkel zwischen 20° und 160°.
     * @param pin Steckplatz auf der DuPont-Leiste
     * @param winkel Winkel von 20 bis 160 Grad, eg: 90
     */
    //% blockId=edubotics_servo
    //% block="Servo an $pin auf $winkel °"
    //% winkel.min=20 winkel.max=160 winkel.defl=90
    //% group="Motoren" weight=75
    export function servoAuf(pin: EduLeiste, winkel: number): void {
        pins.servoWritePin(leisteAnalog[pin], Math.max(20, Math.min(160, winkel)))
    }

    /**
     * Vertauscht vorwärts und rückwärts für einen Motor. Gehört in "beim Start".
     * Mehrfaches Ausführen ändert nichts mehr. Gilt ab dem nächsten Motorbefehl.
     * @param motor Buchse des Motors
     */
    //% blockId=edubotics_drehrichtung_umkehren
    //% block="Drehrichtung von Motor $motor umkehren"
    //% group="Motoren" weight=70 advanced=true
    export function drehrichtungUmkehren(motor: EduMotor): void {
        umgekehrt[motor] = true
    }

    /**
     * Fährt mit den Motoren E und F, bis ein neuer Befehl kommt.
     * @param fahrt Fahrtrichtung
     * @param tempo Tempo von 0 bis 100 %, eg: 50
     */
    //% blockId=edubotics_fahre
    //% block="Fahre $fahrt mit $tempo \\%"
    //% tempo.min=0 tempo.max=100 tempo.defl=50
    //% group="Fahren" weight=100
    export function fahre(fahrt: EduFahrt, tempo: number): void {
        // Beim Drehen laufen die Motoren gegeneinander: links = E vorwärts, F rückwärts.
        starte(EduMotor.E, fahrt == EduFahrt.Vorwaerts || fahrt == EduFahrt.Links, tempo)
        starte(EduMotor.F, fahrt == EduFahrt.Vorwaerts || fahrt == EduFahrt.Rechts, tempo)
    }

    /**
     * Schaltet ein Licht an, aus oder um.
     * @param buchse Buchse des Lichts
     * @param zustand an, aus oder umschalten
     */
    //% blockId=edubotics_licht
    //% block="Licht $buchse $zustand"
    //% buchse.defl=EduLicht.D
    //% group="Licht" weight=100
    export function licht(buchse: EduLicht, zustand: EduLichtZustand): void {
        lichtAn[buchse] = zustand == EduLichtZustand.Umschalten ? !lichtAn[buchse] : zustand == EduLichtZustand.An
        pins.digitalWritePin(lichtPins[buchse], lichtAn[buchse] ? 1 : 0)
    }

    /**
     * Prüft, ob der Kraftsensor an Buchse A gerade gedrückt ist.
     */
    //% blockId=edubotics_kraftsensor_gedrueckt
    //% block="Kraftsensor ist gedrückt"
    //% group="Sensoren" weight=100
    export function kraftsensorGedrueckt(): boolean {
        if (!kraftBereit) {
            // Ohne angeschlossenen Sensor soll "nicht gedrückt" herauskommen.
            pins.setPull(DigitalPin.P20, PinPullMode.PullUp)
            kraftBereit = true
        }
        return pins.digitalReadPin(DigitalPin.P20) == 0
    }

    /**
     * Startet, sobald der Kraftsensor an Buchse A gedrückt wird.
     */
    //% blockId=edubotics_wenn_kraftsensor
    //% block="Wenn Kraftsensor gedrückt wird"
    //% group="Sensoren" weight=90
    export function wennKraftsensorGedrueckt(handler: () => void): void {
        control.onEvent(KRAFT_EREIGNIS, 1, handler)
        if (kraftWaechter) return
        kraftWaechter = true
        let gemeldet = kraftsensorGedrueckt()
        let vorher = gemeldet
        control.inBackground(function () {
            while (true) {
                basic.pause(20)
                const jetzt = kraftsensorGedrueckt()
                // Erst zwei gleiche Messungen zählen, damit Prellen nicht mehrfach auslöst.
                if (jetzt == vorher && jetzt != gemeldet) {
                    gemeldet = jetzt
                    if (jetzt) control.raiseEvent(KRAFT_EREIGNIS, 1)
                }
                vorher = jetzt
            }
        })
    }

    /**
     * Prüft, was der Liniensensor sieht. Weiß und Objekt sind für den Sensor dasselbe:
     * Beide werfen Licht zurück, schwarz nicht.
     * @param pin Steckplatz auf der DuPont-Leiste
     * @param was schwarz, weiß oder Objekt
     */
    //% blockId=edubotics_liniensensor
    //% block="Liniensensor $pin sieht $was"
    //% group="Sensoren" weight=80
    export function liniensensorSieht(pin: EduLeiste, was: EduLinie): boolean {
        const schwarz = pins.digitalReadPin(leisteDigital[pin]) == 1
        return was == EduLinie.Schwarz ? schwarz : !schwarz
    }
}
