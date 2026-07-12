const token = localStorage.getItem("token");

let editId = null;

loadDrivers();

async function loadDrivers(){

    try{

        const response = await fetch(`${API_URL}/drivers`,{

            headers:{
                Authorization:"Bearer " + token
            }

        });

        const drivers = await response.json();

        displayDrivers(drivers);

    }

    catch(error){

        console.log(error);

    }

}

function displayDrivers(drivers){

    const table = document.getElementById("driverTable");

    table.innerHTML = "";

    drivers.forEach((driver,index)=>{

        table.innerHTML += `

<tr>

<td>${index+1}</td>

<td>${driver.name}</td>

<td>${driver.license}</td>

<td>${driver.phone}</td>

<td>${driver.status}</td>

<td>

<button onclick="editDriver('${driver._id}')">

Edit

</button>

<button onclick="deleteDriver('${driver._id}')">

Delete

</button>

</td>

</tr>

`;

    });

}

function openForm(){

    editId = null;

    document.getElementById("title").innerHTML = "Add Driver";

    document.getElementById("driverForm").style.display = "block";

}

function closeForm(){

    document.getElementById("driverForm").style.display = "none";

}

async function saveDriver(){

    const driver = {

        name:document.getElementById("name").value,

        license:document.getElementById("license").value,

        phone:document.getElementById("phone").value,

        status:document.getElementById("status").value

    };

    if(driver.name==="" || driver.license===""){

        alert("Please fill all required fields");

        return;

    }

    const url = editId
        ? `${API_URL}/drivers/${editId}`
        : `${API_URL}/drivers`;

    const method = editId ? "PUT" : "POST";

    await fetch(url,{

        method,

        headers:{

            "Content-Type":"application/json",

            Authorization:"Bearer "+token

        },

        body:JSON.stringify(driver)

    });

    closeForm();

    loadDrivers();

}

async function editDriver(id){

    const response = await fetch(`${API_URL}/drivers/${id}`,{

        headers:{

            Authorization:"Bearer "+token

        }

    });

    const driver = await response.json();

    editId = id;

    document.getElementById("title").innerHTML = "Edit Driver";

    document.getElementById("name").value = driver.name;

    document.getElementById("license").value = driver.license;

    document.getElementById("phone").value = driver.phone;

    document.getElementById("status").value = driver.status;

    document.getElementById("driverForm").style.display = "block";

}

async function deleteDriver(id){

    if(!confirm("Delete Driver?"))
        return;

    await fetch(`${API_URL}/drivers/${id}`,{

        method:"DELETE",

        headers:{

            Authorization:"Bearer "+token

        }

    });

    loadDrivers();

}

async function searchDriver(){

    const search = document.getElementById("search").value;

    const availability = document.getElementById("availability").value;

    const response = await fetch(

`${API_URL}/drivers?search=${search}&status=${availability}`,

{

headers:{

Authorization:"Bearer "+token

}

}

);

    const drivers = await response.json();

    displayDrivers(drivers);

}