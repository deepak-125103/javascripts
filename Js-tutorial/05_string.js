const name ="Deepak"
const rpoCount=50

// console.log(name+rpoCount)

console.log(`hello my name is ${name}`)

const gamename= new String("Deepakjoshi")

// ============== METHOD

// console.log(gamename[0])//d
// console.log(gamename.__proto__)//{} object

// console.log(gamename.length)//11

console.log(gamename.charAt(2))//e
console.log(gamename.indexOf("t"))// -1

const newString =  gamename.substring(0,6)
console.log(newString)

const anotherString = gamename.slice(-11,7)
console.log(anotherString)

const newstrin1 = " joshi     "
console.log(newstrin1)
console.log(newstrin1.trim())

const url = "https://deepakjoshi/hitesh%20choufry"
console.log(url.replace("%20",'-')) 

console.log(url.includes('deepak'))