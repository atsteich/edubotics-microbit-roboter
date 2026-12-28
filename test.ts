// Motor test for the device. Connect motors to E (right) and F (left) only.
let step = 0

// A: next driving command: forward, backward, left, right, stop
input.onButtonPressed(Button.A, function () {
    step += 1
    if (step == 1) {
        edubotics.drive(EduDrive.Forward, 50)
        basic.showArrow(ArrowNames.North)
    } else if (step == 2) {
        edubotics.drive(EduDrive.Backward, 50)
        basic.showArrow(ArrowNames.South)
    } else if (step == 3) {
        edubotics.drive(EduDrive.Left, 50)
        basic.showArrow(ArrowNames.West)
    } else if (step == 4) {
        edubotics.drive(EduDrive.Right, 50)
        basic.showArrow(ArrowNames.East)
    } else {
        step = 0
        edubotics.stopMotor(EduMotorStop.All)
        basic.showIcon(IconNames.No)
    }
})

// B: motor E runs for 3 seconds, then a tick appears
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    edubotics.runMotorFor(EduMotor.E, EduDirection.Forward, 50, 3)
    basic.showIcon(IconNames.Yes)
})

// A+B: stop everything
input.onButtonPressed(Button.AB, function () {
    step = 0
    edubotics.stopMotor(EduMotorStop.All)
    basic.showIcon(IconNames.No)
})

// Touch the logo: only motor F, forward for 2 seconds
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("F")
    edubotics.runMotorFor(EduMotor.F, EduDirection.Forward, 50, 2)
    basic.clearScreen()
})

basic.showIcon(IconNames.Happy)
