enum EduMotor {
    //% block="E"
    E,
    //% block="F"
    F,
    //% block="G"
    G,
    //% block="H"
    H
}

enum EduMotorStopp {
    //% block="E"
    E,
    //% block="F"
    F,
    //% block="G"
    G,
    //% block="H"
    H,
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

/**
 * Blöcke für das eduBotics micro:bit-Set
 */
//% color=#0078A0 icon="\uf1b9" block="eduBotics" weight=90
//% groups=['Motoren', 'Fahren', 'Licht', 'Sensoren']
namespace edubotics {
    // Reihenfolge überall: E, F, G, H
    const richtungsPins = [DigitalPin.P15, DigitalPin.P13, DigitalPin.P12, DigitalPin.P1]
    const tempoPins = [AnalogPin.P16, AnalogPin.P14, AnalogPin.P2, AnalogPin.P8]
    // Pegel am Richtungs-Pin für "vorwärts". E und F sitzen spiegelverkehrt.
    const vorwaertsPegel = [1, 0, 1, 1]

    const umgekehrt = [false, false, false, false]
    const benutzt = [false, false, false, false]
    // Zählt die Befehle je Motor. So erkennt "für Sekunden" nach dem Warten,
    // ob inzwischen ein neuer Befehl gekommen ist.
    const befehlNr = [0, 0, 0, 0]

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
}
