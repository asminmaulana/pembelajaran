let dbAdmin = { username: "admin", password: "123" };
let dbSiswa = JSON.parse(localStorage.getItem("dbSiswa")) || [];

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === dbAdmin.username && pass === dbAdmin.password) {
        localStorage.setItem("currentUser", JSON.stringify({role:"admin"}));
        window.location.href = "admin-dashboard.html";
    } else {
        let found = dbSiswa.find(s => s.username === user && s.password === pass);
        if(found) {
            localStorage.setItem("currentUser", JSON.stringify({role:"siswa", username: user}));
            window.location.href = "siswa-dashboard.html";
        } else {
            document.getElementById("errorMsg").innerText = "Username atau password salah!";
        }
    }
}