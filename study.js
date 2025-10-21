
//asynchronus operations 
let sucess = false 

const handleProcess = new Promise((resolve,reject) => {
    if(sucess) {
        resolve("operation was succeful")
    }else{
        reject ("operation failed")
    }

})

handleProcess.then(result => console.log(result)).catch(error => console.log (error))

//fetch Api
// fetch("https://archbuild-api.vercel.app/api/peopleList")
// .then(( response) => response.json())
// .then((data) => console.log (data))
// .catch((error) => console.error (error))
const fetchData =async () => {   
    try{
        const response = await fetch ("https://archbuild-api.vercel.app/api/peopleList")
        const data = await response.json()
        console.log(data.data)
    }catch(error){
      if (error instanceof Error){
        console.error(error.message)
        console.log(`An error occured because ${error.cause}`)
      }
    }
}

 fetchData()



 //DOM 
