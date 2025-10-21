
const myHeading = document.querySelector(`#title`);
const paragraph = document.querySelector(`#paragraph`)
const container = document.querySelector(`#container`)
//modify the content of the heading
myHeading.textcontent = "hello world,!!"
paragraph.textContent = "this is my first Dom manipulative example."
container.innerHTML =`<ul>
<li>item 1</li>
<li>item 2</li>
<li>item 3</li>
<li>item 4</li>
</ul>`

container.style.backgroundColor = "black"
container.style.color = "white"
const image = document.querySelector(`#myimage`)
image.setAttribute(`src`,"https://static1.gensler.com/uploads/image/91162/people-nadja-borras-1024x576_1713212328.jpg",
)
const myLink =document.createElement(`a`)
myLink.setAttribute(`href`,`https://note-pad-jade.vercel.app/`)
myLink.textContent ="go to note padd app"
myLink.style.display = "block"
myLInk.style.marginTop ="20px"
document.body.appendChild(myLink)
document.body.appendChild(mylink)
myHeading.remove()

//Event handling
const clickButton = document.querySelector(`myButton`)

clickButton.addEventListener(`click`,()=>{
    alert(`button was clicked1`)
})
const myForm =document.querySelector(`#myform`)

myForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const nameInput = document.querySelector('#name').value
    if(nameInput !== "Lanre") {
        alert(`You are not authorized, ${nameInput}`)
    }else{
        alert(`Welcome, ${nameInput}`)
    }
})

const prompt = document.getElementById(`prompt`)
