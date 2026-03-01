import { useState, useEffect } from "react";
import { Button, Modal, Form, Table, Row, Col, Card, Badge } from "react-bootstrap";

function RoleManagement() {
    const [show, setShow] = useState(false);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newRole, setNewRole] = useState("");

    const token = localStorage.getItem("token");
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/roles", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                if (!res.ok) { alert(data.message); return; }
                setUsers(data);
            } catch (err) { console.error("Fetch users error:", err); }
        };
        fetchUsers();
    }, []);

    const handleOpen = (user) => {
        setSelectedUser(user);
        setNewRole(user.role);
        setShow(true);
    };
    const handleClose = () => { setShow(false); setSelectedUser(null); };
    const handleSave = async () => {
        if (!selectedUser) return;
        try {
            const res = await fetch(
                `http://localhost:5000/api/roles/${selectedUser._id}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                    body: JSON.stringify({ role: newRole }),
                }
            );
            const updated = await res.json();
            if (!res.ok) { alert(updated.message); return; }
            setUsers(users.map((u) => u._id === updated._id ? { ...u, role: updated.role } : u));
            handleClose();
        } catch (err) { console.error("Update role error:", err); }
    };

    if (loggedUser?.role !== "Admin") {
        return (
            <div className="container mt-5 text-center">
                <h3 className="text-danger fw-bold">Access Denied</h3>
                <p>Only Admin can manage roles.</p>
            </div>
        );
    }

    const filteredUsers = users.filter((u) => u.role === "HR" || u.role === "Employee");

    return (
        <div className="container-fluid mt-4 px-3 px-md-4">

            {/* Page Header */}
            <Row className="mb-4 align-items-center">
                <Col>
                    <h3 className="fw-bold text-primary">🛡 Role Management</h3>
                </Col>
            </Row>

            {/* Users Table Card */}
            <Card className="shadow-lg rounded-4 border-0">
                <Card.Body className="p-0">
                    <div className="table-responsive">
                        <Table hover bordered className="mb-0 align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-3">No Users Found</td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((user, index) => (
                                        <tr key={user._id} className="align-middle">
                                            <td className="fw-semibold">{index + 1}</td>
                                            <td className="fw-semibold">{user.fullName}</td>
                                            <td>{user.email}</td>
                                            <td>{user.department}</td>
                                            <td>
                                                <Badge
                                                    pill
                                                    bg={user.role === "HR" ? "warning" : "success"}
                                                    text={user.role === "HR" ? "dark" : ""}
                                                    className="px-3 py-2 fs-6"
                                                >
                                                    {user.role}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button
                                                    size="sm"
                                                    style={{
                                                        background: "linear-gradient(90deg, #4e73df, #1cc88a)",
                                                        border: "none",
                                                        color: "#fff",
                                                        fontWeight: "600",
                                                        minWidth: "110px",
                                                    }}
                                                    onClick={() => handleOpen(user)}
                                                >
                                                    Change Role
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </Table>
                    </div>
                </Card.Body>
            </Card>

            {/* Modal */}
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton className="bg-primary text-white">
                    <Modal.Title className="fw-bold">Assign Role</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold">User</Form.Label>
                            <Form.Control value={selectedUser?.fullName || ""} disabled />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold">Select Role</Form.Label>
                            <Form.Select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                                <option value="Employee">Employee</option>
                                <option value="HR">HR</option>
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" className="fw-semibold" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button
                        style={{
                            background: "linear-gradient(90deg, #1cc88a, #36b9cc)",
                            border: "none",
                            color: "#fff",
                            fontWeight: "600",
                        }}
                        onClick={handleSave}
                    >
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default RoleManagement;