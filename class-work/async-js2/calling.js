let URL = "https://dummyjson.com/products?select=title,price,rating,thumbnail&limit=10&skip=25"


async function getData(){

    let res = await fetch(URL)

    let data = await res.json()

    console.log(data)

    // let {products} = data
    // console.log(products[0].title)

    renderUI(data)





}

getData()

function renderUI(data){

    let {products} = data
    console.log(products)

    let i =0
    while(i<products.length){

        let newDiv = document.createElement("div")

        newDiv.innerHTML=`
        <img src ="${products[i].thumbnail}">
        <h3> ${products[i].title}</h3>
        <p> Price : ${products[i].price}</p>
        <p> Rating: ${products[i].rating}</p>

        `

        const parent = document.getElementById("root")
        parent.appendChild(newDiv)


        i++
    }

    

}