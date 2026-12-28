enum EduMotor {
    //% block="E"
    E,
    //% block="F"
    F
}

enum EduMotorStop {
    //% block="E"
    E,
    //% block="F"
    F,
    //% block="all"
    All
}

enum EduDirection {
    //% block="forward"
    Forward,
    //% block="backward"
    Backward
}

enum EduDrive {
    //% block="forward"
    Forward,
    //% block="backward"
    Backward,
    //% block="left"
    Left,
    //% block="right"
    Right
}

enum EduPin {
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

enum EduLight {
    //% block="B"
    B,
    //% block="C"
    C,
    //% block="D"
    D
}

enum EduLightState {
    //% block="on"
    On,
    //% block="off"
    Off,
    //% block="toggle"
    Toggle
}

enum EduLineTarget {
    //% block="black"
    Black,
    //% block="white"
    White,
    //% block="object"
    Object
}

/**
 * Blocks for the eduBotics micro:bit set
 */
//% color=#0078A0 icon="\uf085" block="eduBotics" weight=90
//% groups=['Motors', 'Driving', 'Lights', 'Sensors']
namespace edubotics {
    // Order everywhere: E, F
    const directionPins = [DigitalPin.P15, DigitalPin.P13]
    const speedPins = [AnalogPin.P16, AnalogPin.P14]
    // Level of the direction pin for "forward". E and F are mounted mirrored.
    const forwardLevel = [1, 0]

    const reversed = [false, false]
    const used = [false, false]
    // Counts the commands per motor, so that runMotorFor can tell after waiting
    // whether a newer command has arrived.
    const commandId = [0, 0]

    // Same order as in EduPin
    const headerDigital = [DigitalPin.P1, DigitalPin.P8, DigitalPin.P12, DigitalPin.P2, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15, DigitalPin.P16]
    const headerAnalog = [AnalogPin.P1, AnalogPin.P8, AnalogPin.P12, AnalogPin.P2, AnalogPin.P13, AnalogPin.P14, AnalogPin.P15, AnalogPin.P16]

    // Order: B, C, D
    const lightPins = [DigitalPin.P14, DigitalPin.P2, DigitalPin.P8]
    const lightOn = [false, false, false]

    const FORCE_EVENT = 9163
    let forceReady = false
    let forceWatcher = false

    function start(motor: number, forward: boolean, speed: number): void {
        commandId[motor]++
        used[motor] = true
        const level = forwardLevel[motor]
        pins.digitalWritePin(directionPins[motor], forward != reversed[motor] ? level : 1 - level)
        const percent = Math.max(0, Math.min(100, speed))
        pins.analogWritePin(speedPins[motor], Math.round(percent * 1023 / 100))
    }

    function stop(motor: number): void {
        commandId[motor]++
        pins.analogWritePin(speedPins[motor], 0)
    }

    /**
     * Run a motor until the next command.
     * @param motor socket of the motor
     * @param direction direction of rotation
     * @param speed speed from 0 to 100 %, eg: 50
     */
    //% blockId=edubotics_run_motor
    //% block="run motor $motor $direction at $speed \\%"
    //% speed.min=0 speed.max=100 speed.defl=50
    //% group="Motors" weight=100
    export function runMotor(motor: EduMotor, direction: EduDirection, speed: number): void {
        start(motor, direction == EduDirection.Forward, speed)
    }

    /**
     * Run a motor for some time, then stop it. The program waits until then.
     * @param motor socket of the motor
     * @param direction direction of rotation
     * @param speed speed from 0 to 100 %, eg: 50
     * @param seconds duration in seconds, eg: 1
     */
    //% blockId=edubotics_run_motor_for
    //% block="run motor $motor $direction at $speed \\% for $seconds seconds"
    //% speed.min=0 speed.max=100 speed.defl=50
    //% seconds.min=0 seconds.max=10 seconds.defl=1
    //% inlineInputMode=inline
    //% group="Motors" weight=90
    export function runMotorFor(motor: EduMotor, direction: EduDirection, speed: number, seconds: number): void {
        start(motor, direction == EduDirection.Forward, speed)
        const myId = commandId[motor]
        basic.pause(Math.max(0, seconds) * 1000)
        if (commandId[motor] == myId) stop(motor)
    }

    /**
     * Stop one motor, or all motors that have been used.
     * @param motor socket of the motor
     */
    //% blockId=edubotics_stop_motor
    //% block="stop motor $motor"
    //% motor.defl=EduMotorStop.All
    //% group="Motors" weight=80
    export function stopMotor(motor: EduMotorStop): void {
        if (motor != EduMotorStop.All) {
            stop(motor)
            return
        }
        // Skip unused motors: their pins may belong to a light, servo or sensor.
        for (let i = 0; i < used.length; i++) {
            if (used[i]) stop(i)
        }
    }

    /**
     * Turn a servo to an angle between 20° and 160°.
     * @param pin position on the pin header
     * @param angle angle from 20 to 160 degrees, eg: 90
     */
    //% blockId=edubotics_set_servo
    //% block="set servo at $pin to $angle °"
    //% angle.min=20 angle.max=160 angle.defl=90
    //% group="Motors" weight=75
    export function setServo(pin: EduPin, angle: number): void {
        pins.servoWritePin(headerAnalog[pin], Math.max(20, Math.min(160, angle)))
    }

    /**
     * Swap forward and backward for a motor. Use it in "on start". Running it again changes nothing. Takes effect with the next motor command.
     * @param motor socket of the motor
     */
    //% blockId=edubotics_reverse_motor
    //% block="reverse direction of motor $motor"
    //% group="Motors" weight=70 advanced=true
    export function reverseMotor(motor: EduMotor): void {
        reversed[motor] = true
    }

    /**
     * Drive with the motors E (right) and F (left) until the next command.
     * @param direction driving direction
     * @param speed speed from 0 to 100 %, eg: 50
     */
    //% blockId=edubotics_drive
    //% block="drive $direction at $speed \\%"
    //% speed.min=0 speed.max=100 speed.defl=50
    //% group="Driving" weight=100
    export function drive(direction: EduDrive, speed: number): void {
        // When turning, the motors run against each other: left = E forward, F backward.
        start(EduMotor.E, direction == EduDrive.Forward || direction == EduDrive.Left, speed)
        start(EduMotor.F, direction == EduDrive.Forward || direction == EduDrive.Right, speed)
    }

    /**
     * Turn a light on or off, or toggle it.
     * @param port socket of the light
     * @param state on, off or toggle
     */
    //% blockId=edubotics_set_light
    //% block="light $port $state"
    //% port.defl=EduLight.D
    //% group="Lights" weight=100
    export function setLight(port: EduLight, state: EduLightState): void {
        lightOn[port] = state == EduLightState.Toggle ? !lightOn[port] : state == EduLightState.On
        pins.digitalWritePin(lightPins[port], lightOn[port] ? 1 : 0)
    }

    /**
     * Check whether the force sensor at socket A is being pressed.
     */
    //% blockId=edubotics_force_sensor_pressed
    //% block="force sensor is pressed"
    //% group="Sensors" weight=100
    export function isForceSensorPressed(): boolean {
        if (!forceReady) {
            // Without a connected sensor the result should be "not pressed".
            pins.setPull(DigitalPin.P20, PinPullMode.PullUp)
            forceReady = true
        }
        return pins.digitalReadPin(DigitalPin.P20) == 0
    }

    /**
     * Run code when the force sensor at socket A is pressed.
     */
    //% blockId=edubotics_on_force_sensor_pressed
    //% block="on force sensor pressed"
    //% group="Sensors" weight=90
    export function onForceSensorPressed(handler: () => void): void {
        control.onEvent(FORCE_EVENT, 1, handler)
        if (forceWatcher) return
        forceWatcher = true
        let reported = isForceSensorPressed()
        let previous = reported
        control.inBackground(function () {
            while (true) {
                basic.pause(20)
                const current = isForceSensorPressed()
                // Only two equal readings in a row count, so that bouncing does not trigger twice.
                if (current == previous && current != reported) {
                    reported = current
                    if (current) control.raiseEvent(FORCE_EVENT, 1)
                }
                previous = current
            }
        })
    }

    /**
     * Check what the line sensor sees. White and object are the same for the sensor: both reflect light, black does not.
     * @param pin position on the pin header
     * @param target black, white or object
     */
    //% blockId=edubotics_line_sensor_sees
    //% block="line sensor $pin sees $target"
    //% group="Sensors" weight=80
    export function lineSensorSees(pin: EduPin, target: EduLineTarget): boolean {
        const black = pins.digitalReadPin(headerDigital[pin]) == 1
        return target == EduLineTarget.Black ? black : !black
    }
}
