import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState("");
  const [showEmployees, setShowEmployees] = useState(false);
  const [fetchedOnce, setFetchedOnce] = useState(false);

  const BASE_URL = "http://localhost:9090/api/employees";

  const addEmployee = async () => {
    if (!name.trim()) {
      alert("Please enter employee name");
      return;
    }

    try {
      await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      setName("");
      setMessage("🎉 Employee added successfully!");
      setTimeout(() => setMessage(""), 3000);

      // reset view so user clicks View again
      setShowEmployees(false);
      setFetchedOnce(false);
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  const handleViewEmployees = async () => {
    // fetch only once
    if (!fetchedOnce) {
      try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        setEmployees(data);
        setFetchedOnce(true);
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    }

    // toggle show / hide
    setShowEmployees(!showEmployees);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Employee List App</h1>

        {message && <div className="success">{message}</div>}

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter employee name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="add-btn" onClick={addEmployee}>
            Add
          </button>
        </div>

        <button className="view-btn" onClick={handleViewEmployees}>
          {showEmployees ? "Hide Employees" : "View Employees"}
        </button>

        {showEmployees && (
          <ul className="list">
            {employees.map((emp) => (
              <li key={emp.id}>{emp.name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
