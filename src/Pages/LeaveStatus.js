import React, { useEffect, useState } from "react";
import { Container, Table, Button, Badge, Card, Row, Col, Spinner } from "react-bootstrap";
import { FaCheckCircle, FaTimesCircle, FaClock, FaUser } from "react-icons/fa";

function LeaveStatus() {
    const user = JSON.parse(localStorage.getItem("user"));
    const userRole = user.role.toLowerCase();
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaves = async () => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:5000/api/leaves/${userRole}/${user._id}`);
            const data = await res.json();
            if (!res.ok) throw new Error(data.msg || data.error);

            const formattedLeaves = data.map((leave) => ({
                ...leave,
                role: leave.role.toLowerCase(),
            }));

            setLeaves(formattedLeaves);
        } catch (err) {
            console.error("Error fetching leaves:", err);
            alert("Error fetching leaves: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
        const interval = setInterval(fetchLeaves, 5000);
        return () => clearInterval(interval);
    }, [userRole, user._id]);

    const canTakeAction = (leave) => {
        const leaveRole = leave.role.toLowerCase();
        const isOwnLeave = leave.empId === user._id;

        if (userRole === "admin") return true;
        if (userRole === "hr" && leaveRole === "employee") return true;
        if (userRole === "hr" && leaveRole === "hr" && !isOwnLeave) return true;
        return false;
    };

    const updateStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/api/leaves/update/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status, role: userRole, userId: user._id }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.msg || data.error);

            setLeaves((prev) =>
                prev.map((leave) => (leave._id === id ? { ...leave, status } : leave))
            );
        } catch (err) {
            console.error("Error updating leave:", err);
            alert("Error updating leave: " + err.message);
        }
    };

    const renderStatus = (status) => {
        if (status === "Approved")
            return (
                <Badge bg="success" className="d-flex align-items-center justify-content-center">
                    <FaCheckCircle className="me-1" /> Approved
                </Badge>
            );
        if (status === "Rejected")
            return (
                <Badge bg="danger" className="d-flex align-items-center justify-content-center">
                    <FaTimesCircle className="me-1" /> Rejected
                </Badge>
            );
        return (
            <Badge bg="warning" text="dark" className="d-flex align-items-center justify-content-center">
                <FaClock className="me-1" /> Pending
            </Badge>
        );
    };

    const renderDuration = (duration) => {
        return duration === "Half Day" ? (
            <Badge bg="secondary">Half Day</Badge>
        ) : (
            <Badge bg="primary">Full Day</Badge>
        );
    };

    return (
        <Container fluid className="mt-5 px-3 px-md-5">
            <h4 className="mb-4 fw-bold text-center text-primary">📋 Leave Status Dashboard</h4>

            {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : leaves.length === 0 ? (
                <Card className="shadow-lg border-0 p-5 text-center">
                    <h5 className="text-muted mb-0">No leave requests found</h5>
                </Card>
            ) : (
                <Row className="g-4">
                    {leaves.map((leave) => (
                        <Col xs={12} md={6} lg={4} key={leave._id}>
                            <Card className="shadow-sm h-100 border-0">
                                <Card.Body>
                                    <Card.Title className="d-flex align-items-center mb-3">
                                        <FaUser className="me-2 text-primary" />
                                        {leave.empName}
                                    </Card.Title>

                                    <Card.Text>
                                        <strong>Leave Type:</strong> {leave.leaveType}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Duration:</strong> {renderDuration(leave.leaveDuration || "Full Day")}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>From:</strong> {new Date(leave.fromDate).toLocaleDateString()}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>To:</strong> {new Date(leave.toDate).toLocaleDateString()}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Reason:</strong> {leave.reason}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Applied By:</strong>{" "}
                                        <Badge bg="info" className="text-uppercase px-2 py-1 rounded-pill">
                                            {leave.role}
                                        </Badge>
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Status:</strong> {renderStatus(leave.status)}
                                    </Card.Text>

                                    {(userRole === "admin" || userRole === "hr") && leave.status === "Pending" && (
                                        <div className="d-flex justify-content-between mt-3">
                                            <Button
                                                size="sm"
                                                variant="success"
                                                disabled={!canTakeAction(leave)}
                                                onClick={() => updateStatus(leave._id, "Approved")}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                disabled={!canTakeAction(leave)}
                                                onClick={() => updateStatus(leave._id, "Rejected")}
                                            >
                                                Reject
                                            </Button>
                                        </div>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default LeaveStatus;