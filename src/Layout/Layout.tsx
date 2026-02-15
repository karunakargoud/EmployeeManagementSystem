import Sidebar from "../Layout/Sidebar";
import Navbar from "../Layout/Navbar";
import "./Layout.css";

const Layout = ({ children }: any) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
