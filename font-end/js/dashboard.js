const token = localStorage.getItem("token");

if(!token){

window.location.href="login.html";

}

const user = JSON.parse(localStorage.getItem("user"));

document.getElementById("username").innerHTML=user.name;

loadDashboard();

async function loadDashboard(){

try{

const response=await fetch(`${API_URL}/dashboard`,{

headers:{

Authorization:"Bearer "+token

}

});

const data=await response.json();

document.getElementById("vehicleCount").innerHTML = data.totalVehicles;

document.getElementById("driverCount").innerHTML=data.totalDrivers;

document.getElementById("tripCount").innerHTML=data.runningTrips;

document.getElementById("revenue").innerHTML="$"+data.revenue;

const table=document.getElementById("tripTable");

table.innerHTML="";

data.recentTrips.forEach(trip=>{

table.innerHTML+=`

<tr>

<td>${trip.tripId}</td>

<td>${trip.driver}</td>

<td>${trip.vehicle}</td>

<td>${trip.status}</td>

</tr>

`;

});

}

catch(error){

console.log(error);

}

}

function logout(){

localStorage.removeItem("token");

localStorage.removeItem("user");

window.location.href="login.html";

}