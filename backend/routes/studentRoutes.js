const express = require("express");
const router = express.Router();

const {
    registerStudent,
    getAllStudents,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// Register student
router.post("/register", registerStudent);

// Retrieve all students
router.get("/", getAllStudents);

// Update student
router.put("/:id", updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

module.exports = router;