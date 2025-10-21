// create an array of numbers 1-20
const numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
 
// print out all odd numbers 

console.log ("odd numbers");
numbers.forEach(number => {
    if (number % 2 !== 0)
        console.log (number);
})

// print out all even numbers 

console.log ("even number");
numbers.forEach(number =>{
    if (number % 2 == 0)
        console.log(numbers);
})

// add all numbers to give a single value

let sum = 0;
for (let i = 0; i < numbers.length; i++){
    sum += numbers[i];
}
console.log("sum of all numbers");
console.log("the total sum is:" + sum);

// multiply each number by 10 and print values
 
console.log("numbers Multiplied by 10")

for (let i = 0; i < numbers.length; i++){
    const currentNumber = numbers[i];
    const multipliedValue=currentNumber * 10;
    console.log(multipliedValue)
}

// create multiple conditional statement on what you do every day

const day = "monday"
console.log (`daily activity (${monday})`)

if (day = "monday"){
    console.log("attend web dev class at bloomy")
} else if (day = "tuesday" )