const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getAllServices,
  addService,
  editService,
  removeService
} = require("../controllers/serviceController");

// All routes protected
router.use(authMiddleware);

router.get("/", getAllServices);
router.post("/", addService);
router.put("/:id", editService);
router.delete("/:id", removeService);

module.exports = router;