let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let homeOne = document.getElementById("add-home-1")
let homeTwo = document.getElementById("add-home-2")
let homeThree = document.getElementById("add-home-3")

let guestOne = document.getElementById("add-guest-1")
let guestTwo = document.getElementById("add-guest-2")
let guestThree = document.getElementById("add-guest-3")

let hmScore = 0
let gstScore = 0


function addHomeOne() {
    hmScore += 1
    homeScore.textContent = hmScore
}

function addHomeTwo() {
    hmScore += 2
    homeScore.textContent = hmScore
}

function addHomeThree() {
    hmScore += 3
    homeScore.textContent = hmScore
}

function addGuestOne() {
    gstScore += 1
    guestScore.textContent = gstScore
}

function addGuestTwo() {
    gstScore += 2
    guestScore.textContent = gstScore
}

function addGuestThree() {
    gstScore += 3
    guestScore.textContent = gstScore
}

function newGame() {
    gstScore = 0
    guestScore.textContent = gstScore
    
    hmScore = 0
    homeScore.textContent = hmScore
}