//մուտքի էջ
function loginPage() {

    const form = document.querySelector(".login-form");
    const emailInput = document.querySelector("#email");
    const passwordInput = document.querySelector("#password");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (email === "" || password === "") {
            alert("Please fill in all fields.");
            return;
        }

        //մեյլի ստուգում
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\+?[0-9]{8,15}$/;

        if (!emailPattern.test(email) && !phonePattern.test(email)) {
        alert("Please enter a valid email address or phone number.");
        return;
        }
        //պառոլի ստուգում
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordPattern.test(password)) {
            alert("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number.");
            return;
        }

        alert("Login successful!");
        window.location.href = "profile.html";
    });
    
}

// Ստուգում ենք՝ արդյոք բացված է մուտքի էջը
if (document.body.dataset.page === "login") {
    loginPage();
}
