import React, { useEffect, useState } from "react";
import API from "../api/api";

interface Department {
  id: number;
  name: string;
}

const Departments: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [name, setName] = useState("");

  const loadDepartments = async () => {
    const res = await API.get("/departments");
    setDepartments(res.data);
  };

  const addDepartment = async () => {
    await API.post("/departments", { name });
    setName("");
    loadDepartments();
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  return (
    <div>
      <h2>Departments</h2>
      <input
        placeholder="Department Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addDepartment}>Add</button>

      <ul>
        {departments.map(d => (
          <li key={d.id}>{d.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Departments;
