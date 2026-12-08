function Login({ onLogin }) {

    return (
        <div>
            <h2>Login Page</h2>

            <p>Click below to simulate login.</p>

            <button onClick={onLogin}>
                Login
            </button>
        </div>
    );
}

export default Login;