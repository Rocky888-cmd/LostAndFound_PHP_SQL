/* =====================
   FORM SWITCHING
===================== */
function showRegister() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("registerForm").classList.add("active");
}

function showLogin() {
  document.getElementById("registerForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
}

/* =====================
   REGISTER
===================== */
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("regFullName").value.trim();
  const email    = document.getElementById("regEmail").value.trim();
  const phone    = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;

  fetch("api/users/register.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      full_name: fullName,
      email: email,
      phone: phone,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      alert("Account created successfully!");
      showLogin();
    } else {
      alert(data.message);
    }
  })
  .catch(err => console.error(err));
});

/* =====================
   LOGIN
===================== */
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email    = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  fetch("api/users/login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      window.location.href = "admin/dashboard.html";
    } else {
      alert(data.message);
    }
  })
  .catch(err => console.error(err));
});
