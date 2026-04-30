console.log("addlist.js loaded");

window.onload = function () {
    showCurrentUser();

    const form = document.getElementById("addListForm");
    form.addEventListener("submit", addList);
};

function showCurrentUser() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("currentUser").textContent =
        "Hi, " + (user.firstName || user.username || "User");
}

function addList(event) {
    event.preventDefault();

    const nameValue = document.getElementById("name").value;
    const message = document.getElementById("message");
    const token = localStorage.getItem("token");

    console.log("Adding list:", nameValue);
    console.log("Token:", token);

    fetch(baseUrl + "/lists", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ name: nameValue })
    })
    .then(function (response) {
        console.log("Add list status:", response.status);
        return response.text();
    })
    .then(function (text) {
        console.log("Add list response:", text);

        const data = text ? JSON.parse(text) : {};

        if (data.success === false) {
            throw new Error(data.message || "Could not add list");
        }

        window.location.href = "index.html";
    })
    .catch(function (error) {
        console.log("Add list error:", error);
        message.style.color = "red";
        message.textContent = "Error adding list.";
    });
}

function goToLists() {
    window.location.href = "index.html";
}