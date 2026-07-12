const token = localStorage.getItem("token");

loadReports();

async function loadReports(){

try{

const response = await fetch(`${API_URL}/reports`,{

headers:{

Authorization:"Bearer "+token

}

});

const data = await response.json();

document.getElementById("revenue").innerHTML =
"₹"+data.totalRevenue;

document.getElementById("expense").innerHTML =
"₹"+data.totalExpense;

document.getElementById("trips").innerHTML =
data.totalTrips;

document.getElementById("vehicles").innerHTML =
data.totalVehicles;

drawExpenseChart(data.monthlyExpense);

drawVehicleChart(data.vehicleStatus);

}

catch(error){

console.log(error);

}

}

function drawExpenseChart(expense){

const ctx =
document.getElementById("expenseChart");

new Chart(ctx,{

type:"bar",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun"
],

datasets:[{

label:"Fuel Expense",

data:expense,

backgroundColor:"#2563eb"

}]

}

});

}

function drawVehicleChart(vehicle){

const ctx =
document.getElementById("vehicleChart");

new Chart(ctx,{

type:"pie",

data:{

labels:[

"Available",

"Running",

"Maintenance"

],

datasets:[{

data:[

vehicle.available,

vehicle.running,

vehicle.maintenance

],

backgroundColor:[

"#16a34a",

"#2563eb",

"#dc2626"

]

}]

}

});

}

async function downloadCSV(){

const response =
await fetch(`${API_URL}/reports/export`,{

headers:{

Authorization:"Bearer "+token

}

});

const blob =
await response.blob();

const url =
window.URL.createObjectURL(blob);

const a =
document.createElement("a");

a.href=url;

a.download="Transit_Report.csv";

a.click();

}