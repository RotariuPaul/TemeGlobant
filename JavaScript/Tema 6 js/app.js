//1
/* document.getElementById("theme-btn").addEventListener("click",toggleTheme);

function toggleTheme(){
    document.body.classList.toggle("dark-mode");
}


//2
function removeTask(button){
   button.parentElement.remove(); 
}

//3

function toggleComplete(checkbox){
    checkbox.nextElementSibling.classList.toggle("completed");
}

//4

function updateCharCount(text){
    document.getElementById("char-count").innerText=text.value.length;
}

//5
function logPriority(p1,p2,p3){
    console.log({p1,p2,p3});
} 
//6

document.getElementById('todo-input').onfocus=function(){
    this.classList.add('highlight');
};

document.getElementById('todo-input').onblur=function(){
    this.classList.remove('highlight');
};

//7

document.getElementById('app-title').onmouseover=function(){
    this.style.color='blue';
}

document.getElementById('app-title').onmouseout=function(){
    this.style.color='';
}

//8

function renameTask(text){

    let newText=prompt("Enter a new text");

    if(newText !== null && newText.trim() !== ""){
        text.textContent = newText;
    }

}

//9

function handleFormSubmit(event){

    event.preventDefault();

    let input = document.getElementById('todo-input');

    if(input.value.trim() === ""){
        alert("Please enter a task!");
    }
}

//10

function initApp(){

    console.log('To-Do App Ready');

    let tasks=document.querySelectorAll('#todo-list li');

    document.getElementById('task-count').textContent=tasks.length;

}
*/

//11
document.getElementById('todo-form').addEventListener('submit',onSubmit);

function onSubmit(element){
    element.preventDefault();

    const list=document.createElement('li');
    list.className='todo-item';
    list['data-priority']=document.getElementById('priority');

    const checkbox=document.createElement('input');
    checkbox.type='checkbox';
    checkbox.className='todo-checkbox';

    const input=document.getElementById('todo-input');
    
    const span=document.createElement('span');
    span.className='todo-text';
    span.textContent=input.value;
    
    const button=document.createElement('button');
    button.type='button';
    button.className='delete-btn';
    button.textContent='Delete';

    list.appendChild(checkbox);
    list.appendChild(span);
    list.appendChild(button);

    checkbox.addEventListener('change', function() {
        list.classList.toggle('completed');
    });

    button.addEventListener('click', function() {
        list.remove();
    });

    document.getElementById('todo-list').appendChild(list);

    input.value = '';
    
    update();
    
}


//12


function update(){
    document.getElementById('task-count').textContent=document.getElementsByClassName('todo-item').length;
}

//13

document.getElementById('todo-list').addEventListener('click',function(event){
    if(event.target.classList.contains('delete-btn'))
        event.target.parentElement.remove();
   update();
})

//14

document.getElementById('todo-list').addEventListener('change',function(event){
    if(event.target.classList.contains('todo-checkbox'))
        event.target.nextElementSibling.classList.toggle('completed');
})

//15

document.getElementById('search-input').addEventListener("input",function(){

    let query=this.value.toLowerCase();
    let tasks=document.querySelectorAll('.todo-item');

    tasks.forEach(function(task){
        let text=task.textContent.toLocaleLowerCase();
        task.classList.toggle('hidden',!text.includes(query));
    });

})

//16

document.getElementById('clear-completed-btn').addEventListener('click',function(){

     let tasks = document.querySelectorAll(".todo-item");

     tasks.forEach(function(task){
        if(task.querySelector('.completed'))
            task.remove();
     });

     update();

});

//17

document.getElementById('todo-input').addEventListener('keydown',function(event){

    if (event.key === 'Escape'){
        this.value='';
        this.blur();
    }
});

//18

document.addEventListener('keydown',function(event){
    if(event.key==='/' && event.target.tagName!=='INPUT'){
        event.preventDefault();
        document.getElementById('todo-input').focus();
    }
});

//19

document.getElementById('todo-input').addEventListener('focus',function(){

    console.log("Tip: Press Enter to add a task quickly!");

},{once:true});

//20

function warnHighPriority(){
    if(this.value='high'){
        alert("High priority");
        this.removeEventListener('change',warnHighPriority);
    }
}

document.getElementById('priority-select').addEventListener('change', warnHighPriority);