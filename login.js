document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');
    const loginBtn = document.getElementById('loginBtn');

    loginBtn.addEventListener('click', function(event) {
        event.preventDefault(); 

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === "" || password === "") { 
            alert("Isi semua...");
            return; 
        }
        
        // if (password.length < 6) {
        //      alert("Password must be at least 6 characters.");
        //      return; 
        // }

        if (username ==="aisyah" && password ==="123456") {
            alert("Login Berhasil!");
            Window.location.href = "home.html";
        } else {
            alert("Username atau Password Salah")
        }
    });

    
    // function handleLogin() {}
   
});