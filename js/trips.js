const token = localStorage.getItem("token");

let editId = null;

loadTrips();

async function loadTrips(){

    await loadDrivers();

    await loadVehicles();

    const response = await fetch(`${API_URL}/trips`,{

        headers:{
            Authorization:"Bearer " + token
        }

    });

    const trips = await response.json();

    displayTrips(trips);

}

function displayTrips(trips){

    const table = document.getElementById("tripTable");

    table.innerHTML = "";

    trips.forEach((trip,index)=>{

        table.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${trip.source}</td>

<td>${trip.destination}</td>

<td>${trip.driver.name}</td>

<td>${trip.vehicle.number}</td>

<td>${trip.status}</td>

<td>

<button onclick="editTrip('${trip._id}')">

Edit

</button>

<button onclick="deleteTrip('${trip._id}')">

Delete

</button>

</td>

</tr>

`;

    });

}

async function loadDrivers(){

    const response = await fetch(`${API_URL}/drivers`,{

        headers:{
            Authorization:"Bearer " + token
        }

    });

    const drivers = await response.json();

    const select = document.getElementById("driver");

    select.innerHTML = "";

    drivers.forEach(driver=>{

        if(driver.status==="Available"){

            select.innerHTML += `

<option value="${driver._id}">

${driver.name}

</option>

`;

        }

    });

}

async function loadVehicles(){

    const response = await fetch(`${API_URL}/vehicles`,{

        headers:{
            Authorization:"Bearer " + token
        }

    });

    const vehicles = await response.json();

    const select = document.getElementById("vehicle");

    select.innerHTML = "";

    vehicles.forEach(vehicle=>{

        if(vehicle.status==="Available"){

            select.innerHTML += `

<option value="${vehicle._id}">

${vehicle.number}

</option>

`;

        }

    });

}

function openForm(){

    editId = null;

    document.getElementById("tripForm").style.display="block";

}

function closeForm(){

    document.getElementById("tripForm").style.display="none";

}

async function saveTrip(){

    const trip={

        source:document.getElementById("source").value,

        destination:document.getElementById("destination").value,

        driver:document.getElementById("driver").value,

        vehicle:document.getElementById("vehicle").value,

        status:document.getElementById("status").value

    };

    const url = editId
        ? `${API_URL}/trips/${editId}`
        : `${API_URL}/trips`;

    const method = editId
        ? "PUT"
        : "POST";

    await fetch(url,{

        method,

        headers:{

            "Content-Type":"application/json",

            Authorization:"Bearer "+token

        },

        body:JSON.stringify(trip)

    });

    closeForm();

    loadTrips();

}

async function editTrip(id){

    const response = await fetch(`${API_URL}/trips/${id}`,{

        headers:{

            Authorization:"Bearer "+token

        }

    });

    const trip = await response.json();

    editId = id;

    document.getElementById("source").value = trip.source;

    document.getElementById("destination").value = trip.destination;

    document.getElementById("driver").value = trip.driver._id;

    document.getElementById("vehicle").value = trip.vehicle._id;

    document.getElementById("status").value = trip.status;

    openForm();

}

async function deleteTrip(id){

    if(!confirm("Delete Trip?")) return;

    await fetch(`${API_URL}/trips/${id}`,{

        method:"DELETE",

        headers:{

            Authorization:"Bearer "+token

        }

    });

    loadTrips();

}