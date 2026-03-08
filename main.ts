let genap = 0
basic.forever(function () {
    if (genap <= 10) {
        basic.showNumber(genap)
        genap += 2
        basic.pause(500)
    } else {
        genap = 0
    }
})
