/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let length = document.getElementById("length-con")
let volume = document.getElementById("volume-con")
let mass = document.getElementById("mass-con")
let conBtn = document.getElementById("convert-btn")


conBtn.addEventListener("click", function(){
    let input = document.getElementById("input-num")
    let number = input.value
    let meters = number*3.281
    let feet = number/3.28
    let liters = number*.264
    let gallons =number/.264
    let pounds =number*2.204
    let kilos = number/2.204
    length.textContent = number + " meters = " + meters.toFixed(3) +" feet " + " | " + number + " feet = " + feet.toFixed(3) +" meters"
    
    volume.textContent = number + " liters = " + liters.toFixed(3) + " gallons " + " | " + number + " gallons = " + gallons.toFixed(3) +" liters"
    
    mass.textContent = number + " pounds = " + pounds.toFixed(3) + " kilos" + " | " + number + " kilos = " + kilos.toFixed(3) +" pounds"
    console.log(number)
    
    
})

