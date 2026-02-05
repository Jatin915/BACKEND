// Step 1: Import fs
const fs = require('fs');

// Step 2: Import path and setup path
const path = require('path');
const TODO_FILE = path.join(__dirname, "todos.json");

// Step 3: Read Todos from File
const readTODO = () => {
    const data = fs.readFileSync(TODO_FILE, 'utf-8');
    return JSON.parse(data);
}

// const data = readTODO();

// Step 4: Write Todos to File
const writeTODO = (todo) => {
    fs.writeFileSync(TODO_FILE,JSON.stringify(todo, null, 2));
}

// Step 5: Add a Todo
const addTODO = (tasks) => {
    const todos = readTODO();

    const newTODO = {
        id : Date.now(),
        task : task,
        done : false
    };

    todos.push(newTODO);
    writeTODO(todos);
    console.log("✅ Todo added:", tasks);
}

function listTODO() {
    const todos = readTODO();

    if(todos.length === 0) {
        console.log("📭 No todos found!");
        return;
    }

    todos.foreach((todo, index) => {
        const status = todo.done ?"✅" :"❌";
        console.log(`${index + 1}.${status}${todo.task}`);
    });
}

// Step 7: Mark Todo as Done
function markDone(id) {
    const todos = readTODO();

    const todo = todos.find(t => t.id === id);

    if (!todo) {
        console.log("❌ Todo not found");
        return;
    }

    todo.done = true;
    writeTODO(todos);
    console.log("🎉 Todo marked as done!");
}

// Step 8: Delete a Todo
function delTODO(id) {
    const todos = readTODO();
    const filteredTodos = todos.filter(t => t.id !== id);

    if (todos.length === filteredTodos.length) {
        console.log("❌ Todo not found");
        return;
    }

    writeTODO(filteredTodos);
    console.log("🗑️ Todo deleted!");
}


