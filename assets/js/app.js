const cl = console.log;
// Select HTML Elements
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItemControl');
const todosContainer = document.getElementById('todosContainer');
const iscompletedControl = document.getElementById('iscompletedControl');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');
const addTaskTitle = document.getElementById('addTaskTitle');
let todosArr = [];
if (localStorage.getItem('todosArr')) {
    todosArr = JSON.parse(localStorage.getItem('todosArr'));
} else {
    todosArr = [
        { todoItem: 'Js', todoId: '123',  },
        { todoItem: 'Ts', todoId: '124'}
    ];
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
}
// Create List
function createList(arr) {
    let result = '';
    arr.forEach(ele => {
        result += `
            <li class="list-group-item d-flex justify-content-between" id="${ele.todoId}">
                <strong>${ele.todoItem}</strong>
                <div>
                    <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)">Remove</button>
                </div>
            </li>
        `;
    });
    todosContainer.innerHTML = result;
}
createList(todosArr);
