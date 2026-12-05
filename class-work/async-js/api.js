// gonna learn about api calling and so

let URL ="https://dummyjson.com/products?select=title,price,rating,thumbnail&limit=10&skip=25"


async function getData(){

    let respon = await fetch(URL)
    console.log("The response is :",respon)

    data = await respon.json()
    console.log("The data we get is : ",data)

    showData(data)

    
}

// Note:  i waas not able to see anything in the console because i did not call the function

getData()

function showData(data){

    let {products} = data

    for(i=0; i<products.length;i++){
        console.log(products[i].title)
        console.log(products[i].price)
    }

}



