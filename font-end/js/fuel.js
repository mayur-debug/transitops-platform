const token = localStorage.getItem("token");

let editId = null;

loadFuel();

async function loadFuel(){

    await loadVehicles();

    const response = await fetch(`${API_URL}/fuel`,{

        headers:{

            Authorization:"Bearer "+token

        }

    });

    const records = await response.json();

    displayFuel(records);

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

function displayFuel(records){

    const table = document.getElementById("fuelTable");

    table.innerHTML="";

    let grandTotal = 0;

    records.forEach((record,index)=>{

        const fuelCost = record.liters * record.price;

        const total = fuelCost + record.otherExpense;

        grandTotal += total;

        table.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${record.vehicle.number}</td>

<td>${record.liters}</td>

<td>₹${record.price}</td>

<td>₹${fuelCost}</td>

<td>₹${record.otherExpense}</td>

<td>₹${total}</td>

<td>${record.date}</td>

<td>

<button onclick="editFuel('${record._id}')">

Edit

</button>

<button onclick="deleteFuel('${record._id}')">

Delete

</button>

</td>

</tr>

`;

    });

    document.getElementById("totalExpense").innerHTML = grandTotal;

}

function openForm(){

    editId = null;

    document.getElementById("formTitle").innerHTML = "Add Fuel Record";

    document.getElementById("fuelForm").style.display = "block";

}

function closeForm(){

    document.getElementById("fuelForm").style.display = "none";

}

async function saveFuel(){

    const fuel={

        vehicle:document.getElementById("vehicle").value,

        liters:Number(document.getElementById("liters").value),

        price:Number(document.getElementById("price").value),

        otherExpense:Number(document.getElementById("otherExpense").value),

        date:document.getElementById("date").value

    };

    if(
        !fuel.vehicle ||
        !fuel.liters ||
        !fuel.price ||
        !fuel.date
    ){

        alert("Please fill all required fields");

        return;

    }

    const url = editId
        ? `${API_URL}/fuel/${editId}`
        : `${API_URL}/fuel`;

    const method = editId
        ? "PUT"
        : "POST";

    await fetch(url,{

        method,

        headers:{

            "Content-Type":"application/json",

            Authorization:"Bearer "+token

        },

        body:JSON.stringify(fuel)

    });

    closeForm();

    loadFuel();

}

async function editFuel(id){

    const response = await fetch(`${API_URL}/fuel/${id}`,{

        headers:{

            Authorization:"Bearer "+token

        }

    });

    const fuel = await response.json();

    editId = id;

    document.getElementById("formTitle").innerHTML = "Edit Fuel Record";

    document.getElementById("vehicle").value = fuel.vehicle._id;

    document.getElementById("liters").value = fuel.liters;

    document.getElementById("price").value = fuel.price;

    document.getElementById("otherExpense").value = fuel.otherExpense;

    document.getElementById("date").value = fuel.date;

    openForm();

}

async function deleteFuel(id){

    if(!confirm("Delete this record?"))
        return;

    await fetch(`${API_URL}/fuel/${id}`,{

        method:"DELETE",

        headers:{

            Authorization:"Bearer "+token

        }

    });

    loadFuel();

}