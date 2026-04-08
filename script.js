function checkPassword() {
    let password = document.getElementById("password").value;
    let result = document.getElementById("result");

    if (password.length < 6) {
        result.innerText = "Weak ❌";
    } 
    else if (password.match(/[A-Z]/) && password.match(/[0-9]/)) {
        result.innerText = "Strong ✅";
    } 
    else {
        result.innerText = "Medium ⚠️";
    }
}