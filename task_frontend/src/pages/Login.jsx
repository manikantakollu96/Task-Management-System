
import { useState } from "react";
import api from "../api/axiosConfig";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("/employees/login", {
                email: email,
                password: password
            });

            const employee = response.data;

            sessionStorage.setItem(
                "loggedInEmployee",
                JSON.stringify(employee)
            );

            if (employee.role === "ADMIN") {
                window.location.href = "/admin";
            } else if (employee.role === "EMPLOYEE") {
                window.location.href = "/employee";
            } else {
                sessionStorage.removeItem("loggedInEmployee");
                setError("Invalid user role");
            }

        } catch (error) {
            setError(
                error.response?.data || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Task Management System</h2>
                <h3>Login</h3>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                {error && <p className="error-message">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading && <span className="login-spinner" aria-hidden="true" />}
                    {loading ? "Connecting..." : "Login"}
                </button>

                {loading && (
                    <p className="login-connection-message" role="status" aria-live="polite">
                        Connecting to Server... Our server may take up to 60 seconds to start after inactivity. Please wait while we establish the connection. Thank you for your patience!
                    </p>
                )}

                <p style={{ marginTop: "20px", fontSize: "14px" }}>
                    Don't have an account?{" "}
                    <a href="/register" style={{ color: "#2563eb" }}>
                        Register
                    </a>
                </p>

                <section className="login-demo-access" aria-labelledby="login-demo-title">
                    <h4 id="login-demo-title">Demo Access</h4>
                    <div className="login-demo-account">
                        <strong>Admin Account</strong>
                        <span>Email: admin@gmail.com</span>
                        <span>Password: Admin@12345</span>
                    </div>
                    <div className="login-demo-account">
                        <strong>Employee Account</strong>
                        <span>Email: rahul@gmail.com</span>
                        <span>Password: Employee@123</span>
                    </div>
                    <p>Use these demo credentials to explore the application. Provided for interview and evaluation purposes.</p>
                </section>
            </form>
        </div>
    );
}

export default Login;
