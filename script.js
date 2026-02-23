//Page Setup 
document.body.style.fontFamily = '"Poppins", sans-serif';
document.body.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
document.body.style.minHeight = '100vh';
document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.alignItems = 'center';
document.body.style.padding = '60px 20px';
document.body.style.color = '#fff';

//Title 
const title = document.createElement('h1');
title.textContent = '🌟 Advanced Todo List';
title.style.fontSize = '3rem';
title.style.marginBottom = '10px';
title.style.textShadow = '0 4px 15px rgba(0,0,0,0.3)';
document.body.appendChild(title);

const subtitle = document.createElement('p');
subtitle.textContent = 'Add todos, edit, complete, and delete with style!';
subtitle.style.marginBottom = '40px';
subtitle.style.fontSize = '1.1rem';
subtitle.style.color = 'rgba(255,255,255,0.85)';
document.body.appendChild(subtitle);

//Input Section 
const inputContainer = document.createElement('div');
inputContainer.style.display = 'flex';
inputContainer.style.alignItems = 'center';
inputContainer.style.marginBottom = '30px';
document.body.appendChild(inputContainer);

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Write a todo and press Add or Enter';
input.style.width = '320px';
input.style.padding = '14px 18px';
input.style.borderRadius = '12px';
input.style.border = 'none';
input.style.outline = 'none';
input.style.fontSize = '1rem';
input.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
inputContainer.appendChild(input);

const addBtn = document.createElement('button');
addBtn.textContent = 'Add';
addBtn.style.marginLeft = '12px';
addBtn.style.padding = '14px 24px';
addBtn.style.border = 'none';
addBtn.style.borderRadius = '12px';
addBtn.style.cursor = 'pointer';
addBtn.style.fontSize = '1rem';
addBtn.style.background = 'linear-gradient(90deg, #ff6b81, #ff4b5c)';
addBtn.style.color = '#fff';
addBtn.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
inputContainer.appendChild(addBtn);

//Todo List 
const list = document.createElement('ul');
list.style.listStyle = 'none';
list.style.padding = '20px';
list.style.width = '400px';
list.style.maxWidth = '90vw';
list.style.background = 'rgba(255,255,255,0.1)';
list.style.borderRadius = '20px';
list.style.backdropFilter = 'blur(20px)';
list.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
document.body.appendChild(list);

//Create Todo 
function createTodoNode(todoText) {
    const li = document.createElement('li');
    li.style.display = 'flex';
    li.style.alignItems = 'center';
    li.style.justifyContent = 'space-between';
    li.style.padding = '14px 16px';
    li.style.marginBottom = '12px';
    li.style.background = 'rgba(255,255,255,0.05)';
    li.style.borderRadius = '14px';
    li.style.backdropFilter = 'blur(10px)';
    li.style.boxShadow = '0 8px 25px rgba(0,0,0,0.25)';
    li.style.transition = '0.3s';

    const leftSection = document.createElement('div');
    leftSection.style.display = 'flex';
    leftSection.style.alignItems = 'center';
    leftSection.style.flex = '1';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.style.transform = 'scale(1.3)';
    checkbox.style.marginRight = '12px';

    const textSpan = document.createElement('span');
    textSpan.textContent = todoText;
    textSpan.style.flex = '1';

    checkbox.addEventListener('change', () => {
        textSpan.style.textDecoration = checkbox.checked ? 'line-through' : '';
        textSpan.style.opacity = checkbox.checked ? '0.6' : '1';
    });

    leftSection.appendChild(checkbox);
    leftSection.appendChild(textSpan);

// Buttons Section 
    const buttonSection = document.createElement('div');

// Edit Button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.style.marginRight = '8px';
    editBtn.style.padding = '6px 12px';
    editBtn.style.border = 'none';
    editBtn.style.borderRadius = '8px';
    editBtn.style.cursor = 'pointer';
    editBtn.style.background = '#4facfe';
    editBtn.style.color = '#fff';

    editBtn.addEventListener('click', () => {
        const newText = prompt('Edit todo:', textSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
            textSpan.textContent = newText.trim();
        }
    });

// Delete Button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.style.padding = '6px 12px';
    delBtn.style.border = 'none';
    delBtn.style.borderRadius = '8px';
    delBtn.style.cursor = 'pointer';
    delBtn.style.background = '#ff4b5c';
    delBtn.style.color = '#fff';

    delBtn.addEventListener('click', () => {
        if (confirm("Are you sure to delete it?")) {
            list.removeChild(li);
        }
    });

    buttonSection.appendChild(editBtn);
    buttonSection.appendChild(delBtn);

    li.appendChild(leftSection);
    li.appendChild(buttonSection);

    return li;
}

// Add Todo 
function addTodo() {
    const text = input.value.trim();
    if (!text) return;
    const todoNode = createTodoNode(text);
    list.appendChild(todoNode);
    input.value = '';
}

addBtn.addEventListener('click', addTodo);

input.addEventListener('keydown', e => {
    if (e.key === 'Enter') addTodo();
});