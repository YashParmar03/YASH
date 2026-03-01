import { useEffect, useState } from "react";
import { Card, Table, Row, Col, Badge, Spinner } from "react-bootstrap";
import { FaCalendarAlt, FaBriefcase, FaUmbrellaBeach } from "react-icons/fa";

const ECalendar = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [department, setDepartment] = useState("");

    // Load department from localStorage
    useEffect(() => {
        const dept = localStorage.getItem("department");
        if (dept) setDepartment(dept);
    }, []);

    // Fetch Events
    useEffect(() => {
        if (!department) {
            setLoading(false);
            return;
        }

        const fetchEvents = async () => {
            try {
                const res = await fetch(
                    `http://localhost:5000/api/events/department/${department}`
                );
                if (!res.ok) throw new Error("Failed to fetch events");
                const data = await res.json();
                setEvents(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [department]);

    return (
        <div className="container-fluid mt-4 px-3">

            {/* ---------- HEADER ---------- */}
            <h3 className="fw-bold mb-4 d-flex align-items-center">
                <FaCalendarAlt size={28} className="me-2 text-primary" />
                {department ? `${department} Department Calendar` : "Employee Calendar"}
            </h3>

            {/* ---------- SUMMARY CARDS ---------- */}
            <Row className="g-3 mb-4">
                <Col md={4}>
                    <Card className="shadow-lg border-0 text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#36b9cc,#1cc88a)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Total Events</h6>
                            <h3 className="fw-bold">{events.length}</h3>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="shadow-lg border-0 text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#198754,#20c997)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Meetings</h6>
                            <h3 className="fw-bold">{events.filter(e => e.type === "Meeting").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="shadow-lg border-0 text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#dc3545,#e4606d)", color: "#fff" }}>
                        <Card.Body>
                            <h6>Holidays</h6>
                            <h3 className="fw-bold">{events.filter(e => e.type === "Holiday").length}</h3>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* ---------- EVENTS TABLE ---------- */}
            <Card className="shadow-lg border-0">
                <Card.Body>
                    <h5 className="fw-semibold mb-3">Upcoming Events</h5>

                    {loading ? (
                        <div className="text-center py-4">
                            <Spinner animation="border" />
                            <p className="mt-2">Loading events...</p>
                        </div>
                    ) : events.length > 0 ? (
                        <div className="table-responsive">
                            <Table bordered hover responsive className="align-middle text-center">
                                <thead style={{ background: "linear-gradient(90deg,#36b9cc,#1cc88a)", color: "#fff" }}>
                                    <tr>
                                        <th>#</th>
                                        <th>Date</th>
                                        <th>Event</th>
                                        <th>Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {events.map((e, i) => (
                                        <tr key={e._id || i} style={{ transition: "all 0.3s", cursor: "pointer" }}>
                                            <td>{i + 1}</td>
                                            <td>{e.date}</td>
                                            <td className="fw-bold">{e.title}</td>
                                            <td>
                                                {e.type === "Meeting" ? (
                                                    <Badge
                                                        bg="success"
                                                        style={{
                                                            padding: "0.4em 0.8em",
                                                            borderRadius: "12px",
                                                            fontWeight: 500,
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "4px",
                                                            boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
                                                        }}
                                                    >
                                                        <FaBriefcase /> Meeting
                                                    </Badge>
                                                ) : (
                                                    <Badge
                                                        bg="danger"
                                                        style={{
                                                            padding: "0.4em 0.8em",
                                                            borderRadius: "12px",
                                                            fontWeight: 500,
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "4px",
                                                            boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
                                                        }}
                                                    >
                                                        <FaUmbrellaBeach /> Holiday
                                                    </Badge>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    ) : (
                        <p className="text-center text-muted mt-3">
                            No events for {department || "your"} department
                        </p>
                    )}
                </Card.Body>
            </Card>
        </div>
    );
};

export default ECalendar;