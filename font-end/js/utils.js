// Show Alert Message

function showMessage(message) {
    alert(message);
}

// Check User Login

function checkLogin() {

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    }

    return token;
}

// Logout

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
}

// Get Logged-in User

function getUser() {

    return JSON.parse(localStorage.getItem("user"));

}

// Format Date

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-IN");

}

// Format Currency

function formatCurrency(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN");

}


// Clear Form

function clearForm(formId) {

    document.getElementById(formId).reset();

}

// Confirmation Dialog

function confirmDelete() {

    return confirm("Are you sure you want to delete this record?");

}