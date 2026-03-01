// ================= REGISTER =================
const register = async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await apiRequest("/auth/register", "POST", {
      name,
      email,
      password
    });

    alert("Registration successful!");
    window.location.href = "login.html";

  } catch (err) {}
};

// ================= LOGIN =================
const login = async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const data = await apiRequest("/auth/login", "POST", {
      email,
      password
    });

    // Save token
    localStorage.setItem("token", data.token);

    window.location.href = "dashboard.html";

  } catch (err) {}
};