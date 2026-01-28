let pin = 8756
let name = "Taremwa Rodney"
let phone = "0752975027"
let user_pin = prompt("Enter your pin:")

while(user_pin != pin){
    console.log("Wrong pin was enterred.")
    user_pin = prompt("You entered a wrong pin. Please try again.")
}
console.log("Access granted")

let sand_witch_command = "Creating sand witch"
let n = 500
let a = 0

// while(a != n){
//     console.log(sand_witch_command)
//     a = a + 1
//     console.log(a + " sandwitches were created")
// }
do{
    console.log("Eat sandwitch")
    n = n -1
    console.log(n + " sandwatches remaining")
}while(n>299)

let s = 10
do{
    console.log("Hello")
    s= s+1 //step
}while(s<10)

let cars = ["Bugatti", "Range rover", "Land cruiser", "Audi"]
let cars_park_backwards = []
cars = cars.reverse()
for(z in cars){
    console.log(cars[z])
}

function print(content){
    console.log(content)
}

print("Taremwa has made his own function")

function add(n1, n2){
    return n1+n2
}

console.log(add(356,789))

let x = 78
let y = "78"

let x_y_strict = x === y
let x_y = x == y