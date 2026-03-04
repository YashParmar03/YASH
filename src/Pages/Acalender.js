import { useEffect, useState } from "react";
import { Row, Col, Card, Button, Form, Table, Modal, Container, Badge } from "react-bootstrap";

function ACalendar() {
    const [show, setShow] = useState(false);
    const [events, setEvents] = useState([]);

    const [newEvent, setNewEvent] = useState({
        date: "",
        title: "",
        type: "Meeting",
        department: "IT"
    });

    // Fetch Events
    const fetchEvents = async () => {
        const res = await fetch("http://localhost:5000/api/events");
        const data = await res.json();
        setEvents(data);
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleAddEvent = async () => {
        if (!newEvent.date || !newEvent.title) return alert("Fill all fields");

        await fetch("http://localhost:5000/api/events/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEvent)
        });

        setNewEvent({ date: "", title: "", type: "Meeting", department: "IT" });
        setShow(false);
        fetchEvents();
    };

    return (
        <Container fluid className="p-3">

            {/* HEADER */}
            <Row className="mb-4 align-items-center">
                <Col>
                    <h3 style={{ fontWeight: "700" }}>📅 Admin & Hr Calendar Dashboard</h3>
                    <p className="text-muted">Admin & HR can manage events efficiently</p>
                </Col>
                <Col className="text-end">
                    <Button size="lg" style={{ background: "linear-gradient(90deg, #4e73df, #1cc88a)", border: "none" }} onClick={() => setShow(true)}>
                        ➕ Add Event
                    </Button>
                </Col>
            </Row>

            {/* STATS CARDS */}
            <Row className="g-3 mb-4">
                <Col md={4}>
                    <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                        <Card.Body className="text-center">
                            <small className="text-muted">Total Events</small>
                            <h3 className="text-primary fw-bold">{events.length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                        <Card.Body className="text-center">
                            <small className="text-muted">Meetings</small>
                            <h3 className="text-success fw-bold">{events.filter(e => e.type === "Meeting").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                        <Card.Body className="text-center">
                            <small className="text-muted">Holidays</small>
                            <h3 className="text-danger fw-bold">{events.filter(e => e.type === "Holiday").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* EVENTS TABLE */}
            <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                <Card.Header className="fw-bold text-white" style={{ background: "linear-gradient(135deg, #1cc88a, #36b9cc)" }}>
                    Upcoming Events
                </Card.Header>
                <Card.Body>
                    <Table hover responsive className="align-middle">
                        <thead style={{ backgroundColor: "#f8f9fa" }}>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Event</th>
                                <th>Type</th>
                                <th>Department</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((e, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td>{e.date}</td>
                                    <td>{e.title}</td>
                                    <td>
                                        <Badge bg={e.type === "Holiday" ? "danger" : "success"} style={{ fontSize: "0.9rem" }}>
                                            {e.type}
                                        </Badge>
                                    </td>
                                    <td>
                                        <Badge bg="info" text="dark" style={{ fontSize: "0.9rem" }}>
                                            {e.department}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {/* ADD EVENT MODAL */}
            <Modal show={show} onHide={() => setShow(false)} centered>
                <Modal.Header closeButton style={{ background: "#4e73df", color: "white", borderTopLeftRadius: "8px", borderTopRightRadius: "8px" }}>
                    <Modal.Title>Add New Event</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Date</Form.Label>
                            <Form.Control
                                type="date"
                                value={newEvent.date}
                                onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Type</Form.Label>
                            <Form.Select
                                value={newEvent.type}
                                onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                            >
                                <option>Meeting</option>
                                <option>Holiday</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Department</Form.Label>
                            <Form.Select
                                value={newEvent.department}
                                onChange={e => setNewEvent({ ...newEvent, department: e.target.value })}
                            >
                                <option>IT</option>
                                <option>Accounts</option>
                                <option>Management</option>
                                <option>HR</option>
                                <option>Sales</option>
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
                    <Button variant="primary" style={{ background: "linear-gradient(90deg, #4e73df, #1cc88a)", border: "none" }} onClick={handleAddEvent}>Save</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default ACalendar;