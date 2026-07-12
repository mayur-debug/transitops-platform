const token = localStorage.getItem("token");

// ==========================================
// Page Load
// ==========================================

window.onload = () => {

    loadReports();

};

// ==========================================
// Load Reports
// ==========================================

async function loadReports() {

    showLoader();

    try {

        const fromDate = document.getElementById("fromDate").value;

        const toDate = document.getElementById("toDate").value;

        const response = await fetch(

            `${API_URL}/reports?from=${fromDate}&to=${toDate}`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const data = await response.json();

        updateSummaryCards(data.summary);

        displayReportTable(data.reports);

        loadCharts(data.chart);

    }

    catch (error) {

        console.error(error);

        alert("Unable to load reports.");

    }

    finally {

        hideLoader();

    }

}

// ==========================================
// Summary Cards
// ==========================================

function updateSummaryCards(summary) {

    document.getElementById("totalTrips").textContent =

        summary.totalTrips;

    document.getElementById("fuelExpense").textContent =

        `₹${summary.fuelExpense}`;

    document.getElementById("maintenanceExpense").textContent =

        `₹${summary.maintenanceExpense}`;

    document.getElementById("revenue").textContent =

        `₹${summary.revenue}`;

}

// ==========================================
// Report Table
// ==========================================

function displayReportTable(reports) {

    const table = document.getElementById("reportTable");

    table.innerHTML = "";

    reports.forEach(report => {

        table.innerHTML += `

        <tr>

            <td>${report.date}</td>

            <td>${report.vehicle}</td>

            <td>${report.driver}</td>

            <td>${report.trips}</td>

            <td class="expense">

                ₹${report.fuel}

            </td>

            <td class="expense">

                ₹${report.maintenance}

            </td>

            <td class="revenue">

                ₹${report.revenue}

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Charts
// ==========================================

let tripChart;

let expenseChart;

function loadCharts(chartData) {

    if (tripChart)

        tripChart.destroy();

    if (expenseChart)

        expenseChart.destroy();

    tripChart = new Chart(

        document.getElementById("tripChart"),

        {

            type: "bar",

            data: {

                labels: chartData.months,

                datasets: [

                    {

                        label: "Trips",

                        data: chartData.trips,

                        backgroundColor: "#2563eb"

                    }

                ]

            }

        }

    );

    expenseChart = new Chart(

        document.getElementById("expenseChart"),

        {

            type: "pie",

            data: {

                labels: [

                    "Fuel",

                    "Maintenance"

                ],

                datasets: [

                    {

                        data: [

                            chartData.fuel,

                            chartData.maintenance

                        ],

                        backgroundColor: [

                            "#ef4444",

                            "#f59e0b"

                        ]

                    }

                ]

            }

        }

    );

}

// ==========================================
// Export PDF
// ==========================================

async function exportPDF() {

    window.open(

        `${API_URL}/reports/export/pdf?token=${token}`,

        "_blank"

    );

}

// ==========================================
// Export Excel
// ==========================================

async function exportExcel() {

    window.open(

        `${API_URL}/reports/export/excel?token=${token}`,

        "_blank"

    );

}