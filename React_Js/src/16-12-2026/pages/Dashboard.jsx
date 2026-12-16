import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <p>Welcome to your dashboard.</p>

      <nav>
        <Link to="/dashboard/profile">Profile</Link>

        {" | "}

        <Link to="/dashboard/settings">Settings</Link>
      </nav>

      <hr />

      {/* Nested child routes appear here */}
      <Outlet />
    </div>
  );
}

export default Dashboard;