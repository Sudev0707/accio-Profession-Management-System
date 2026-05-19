let employees = [];
let nextId = 1;

const nameInput = document.getElementById('name');
const professionInput = document.getElementById('profession');
const ageInput = document.getElementById('age');
const addButton = document.getElementById('addUser');
const messageDiv = document.getElementById('message');
const employeeListDiv = document.getElementById('employeeList');

function showMessage(text, type) {

    messageDiv.innerText = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    // setTimeout(() => {
    //     messageDiv.style.display = 'none';
    // }, 3000);
}

function renderEmployees() {

    if (employees.length === 0) {
        employeeListDiv.innerHTML = '';
        return;
    }

    employeeListDiv.innerHTML = employees.map(emp => `
    
        <div class="employee-card">

            <div class="employee-info">
                <span>${emp.name}</span>
                <span>${emp.profession}</span>
                <span>${emp.age}</span>
            </div>

            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
                Delete
            </button>

        </div>

    `).join('');
}

function addEmployee() {

    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = ageInput.value.trim();

    // Blank field validation
    if (!name || !profession || !age) {

        showMessage(
            'Error :Please Make sure All the field before adding in an emplyee',
            'error'
        );

        return;
    }

    // Age validation
    if (isNaN(age) || age <= 0) {

        showMessage(
            'Error : Age must be greater than 0',
            'error'
        );

        return;
    }

    const newEmployee = {
        id: nextId++,
        name,
        profession,
        age
    };

    employees.push(newEmployee);

    renderEmployees();

    nameInput.value = '';
    professionInput.value = '';
    ageInput.value = '';

    showMessage(
        'Success : Message Added',
        'success'
    );
}

function deleteEmployee(id) {

    employees = employees.filter(emp => emp.id !== id);

    renderEmployees();

    showMessage(
        'Employee Deleted Successfully',
        'success'
    );
}

addButton.addEventListener('click', addEmployee);