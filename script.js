function checkPassword() {
    const pass = document.getElementById("password").value;
    if (pass === "22/2") {
        window.location.href = "content.html";
    } else {
        alert("الباسورد غلط! حاول تاني ❤️");
        document.getElementById("password").value = "";
    }
}

function openPhoto(src) {
    window.open(src, "الصورة", "width=600,height=600");
}