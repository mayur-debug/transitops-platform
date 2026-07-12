const token = localStorage.getItem("token");

let editId = null;

// Load vehicles when page opens
window.onload = () => {
    loadVehicles();
};

// ===============================
// Load Vehicles
// ===============================

async function loadVehicles() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/vehicles`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        const vehicles = await response.json();

        displayVehicles(vehicles);

    } catch (error) {

        console.error(error);

        alert("Unable to load vehicles.");

    } finally {

        hideLoader();

    }

}

// ===============================
// Display Vehicles
// ===============================

function displayVehicles(vehicles) {

    const table = document.getElementById("vehicleTable");

    table.innerHTML = "";

    vehicles.forEach((vehicle, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${vehicle.number}</td>

            <td>${vehicle.type}</td>

            <td>${vehicle.capacity}</td>

            <td>

                <span class="status ${vehicle.status.toLowerCase()}">

                    ${vehicle.status}

                </span>

            </td>

            <td>

                <div class="action-buttons">

                    <button class="btn-edit"
                        onclick="editVehicle('${vehicle._id}')">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button class="btn-delete"
                        onclick="deleteVehicle('${vehicle._id}')">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Save Vehicle
// ===============================

async function saveVehicle() {

    const vehicle = {

        number: document.getElementById("number").value,

        type: document.getElementById("type").value,

        capacity: document.getElementById("capacity").value,

        status: document.getElementById("status").value

    };

    if (!vehicle.number || !vehicle.type) {

        alert("Please fill all required fields.");

        return;

    }

    const url = editId
        ? `${API_URL}/vehicles/${editId}`
        : `${API_URL}/vehicles`;

    const method = editId ? "PUT" : "POST";

    showLoader();

    try {

        await fetch(url, {

            method,

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(vehicle)

        });

        closeModal();

        editId = null;

        loadVehicles();

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ===============================
// Edit Vehicle
// ===============================

async function editVehicle(id) {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/vehicles/${id}`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const vehicle = await response.json();

        editId = id;

        document.getElementById("number").value = vehicle.number;

        document.getElementById("type").value = vehicle.type;

        document.getElementById("capacity").value = vehicle.capacity;

        document.getElementById("status").value = vehicle.status;

        openModal("vehicleModal");

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ===============================
// Delete Vehicle
// ===============================

async function deleteVehicle(id) {

    if (!confirm("Delete this vehicle?")) return;

    showLoader();

    try {

        await fetch(`${API_URL}/vehicles/${id}`, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        loadVehicles();

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ===============================
// Search Vehicle
// ===============================

async function searchVehicle() {

    const search = document.getElementById("search").value;

    const response = await fetch(

        `${API_URL}/vehicles?search=${search}`,

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    const vehicles = await response.json();

    displayVehicles(vehicles);

}