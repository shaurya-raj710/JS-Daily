const menu = [
  { id: 1, name: "Samosa", price: 20, isVeg: true },
  { id: 2, name: "Paneer Wrap", price: 120, isVeg: true },
  { id: 3, name: "Chicken Burger", price: 180, isVeg: false },
  { id: 4, name: "Veg Thali", price: 250, isVeg: true },
  { id: 5, name: "Butter Chicken", price: 320, isVeg: false },
  { id: 6, name: "Cold Coffee", price: 90, isVeg: true }
];

// task is to print the items name , count the number of veg items and also put label across budget, regular , premium

console.log(menu[0].name)

let i =0
let veg =0
while(i<menu.length){

    let pr = menu[i].price
    let item = menu[i].name

    if (menu[i].isVeg===true){
        veg = veg +1
    }

    console.log(`${item} has a price of ${pr}`)



    i=i+1
}

console.log("Total veg items =" , veg)