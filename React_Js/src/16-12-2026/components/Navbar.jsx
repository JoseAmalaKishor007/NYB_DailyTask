import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Student Management</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/students">Students</NavLink>

        <NavLink to="/dashboard">Dashboard</NavLink>

        <NavLink to="/profile">Profile</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;