import { useState, useEffect } from "react";
import { Row, Col, Card, Table, Button, Form, Modal, Spinner, Badge, Container } from "react-bootstrap";

const AttendanceList = () => {
    const [show, setShow] = useState(false);
    const [selectedEmp, setSelectedEmp] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/attendance", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                setAttendance(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAttendance();
    }, []);

    const handleUpdate = (emp) => {
        setSelectedEmp(emp);
        setShow(true);
    };

    const saveUpdate = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/attendance/${selectedEmp._id}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                body: JSON.stringify({ status: selectedEmp.status }),
            });

            const data = await res.json();
            if (!res.ok) return alert(data.message);

            setAttendance(attendance.map(item =>
                item._id === selectedEmp._id ? { ...item, status: selectedEmp.status } : item
            ));
            setShow(false);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Container fluid className="mt-4 px-3 px-md-4">

            {/* HEADER */}
            <Row className="mb-4">
                <Col>
                    <h3 style={{ fontWeight: 700, letterSpacing: "0.5px" }}>📊 AttendanceList Dashboard</h3>
                    <p className="text-muted">Track employee attendance with a modern interface</p>
                </Col>
            </Row>

            {/* DASHBOARD CARDS */}
            <Row className="g-3 mb-4">
                <Col md={4}>
                    <Card className="shadow-lg text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#36b9cc,#1cc88a)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Total Records</h6>
                            <h3>{attendance.length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow-lg text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#1cc88a,#4e73df)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Present</h6>
                            <h3>{attendance.filter(a => a.status === "Present").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow-lg text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#e74a3b,#f6c23e)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Absent</h6>
                            <h3>{attendance.filter(a => a.status === "Absent").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* TABLE CARD */}
            <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                <Card.Header className="fw-bold text-white" style={{ background: "linear-gradient(135deg,#4e73df,#1cc88a)" }}>
                    Attendance History
                </Card.Header>
                <Card.Body>
                    {loading ? (
                        <div className="text-center p-4">
                            <Spinner animation="border" />
                            <p>Loading attendance...</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <Table hover responsive className="align-middle text-center mb-0">
                                <thead style={{ backgroundColor: "#f8f9fa" }}>
                                    <tr>
                                        <th>#</th>
                                        <th>Employee</th>
                                        <th>Date</th>
                                        <th>Check In</th>
                                        <th>Check Out</th>
                                        <th>Total Hours</th>
                                        {(user.role === "Admin" || user.role === "HR") && <th>Status</th>}
                                        {(user.role === "Admin" || user.role === "HR") && <th>Action</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendance.length === 0 ? (
                                        <tr>
                                            <td colSpan="8">No Records Found</td>
                                        </tr>
                                    ) : (
                                        attendance.map((item, index) => (
                                            <tr key={item._id}>
                                                <td>{index + 1}</td>
                                                <td className="fw-bold">{item.name}</td>
                                                <td>{item.date}</td>
                                                <td>{item.checkIn || "-"}</td>
                                                <td>{item.checkOut || "-"}</td>
                                                <td>
                                                    <Badge bg="info" text="dark">{item.totalHours || "-"}</Badge>
                                                </td>
                                                {(user.role === "Admin" || user.role === "HR") && (
                                                    <td>
                                                        <Badge
                                                            bg={
                                                                item.status === "Present" ? "success" :
                                                                    item.status === "Absent" ? "danger" :
                                                                        "warning"
                                                            }
                                                            style={{ fontSize: "0.9rem", padding: "0.5em 0.75em" }}
                                                        >
                                                            {item.status || "Pending"}
                                                        </Badge>
                                                    </td>
                                                )}
                                                {(user.role === "Admin" || user.role === "HR") && (
                                                    <td>
                                                        <Button
                                                            size="sm"
                                                            style={{ background: "linear-gradient(90deg,#4e73df,#1cc88a)", border: "none", boxShadow: "0 3px 10px rgba(0,0,0,0.2)" }}
                                                            onClick={() => handleUpdate(item)}
                                                        >
                                                            ✏ Update
                                                        </Button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    )}
                </Card.Body>
            </Card>

            {/* UPDATE MODAL */}
            <Modal show={show} onHide={() => setShow(false)} centered>
                <Modal.Header closeButton style={{ background: "#4e73df", color: "#fff" }}>
                    <Modal.Title>Update Attendance</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedEmp && (
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Employee</Form.Label>
                                <Form.Control value={selectedEmp.name} disabled />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Date</Form.Label>
                                <Form.Control value={selectedEmp.date} disabled />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label>Status</Form.Label>
                                <Form.Select
                                    value={selectedEmp.status}
                                    onChange={(e) =>
                                        setSelectedEmp({ ...selectedEmp, status: e.target.value })
                                    }
                                >
                                    <option>Present</option>
                                    <option>Absent</option>
                                    <option>Leave</option>
                                </Form.Select>
                            </Form.Group>
                        </Form>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
                    <Button variant="primary" style={{ background: "linear-gradient(90deg,#1cc88a,#36b9cc)", border: "none" }} onClick={saveUpdate}>Save</Button>
                </Modal.Footer>
            </Modal>

        </Container>
    );
};

export default AttendanceList;