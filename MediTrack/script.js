
// ==================================
// 1. LOAD SAVED DATA
// ==================================

let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let healthRecords = JSON.parse(localStorage.getItem("healthRecords")) || [];


// ==================================
// 2. ADD MEDICINE
// ==================================

function addMedicine() {

    let name = document.getElementById("medicineName").value;
    let time = document.getElementById("medicineTime").value;

    if (name === "" || time === "") {
        alert("Please enter medicine name and time!");
        return;
    }

    medicines.push({
        name: name,
        time: time
    });

    localStorage.setItem("medicines", JSON.stringify(medicines));

    displayMedicines();

    document.getElementById("medicineName").value = "";
    document.getElementById("medicineTime").value = "";
}


// ==================================
// 3. DISPLAY MEDICINES
// ==================================

function displayMedicines() {

    let list = document.getElementById("medicineList");

    if (list) {
        list.innerHTML = "";

        medicines.forEach(function(medicine, index) {

            let li = document.createElement("li");
            li.textContent = medicine.name + " - " + medicine.time;

            let btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.className = "delete-btn";

            btn.onclick = function() {
                medicines.splice(index, 1);

                localStorage.setItem("medicines", JSON.stringify(medicines));

                displayMedicines();
            };

            li.appendChild(btn);
            list.appendChild(li);
        });
    }

    let total = document.getElementById("totalMedicines");

    if (total) {
        total.textContent = medicines.length;
    }
}


// ==================================
// 4. ADD APPOINTMENT
// ==================================

function addAppointment() {

    let name = document.getElementById("appointmentName").value;
    let date = document.getElementById("appointmentDate").value;

    if (name === "" || date === "") {
        alert("Please enter appointment details and date!");
        return;
    }

    appointments.push({
        name: name,
        date: date
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();

    document.getElementById("appointmentName").value = "";
    document.getElementById("appointmentDate").value = "";
}


// ==================================
// 5. DISPLAY APPOINTMENTS
// ==================================

function displayAppointments() {

    let list = document.getElementById("appointmentList");

    if (list) {
        list.innerHTML = "";

        appointments.forEach(function(appointment, index) {

            let li = document.createElement("li");
            li.textContent = appointment.name + " - " + appointment.date;

            let btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.className = "delete-btn";

            btn.onclick = function() {
                appointments.splice(index, 1);

                localStorage.setItem("appointments", JSON.stringify(appointments));

                displayAppointments();
            };

            li.appendChild(btn);
            list.appendChild(li);
        });
    }

    let total = document.getElementById("totalAppointments");

    if (total) {
        total.textContent = appointments.length;
    }
}


// ==================================
// 6. ADD HEALTH RECORD
// ==================================

function addHealthRecord() {

    let name = document.getElementById("recordName").value;
    let date = document.getElementById("recordDate").value;
    let details = document.getElementById("recordDetails").value;

    if (name === "" || date === "" || details === "") {
        alert("Please fill all health record details!");
        return;
    }

    healthRecords.push({
        name: name,
        date: date,
        details: details
    });

    localStorage.setItem("healthRecords", JSON.stringify(healthRecords));

    displayHealthRecords();

    document.getElementById("recordName").value = "";
    document.getElementById("recordDate").value = "";
    document.getElementById("recordDetails").value = "";
}


// ==================================
// 7. DISPLAY HEALTH RECORDS
// ==================================

function displayHealthRecords() {

    let list = document.getElementById("recordList");

    if (list) {
        list.innerHTML = "";

        healthRecords.forEach(function(record, index) {

            let li = document.createElement("li");

            li.textContent =
                record.name + " - " + record.date + " - " + record.details;

            let btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.className = "delete-btn";

            btn.onclick = function() {

                healthRecords.splice(index, 1);

                localStorage.setItem("healthRecords", JSON.stringify(healthRecords));

                displayHealthRecords();
            };

            li.appendChild(btn);
            list.appendChild(li);
        });
    }

    let total = document.getElementById("totalRecords");

    if (total) {
        total.textContent = healthRecords.length;
    }
}


// ==================================
// 8. USER REGISTRATION
// ==================================

function registerUser() {

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let message = document.getElementById("regMessage");

    if (name === "" || email === "" || password === "") {
        message.textContent = "Please fill all fields!";
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    message.textContent = "Registration successful!";
}


// ==================================
// 9. USER LOGIN
// ==================================

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (username === "" || password === "") {
        message.textContent = "Please enter all details!";
        return;
    }

    if (savedUser === null) {
        message.textContent = "Please register first!";
        return;
    }

    if (username === savedUser.email && password === savedUser.password) {

        message.textContent = "Login successful!";

        localStorage.setItem("loggedInUser", savedUser.email);

        window.location.href = "index.html";

    } else {
        message.textContent = "Invalid email or password!";
    }
}


// ==================================
// 10. USER LOGOUT
// ==================================

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
}


// ==================================
// 11. UPDATE DASHBOARD
// ==================================

function updateDashboard() {

    let user = JSON.parse(localStorage.getItem("user"));

    let welcome = document.getElementById("welcomeUser");

    if (user && welcome) {
        welcome.textContent = "Welcome, " + user.name + "!";
    }

    let dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent =
            "Today: " + new Date().toLocaleDateString();
    }

    let medicineCount = document.getElementById("totalMedicines");

    if (medicineCount) {
        medicineCount.textContent = medicines.length;
    }

    let appointmentCount = document.getElementById("totalAppointments");

    if (appointmentCount) {
        appointmentCount.textContent = appointments.length;
    }

    let recordCount = document.getElementById("totalRecords");

    if (recordCount) {
        recordCount.textContent = healthRecords.length;
    }
}


// ==================================
// 12. LOAD ALL SAVED DATA
// ==================================

displayMedicines();
displayAppointments();
displayHealthRecords();
updateDashboard();
