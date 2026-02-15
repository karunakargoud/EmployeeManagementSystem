import React, { useEffect, useState } from "react";
import API from "../api/api";

interface Salary {
  employeeId: number;
  employeeName: string;
  departmentName: string;
  monthlySalary: number;
  totalWorkingDays: number;
  presentDays: number;
  payableSalary: number;
}

const SalaryReport: React.FC = () => {
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [salaryData, setSalaryData] = useState<Salary[]>([]);

  const loadSalary = async () => {
    const res = await API.get(`/salary/${month}/${year}`);
    setSalaryData(res.data);
  };

  useEffect(() => {
    loadSalary();
  }, [month, year]);

  return (
    <div>
      <h2>Salary Report</h2>

      <label>Month:</label>
      <input type="number" value={month} onChange={(e) => setMonth(Number(e.target.value))} />

      <label>Year:</label>
      <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} />

      <button onClick={loadSalary}>Load</button>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Monthly Salary</th>
            <th>Total Working Days</th>
            <th>Present Days</th>
            <th>Payable Salary</th>
          </tr>
        </thead>
        <tbody>
          {salaryData.map(s => (
            <tr key={s.employeeId}>
              <td>{s.employeeName}</td>
              <td>{s.departmentName}</td>
              <td>{s.monthlySalary}</td>
              <td>{s.totalWorkingDays}</td>
              <td>{s.presentDays}</td>
              <td>{s.payableSalary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalaryReport;
