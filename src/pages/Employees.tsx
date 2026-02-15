import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../Layout/Layout";

interface Employee {
  id: number;
  fullName: string;
  email: string;
  salary: number;
  departmentId?: number;
  departmentName: string;
}

interface Department {
  id: number;
  name: string;
}

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    salary: 0,
    departmentId: 0,
  });

  // ================= LOAD =================
  const loadData = async () => {
    try {
      const empRes = await API.get("/employees");
      const deptRes = await API.get("/departments");

      const formattedEmployees = empRes.data.map((e: any) => ({
        id: e.id ?? e.Id,
        fullName: e.fullName ?? e.FullName,
        email: e.email ?? e.Email,
        salary: e.salary ?? e.Salary,
        departmentName: e.departmentName ?? e.DepartmentName,
        departmentId: e.departmentId ?? e.DepartmentId, // if backend sends it
      }));

      const formattedDepartments = deptRes.data.map((d: any) => ({
        id: d.id ?? d.Id,
        name: d.name ?? d.Name,
      }));

      setEmployees(formattedEmployees);
      setDepartments(formattedDepartments);

    } catch (error) {
      console.error("API ERROR:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= SAVE (ADD / UPDATE) =================
  const saveEmployee = async () => {
    if (form.departmentId === 0) {
      alert("Please select department");
      return;
    }

    try {
      if (editId) {
        await API.put(`/employees/${editId}`, form);
      } else {
        await API.post("/employees", form);
      }

      resetForm();
      loadData();

    } catch (error) {
      console.error(error);
    }
  };

  // ================= EDIT =================
  const editEmployee = (emp: Employee) => {
    setEditId(emp.id);

    const deptId =
      emp.departmentId ||
      departments.find((d) => d.name === emp.departmentName)?.id ||
      0;

    setForm({
      fullName: emp.fullName,
      email: emp.email,
      salary: emp.salary,
      departmentId: deptId,
    });
  };

  // ================= DELETE =================
  const deleteEmployee = async (id: number) => {
    await API.delete(`/employees/${id}`);
    loadData();
  };
  
  const downloadReport = () => {
    window.open("http://localhost:63557/api/reports/employees/pdf");
  };
  // ================= RESET =================
  const resetForm = () => {
    setEditId(null);
    setForm({
      fullName: "",
      email: "",
      salary: 0,
      departmentId: 0,
    });
  };

  // ================= BULK DELETE =================
  const bulkDelete = async () => {
    for (const id of selected) {
      await API.delete(`/employees/${id}`);
    }
    setSelected([]);
    loadData();
  };

  return (
    <Layout>
      {/* ================= FORM ================= */}
      <div className="card">
        <h3>{editId ? "Edit Employee" : "Add Employee"}</h3>

        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Salary"
          value={form.salary}
          onChange={(e) =>
            setForm({ ...form, salary: Number(e.target.value) })
          }
        />

        <select
          value={form.departmentId}
          onChange={(e) =>
            setForm({ ...form, departmentId: Number(e.target.value) })
          }
        >
          <option value={0}>Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <button className="btn btn-primary" onClick={saveEmployee}>
          {editId ? "Update Employee" : "Add Employee"}
        </button>

        {editId && (
          <button
            className="btn btn-secondary"
            style={{ marginLeft: "10px" }}
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </div>

      {/* ================= LIST ================= */}
      <div className="card">
        <h3>Employee List</h3>

        <button className="btn btn-danger" onClick={bulkDelete}>
          Delete Selected
        </button>
         <button className="btn btn-primary"
          style={{ marginLeft: "10px" }}
          onClick={downloadReport}>
          Download PDF
        </button>
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>Salary</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((e) => (
              <tr key={e.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(e.id)}
                    onChange={(ev) => {
                      if (ev.target.checked)
                        setSelected([...selected, e.id]);
                      else
                        setSelected(
                          selected.filter((x) => x !== e.id)
                        );
                    }}
                  />
                </td>

                <td>{e.fullName}</td>
                <td>{e.email}</td>
                <td>{e.salary}</td>
                <td>{e.departmentName}</td>

                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => editEmployee(e)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteEmployee(e.id)}
                    style={{ marginLeft: "8px" }}
                  >
                    Delete
                  </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default Employees;
