radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 3) {
        alarme = false
    } else {
        basic.pause(500)
        alarme = true
    }
    basic.clearScreen()
    basic.pause(500)
})
let alarme = false
radio.setGroup(0)
alarme = true
basic.forever(function () {
    if (alarme == false) {
        basic.showLeds(`
            . . . . .
            . . . . #
            . . . # .
            # . # . .
            . # . . .
            `)
    } else if (input.pinIsPressed(TouchPin.P0)) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # . . . #
            # . . . #
            . # # # .
            `)
        pins.digitalWritePin(DigitalPin.P1, 0)
    } else {
        basic.showLeds(`
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            `)
        basic.pause(500)
        pins.digitalWritePin(DigitalPin.P1, 1)
        basic.showLeds(`
            . # # # .
            # . # . #
            # # # # #
            # . # . #
            . # # # .
            `)
        basic.pause(500)
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
