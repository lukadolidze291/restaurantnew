
const token = Cookies.get("user");

if (!token) {
    window.location.href = "profile.html";
}

fetch("https://api.everrest.educata.dev/auth", {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`
    }
})
.then(r => {
    if (!r.ok) {
        throw new Error("Unauthorized");
    }
    return r.json();
})
.then(data => {
    if (!data || !data.firstName) {
        // Token invalid
        Cookies.remove("user");
        window.location.href = "account.html";
        return;
    }

    
    const avatarImg      = document.getElementById("avatarImg");
    const avatarInitials = document.getElementById("avatarInitials");
    if (data.avatar) {
        avatarImg.src = data.avatar;
        avatarImg.style.display = "block";
        avatarInitials.style.display = "none";
    } else {
        avatarImg.style.display = "none";
        avatarInitials.textContent = `${data.firstName[0]}${data.lastName[0]}`;
        avatarInitials.style.display = "flex";
    }

 
    document.getElementById("profileInfo").innerHTML = `
        <h2>${data.firstName} ${data.lastName}</h2>
        <p>📧 ${data.email}</p>
        <p>📞 ${data.phone || "—"}</p>
        <p>🎂 Age: ${data.age || "—"}</p>
        <p>📍 ${data.address || "—"}</p>
        <p>⚧ ${data.gender || "—"}</p>
    `;

    
    document.getElementById("formFields").innerHTML = `
        <div class="field-group"><label>First Name</label><input value="${data.firstName}" name="firstName"></div>
        <div class="field-group"><label>Last Name</label><input value="${data.lastName}"  name="lastName"></div>
        <div class="field-group"><label>Age</label><input value="${data.age || ''}"      name="age"></div>
        <div class="field-group"><label>Email</label><input value="${data.email}"        name="email"   type="email"></div>
        <div class="field-group"><label>Address</label><input value="${data.address || ''}" name="address"></div>
        <div class="field-group"><label>Zip Code</label><input value="${data.zipcode || ''}" name="zipcode"></div>
        <div class="field-group"><label>Avatar URL</label><input value="${data.avatar || ''}" name="avatar"></div>
        <div class="field-group"><label>Phone</label><input value="${data.phone || ''}" name="phone"></div>
        <div class="field-group"><label>Gender</label><input value="${data.gender || ''}" name="gender"></div>
    `;
})
.catch(error => {
    console.error("Auth error:", error);
    // Only clear cookie and redirect on explicit Unauthorized errors
    if (error.message === "Unauthorized") {
        Cookies.remove("user");
        window.location.href = "account.html";
    } else {
        // For other errors (network, etc), just show loading message
        console.log("Network error, page may still load");
    }
});


function updateProfile(e) {
    e.preventDefault();
    const finalForm = Object.fromEntries(new FormData(e.target));

    fetch("https://api.everrest.educata.dev/auth/update", {
        method: "PATCH",
        headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(finalForm)
    })
    .then(r => r.json())
    .then(data => {
        if (data.firstName) {
            alert("Profile updated successfully!");
            location.reload();
        } else {
            alert("Update failed. Please try again.");
        }
    });
}


function logOUT() {
    Cookies.remove("user");
    window.location.href = "index.html";
}
