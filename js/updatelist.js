console.log("updatelist.js loaded");

window.onload = function () {
    showCurrentUser();

    const form = document.getElementById("updateListForm");
    if (form) {
        form.addEventListener("submit", updateList);
    }

    loadList();
    loadItems();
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

function getListId() {
    return localStorage.getItem("listId");
}

function loadList() {
    const token = localStorage.getItem("token");
    const listId = getListId();

    fetch(baseUrl + "/lists/" + listId, {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(function (response) {
        return response.text();
    })
    .then(function (text) {
        const data = text ? JSON.parse(text) : {};

        if (data.list) {
            document.getElementById("listName").value = data.list.name;
        }
    })
    .catch(function (error) {
        console.log("Load list error:", error);
        document.getElementById("message").textContent = "Error loading list.";
    });
}

function updateList(event) {
    event.preventDefault();

    const token = localStorage.getItem("token");
    const listId = getListId();
    const listName = document.getElementById("listName").value;

    fetch(baseUrl + "/lists/" + listId, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ name: listName })
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not update list");
        }

        document.getElementById("message").textContent = "List updated.";
    })
    .catch(function (error) {
        console.log("Update list error:", error);
        document.getElementById("message").textContent = "Error updating list.";
    });
}

function deleteCurrentList() {
    const token = localStorage.getItem("token");
    const listId = getListId();

    fetch(baseUrl + "/lists/" + listId, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not delete list");
        }

        window.location.href = "index.html";
    })
    .catch(function (error) {
        console.log("Delete list error:", error);
        document.getElementById("message").textContent = "Error deleting list.";
    });
}

function loadItems() {
    const token = localStorage.getItem("token");
    const listId = getListId();

    fetch(baseUrl + "/lists/" + listId + "/items", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(function (response) {
        return response.text();
    })
    .then(function (text) {
        const data = text ? JSON.parse(text) : {};
        const items = data.items || [];
        const itemsBody = document.getElementById("itemsBody");

        itemsBody.innerHTML = "";

        items.forEach(function (item) {
            const row = document.createElement("tr");

            row.innerHTML =
                "<td><input type='checkbox' " + (item.state === "complete" ? "checked" : "") + " id='complete_" + item.id + "'></td>" +
                "<td><input type='text' id='name_" + item.id + "' value='" + (item.name || "") + "'></td>" +
                "<td><input type='text' id='description_" + item.id + "' value='" + (item.description || "") + "'></td>" +
                "<td><input type='text' id='state_" + item.id + "' value='" + (item.state || "") + "'></td>" +
                "<td>" +
                "<button class='small-btn' onclick='saveItem(" + item.id + ")'>Save</button> " +
                "<button class='small-btn' onclick='deleteItem(" + item.id + ")'>Delete</button>" +
                "</td>";

            itemsBody.appendChild(row);
        });

        const newRow = document.createElement("tr");

        newRow.innerHTML =
            "<td><input type='checkbox' id='new_complete'></td>" +
            "<td><input type='text' id='new_name'></td>" +
            "<td><input type='text' id='new_description'></td>" +
            "<td><input type='text' id='new_state' value='in-progress'></td>" +
            "<td><button class='small-btn' onclick='addItem()'>Add</button></td>";

        itemsBody.appendChild(newRow);
    })
    .catch(function (error) {
        console.log("Load items error:", error);
        document.getElementById("message").textContent = "Error loading items.";
    });
}

function saveItem(itemId) {
    const token = localStorage.getItem("token");
    const listId = getListId();
    const isComplete = document.getElementById("complete_" + itemId).checked;

    const itemData = {
        name: document.getElementById("name_" + itemId).value,
        description: document.getElementById("description_" + itemId).value,
        state: isComplete ? "complete" : document.getElementById("state_" + itemId).value
    };

    fetch(baseUrl + "/lists/" + listId + "/items/" + itemId, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(itemData)
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not update item");
        }

        document.getElementById("message").textContent = "Item updated.";
        loadItems();
    })
    .catch(function (error) {
        console.log("Save item error:", error);
        document.getElementById("message").textContent = "Error updating item.";
    });
}

function deleteItem(itemId) {
    const token = localStorage.getItem("token");
    const listId = getListId();

    fetch(baseUrl + "/lists/" + listId + "/items/" + itemId, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not delete item");
        }

        loadItems();
    })
    .catch(function (error) {
        console.log("Delete item error:", error);
        document.getElementById("message").textContent = "Error deleting item.";
    });
}

function addItem() {
    const token = localStorage.getItem("token");
    const listId = getListId();
    const isComplete = document.getElementById("new_complete").checked;

    const itemData = {
        name: document.getElementById("new_name").value,
        description: document.getElementById("new_description").value,
        state: isComplete ? "complete" : document.getElementById("new_state").value
    };

    fetch(baseUrl + "/lists/" + listId + "/items", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(itemData)
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Could not add item");
        }

        loadItems();
    })
    .catch(function (error) {
        console.log("Add item error:", error);
        document.getElementById("message").textContent = "Error adding item.";
    });
}

function goToLists() {
    window.location.href = "index.html";
}