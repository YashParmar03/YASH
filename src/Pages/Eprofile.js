import { useEffect, useState } from "react";
import { Row, Col, Card, Form, Badge, Alert, Spinner, Button } from "react-bootstrap";
import axios from "axios";

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getInitials = (fullName) => {
        if (!fullName) return "";
        return fullName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                if (!token) throw new Error("No token found, please login.");
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get("http://localhost:5000/api/profile", config);
                setProfile(data);
                setMessage("Profile loaded successfully ✅");
                setError("");
            } catch (err) {
                console.error("Profile fetch error:", err);
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center py-5">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    if (error) {
        return <Alert variant="danger">{error}</Alert>;
    }

    return (
        <div className="container-fluid py-4 px-3 px-md-5">
            {/* HEADER */}
            <Card
                className="mb-4 border-0 shadow-lg text-white"
                style={{
                    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
                    borderRadius: "15px",
                }}
            >
                <Card.Body className="d-flex flex-column flex-md-row align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-4">
                        {/* Avatar */}
                        <div
                            className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                width: "90px",
                                height: "90px",
                                fontSize: "32px",
                                fontWeight: "bold",
                                background: "rgba(255,255,255,0.25)",
                                boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
                            }}
                        >
                            {getInitials(profile.fullName)}
                        </div>

                        <div>
                            <h4 className="mb-1">{profile.fullName}</h4>
                            <div className="d-flex gap-2 flex-wrap">
                                <Badge bg="light" text="dark">
                                    {profile.department}
                                </Badge>
                                <Badge bg="dark">{profile.role.toUpperCase()}</Badge>
                                <Badge bg="info" text="dark">
                                    {profile.status || "Active"}
                                </Badge>
                            </div>
                        </div>
                    </div>

                </Card.Body>
            </Card>

            {message && <Alert variant="success">{message}</Alert>}

            <Row className="g-4">
                {/* PERSONAL INFO */}
                <Col lg={6}>
                    <Card className="shadow-sm border-0">
                        <Card.Body>
                            <h5 className="mb-4 text-primary border-bottom pb-2">Personal Information</h5>
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control type="text" value={profile.fullName} readOnly />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" value={profile.email} readOnly />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Mobile</Form.Label>
                                    <Form.Control type="text" value={profile.mobile} readOnly />
                                </Form.Group>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                {/* WORK INFO */}
                <Col lg={6}>
                    <Card className="shadow-sm border-0">
                        <Card.Body>
                            <h5 className="mb-4 text-success border-bottom pb-2">Work Information</h5>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <strong>Department</strong>
                                    <p className="text-muted">{profile.department}</p>
                                </Col>
                                <Col sm={6}>
                                    <strong>Designation</strong>
                                    <p className="text-muted">{profile.designation}</p>
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <strong>Branch</strong>
                                    <p className="text-muted">{profile.branch}</p>
                                </Col>
                                <Col sm={6}>
                                    <strong>Role</strong>
                                    <p className="text-muted">{profile.role}</p>
                                </Col>
                            </Row>

                            <Row>
                                <Col>
                                    <strong>Status</strong>
                                    <p className="text-success fw-bold">{profile.status || "Active"}</p>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Profile;