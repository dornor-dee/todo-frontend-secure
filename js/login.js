console.log("login.js loaded");

window.onload = function () {
    const form = document.getElementById("loginForm");
    form.addEventListener("submit", loginUser);
};

function loginUser(event) {
    event.preventDefault();

    const usernameValue = document.getElementById("username").value;
    const passwordValue = document.getElementById("password").value;
    const message = document.getElementById("message");

    const credentials = btoa(usernameValue + ":" + passwordValue);

    fetch(baseUrl + "/users/login", {
        method: "POST",
        headers: {
            "Authorization": "Basic " + credentials
        }
    })
    .then(function (response) {
        return response.text().then(function (text) {
            if (!response.ok) {
                throw new Error(text || "Login failed");
            }

            return text ? JSON.parse(text) : {};
        });
    })
    .then(function (data) {
        localStorage.setItem("token", data.token);

        return fetch(baseUrl + "/users", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + data.token
            }
        });
    })
    .then(function (response) {
        return response.text().then(function (text) {
            if (!response.ok) {
                throw new Error(text || "Could not get user");
            }

            return text ? JSON.parse(text) : {};
        });
    })
    .then(function (data) {
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "index.html";
    })
    .catch(function (error) {
        console.log("Login error:", error);
        message.textContent = "Login failed.";
    });
}