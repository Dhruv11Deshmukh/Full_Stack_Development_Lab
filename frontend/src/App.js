import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    rollNo: "",
    password: "",
    contact: ""
  });

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students", form);
    fetchStudents();
  };

  const handleDelete = async (rollNo) => {
    await axios.delete(`http://localhost:5000/api/students/${rollNo}`);
    fetchStudents();
  };

  return (
    <div className="container">
      <h1>🎓 Student Management</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="First Name" onChange={e => setForm({...form, firstName: e.target.value})} />
        <input placeholder="Last Name" onChange={e => setForm({...form, lastName: e.target.value})} />
        <input placeholder="Roll No" onChange={e => setForm({...form, rollNo: e.target.value})} />
        <input placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})} />
        <input placeholder="Contact" onChange={e => setForm({...form, contact: e.target.value})} />

        <button>Add Student</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Contact</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.firstName} {s.lastName}</td>
              <td>{s.rollNo}</td>
              <td>{s.contact}</td>
              <td>
                <button onClick={() => handleDelete(s.rollNo)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;