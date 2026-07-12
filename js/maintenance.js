const token = localStorage.getItem("token");

let editId = null;

loadMaintenance();

async function loadMaintenance(){

    await loadVehicles();

    const response = await fetch(`${API_URL}/maintenance`,{

        headers:{
            Authorization:"Bearer "+token
        }

    });

    const data = await response.json();

    displayMaintenance(data);

}

function displayMaintenance(records){

    const table = document.getElementById("maintenanceTable");

    table.innerHTML = "";

    records.forEach((record,index)=>{

        table.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${record.vehicle.number}</td>

<td>${record.serviceType}</td>

<td>₹${record.cost}</td>

<td>${record.date}</td>

<td>${record.status}</td>

<td>

<button
onclick="editMaintenance('${record._id}')">

Edit

</button>

<button
onclick="deleteMaintenance('${record._id}')">

Delete

</button>

</td>

</tr>

`;

    });

}

async function loadVehicles(){

    const response = await fetch(`${API_URL}/vehicles`,{

        headers:{
            Authorization:"Bearer "+token
        }

    });

    const vehicles = await response.json();

    const select = document.getElementById("vehicle");

    select.innerHTML="";

    vehicles.forEach(vehicle=>{

        select.innerHTML += `

<option value="${vehicle._id}">

${vehicle.number}

</option>

`;

    });

}

function openForm(){

    editId = null;

    document.getElementById("formTitle").innerHTML="Add Maintenance";

    document.getElementById("maintenanceForm").style.display="block";

}

function closeForm(){

    document.getElementById("maintenanceForm").style.display="none";

}

async function saveMaintenance(){

    const maintenance={

        vehicle:document.getElementById("vehicle").value,

        serviceType:document.getElementById("serviceType").value,

        cost:document.getElementById("cost").value,

        date:document.getElementById("date").value,

        status:document.getElementById("status").value

    };

    if(
        !maintenance.vehicle ||
        !maintenance.cost ||
        !maintenance.date
    ){

        alert("Please fill all required fields");

        return;

    }

    const url = editId
        ? `${API_URL}/maintenance/${editId}`
        : `${API_URL}/maintenance`;

    const method = editId
        ? "PUT"
        : "POST";

    await fetch(url,{

        method,

        headers:{

            "Content-Type":"application/json",

            Authorization:"Bearer "+token

        },

        body:JSON.stringify(maintenance)

    });

    closeForm();

    loadMaintenance();

}

async function editMaintenance(id){

    const response = await fetch(`${API_URL}/maintenance/${id}`,{

        headers:{

            Authorization:"Bearer "+token

        }

    });

    const record = await response.json();

    editId = id;

    document.getElementById("formTitle").innerHTML="Edit Maintenance";

    document.getElementById("vehicle").value = record.vehicle._id;

    document.getElementById("serviceType").value = record.serviceType;

    document.getElementById("cost").value = record.cost;

    document.getElementById("date").value = record.date;

    document.getElementById("status").value = record.status;

    openForm();

}

async function deleteMaintenance(id){

    if(!confirm("Delete this maintenance record?"))
        return;

    await fetch(`${API_URL}/maintenance/${id}`,{

        method:"DELETE",

        headers:{

            Authorization:"Bearer "+token

        }

    });

    loadMaintenance();

}