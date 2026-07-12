const token = localStorage.getItem("token");

let editId = null;

// ==========================================
// Load Page
// ==========================================

window.onload = () => {

    loadFuelRecords();

    loadVehicles();

};

// ==========================================
// Load Fuel Records
// ==========================================

async function loadFuelRecords() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/fuel`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const fuelRecords = await response.json();

        displayFuelRecords(fuelRecords);

    }

    catch (error) {

        console.error(error);

        alert("Unable to load fuel records.");

    }

    finally {

        hideLoader();

    }

}

// ==========================================
// Display Fuel Records
// ==========================================

function displayFuelRecords(records) {

    const table = document.getElementById("fuelTable");

    table.innerHTML = "";

    records.forEach((record, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${record.vehicle?.number || "-"}</td>

            <td>${record.date}</td>

            <td>${record.station}</td>

            <td>${record.liters} L</td>

            <td class="cost">₹${record.cost}</td>

            <td>

                <div class="action-buttons">

                    <button
                    class="btn-edit"
                    onclick="editFuel('${record._id}')">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                    class="btn-delete"
                    onclick="deleteFuel('${record._id}')">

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

        const vehicleSelect = document.getElementById("vehicle");

        const filterSelect = document.getElementById("filter");

        vehicleSelect.innerHTML =
            `<option value="">Select Vehicle</option>`;

        filterSelect.innerHTML =
            `<option value="">All Vehicles</option>`;

        vehicles.forEach(vehicle => {

            vehicleSelect.innerHTML += `

            <option value="${vehicle._id}">

                ${vehicle.number}

            </option>

            `;

            filterSelect.innerHTML += `

            <option value="${vehicle._id}">

                ${vehicle.number}

            </option>

            `;

        });

    }

    catch(error){

        console.error(error);

    }

}

// ==========================================
// Save Fuel Record
// ==========================================

async function saveFuel() {

    const fuel = {

        vehicle: document.getElementById("vehicle").value,

        date: document.getElementById("date").value,

        station: document.getElementById("station").value,

        fuelType: document.getElementById("fuelType").value,

        liters: document.getElementById("liters").value,

        cost: document.getElementById("cost").value,

        odometer: document.getElementById("odometer").value,

        payment: document.getElementById("payment").value,

        notes: document.getElementById("notes").value

    };

    if (

        !fuel.vehicle ||

        !fuel.date ||

        !fuel.station ||

        !fuel.liters ||

        !fuel.cost

    ) {

        alert("Please fill all required fields.");

        return;

    }

    const url = editId

        ? `${API_URL}/fuel/${editId}`

        : `${API_URL}/fuel`;

    const method = editId ? "PUT" : "POST";

    showLoader();

    try {

        await fetch(url, {

            method,

            headers: {

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify(fuel)

        });

        closeModal();

        editId = null;

        loadFuelRecords();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Edit Fuel Record
// ==========================================

async function editFuel(id){

    showLoader();

    try{

        const response = await fetch(

            `${API_URL}/fuel/${id}`,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        const fuel = await response.json();

        editId = id;

        document.getElementById("vehicle").value = fuel.vehicle._id;

        document.getElementById("date").value = fuel.date;

        document.getElementById("station").value = fuel.station;

        document.getElementById("fuelType").value = fuel.fuelType;

        document.getElementById("liters").value = fuel.liters;

        document.getElementById("cost").value = fuel.cost;

        document.getElementById("odometer").value = fuel.odometer;

        document.getElementById("payment").value = fuel.payment;

        document.getElementById("notes").value = fuel.notes;

        document.getElementById("fuelFormTitle").innerHTML =

            "Edit Fuel Record";

        openModal("fuelModal");

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Delete Fuel Record
// ==========================================

async function deleteFuel(id){

    if(!confirm("Delete fuel record?"))

        return;

    showLoader();

    try{

        await fetch(

            `${API_URL}/fuel/${id}`,

            {

                method:"DELETE",

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        loadFuelRecords();

    }

    catch(error){

        console.error(error);

    }

    finally{

        hideLoader();

    }

}

// ==========================================
// Search Fuel Records
// ==========================================

async function searchFuel(){

    const search = document.getElementById("search").value;

    const vehicle = document.getElementById("filter").value;

    try{

        const response = await fetch(

            `${API_URL}/fuel?search=${search}&vehicle=${vehicle}`,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        const records = await response.json();

        displayFuelRecords(records);

    }

    catch(error){

        console.error(error);

    }

}