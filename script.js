function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Жөнөкөй текшерүү (demo)
    if (username === "admin" && password === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("secureArea").style.display = "block";
    } else {
        alert("Username же Password туура эмес!");
    }
}

function logout() {
    document.getElementById("secureArea").style.display = "none";
    document.getElementById("loginBox").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}