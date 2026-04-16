if (Cookies.get("user")) {
    window.location.href = "profile.html";
}
function showTab(tab) {
    const loginForm    = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const tabLogin     = document.getElementById("tabLogin");
    const tabRegister  = document.getElementById("tabRegister");

    if (tab === "login") {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
    } else {
        registerForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
    }
}

function register(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {
        firstName: formData.get("firstName")?.trim(),
        lastName:  formData.get("lastName")?.trim(),
        email:     formData.get("email")?.trim().toLowerCase(),
        password:  formData.get("password"),
        age:       parseInt(formData.get("age")) || 18,
        phone:     formData.get("phone")?.trim() || undefined,
        address:   formData.get("address")?.trim() || undefined,
        zipcode:   formData.get("zipcode")?.trim() || undefined,
        gender:    formData.get("gender") || undefined,
    };

    
    const avatar = formData.get("avatar")?.trim();
    if (avatar && avatar.length > 10) {
        data.avatar = avatar;
    }

    Object.keys(data).forEach(key => {
        if (!data[key]) delete data[key];
    });

    fetch("https://api.everrest.educata.dev/auth/sign_up", {
        method: "POST",
        headers: {
            "accept": "application/json",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(response => {
        if (response.errorKeys && response.errorKeys.length > 0) {
            alert("Registration failed: " + response.errorKeys.join(", "));
        } else {
            alert("✅ Account created successfully! Please log in.");
            showTab("login");
        }
    })
    .catch(() => alert("Network error. Please try again."));
}

function logIn(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    fetch("https://api.everrest.educata.dev/auth/sign_in", {
        method: "POST",
        headers: {
            "accept": "*/*",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(response => {
        if (response.access_token) {
            Cookies.set("user", response.access_token, { expires: 7 });
            alert("✅ Login successful!");
            window.location.href = "index.html"; 
        } else {
            alert("Login failed: " + (response.errorKeys ? response.errorKeys.join(", ") : "Invalid credentials"));
        }
    })
    .catch(() => alert("Something went wrong. Please try again."));
}
