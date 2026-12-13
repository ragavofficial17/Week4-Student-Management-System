
const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Week 4 Student Management API is Running!");
});

app.use("/api/students", studentRoutes);

// Fix student ID AUTO_INCREMENT
db.query(
    "ALTER TABLE students MODIFY id INT NOT NULL AUTO_INCREMENT",
    (err) => {
        if (err) {
            console.error("ID AUTO_INCREMENT update failed:", err);
        } else {
            console.log("Student ID AUTO_INCREMENT enabled!");
        }
    }
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
