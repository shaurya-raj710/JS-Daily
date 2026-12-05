"use strict";

const days = [
  { id: 1, day: "Mon", temp: 32, isRaining: false },
  { id: 2, day: "Tue", temp: 24, isRaining: true },
  { id: 3, day: "Wed", temp: 12, isRaining: false },
  { id: 4, day: "Thu", temp: 30, isRaining: true },
  { id: 5, day: "Fri", temp: 15, isRaining: false },
  { id: 6, day: "Sat", temp: 27, isRaining: true }
];

// Write your code below

// console.log(days[0].id)

let i =0
let rainy =0
while(i<days.length){

  let d = days[i].day
  let t = ""
  if(days[i].isRaining===true){
    rainy=rainy+1
  }
  let temm = days[i].temp
  if(temm<15){
    t = "Cold"
  }
  else if (temm>=15 && temm <=29){
    t="Pleasant"
  }
  else if(temm>=30){
    t="Hot"
  }

  console.log(`${d} : ${temm}C (${t})`)


  i++
}

console.log("Rainy days:",rainy)