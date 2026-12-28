// Sensor test for the device
// Connections: force sensor A, lights C and D, servo P1, line sensor P12, motor E

// Press the force sensor: light C toggles
edubotics.onForceSensorPressed(function () {
    edubotics.setLight(EduLight.C, EduLightState.Toggle)
})

// A: the servo moves to three angles
input.onButtonPressed(Button.A, function () {
    edubotics.setServo(EduPin.P1, 20)
    basic.pause(1000)
    edubotics.setServo(EduPin.P1, 160)
    basic.pause(1000)
    edubotics.setServo(EduPin.P1, 90)
})

// B: motor, sound and servo at the same time
input.onButtonPressed(Button.B, function () {
    edubotics.runMotor(EduMotor.E, EduDirection.Forward, 50)
    for (let i = 0; i < 4; i++) {
        edubotics.setServo(EduPin.P1, 60)
        music.playTone(262, 400)
        edubotics.setServo(EduPin.P1, 120)
        music.playTone(392, 400)
    }
    edubotics.stopMotor(EduMotorStop.All)
    edubotics.setServo(EduPin.P1, 90)
})

// Light D shows the line sensor (on = black), the display shows the force sensor
basic.forever(function () {
    if (edubotics.lineSensorSees(EduPin.P12, EduLineTarget.Black)) {
        edubotics.setLight(EduLight.D, EduLightState.On)
    } else {
        edubotics.setLight(EduLight.D, EduLightState.Off)
    }
    if (edubotics.isForceSensorPressed()) {
        led.plot(2, 2)
    } else {
        led.unplot(2, 2)
    }
    basic.pause(50)
})
