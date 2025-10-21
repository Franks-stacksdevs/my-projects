
let digit = 6

console.log(digit)

const name= "frank"

console.log(name)

let place = "ontario"
console.log(place)

const size = "maximum"
console.log(size)

let tide = "wave"
console.log(tide)


const oruko = "franklin olatunji"
 const job = "web developer"

 console.info (`hello,my name is ${oruko},iam a ${job}`)


let school;

 let animal=null;

 console.log(animal)

 let number = BingInt(7013141512130)

 let sum =30

 let truth=true

 let lies = false


 console.log(typeof school)


const myArray = ["frank",3000,true,false]
console.log (myArray)

const person = {
    names:"blake",
    age:50
    
}
console.table (person)


function(){
    return console.log("hello world")
}
 greet()


const items ={
    name:"electronics",
    price:200000
}

console.log(items.price)

const a = 5
const b = 14


 let summed = a+b
console.log(summed)

const c = 2
const d = 3


let summmed = c-d
console.log (summmed)

















































function* countup () {
    yield 1;
    yield 2;
    yield 3;

}
const gen = countup()

console.log (gen.next().value)
console.log (gen.next().value)
console.log (gen.next().value)
console.log (gen.next().value)


function student( name,age){
    this.name;
    this.age;
}

const sanni = new student ("sanni",60)

console.log(sanni.name)

let naming = Babylon
let statuscode = "is lost"
const joined =naming.concat(statuscode)
console.log(naming.length)
console.log(naming.touppercase())
console.log(naming.charAt(0))
console.log(naming.includes("z"))
console.log(joined)

const sum1 =300.5034


console.log(sum1.toFixed(2))
console.log(parseInt(sum1))


const arraySection = [ "lanre",false,230,null]
const numbers = [1, 2,3, 4,5,6,7,8,9,10]


arraySection.push["web-dev-class",300000]
arraySection.pop()
arraySection.unshift("begining")
console.log(arraysection)

arraySection.splice(0,1)
arraySection.reverse()
console.log(arraysection)

numbers.sort((a, b) => {
    return b - a
})

console.log(numbers)





//js Date
const year = new Date() .getFullYear()

console.log(year)

const date = new Date() .toLocaleDateString
console.log(date)

const day = new Date ().getDay
console.log(day)

//non-mutating
//console.log(arraysection)
console.log(arraySection.join(","))

const me = {
    name: "frank",
     age : 30,
     job: ["maintenance","designer","developer"],
     hobbies:["football","games","movies"]

}

console.log(` my name is ${me.name}, i am ${me.age} years old. i am involved in ${ me.jobs.join (",")}`)

const item = ['laptop', 'mouse','keyboard', 'motherboard','screen']
console.log(item.toSpliced(0, 3))
console.log(item)
console.log(item.includes("mouse"))

//iteration Array methods
item.forEach((item, index) => (
    console.log( `${index + 1}: ${item}`)

))
//map
item.map((item, index)=> (
    console.log(`${index + 1}: ${item}`)

))

//filteritem.filter
const filtered = numbers.filter 
console.log(filtered)

//reduce
const reduced = numbers.reduce((acc, val)=> acc + val);

console.log (reduced)

const found = numbers.find((num,index )=> num > 5 );
console.log (found);

let weather = `earthquake`
//logical atatements 
if(weather === `sunny`){
    alert("i will attend physical class.")
}else if( weather === `rainy`) {
   alert("i will attend online class.")
}else{
  alert(" i cannot kill myself ooooo")  
}
 const Day = "sunday"

 switch (Day) {
    case "sunday":
        console.log ("i go to church.")
        break;
        default:console.log("watch movies")
        break;
     }