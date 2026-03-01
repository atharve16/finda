const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const loadServices = async () => {
  try {
    const res = await apiRequest("/services");

    const table = document.getElementById("serviceTable");
    table.innerHTML = "";

    res.data.forEach((service) => {
      table.innerHTML += `
        <tr>
          <td>${service.title}</td>
          <td>${service.description || ""}</td>
          <td>${service.price}</td>
          <td class="space-x-2 text-center">
  <button
    class="bg-blue-400 text-black px-4 py-1 rounded-lg hover:scale-105 transition"
    onclick='openEditForm(${service.id},
      ${JSON.stringify(service.title)},
      ${JSON.stringify(service.description || "")},
      ${service.price})'>
    Edit
  </button>

  <button
    class="bg-red-400 text-black px-4 py-1 rounded-lg hover:scale-105 transition"
    onclick="deleteService(${service.id})">
    Delete
  </button>
</td>
        </tr>
      `;
    });
  } catch (err) {}
};

const addService = async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const price = document.getElementById("price").value;

  try {
    await apiRequest("/services", "POST", {
      title,
      description,
      price,
    });

    alert("Service added!");
    e.target.reset();
    loadServices();
  } catch (err) {}
};

const deleteService = async (id) => {
  if (!confirm("Delete this service?")) return;

  try {
    await apiRequest(`/services/${id}`, "DELETE");
    loadServices();
  } catch (err) {}
};

const openEditForm = (id, title, description, price) => {
  document.getElementById("editServiceCard").classList.remove("hidden");

  document.getElementById("editId").value = id;
  document.getElementById("editTitle").value = title;
  document.getElementById("editDescription").value = description || "";
  document.getElementById("editPrice").value = price;

  document
    .getElementById("editServiceCard")
    .scrollIntoView({ behavior: "smooth" });
};

const updateService = async (e) => {
  e.preventDefault();

  const id = document.getElementById("editId").value;
  const title = document.getElementById("editTitle").value;
  const description = document.getElementById("editDescription").value;
  const price = document.getElementById("editPrice").value;

  try {
    await apiRequest(`/services/${id}`, "PUT", {
      title,
      description,
      price,
    });

    alert("Service updated successfully!");

    cancelEdit();
    loadServices();
  } catch (err) {
    console.error(err);
  }
};

const cancelEdit = () => {
  document.getElementById("editServiceCard").classList.add("hidden");
};

const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
};

loadServices();
