import React from "react";
import { Modal, Button } from "react-bootstrap";
import { FaSignOutAlt } from "react-icons/fa";

const LogoutModal = ({ showLogout, setShowLogout, handleLogout }) => (
    <Modal
        show={showLogout}
        onHide={() => setShowLogout(false)}
        backdrop="static"
        centered
        dialogClassName="logout-dialog"
        style={{ transition: "all 0.5s ease" }}
    >
        <div
            style={{
                transform: showLogout ? "translateY(0)" : "translateY(120px)",
                opacity: showLogout ? 1 : 0,
                transition: "all 0.5s ease",
                borderRadius: "20px",
                overflow: "hidden",
                background: "rgba(30, 30, 30, 0.95)", // darker, almost opaque background for readability
                backdropFilter: "blur(10px) saturate(180%)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
            }}
        >
            <Modal.Header
                closeButton
                style={{
                    background: "linear-gradient(135deg, #ff416c, #ff4b2b)",
                    color: "white",
                    borderBottom: "none",
                    justifyContent: "center",
                    padding: "1.5rem",
                }}
            >
                <Modal.Title
                    className="fw-bold fs-5 d-flex align-items-center gap-2"
                    style={{ textShadow: "0 2px 6px rgba(0,0,0,0.3)" }}
                >
                    <FaSignOutAlt /> Confirm Logout
                </Modal.Title>
            </Modal.Header>

            <Modal.Body
                className="text-center fs-6"
                style={{ padding: "2rem", color: "#fff" }} // fully visible white text
            >
                Are you sure you want to logout from your account?
            </Modal.Body>

            <Modal.Footer
                className="justify-content-center border-0"
                style={{ paddingBottom: "2rem" }}
            >
                <Button
                    variant="outline-light"
                    className="rounded-pill px-4 fw-semibold"
                    onClick={() => setShowLogout(false)}
                    style={{
                        transition: "0.3s",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
                        border: "1px solid rgba(255,255,255,0.3)",
                        backdropFilter: "blur(5px)",
                        color: "#fff",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    Cancel
                </Button>

                <Button
                    variant="danger"
                    className="rounded-pill px-4 fw-semibold ms-3"
                    onClick={handleLogout}
                    style={{
                        background: "linear-gradient(135deg, #ff4b2b, #ff416c)",
                        boxShadow: "0 8px 20px rgba(255,75,43,0.6)",
                        transition: "0.3s",
                        color: "#fff",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    Logout
                </Button>
            </Modal.Footer>
        </div>
    </Modal>
);

export default LogoutModal;