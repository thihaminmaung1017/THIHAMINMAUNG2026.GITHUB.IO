document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Page refresh မဖြစ်အောင်တားတာပါ

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "admin" && pass === "123456") {
        alert("Login အောင်မြင်ပါတယ်!");
    } else {
        alert("Username သို့မဟုတ် Password မှားယွင်းနေပါသည်။");
    }
});