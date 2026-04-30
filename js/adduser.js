console.log("adduser.js loaded");

window.onload = function () {
    const form = document.getElementById("addUserForm");
    form.addEventListener("submit", addUser);
};

function addUser(event) {
    console.log("FORM SUBMITTED");
    event.preventDefault();

    const firstNameValue = document.getElementById("firstName").value;
    const lastNameValue = document.getElementById("lastName").value;
    const usernameValue = document.getElementById("username").value;
    const passwordValue = document.getElementById("password").value;
    const message = document.getElementById("message");

    const userData = {
        firstName: firstNameValue,
        lastName: lastNameValue,
        username: usernameValue,
        password: passwordValue
    };

    console.log("URL:", baseUrl + "/users");
    console.log("Sending user data:", userData);

    fetch(baseUrl + "/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
    .then(function (response) {
        console.log("Response status:", response.status);

        return response.text().then(function (text) {
            console.log("Response text:", text);

            if (!response.ok) {
                throw new Error(text || "Could not add user");
            }

            return text ? JSON.parse(text) : {};
        });
    })
    .then(function (data) {
        console.log("Success:", data);
        message.style.color = "green";
        message.textContent = "User added successfully.";

        setTimeout(function () {
            window.location.href = "login.html";
        }, 1000);
    })
    .catch(function (error) {
        console.log("Add user error:", error);
        message.style.color = "red";
        message.textContent = "Error adding user.";
    });
}

function goToLogin() {
    window.location.href = "login.html";
}