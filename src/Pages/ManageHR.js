import { useEffect, useState } from "react";
import { Button, Modal, Form, Table, Row, Col, Card, Spinner } from "react-bootstrap";

function ManageHR() {
    const [show, setShow] = useState(false);
    const [editId, setEditId] = useState(null);

    const emptyForm = {
        fullName: "",
        email: "",
        mobile: "",
        employeeId: "",
        department: "HR",
        designation: "",
        joiningDate: "",
        branch: "",
        username: "",
        password: "",
        role: "HR",
    };

    const [formData, setFormData] = useState(emptyForm);
    const [hrList, setHr] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchHr();
    }, []);

    const fetchHr = async () => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:5000/api/employees", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            const onlyHr = data.filter((u) => u.role === "HR");
            setHr(onlyHr);
        } catch (err) {
            console.error("Fetch HR error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleShow = () => {
        setFormData(emptyForm);
        setEditId(null);
        setShow(true);
    };
    const handleClose = () => setShow(false);
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = editId
                ? `http://localhost:5000/api/employees/${editId}`
                : "http://localhost:5000/api/employees";
            const method = editId ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                console.error("Save failed:", data.message);
                return;
            }

            fetchHr();
            handleClose();
        } catch (err) {
            console.error("Save HR error:", err);
        }
    };

    const handleEdit = (hr) => {
        setFormData({
            ...hr,
            joiningDate: hr.joiningDate ? hr.joiningDate.split("T")[0] : "",
            password: "",
        });
        setEditId(hr._id);
        setShow(true);
    };

    const handleDelete = async (id) => {
        try {
            await fetch(`http://localhost:5000/api/employees/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchHr();
        } catch (err) {
            console.error("Delete HR error:", err);
        }
    };

    return (
        <div className="container-fluid mt-4">
            <Card className="shadow-lg rounded-4">
                <Card.Body>
                    {/* HEADER */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h3 className="fw-bold text-primary">👩‍💼 Manage HR</h3>
                        <Button
                            onClick={handleShow}
                            className="px-4 py-2 fw-bold rounded-pill"
                            style={{
                                background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                border: "none",
                                color: "#fff",
                            }}
                        >
                            + Add HR
                        </Button>
                    </div>

                    {/* TABLE */}
                    {loading ? (
                        <div className="text-center py-5">
                            <Spinner animation="border" />
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <Table striped bordered hover className="align-middle shadow-sm">
                                <thead className="table-dark">
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Mobile</th>
                                        <th>Emp ID</th>
                                        <th>Designation</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {hrList.length === 0 ? (
                                        <tr>
                                            <td colSpan="7" className="text-center text-muted py-3">
                                                No HR Found
                                            </td>
                                        </tr>
                                    ) : (
                                        hrList.map((hr, index) => (
                                            <tr key={hr._id} className="align-middle">
                                                <td className="fw-semibold">{index + 1}</td>
                                                <td>{hr.fullName}</td>
                                                <td>{hr.email}</td>
                                                <td>{hr.mobile}</td>
                                                <td>{hr.employeeId}</td>
                                                <td>{hr.designation}</td>
                                                <td>
                                                    <Button
                                                        size="sm"
                                                        variant="outline-warning"
                                                        className="me-2 fw-bold"
                                                        onClick={() => handleEdit(hr)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline-danger"
                                                        className="fw-bold"
                                                        onClick={() => handleDelete(hr._id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    )}
                </Card.Body>
            </Card>

            {/* MODAL FORM */}
            <Modal show={show} onHide={handleClose} centered size="lg">
                <Modal.Header closeButton className="bg-primary text-white">
                    <Modal.Title>{editId ? "✏️ Edit HR" : "➕ Add HR"}</Modal.Title>
                </Modal.Header>

                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Full Name</Form.Label>
                                    <Form.Control
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Mobile</Form.Label>
                                    <Form.Control
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">HR ID</Form.Label>
                                    <Form.Control
                                        name="employeeId"
                                        value={formData.employeeId}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Designation</Form.Label>
                                    <Form.Control
                                        name="designation"
                                        value={formData.designation}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Joining Date</Form.Label>
                                    <Form.Control
                                        type="date"
                                        name="joiningDate"
                                        value={formData.joiningDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Username</Form.Label>
                                    <Form.Control
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="fw-bold"
                            style={{
                                background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                border: "none",
                                color: "#fff",
                            }}
                        >
                            {editId ? "Update" : "Save"}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
}

export default ManageHR;