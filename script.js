function signup() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
    var cpass = document.getElementById("cpassword").value;
    var role = document.getElementById("role").value;
    var phone = document.getElementById("phone").value;

    if (name == "" || email == "" || pass == "" || cpass == "" || phone == "") {
        alert("Please fill all fields");
        return;
    }

    if (pass != cpass) {
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("hrEmail", email);
    localStorage.setItem("hrPassword", pass);
    localStorage.setItem("hrRole", role);

    alert("Registration successful");
    window.location.href = "login.html";
}

function login() {
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;

    var sEmail = localStorage.getItem("hrEmail");
    var sPass = localStorage.getItem("hrPassword");

    if (email == sEmail && pass == sPass) {
        localStorage.setItem("loggedIn", "yes");
        alert("Login successful");
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials");
    }
}

function addEmployee() {
    var name = document.getElementById("empName").value;
    var dept = document.getElementById("empDept").value;
    var role = document.getElementById("empRole").value;
    var phone = document.getElementById("empPhone").value;

    var employees = JSON.parse(localStorage.getItem("employees")) || [];

    employees.push({
        name: name,
        dept: dept,
        role: role,
        phone: phone
    });

    localStorage.setItem("employees", JSON.stringify(employees));
    alert("Employee Added");
    location.reload();
}

function loadEmployees() {
    var employees = JSON.parse(localStorage.getItem("employees")) || [];
    var list = document.getElementById("empList");

    employees.forEach(function(e, index) {
        var row = document.createElement("tr");
        row.innerHTML =
            "<td>" + e.name + "</td>" +
            "<td>" + e.dept + "</td>" +
            "<td>" + e.role + "</td>" +
            "<td>" + e.phone + "</td>";
        list.appendChild(row);
    });
}

function markAttendance(name, status) {
    var att = JSON.parse(localStorage.getItem("attendance")) || [];
    att.push({ name: name, status: status });
    localStorage.setItem("attendance", JSON.stringify(att));
    alert("Attendance Marked");
}

function calculateSalary() {
    var basic = document.getElementById("basic").value;
    var allow = document.getElementById("allow").value;
    var deduct = document.getElementById("deduct").value;

    var total = Number(basic) + Number(allow) - Number(deduct);
    document.getElementById("net").value = total;
}
