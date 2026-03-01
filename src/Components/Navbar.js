
import React, { useState } from "react";
import { Dropdown, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import LogoutModal from "./LogoutModal";
import { FaUserCircle } from "react-icons/fa";

const Navbar = ({ onMenuClick }) => {
    const [showLogout, setShowLogout] = useState(false);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user")) || {};
    const role = user?.role || "Employee";

    const handleLogout = () => {
        setShowLogout(false);
        setTimeout(() => {
            localStorage.clear();
            navigate("/", { replace: true });
        }, 300);
    };

    const goToProfile = () => navigate("/Eprofile");
    const goToSettings = () => navigate("/settings");

    const roleColor =
        role === "Admin" ? "bg-danger" :
            role === "HR" ? "bg-primary" :
                "bg-success";

    return (
        <>
            <nav className="navbar navbar-expand navbar-dark bg-dark fixed-top shadow-lg px-4 py-2">
                {/* LEFT */}
                <div className="d-flex align-items-center gap-3">
                    <button
                        className="btn btn-outline-light d-lg-none rounded-circle shadow-sm"
                        onClick={onMenuClick}
                    >
                        <i className="bi bi-list fs-4"></i>
                    </button>

                    <span className="navbar-brand fw-bold fs-4 text-gradient-primary">
                        HR<span className="text-info">Desk</span>
                    </span>
                </div>

                {/* RIGHT */}
                <div className="ms-auto">
                    <Dropdown align="end">
                        <Dropdown.Toggle
                            variant="dark"
                            className="border-0 d-flex align-items-center gap-2 px-3 py-1 rounded-pill shadow-sm"
                        >
                            <FaUserCircle size={35} className="text-light" />
                            <div className="text-start d-none d-md-block">
                                <div className="fw-semibold text-light lh-sm">{user?.fullName || "User"}</div>
                                <Badge className={`${roleColor} px-3 py-1 mt-1 rounded-pill fs-7 shadow-sm`}>
                                    {role}
                                </Badge>
                            </div>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="shadow-lg rounded-4 mt-2 p-0 overflow-hidden">
                            <div className="text-center px-3 py-3 border-bottom bg-gradient-dark text-light">
                                <div className="fw-bold fs-6">{user?.fullName || "User"}</div>
                                <Badge className={`${roleColor} px-3 py-1 mt-1 rounded-pill shadow`}>
                                    {role}
                                </Badge>
                            </div>

                            <Dropdown.Item
                                onClick={goToProfile}
                                className="py-2 d-flex align-items-center gap-2 hover-bg-light"
                            >
                                <i className="bi bi-person text-primary fs-5"></i>
                                My Profile
                            </Dropdown.Item>

                            <Dropdown.Divider />

                            <Dropdown.Item
                                onClick={() => setShowLogout(true)}
                                className="py-2 d-flex align-items-center gap-2 text-danger fw-semibold hover-bg-light"
                            >
                                <i className="bi bi-box-arrow-right fs-5"></i>
                                Logout
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </nav>

            <LogoutModal
                showLogout={showLogout}
                setShowLogout={setShowLogout}
                handleLogout={handleLogout}
            />

            {/* STYLES */}
            <style>
                {`
                    .text-gradient-primary {
                        background: linear-gradient(90deg, #4e73df, #1cc88a);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }

                    .hover-bg-light:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                        border-radius: 0.5rem;
                    }

                    .bg-gradient-dark {
                        background: linear-gradient(90deg, #1e1e2f, #2c2c3c);
                    }
                `}
            </style>
        </>
    );
};

export default Navbar;