const token = localStorage.getItem("token");

let editId = null;

// ==========================================
// Load Page
// ==========================================

window.onload = () => {

    loadMaintenances();

    loadVehicles();

};

// ==========================================
// Load Maintenance Records
// ==========================================

async function loadMaintenances() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/maintenance`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const maintenances = await response.json();

        displayMaintenances(maintenances);

    }

    catch (error) {

        console.error(error);

        alert("Unable to load maintenance records.");

    }

    finally {

        hideLoader();

    }

}

// ==========================================
// Display Maintenance
// ==========================================

function displayMaintenances(data) {

    const table = document.getElementById("maintenanceTable");

    table.innerHTML = "";

    data.forEach((item, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${item.vehicle?.number || "-"}</td>

            <td>${item.service}</td>

            <td>${item.date}</td>

            <td>₹${item.cost}</td>

            <td>

                <span class="status ${item.status.toLowerCase().replace(" ","")}">

                    ${item.status}

                </span>

            </td>

            <td>

                <div class="action-buttons">

                    <button
                    class="btn-edit"
                    onclick="editMaintenance('${item._id}')">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                    class="btn-delete"
                    onclick="deleteMaintenance('${item._id}')">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Load Vehicles
// ==========================================

async function loadVehicles() {

    try {

        const response = await fetch(`${API_URL}/vehicles`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const vehicles = await response.json();

        const select = document.getElementById("vehicle");

        select.innerHTML = `<option value="">Select Vehicle</option>`;

        vehicles.forEach(vehicle => {

            select.innerHTML += `

            <option value="${vehicle._id}">

                ${vehicle.number}

            </option>

            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// Save Maintenance
// ==========================================

async function saveMaintenance() {

    const maintenance = {

        vehicle: document.getElementById("vehicle").value,

        service: document.getElementById("service").value,

        date: document.getElementById("date").value,

        cost: document.getElementById("cost").value,

        status: document.getElementById("status").value,

        mechanic: document.getElementById("mechanic").value,

        description: document.getElementById("description").value

    };

    if (

        !maintenance.vehicle ||

        !maintenance.service ||

        !maintenance.date

    ) {

        alert("Please fill all required fields.");

        return;

    }

    const url = editId

        ? `${API_URL}/maintenance/${editId}`

        : `${API_URL}/maintenance`;

    const method = editId ? "PUT" : "POST";

    showLoader();

    try {

        await fetch(url, {

            method,

            headers: {

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify(maintenance)

        });

        closeModal();

        editId = null;

        loadMaintenances();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Edit Maintenance
// ==========================================

async function editMaintenance(id){

    showLoader();

    try{

        const response = await fetch(

            `${API_URL}/maintenance/${id}`,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        const item = await response.json();

        editId = id;

        document.getElementById("vehicle").value = item.vehicle._id;

        document.getElementById("service").value = item.service;

        document.getElementById("date").value = item.date;

        document.getElementById("cost").value = item.cost;

        document.getElementById("status").value = item.status;

        document.getElementById("mechanic").value = item.mechanic;

        document.getElementById("description").value = item.description;

        document.getElementById("maintenanceFormTitle").innerHTML =

            "Edit Maintenance";

        openModal("maintenanceModal");

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Delete Maintenance
// ==========================================

async function deleteMaintenance(id){

    if(!confirm("Delete maintenance record?"))

        return;

    showLoader();

    try{

        await fetch(

            `${API_URL}/maintenance/${id}`,

            {

                method:"DELETE",

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        loadMaintenances();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Search Maintenance
// ==========================================

async function searchMaintenance(){

    const search = document.getElementById("search").value;

    const filter = document.getElementById("filter").value;

    try{

        const response = await fetch(

            `${API_URL}/maintenance?search=${search}&status=${filter}`,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        const data = await response.json();

        displayMaintenances(data);

    }

    catch(error){

        console.error(error);

    }

}