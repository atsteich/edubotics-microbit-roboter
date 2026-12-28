// Sensortest für das Gerät
// Steckplan: Kraftsensor A, Lichter C und D, Servo P1, Liniensensor P12, Motor E

// Kraftsensor drücken: Licht C wechselt
edubotics.wennKraftsensorGedrueckt(function () {
    edubotics.licht(EduLicht.C, EduLichtZustand.Umschalten)
})

// A: Servo fährt drei Winkel an
input.onButtonPressed(Button.A, function () {
    edubotics.servoAuf(EduLeiste.P1, 20)
    basic.pause(1000)
    edubotics.servoAuf(EduLeiste.P1, 160)
    basic.pause(1000)
    edubotics.servoAuf(EduLeiste.P1, 90)
})

// B: Motor, Ton und Servo gleichzeitig
input.onButtonPressed(Button.B, function () {
    edubotics.motorDreht(EduMotor.E, EduRichtung.Vorwaerts, 50)
    for (let i = 0; i < 4; i++) {
        edubotics.servoAuf(EduLeiste.P1, 60)
        music.playTone(262, 400)
        edubotics.servoAuf(EduLeiste.P1, 120)
        music.playTone(392, 400)
    }
    edubotics.stoppeMotor(EduMotorStopp.Alle)
    edubotics.servoAuf(EduLeiste.P1, 90)
})

// Licht D zeigt den Liniensensor, die Anzeige den Kraftsensor
basic.forever(function () {
    if (edubotics.liniensensorSieht(EduLeiste.P12, EduLinie.Schwarz)) {
        edubotics.licht(EduLicht.D, EduLichtZustand.An)
    } else {
        edubotics.licht(EduLicht.D, EduLichtZustand.Aus)
    }
    if (edubotics.kraftsensorGedrueckt()) {
        led.plot(2, 2)
    } else {
        led.unplot(2, 2)
    }
    basic.pause(50)
})
