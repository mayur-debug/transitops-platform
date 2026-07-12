const token = localStorage.getItem("token");

let editId = null;

// ==========================================
// Load Page
// ==========================================

window.onload = () => {

    loadTrips();

    loadDrivers();

    loadVehicles();

};

// ==========================================
// Load Trips
// ==========================================

async function loadTrips() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/trips`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const trips = await response.json();

        displayTrips(trips);

    } catch (error) {

        console.error(error);

        alert("Unable to load trips.");

    } finally {

        hideLoader();

    }

}

// ==========================================
// Display Trips
// ==========================================

function displayTrips(trips) {

    const table = document.getElementById("tripTable");

    table.innerHTML = "";

    trips.forEach((trip, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${trip.driver?.name || "-"}</td>

            <td>${trip.vehicle?.number || "-"}</td>

            <td>${trip.source} → ${trip.destination}</td>

            <td>${trip.startDate}</td>

            <td>

                <span class="status ${trip.status.toLowerCase()}">

                    ${trip.status}

                </span>

            </td>

            <td>

                <div class="action-buttons">

                    <button
                        class="btn-edit"
                        onclick="editTrip('${trip._id}')">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                        class="btn-delete"
                        onclick="deleteTrip('${trip._id}')">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Load Drivers
// ==========================================

async function loadDrivers() {

    const response = await fetch(`${API_URL}/drivers`, {

        headers: {

            Authorization: `Bearer ${token}`

        }

    });

    const drivers = await response.json();

    const select = document.getElementById("driver");

    select.innerHTML = `<option value="">Select Driver</option>`;

    drivers.forEach(driver => {

        select.innerHTML += `

        <option value="${driver._id}">

            ${driver.name}

        </option>

        `;

    });

}

// ==========================================
// Load Vehicles
// ==========================================

async function loadVehicles() {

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

// ==========================================
// Save Trip
// ==========================================

async function saveTrip() {

    const trip = {

        driver: document.getElementById("driver").value,

        vehicle: document.getElementById("vehicle").value,

        source: document.getElementById("source").value,

        destination: document.getElementById("destination").value,

        startDate: document.getElementById("startDate").value,

        endDate: document.getElementById("endDate").value,

        distance: document.getElementById("distance").value,

        status: document.getElementById("status").value,

        description: document.getElementById("description").value

    };

    if (!trip.driver || !trip.vehicle || !trip.source || !trip.destination) {

        alert("Please fill all required fields.");

        return;

    }

    const url = editId

        ? `${API_URL}/trips/${editId}`

        : `${API_URL}/trips`;

    const method = editId ? "PUT" : "POST";

    showLoader();

    try {

        await fetch(url, {

            method,

            headers: {

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify(trip)

        });

        closeModal();

        editId = null;

        loadTrips();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Edit Trip
// ==========================================

async function editTrip(id){

    showLoader();

    try{

        const response=await fetch(`${API_URL}/trips/${id}`,{

            headers:{

                Authorization:`Bearer ${token}`

            }

        });

        const trip=await response.json();

        editId=id;

        document.getElementById("driver").value=trip.driver._id;

        document.getElementById("vehicle").value=trip.vehicle._id;

        document.getElementById("source").value=trip.source;

        document.getElementById("destination").value=trip.destination;

        document.getElementById("startDate").value=trip.startDate;

        document.getElementById("endDate").value=trip.endDate;

        document.getElementById("distance").value=trip.distance;

        document.getElementById("status").value=trip.status;

        document.getElementById("description").value=trip.description;

        document.getElementById("tripFormTitle").innerHTML="Edit Trip";

        openModal("tripModal");

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Delete Trip
// ==========================================

async function deleteTrip(id){

    if(!confirm("Delete this trip?"))

        return;

    showLoader();

    try{

        await fetch(`${API_URL}/trips/${id}`,{

            method:"DELETE",

            headers:{

                Authorization:`Bearer ${token}`

            }

        });

        loadTrips();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Search Trip
// ==========================================

async function searchTrip(){

    const search=document.getElementById("search").value;

    const filter=document.getElementById("filter").value;

    const response=await fetch(

        `${API_URL}/trips?search=${search}&status=${filter}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    const trips=await response.json();

    displayTrips(trips);

}