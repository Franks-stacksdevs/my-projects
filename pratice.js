

const Day = "sunday"

 switch (Day) {
    case "sunday":
        console.log ("i go to church.")
        break;
        default:console.log("watch movies")
        break;
     }


     const currentDayIndex = new Date ().getDay()
     let daymessage;
     switch (currentDayIndex) {
        case 0:
            dayMessage = "today is sunday,rest up"
            break;
            case 1:
                dayMessage = "today is monday busy day ahead!"
                case 2:
                dayMessage = "today is tuesday"
                break;
                dayMessage = "today is wednesday, rest up !"
                break;
                default:
                    dayMessage + "other days in the week!"


     }
     console.log (daymesssge)

     // loops
     //for loop

     for (let i = 10; i >= 10; i++){
        console.log(i)
     }

     const students = ["Emma", "Anna", "sofia","halimat"]

     for ( let i = 0; i < students.length; 1++){
        console.log(`$ {i + 1}: ${ students[i]}`)
     }

     // for in loop
     const person = {
        name:"Emma",
        age: 16,
        grade: "A",
        department:"science"
        
     }
     for (let key in person) {
        console.info(`${key} :${person[key]}`)
     }


     //for of 
     const colors = ["red", "blue","green","yellow"]

     for(let color of colors) {
        console.log(color)
     }
     let number = 0

    do{
        console.log(`number is ${numbers}`)
        number += 5
    }while (number <= 100);



    console.log("start")
    console.log("running.....")
    setTimeout(()=>{
        console.log("this will take 3s")

    }, 3000)
    console.log ("end")






    //create an array of numbers ranking 1-20 
    //1. print out all the odd numbers
    //2.print out all the even numbers 
    //3.add all numbers together to give a single value 
    //4. multiply each number by 10 and