const token = localStorage.getItem("token");

let editId = null;

// ==========================================
// Load Drivers
// ==========================================

window.onload = () => {

    loadDrivers();

};

async function loadDrivers() {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/drivers`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const drivers = await response.json();

        displayDrivers(drivers);

    } catch (error) {

        console.error(error);

        alert("Unable to load drivers.");

    } finally {

        hideLoader();

    }

}

// ==========================================
// Display Drivers
// ==========================================

function displayDrivers(drivers) {

    const table = document.getElementById("driverTable");

    table.innerHTML = "";

    drivers.forEach((driver, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${driver.name}</td>

            <td>${driver.license}</td>

            <td>${driver.phone}</td>

            <td>

                <span class="status ${driver.status.toLowerCase()}">

                    ${driver.status}

                </span>

            </td>

            <td>

                <div class="action-buttons">

                    <button
                        class="btn-edit"
                        onclick="editDriver('${driver._id}')">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                        class="btn-delete"
                        onclick="deleteDriver('${driver._id}')">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Save Driver
// ==========================================

async function saveDriver() {

    const driver = {

        name: document.getElementById("name").value,

        license: document.getElementById("license").value,

        phone: document.getElementById("phone").value,

        email: document.getElementById("email").value,

        experience: document.getElementById("experience").value,

        status: document.getElementById("status").value,

        address: document.getElementById("address").value

    };

    if (!driver.name || !driver.license || !driver.phone) {

        alert("Please fill all required fields.");

        return;

    }

    const url = editId

        ? `${API_URL}/drivers/${editId}`

        : `${API_URL}/drivers`;

    const method = editId ? "PUT" : "POST";

    showLoader();

    try {

        await fetch(url, {

            method,

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(driver)

        });

        closeModal();

        editId = null;

        loadDrivers();

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ==========================================
// Edit Driver
// ==========================================

async function editDriver(id) {

    showLoader();

    try {

        const response = await fetch(`${API_URL}/drivers/${id}`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const driver = await response.json();

        editId = id;

        document.getElementById("name").value = driver.name;

        document.getElementById("license").value = driver.license;

        document.getElementById("phone").value = driver.phone;

        document.getElementById("email").value = driver.email;

        document.getElementById("experience").value = driver.experience;

        document.getElementById("status").value = driver.status;

        document.getElementById("address").value = driver.address;

        document.getElementById("formTitle").innerHTML = "Edit Driver";

        openModal("driverModal");

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ==========================================
// Delete Driver
// ==========================================

async function deleteDriver(id) {

    if (!confirm("Delete this driver?"))

        return;

    showLoader();

    try {

        await fetch(`${API_URL}/drivers/${id}`, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        loadDrivers();

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}

// ==========================================
// Search Driver
// ==========================================

async function searchDriver() {

    const search = document.getElementById("search").value;

    const filter = document.getElementById("filter").value;

    showLoader();

    try {

        const response = await fetch(

            `${API_URL}/drivers?search=${search}&status=${filter}`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const drivers = await response.json();

        displayDrivers(drivers);

    } catch (error) {

        console.error(error);

    } finally {

        hideLoader();

    }

}