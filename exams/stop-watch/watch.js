let seconds =0
let timer = null

function handleStart(){

    if (timer !==null){
        return
    }

    timer = setInterval(function(){
        seconds++
        document.getElementById("display").innerText=seconds

    },1000)


}

function handlePause(){

    clearInterval(timer)
    timer =null


}

function handleReset(){


    clearInterval(timer)
    timer = null

    seconds =0
    document.getElementById("display").innerText=seconds
}