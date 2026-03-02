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
    Toast,
    ToastContainer,
} from "react-bootstrap";
import { Navigate } from "react-router-dom";

function ManageEmployees() {
    const [show, setShow] = useState(false);
    const [editId, setEditId] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);

    // ✅ Toast state
    const [toast, setToast] = useState({
        show: false,
        message: "",
        variant: "success",
    });

    const showToast = (message, variant = "success") => {
        setToast({ show: true, message, variant });
        setTimeout(() => {
            setToast({ show: false, message: "", variant: "success" });
        }, 2000);
    };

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
            if (!res.ok) return showToast(data.message, "danger");
            setEmployees(data);
        } catch (err) {
            showToast("Server error", "danger");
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

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const createEmployee = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/employees", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (!res.ok) return showToast(data.message, "danger");

            fetchEmployees();
            handleClose();
            showToast("Employee created successfully ✅");
        } catch {
            showToast("Server error", "danger");
        }
    };

    const updateEmployee = async () => {
        try {
            const payload = { ...formData };
            if (!payload.password) delete payload.password;

            const res = await fetch(
                `http://localhost:5000/api/employees/${editId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                }
            );

            const data = await res.json();
            if (!res.ok) return showToast(data.message, "danger");

            fetchEmployees();
            handleClose();
            showToast("Employee updated successfully ✏️");
        } catch {
            showToast("Server error", "danger");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        editId ? updateEmployee() : createEmployee();
    };

    const handleEdit = (emp) => {
        setFormData({
            ...emp,
            joiningDate: emp.joiningDate
                ? emp.joiningDate.split("T")[0]
                : "",
            password: "",
        });
        setEditId(emp._id);
        setShow(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this employee?")) return;

        try {
            const res = await fetch(
                `http://localhost:5000/api/employees/${id}`,
                {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            const data = await res.json();
            if (!res.ok) return showToast(data.message, "danger");

            fetchEmployees();
            showToast("Employee deleted successfully 🗑️");
        } catch {
            showToast("Server error", "danger");
        }
    };

    return (
        <Container fluid className="p-3">

            {/* ✅ Toast Right Side */}
            <ToastContainer position="top-end" className="p-3">
                <Toast bg={toast.variant} show={toast.show}>
                    <Toast.Body className="text-white fw-semibold">
                        {toast.message}
                    </Toast.Body>
                </Toast>
            </ToastContainer>

            <Card className="shadow-lg border-0 rounded-4">
                <Card.Body>

                    <Row className="mb-4 align-items-center">
                        <Col md={6}>
                            <h4 className="fw-bold text-primary">
                                👨‍💼 Manage Employees
                            </h4>
                        </Col>
                        <Col md={6} className="text-md-end">
                            <Button
                                onClick={handleShow}
                                className="px-4 py-2 fw-bold rounded-pill"
                                style={{
                                    background:
                                        "linear-gradient(90deg, #4e73df, #1cc88a)",
                                    border: "none",
                                }}
                            >
                                ➕ Add Employee
                            </Button>
                        </Col>
                    </Row>

                    {loading ? (
                        <div className="text-center p-5">
                            <Spinner animation="border" />
                        </div>
                    ) : (
                        <Table striped bordered hover>
                            <thead className="table-dark">
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((emp) => (
                                    <tr key={emp._id}>
                                        <td>{emp.fullName}</td>
                                        <td>{emp.email}</td>
                                        <td>{emp.department}</td>
                                        <td>{emp.role}</td>
                                        <td>{emp.status}</td>
                                        <td>
                                            <Button
                                                size="sm"
                                                variant="warning"
                                                onClick={() => handleEdit(emp)}
                                            >
                                                Edit
                                            </Button>{" "}
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                onClick={() =>
                                                    handleDelete(emp._id)
                                                }
                                            >
                                                Delete
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>

            {/* ✅ FULL FORM RESTORED */}
            <Modal show={show} onHide={handleClose} size="lg" centered>
                <Modal.Header closeButton className="bg-primary text-white">
                    <Modal.Title>
                        {editId ? "Edit Employee" : "Add Employee"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder={
                                        editId
                                            ? "Leave blank to keep same"
                                            : ""
                                    }
                                    required={!editId}
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Mobile</Form.Label>
                                <Form.Control
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Department</Form.Label>
                                <Form.Select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="IT">IT</option>
                                    <option value="Accounts">Accounts</option>
                                    <option value="Management">Management</option>
                                    <option value="HR">HR</option>
                                    <option value="Sales">Sales</option>
                                </Form.Select>
                            </Col>

                            <Col md={6}>
                                <Form.Label>Designation</Form.Label>
                                <Form.Control
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Joining Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="joiningDate"
                                    value={formData.joiningDate}
                                    onChange={handleChange}
                                />
                            </Col>

                            <Col md={6}>
                                <Form.Label>Status</Form.Label>
                                <Form.Select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option>Active</option>
                                    <option>Inactive</option>
                                </Form.Select>
                            </Col>
                        </Row>

                        <Button
                            type="submit"
                            className="w-100 mt-4 fw-bold"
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