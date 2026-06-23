const taskform1 = document.getElementById("taskform")
const taskinput = document.getElementById("input1")
const tasklist = document.getElementById("list")
const totalt = document.getElementById("totalTask")
const completet = document.getElementById("completeTask")

let total = 0
let completed = 0

taskform1.addEventListener("submit",function(e){
    e.preventDefault()
    
    if(taskinput.value.trim() === ""){
        alert("please enter the task")
        return
        
    }
   
let li = document.createElement("li")
li.innerText = taskinput.value

  let completebtn = document.createElement("button")
  completebtn.textContent="complete"

  let deletebtn = document.createElement("button")
   deletebtn.textContent = "delete"
  

   completebtn.addEventListener("click",function(){
    completed++
    completet.textContent = completed
    completebtn.disabled = true

   })


   deletebtn.addEventListener("click",function(){
    if(completebtn.disabled){
        completed--
        completet.textContent=completed
    }
    total--
    totalt.textContent=total
    li.remove()


   })

   li.appendChild(completebtn)
   li.appendChild(deletebtn)

   tasklist.appendChild(li)
   
   total++
   totalt.textContent=total

   taskinput.value =" "
})
  

