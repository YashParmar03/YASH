import { useEffect, useState } from "react";
import {
    Button,
    Modal,
    Form,
    Table,
    Row,
    Col,
    Container,
    Card,
    Spinner,
} from "react-bootstrap";
import { Navigate } from "react-router-dom";

function ManageEmployees() {
    const [show, setShow] = useState(false);
    const [editId, setEditId] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);

    const emptyForm = {
        fullName: "",
        email: "",
        mobile: "",
        employeeId: "",
        department: "IT",
        designation: "",
        joiningDate: "",
        branch: "",
        username: "",
        password: "",
        role: "Employee",
        status: "Active",
    };

    const [formData, setFormData] = useState(emptyForm);
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        if (token) fetchEmployees();
    }, [token]);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const res = await fetch("http://localhost:5000/api/employees", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message || "Failed to load employees");
            setEmployees(data);
        } catch (err) {
            console.error(err);
            alert("Server error");
        } finally {
            setLoading(false);
        }
    };

    if (!token || !user) return <Navigate to="/" replace />;
    if (!["Admin", "HR"].includes(user.role))
        return <Navigate to="/dashboard" replace />;

    const handleShow = () => {
        setShow(true);
        setEditId(null);
        setFormData(emptyForm);
    };
    const handleClose = () => {
        setShow(false);
        setEditId(null);
        setFormData(emptyForm);
    };
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const createEmployee = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/employees", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message || "Create failed");
            fetchEmployees();
            handleClose();
        } catch (err) {
            console.error(err);
        }
    };

    const updateEmployee = async () => {
        try {
            const payload = { ...formData };
            if (!payload.password) delete payload.password;
            const res = await fetch(`http://localhost:5000/api/employees/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message || "Update failed");
            fetchEmployees();
            handleClose();
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = (e) => { e.preventDefault(); editId ? updateEmployee() : createEmployee(); };
    const handleEdit = (emp) => {
        setFormData({ ...emp, joiningDate: emp.joiningDate ? emp.joiningDate.split("T")[0] : "", password: "" });
        setEditId(emp._id);
        setShow(true);
    };
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this employee?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/employees/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (!res.ok) return alert(data.message || "Delete failed");
            fetchEmployees();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container fluid className="p-3">
            <Card className="shadow-lg border-0 rounded-4">
                <Card.Body>

                    {/* HEADER */}
                    <Row className="mb-4 align-items-center">
                        <Col xs={12} md={6}>
                            <h4 className="fw-bold text-primary">👨‍💼 Manage Employees</h4>
                        </Col>
                        <Col xs={12} md={6} className="text-md-end text-start">
                            <Button
                                onClick={handleShow}
                                className="px-4 py-2 fw-bold rounded-pill"
                                style={{
                                    background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                    border: "none",
                                    color: "#fff",
                                }}
                            >
                                ➕ Add Employee
                            </Button>
                        </Col>
                    </Row>

                    {/* TABLE */}
                    {loading ? (
                        <div className="text-center p-5">
                            <Spinner animation="border" />
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <Table striped bordered hover className="align-middle shadow-sm">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th width="160">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="text-center text-muted py-3">
                                                No employees found
                                            </td>
                                        </tr>
                                    ) : (
                                        employees.map((emp) => (
                                            <tr key={emp._id}>
                                                <td className="fw-semibold">{emp.fullName}</td>
                                                <td>{emp.email}</td>
                                                <td>{emp.department || "-"}</td>
                                                <td>{emp.role}</td>
                                                <td>
                                                    <span className={`badge ${emp.status === "Active" ? "bg-success" : "bg-danger"} py-1 px-2`}>
                                                        {emp.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <Button
                                                        size="sm"
                                                        variant="outline-warning"
                                                        className="me-2 fw-bold"
                                                        onClick={() => handleEdit(emp)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline-danger"
                                                        className="fw-bold"
                                                        onClick={() => handleDelete(emp._id)}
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
            <Modal show={show} onHide={handleClose} size="lg" centered>
                <Modal.Header closeButton className="bg-primary text-white">
                    <Modal.Title>
                        {editId ? "✏️ Edit Employee" : "➕ Add Employee"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Full Name</Form.Label>
                                    <Form.Control name="fullName" value={formData.fullName} onChange={handleChange} required />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Email</Form.Label>
                                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Password</Form.Label>
                                    <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} placeholder={editId ? "Leave blank to keep same" : ""} required={!editId} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Mobile</Form.Label>
                                    <Form.Control name="mobile" value={formData.mobile} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Department</Form.Label>
                                    <Form.Select name="department" value={formData.department} onChange={handleChange} required>
                                        <option value="">Select Department</option>
                                        <option value="IT">IT</option>
                                        <option value="Accounts">Accounts</option>
                                        <option value="Management">Management</option>
                                        <option value="HR">HR</option>
                                        <option value="Sales">Sales</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Designation</Form.Label>
                                    <Form.Control name="designation" value={formData.designation} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Joining Date</Form.Label>
                                    <Form.Control type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Status</Form.Label>
                                    <Form.Select name="status" value={formData.status} onChange={handleChange}>
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Button
                            type="submit"
                            className="w-100 mt-4 fw-bold rounded-pill"
                            style={{
                                background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                border: "none",
                                color: "#fff",
                                fontSize: "1.1rem",
                                padding: "10px 0",
                            }}
                        >
                            {editId ? "Update Employee" : "Create Employee"}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
}

export default ManageEmployees;