// Motortest für das Gerät. Prüfliste: siehe README.md
let schritt = 0

// A: nächster Fahrbefehl
input.onButtonPressed(Button.A, function () {
    schritt += 1
    if (schritt == 1) {
        edubotics.fahre(EduFahrt.Vorwaerts, 50)
        basic.showString("V")
    } else if (schritt == 2) {
        edubotics.fahre(EduFahrt.Rueckwaerts, 50)
        basic.showString("R")
    } else if (schritt == 3) {
        edubotics.fahre(EduFahrt.Links, 50)
        basic.showArrow(ArrowNames.West)
    } else if (schritt == 4) {
        edubotics.fahre(EduFahrt.Rechts, 50)
        basic.showArrow(ArrowNames.East)
    } else {
        schritt = 0
        edubotics.stoppeMotor(EduMotorStopp.Alle)
        basic.showIcon(IconNames.No)
    }
})

// B: Motor E läuft 3 Sekunden, danach erscheint ein Haken
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    edubotics.motorDrehtSekunden(EduMotor.E, EduRichtung.Vorwaerts, 50, 3)
    basic.showIcon(IconNames.Yes)
})

// A+B: alles stoppen
input.onButtonPressed(Button.AB, function () {
    schritt = 0
    edubotics.stoppeMotor(EduMotorStopp.Alle)
    basic.showIcon(IconNames.No)
})

// Logo berühren: Motor G, dann Motor H, je 2 Sekunden vorwärts
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("G")
    edubotics.motorDrehtSekunden(EduMotor.G, EduRichtung.Vorwaerts, 50, 2)
    basic.showString("H")
    edubotics.motorDrehtSekunden(EduMotor.H, EduRichtung.Vorwaerts, 50, 2)
    basic.clearScreen()
})

basic.showIcon(IconNames.Happy)
