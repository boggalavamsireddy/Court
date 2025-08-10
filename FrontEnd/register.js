import { use } from "react";

document.getElementById("registerForm").addEventListener('submit',async function(e) {
    e.preventDefault();

    const name = document.getElementById('regName').value;
    const Email = document.getElementById('regEmail').value;
    const Password = document.getElementById('regPassword').value;

    const user = { name,Email,Password}


    try {

        const response = await  fetch('http://localhost:3000/user/registration', {
            method:'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body : JSON.stringify(user)
        });
        
        
        const data = await response.json();

        if (response.ok) {
          alert("Registration successful!");
          localStorage.setItem("internName", name);
          window.location.href = "index.html";
        } else {
          alert(data.error || "Something went wrong!");
        }

      } catch (error) {
        alert("Error connecting to server");
        console.error(error);
      }
    });