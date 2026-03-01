import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaPaperPlane, FaUser, FaCalendarAlt, FaFileAlt } from "react-icons/fa";

function LeaveApply() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")); // login user

    const [formData, setFormData] = useState({
        leaveType: "",
        fromDate: "",
        toDate: "",
        reason: "",
        leaveDuration: "Full Day",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("http://localhost:5000/api/leaves/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    empId: user._id,
                    empName: user.fullName,
                    role: user.role.toLowerCase(),
                    leaveType: formData.leaveType,
                    fromDate: formData.fromDate,
                    toDate: formData.leaveDuration === "Half Day" ? formData.fromDate : formData.toDate,
                    leaveDuration: formData.leaveDuration,
                    reason: formData.reason,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.msg || data.error);

            alert(data.msg);
            setFormData({
                leaveType: "",
                fromDate: "",
                toDate: "",
                reason: "",
                leaveDuration: "Full Day",
            });

            navigate("/LeaveStatus");
        } catch (err) {
            console.error("Error applying leave:", err);
            alert("Error applying leave: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid className="mt-5 px-3 px-md-5">
            <Row className="justify-content-center">
                <Col xs={12} md={10} lg={8}>
                    <Card className="shadow-lg border-0 rounded-4">
                        {/* HEADER */}
                        <Card.Header
                            className="text-center py-4 rounded-top-4"
                            style={{ background: "linear-gradient(135deg,#4e73df,#1cc88a)", color: "#fff" }}
                        >
                            <h4 className="mb-0 fw-bold d-flex align-items-center justify-content-center gap-2">
                                <FaFileAlt size={22} /> Leave Application Form
                            </h4>
                        </Card.Header>

                        <Card.Body className="p-4">
                            <Form onSubmit={handleSubmit}>
                                {/* Employee Name */}
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <FaUser className="text-white bg-primary p-1 rounded-circle" />
                                        Employee Name
                                    </Form.Label>
                                    <Form.Control type="text" value={user?.fullName} disabled
                                        style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    />
                                </Form.Group>

                                {/* Leave Type */}
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold">Leave Type</Form.Label>
                                    <Form.Select
                                        name="leaveType"
                                        value={formData.leaveType}
                                        onChange={handleChange}
                                        required
                                        style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    >
                                        <option value="">Select Leave Type</option>
                                        <option value="Casual Leave">Casual Leave</option>
                                        <option value="Sick Leave">Sick Leave</option>
                                        <option value="Earned Leave">Earned Leave</option>
                                    </Form.Select>
                                </Form.Group>

                                {/* Leave Duration */}
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold">Leave Duration</Form.Label>
                                    <Form.Select
                                        name="leaveDuration"
                                        value={formData.leaveDuration}
                                        onChange={handleChange}
                                        style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    >
                                        <option value="Full Day">Full Day</option>
                                        <option value="Half Day">Half Day</option>
                                    </Form.Select>
                                </Form.Group>

                                {/* Dates */}
                                <Row className="mb-4">
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                                <FaCalendarAlt className="text-success" /> From Date
                                            </Form.Label>
                                            <Form.Control
                                                type="date"
                                                name="fromDate"
                                                value={formData.fromDate}
                                                onChange={handleChange}
                                                required
                                                style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                            />
                                        </Form.Group>
                                    </Col>

                                    {formData.leaveDuration === "Full Day" && (
                                        <Col md={6}>
                                            <Form.Group>
                                                <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                                    <FaCalendarAlt className="text-danger" /> To Date
                                                </Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    name="toDate"
                                                    value={formData.toDate}
                                                    onChange={handleChange}
                                                    required
                                                    style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                                />
                                            </Form.Group>
                                        </Col>
                                    )}
                                </Row>

                                {/* Reason */}
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold">Reason</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        name="reason"
                                        value={formData.reason}
                                        onChange={handleChange}
                                        placeholder="Enter reason..."
                                        required
                                        style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    />
                                </Form.Group>

                                {/* BUTTON */}
                                <div className="d-grid">
                                    <Button
                                        type="submit"
                                        variant="success"
                                        size="lg"
                                        disabled={loading}
                                        style={{ borderRadius: "12px", fontWeight: "600", padding: "12px 0", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                                    >
                                        <FaPaperPlane className="me-2" />
                                        {loading ? "Applying..." : "Apply Leave"}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default LeaveApply;