const token = localStorage.getItem("token");

// ==========================================
// Load User Settings
// ==========================================

window.onload = () => {

    loadProfile();

};

async function loadProfile() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/users/profile`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const user = await response.json();

        document.getElementById("name").value = user.name || "";

        document.getElementById("email").value = user.email || "";

        document.getElementById("phone").value = user.phone || "";

        document.getElementById("role").value = user.role || "";

        document.getElementById("language").value = user.language || "English";

        document.getElementById("theme").value = user.theme || "Light";

        document.getElementById("notifications").value = user.notifications || "Enabled";

    }

    catch(error){

        console.error(error);

        alert("Unable to load profile.");

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Save Settings
// ==========================================

async function saveSettings(){

    const settings = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        language: document.getElementById("language").value,

        theme: document.getElementById("theme").value,

        notifications: document.getElementById("notifications").value

    };

    showLoader();

    try{

        await fetch(`${API_URL}/users/profile`,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify(settings)

        });

        alert("Settings saved successfully.");

    }

    catch(error){

        console.error(error);

        alert("Failed to save settings.");

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Change Password
// ==========================================

async function changePassword(){

    const currentPassword = document.getElementById("currentPassword").value;

    const newPassword = document.getElementById("newPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    if(newPassword !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    showLoader();

    try{

        await fetch(`${API_URL}/users/change-password`,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify({

                currentPassword,

                newPassword

            })

        });

        alert("Password changed successfully.");

    }

    catch(error){

        console.error(error);

        alert("Failed to change password.");

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Logout
// ==========================================

function logout(){

    if(confirm("Are you sure you want to logout?")){

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        window.location.href = "login.html";

    }

}