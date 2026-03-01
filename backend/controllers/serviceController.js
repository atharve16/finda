const {
  getServicesByUser,
  createService,
  updateService,
  deleteService
} = require("../models/serviceModel");

// ================= GET SERVICES =================
const getAllServices = async (req, res) => {
  try {
    const userId = req.user.userId;

    const services = await getServicesByUser(userId);

    res.json({
      success: true,
      data: services
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= ADD SERVICE =================
const addService = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    const userId = req.user.userId;

    if (!title || !price) {
      return res.status(400).json({
        message: "Title and price are required"
      });
    }

    const serviceId = await createService(
      title,
      description,
      price,
      userId
    );

    res.status(201).json({
      success: true,
      message: "Service created",
      serviceId
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= UPDATE SERVICE =================
const editService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price } = req.body;
    const userId = req.user.userId;

    const updated = await updateService(
      id,
      title,
      description,
      price,
      userId
    );

    if (!updated) {
      return res.status(404).json({
        message: "Service not found or unauthorized"
      });
    }

    res.json({
      success: true,
      message: "Service updated"
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= DELETE SERVICE =================
const removeService = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const deleted = await deleteService(id, userId);

    if (!deleted) {
      return res.status(404).json({
        message: "Service not found or unauthorized"
      });
    }

    res.json({
      success: true,
      message: "Service deleted"
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAllServices,
  addService,
  editService,
  removeService
};