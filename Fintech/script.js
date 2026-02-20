let balance = 0;
let isLoggedIn = false;

function openModal() {
    document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("loginMessage");

    if(user === "admin" && pass === "1234") {
        isLoggedIn = true;
        msg.style.color = "green";
        msg.innerText = "Login Successful!";
        setTimeout(closeModal, 1000);
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid Credentials!";
    }
}

function showDashboard() {
    if(!isLoggedIn) {
        alert("Please login first!");
        return;
    }
    document.getElementById("dashboard").classList.remove("hidden");
}

function addMoney() {
    let amount = prompt("Enter amount to add:");
    if(amount && amount > 0) {
        balance += parseInt(amount);
        updateBalance("Added ₹" + amount);
    }
}

function sendMoney() {
    let amount = prompt("Enter amount to send:");
    if(amount && amount > 0 && amount <= balance) {
        balance -= parseInt(amount);
        updateBalance("Sent ₹" + amount);
    } else {
        alert("Invalid amount or insufficient balance!");
    }
}

function updateBalance(transactionText) {
    document.getElementById("balance").innerText = "₹ " + balance;
    let li = document.createElement("li");
    li.innerText = transactionText;
    document.getElementById("transactions").appendChild(li);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}