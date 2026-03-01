const API_BASE = "http://localhost:5000/api";

// Get token from storage
const getToken = () => {
  return localStorage.getItem("token");
};

// Universal API request function
const apiRequest = async (endpoint, method = "GET", body = null) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  // Attach JWT automatically
  const token = getToken();
  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    alert(error.message);
    throw error;
  }
};