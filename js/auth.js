function getToken() {
    return localStorage.getItem("token");
}

function getUser() {
    const userText = localStorage.getItem("user");
    return userText ? JSON.parse(userText) : null;
}

function getHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + getToken()
    };
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("listId");
    window.location.href = "login.html";
}