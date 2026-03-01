import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
    const [show, setShow] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({ email: "", password: "" });

    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setShow(true), 50);
        return () => clearTimeout(timer);
    }, []);

    const validate = () => {
        let ok = true;
        const e = { email: "", password: "" };
        if (!email) {
            e.email = "Email is required";
            ok = false;
        }
        if (!password) {
            e.password = "Password is required";
            ok = false;
        }
        setErrors(e);
        return ok;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);

        try {
            const { data } = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password },
                { headers: { "Content-Type": "application/json" } }
            );
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("department", data.user.department);
            localStorage.setItem("role", data.user.role);
            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.message || "Server error. Try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center px-3">
            <div
                className="card shadow-lg border-0 w-100"
                style={{
                    maxWidth: "900px",
                    borderRadius: "20px",
                    transform: show ? "translateY(0)" : "translateY(-120px)",
                    opacity: show ? 1 : 0,
                    transition: "all 0.8s ease",
                    overflow: "hidden",
                }}
            >
                <div className="row g-0">
                    {/* Left Image with overlay gradient */}
                    <div className="col-md-6 d-none d-md-block position-relative">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                            alt="login"
                            className="img-fluid h-100 w-100"
                            style={{ objectFit: "cover" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                background: "linear-gradient(to bottom right, rgba(0,0,0,0.5), rgba(0,0,0,0.2))",
                            }}
                        />
                        <div
                            className="position-absolute text-white"
                            style={{
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                textAlign: "center",
                                padding: "20px",
                            }}
                        >
                            <h2 className="fw-bold">Welcome Back!</h2>
                            <p>Securely sign in to your dashboard</p>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="col-12 col-md-6 d-flex align-items-center bg-light">
                        <div className="w-100 p-4 p-md-5 text-center">
                            <h3 className="fw-bold mb-3 text-primary">Sign In</h3>
                            <p className="text-muted mb-4">Enter your credentials to continue</p>

                            <form onSubmit={handleLogin}>

                                {/* Email */}
                                <div className="mb-3 position-relative">
                                    <input
                                        type="email"
                                        className={`form-control form-control-lg ${errors.email ? "is-invalid" : ""}`}
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    {errors.email && (
                                        <div className="invalid-feedback d-block">{errors.email}</div>
                                    )}
                                </div>

                                {/* Password */}
                                <div className="mb-3 position-relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className={`form-control form-control-lg ${errors.password ? "is-invalid" : ""}`}
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <span
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: "absolute",
                                            top: "50%",
                                            right: "15px",
                                            transform: "translateY(-50%)",
                                            cursor: "pointer",
                                            color: "#6c757d",
                                        }}
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                    {errors.password && (
                                        <div className="invalid-feedback d-block">{errors.password}</div>
                                    )}
                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    className="btn btn-gradient w-100 py-2 fw-bold rounded-pill"
                                    disabled={loading}
                                    style={{
                                        background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                        color: "#fff",
                                        border: "none",
                                        fontSize: "1.1rem",
                                    }}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>
                            </form>

                            {/* Footer */}
                            <p className="mt-4 text-muted">
                                &copy; {new Date().getFullYear()} Flipcode Solutions
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;