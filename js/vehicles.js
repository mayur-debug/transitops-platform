const token = localStorage.getItem("token");

let editId = null;

loadVehicles();

async function loadVehicles() {

    try {

        const response = await fetch(`${API_URL}/vehicles`, {

            headers: {

                Authorization: "Bearer " + token

            }

        });

        const vehicles = await response.json();

        displayVehicles(vehicles);

    }

    catch (error) {

        console.log(error);

    }

}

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

<td>${vehicle.status}</td>

<td>

<button onclick="editVehicle('${vehicle._id}')">

Edit

</button>

<button onclick="deleteVehicle('${vehicle._id}')">

Delete

</button>

</td>

</tr>

`;

    });

}

function openAddForm() {

    editId = null;

    document.getElementById("formTitle").innerHTML = "Add Vehicle";

    document.getElementById("formContainer").style.display = "block";

}

function closeForm() {

    document.getElementById("formContainer").style.display = "none";

}

async function saveVehicle() {

    const vehicle = {

        number: document.getElementById("number").value,

        type: document.getElementById("type").value,

        capacity: document.getElementById("capacity").value,

        status: document.getElementById("status").value

    };

    if (!vehicle.number || !vehicle.type) {

        alert("Please fill all required fields");

        return;

    }

    const url = editId
        ? `${API_URL}/vehicles/${editId}`
        : `${API_URL}/vehicles`;

    const method = editId ? "PUT" : "POST";

    await fetch(url, {

        method,

        headers: {

            "Content-Type": "application/json",

            Authorization: "Bearer " + token

        },

        body: JSON.stringify(vehicle)

    });

    closeForm();

    loadVehicles();

}

async function editVehicle(id) {

    const response = await fetch(`${API_URL}/vehicles/${id}`, {

        headers: {

            Authorization: "Bearer " + token

        }

    });

    const vehicle = await response.json();

    editId = id;

    document.getElementById("formTitle").innerHTML = "Edit Vehicle";

    document.getElementById("number").value = vehicle.number;

    document.getElementById("type").value = vehicle.type;

    document.getElementById("capacity").value = vehicle.capacity;

    document.getElementById("status").value = vehicle.status;

    document.getElementById("formContainer").style.display = "block";

}

async function deleteVehicle(id) {

    if (!confirm("Delete Vehicle?"))

        return;

    await fetch(`${API_URL}/vehicles/${id}`, {

        method: "DELETE",

        headers: {

            Authorization: "Bearer " + token

        }

    });

    loadVehicles();

}

async function searchVehicle() {

    const search = document.getElementById("search").value;

    const filter = document.getElementById("filter").value;

    const response = await fetch(

        `${API_URL}/vehicles?search=${search}&status=${filter}`,

        {

            headers: {

                Authorization: "Bearer " + token

            }

        }

    );

    const vehicles = await response.json();

    displayVehicles(vehicles);

}