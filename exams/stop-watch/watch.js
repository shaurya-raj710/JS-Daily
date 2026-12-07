// revising the logic of stop watch

let dis = document.getElementById("display")

let secs =0
let timer = null

function handleStart(){
    if (timer!==null){
        return
    }

    timer = setInterval(function(){
        secs++
        dis.innerText = secs
    },1000)
}

function handlePause(){
    clearInterval(timer)
    timer = null
}

function handleReset(){
    clearInterval(timer)
    timer = null

    secs =0
    dis.innerHTML=secs
}