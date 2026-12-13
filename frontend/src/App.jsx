
import { useState, useEffect } from "react";
import "./App.css";

const API =
  "https://week4-student-management-system-production.up.railway.app/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    try {
      setError("");

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch students");
      }

      const data = await response.json();
      setStudents(data.students || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API}/${editId}`
        : `${API}/register`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(data.message);

      setForm({
        name: "",
        email: "",
        age: "",
        course: "",
      });

      setEditId(null);
      await fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name || "",
      email: student.email || "",
      age: student.age || "",
      course: student.course || "",
    });

    setEditId(student.id);
    setActivePage("Dashboard");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert(data.message);
      await fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const renderStudentTable = () => (
    <div className="table-card">
      <div className="table-heading">
        <h2>Student List</h2>

        <input
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p>{error}</p>}

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>
                  <td>
                    <button
                      className="edit"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderStudentForm = () => (
    <div className="form-card">
      <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
          required
        />

        <select
          value={form.course}
          onChange={(e) =>
            setForm({ ...form, course: e.target.value })
          }
          required
        >
          <option value="">Select Course</option>
          <option>React.js</option>
          <option>Node.js</option>
          <option>Python</option>
          <option>Java</option>
        </select>

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

        {editId && (
          <button
            type="button"
            className="delete"
            onClick={() => {
              setEditId(null);
              setForm({
                name: "",
                email: "",
                age: "",
                course: "",
              });
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 EduManage</h2>

        <p
          className={activePage === "Dashboard" ? "menu-active" : ""}
          onClick={() => setActivePage("Dashboard")}
        >
          ▦ Dashboard
        </p>

        <p
          className={activePage === "Students" ? "menu-active" : ""}
          onClick={() => setActivePage("Students")}
        >
          👨‍🎓 Students
        </p>

        <p
          className={activePage === "Settings" ? "menu-active" : ""}
          onClick={() => setActivePage("Settings")}
        >
          ⚙ Settings
        </p>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>
              {activePage === "Dashboard"
                ? "Student Management"
                : activePage}
            </h1>

            <p>
              {activePage === "Dashboard" &&
                "Manage your students in one place."}

              {activePage === "Students" &&
                "View and manage all student records."}

              {activePage === "Settings" &&
                "Manage your system information."}
            </p>
          </div>

          <span className="admin">Admin 👤</span>
        </header>

        {activePage === "Dashboard" && (
          <>
            <section className="stats">
              <div className="stat-card">
                <span>Total Students</span>
                <h2>{students.length}</h2>
              </div>

              <div className="stat-card">
                <span>Available Courses</span>
                <h2>4</h2>
              </div>

              <div className="stat-card">
                <span>System Status</span>
                <h2 className="active">Active</h2>
              </div>
            </section>

            <section className="content">
              {renderStudentForm()}
              {renderStudentTable()}
            </section>
          </>
        )}

        {activePage === "Students" && (
          <section>
            {renderStudentTable()}
          </section>
        )}

        {activePage === "Settings" && (
          <section className="stats">
            <div className="stat-card">
              <span>Application Name</span>
              <h2>EduManage</h2>
            </div>

            <div className="stat-card">
              <span>Administrator</span>
              <h2>Admin</h2>
            </div>

            <div className="stat-card">
              <span>Database Status</span>
              <h2 className="active">Connected</h2>
            </div>

            <div className="stat-card">
              <span>Backend</span>
              <h2>Node.js</h2>
            </div>

            <div className="stat-card">
              <span>Frontend</span>
              <h2>React.js</h2>
            </div>

            <div className="stat-card">
              <span>Database</span>
              <h2>MySQL</h2>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
