const Navbar = () => {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="navbar">
      <span>Employee Management System</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;
