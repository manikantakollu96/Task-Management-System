
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import LandingPage from "./pages/LandingPage";
import "./pages/Login.css";

function App() {

    // Get the current URL path
    const currentPath = window.location.pathname;

    // Get logged-in employee details
    const savedEmployee = sessionStorage.getItem("loggedInEmployee");

    const employee = savedEmployee
        ? JSON.parse(savedEmployee)
        : null;

    // Authenticated visitors always return to their existing role dashboard.
    if (employee?.role === "ADMIN" && currentPath !== "/admin") {
        window.location.replace("/admin");
        return null;
    }
    if (employee?.role === "EMPLOYEE" && currentPath !== "/employee") {
        window.location.replace("/employee");
        return null;
    }

    if (currentPath === "/admin" && employee?.role === "ADMIN") {
        return <AdminDashboard employee={employee} />;
    }

    // Display Employee Dashboard
    if (currentPath === "/employee" && employee?.role === "EMPLOYEE") {
        return <EmployeeDashboard employee={employee} />;
    }

    // Display Registration Page
    if (currentPath === "/register") {
        return <Register />;
    }

    if (currentPath === "/login") {
        return <Login />;
    }

    return <LandingPage />;
}

export default App;
