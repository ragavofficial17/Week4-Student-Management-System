const db = require("../config/db");

// Register Student
exports.registerStudent = (req, res) => {
    const { name, email, age, course } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error registering student",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Student registered successfully!",
            studentId: result.insertId
        });
    });
};
// Get All Students
exports.getAllStudents = (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving students",
                error: err.message
            });
        }

        res.status(200).json({
            message: "Students retrieved successfully!",
            students: results
        });
    });
};
// Update Student
exports.updateStudent = (req, res) => {
    const { name, email, age, course } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, age = ?, course = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, age, course, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error updating student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully!"
        });
    });
};
// Delete Student
exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully!"
        });
    });
};