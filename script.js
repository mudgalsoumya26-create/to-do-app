
var allElems=document.querySelectorAll(".elem")
 var ind= document.querySelectorAll('.ind')
 var back= document.querySelectorAll('.back')
  allElems.forEach(function (elem) {
        elem.addEventListener('click', function () {
           ind[elem.id].style.display = 'block';
        })
    })

   back.forEach(function (elem) {
        elem.addEventListener('click', function () {
            ind[elem.id].style.display = 'none';
        })
    })
function todo(){var currentTask=[]
if (localStorage.getItem('currentTask')) {
    currentTask=JSON.parse(localStorage.getItem('currentTask'))
} else {
    console.log('task list is empty')
}

function  renderTask()
{var allTask=document.querySelector('.alltask')
var sum=""
currentTask.forEach((element,idx) => {
    sum = sum + ` <div class="task">
                <h4>${element.task} <span class="${element.important}">imp</span>
                </h4>
                <div  class="comp">
                    
                    <button id=${idx}>Mark as Completed</button>
                </div>
            </div>`
            
            });  
            allTask.innerHTML=sum
        localStorage.setItem('currentTask',JSON.stringify(currentTask))
  document.querySelectorAll('.task .comp button').forEach(btn => {
    btn.addEventListener("click",function(){
       currentTask.splice(btn.id,1)
       renderTask()
    })
});
        }
          renderTask()
          var taskInput=document.querySelector('.addtask .form input')
var details=document.querySelector('.addtask .form .details')
let form =document.querySelector('.addtask .form')
var checked=document.querySelector('.addtask .form .checkbox')
form.addEventListener('submit',function(dets){
dets.preventDefault();

currentTask.push({task:taskInput.value,
    taskDetails:details.value,
    important:checked.checked})
    renderTask();
taskInput.value="";
details.value="";
checked.checked=false;
})
} todo()
   







          
          
