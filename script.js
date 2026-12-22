 let todos = JSON.parse(localStorage.getItem('todos')) || [];
 const todoInput = document.getElementById('todoInput');
 const addtodoButton = document.getElementById('AddTodoButton');
 const todolist = document.getElementById('TodoList')

function addTodo() {
    let todoText = todoInput.value.trim();
    if (todoText) {
        todos.push({ 
            text: todoText});
        todoInput.value = '';
        addlocalstorage();
    }
    rendertodos();
}
function rendertodos() {
    todolist.innerHTML = '';
    todos.forEach((task, index) => {
        const list = document.createElement('li');
        list.style.paddingLeft = '10px';
        list.style.paddingBottom = '10px';
        list.style.paddingTop = '10px';
list.innerHTML = `${task.text}<button onclick="deletetask(${index})" style="background-color: #828137; color: white; border: 2px solid #828137; border-radius: 5px; padding : 5px 10px; cursor: pointer; margin-left: 20px;">Delete</button>`;
 todolist.appendChild(list);})
}
 function deletetask(index){
    todos.splice(index,1);
    addlocalstorage();
rendertodos();
}
function addlocalstorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}
addtodoButton.addEventListener('click', addTodo);
todoInput.addEventListener('keydown',(event) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});

rendertodos();
   