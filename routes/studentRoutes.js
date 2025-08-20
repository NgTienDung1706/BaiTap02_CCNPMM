// routes/studentRoutes.js
const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.get("/", studentController.getAll);
router.get("/students/new", studentController.showCreateForm);
router.post("/students", studentController.create);
router.get("/students/:id/edit", studentController.showEditForm);
router.put("/students/:id", studentController.update);
router.delete("/students/:id", studentController.delete);

module.exports = router;
