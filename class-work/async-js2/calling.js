

let URL = "https://dummyjson.com/products?select=title,price,rating,thumbnail&limit=10&skip=25"


async function getData(){

    let res = await fetch(URL)
    let data = await res.json()

    renderUI(data)


}

getData()

function renderUI(data){

    let {products} =data

    let i =0
    while(i<products.length){

        let newdiv = document.createElement("div")
        newdiv.innerHTML=`
        <img src="${products[i].thumbnail}">
        <h3>${products[i].title}</h3>
        <p>${products[i].rating}</p>
        
        `

        let parent = document.getElementById("root")
        parent.appendChild(newdiv)


        i++
    }


}