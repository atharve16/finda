const db = require("../config/db");

// Get all services for logged-in user
const getServicesByUser = async (userId) => {
  const [rows] = await db.query(
    "SELECT * FROM services WHERE user_id = ? ORDER BY created_at DESC",
    [userId]
  );
  return rows;
};

// Create service
const createService = async (title, description, price, userId) => {
  const [result] = await db.query(
    "INSERT INTO services (title, description, price, user_id) VALUES (?, ?, ?, ?)",
    [title, description, price, userId]
  );

  return result.insertId;
};

// Update service (only owner's service)
const updateService = async (id, title, description, price, userId) => {
  const [result] = await db.query(
    `UPDATE services 
     SET title=?, description=?, price=? 
     WHERE id=? AND user_id=?`,
    [title, description, price, id, userId]
  );

  return result.affectedRows;
};

// Delete service
const deleteService = async (id, userId) => {
  const [result] = await db.query(
    "DELETE FROM services WHERE id=? AND user_id=?",
    [id, userId]
  );

  return result.affectedRows;
};

module.exports = {
  getServicesByUser,
  createService,
  updateService,
  deleteService
};