// Redirect if NOT logged in
const requireAuth = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "login.html";
  }
};

// Redirect if already logged in
const redirectIfLoggedIn = () => {
  const token = localStorage.getItem("token");
  if (token) {
    window.location.href = "dashboard.html";
  }
};