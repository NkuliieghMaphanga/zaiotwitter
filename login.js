const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event){

    event.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    if(username === "" || password === ""){

        alert("Please fill in all fields.");
        return;

    }

    localStorage.setItem("loggedInUser", username);

    alert("Login Successful!");

    window.location.href = "index.html";

});