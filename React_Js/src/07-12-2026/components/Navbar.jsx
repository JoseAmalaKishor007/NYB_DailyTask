import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, onLogout }) {

    return (
        <div>
            <h2>Student Management</h2>

            <nav>
                <Link to="/">Home</Link>{" | "}
                <Link to="/about">About</Link>{" | "}
                <Link to="/students">Students</Link>{" | "}

                {isLoggedIn ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>{" | "}
                        <button onClick={onLogout}>Logout</button>
                    </>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>

            <hr />
        </div>
    );
}

export default Navbar;