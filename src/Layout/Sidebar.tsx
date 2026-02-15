import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">EMS</h2>
      <Link to="/employees">Employees</Link>
      <Link to="/departments">Departments</Link>
      <Link to="/attendance">Attendance</Link>
    </div>
  );
};

export default Sidebar;
