import React, { useState } from "react";
import API from "../api/api";


const Attendance: React.FC = () => {
  const [employeeId, setEmployeeId] = useState(0);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const markAttendance = async () => {
    try {
      await API.post("/attendance", {
        EmployeeId: employeeId,
        Date: new Date(date).toISOString(),
        Status: status,
      });

      alert("Attendance Marked");
    } catch (error) {
      alert("Error marking attendance");
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>

      <input
        type="number"
        placeholder="Employee Id"
        onChange={(e) => setEmployeeId(Number(e.target.value))}
      />

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button onClick={markAttendance}>Mark</button>
    </div>
  );
};

export default Attendance;
