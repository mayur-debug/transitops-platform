const form = document.getElementById("loginForm");

form.addEventListener("submit", loginUser);

async function loginUser(event){

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    if(email === "" || password === ""){

        document.getElementById("message").innerHTML =
        "All fields are required";

        return;

    }

    try{

        const response = await fetch(`${API_URL}/auth/login`,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                email,

                password

            })

        });

        const data = await response.json();

        if(response.ok){

            localStorage.setItem("token",data.token);

            localStorage.setItem("user",JSON.stringify(data.user));

            window.location.href="dashboard.html";

        }

        else{

            document.getElementById("message").innerHTML =
            data.message;

        }

    }

    catch(error){

        document.getElementById("message").innerHTML =
        "Server not responding.";

    }

}