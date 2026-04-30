console.log("index.js loaded");

window.onload = function () {
    console.log("window loaded");

    showCurrentUser();
    loadLists();
};

function showCurrentUser() {
    const user = getUser();
    console.log("User from storage:", user);

    if (!user) {
        console.log("No user → redirecting");
        window.location.href = "login.html";
        return;
    }

    document.getElementById("currentUser").textContent =
        "Hi, " + (user.firstName || user.username || "User");
}

function loadLists() {
    console.log("Fetching lists...");

    const token = localStorage.getItem("token");
    console.log("Token:", token);

    fetch(baseUrl + "/lists", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        }
    })
    .then(response => {
        console.log("Response status:", response.status);
        return response.text();
    })
    .then(text => {
        console.log("RAW RESPONSE:", text);

        let data = {};
        try {
            data = JSON.parse(text);
        } catch (e) {
            console.log("JSON parse error:", e);
        }

        const lists = data.lists || [];
        const container = document.getElementById("listContainer");
        container.innerHTML = "";

        lists.forEach(list => {
    const li = document.createElement("li");

    li.innerHTML =
        "<a href='#' onclick='openList(" + list.id + ")'>" + list.name + "</a> " +
        "<button onclick='deleteList(" + list.id + ")'>Delete</button>";

    container.appendChild(li);
});

    })
    .catch(error => {
        console.log("Fetch ERROR:", error);
    });
}

function goToAddList() {
    window.location.href = "addlist.html";
}

function openList(id) {
    localStorage.setItem("listId", id);
    window.location.href = "updatelist.html";
}

function deleteList(id) {
    const token = localStorage.getItem("token");

    fetch(baseUrl + "/lists/" + id, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not delete list");
        }
        loadLists();
    })
    .catch(error => {
        console.log("Delete list error:", error);
    });
}