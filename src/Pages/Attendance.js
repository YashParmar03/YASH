import { useState, useEffect } from "react";
import { Card, Button, Table, Row, Col, Container, Badge } from "react-bootstrap";

const Attendance = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const [checkInTime, setCheckInTime] = useState(null);
    const [checkOutTime, setCheckOutTime] = useState(null);
    const [timer, setTimer] = useState(0);
    const [attendanceHistory, setAttendanceHistory] = useState([]);
    const [todayRecord, setTodayRecord] = useState(null);

    const [onLeave, setOnLeave] = useState(false);
    const [leaveInfo, setLeaveInfo] = useState(null);
    const [loadingLeave, setLoadingLeave] = useState(true);

    const today = new Date().toISOString().split("T")[0];

    // ------------------ FETCH ATTENDANCE ------------------
    const fetchAttendance = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://localhost:5000/api/attendance", {
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            });
            const data = await res.json();
            if (!Array.isArray(data)) return setAttendanceHistory([]);
            setAttendanceHistory(data);

            const record = data.find(
                (a) => a.date === today && a.name === (user?.fullName || "Employee")
            );
            if (record) {
                setTodayRecord(record);
                setCheckInTime(new Date(`${record.date} ${record.checkIn}`).getTime());
                if (record.checkOut) setCheckOutTime(new Date(`${record.date} ${record.checkOut}`).getTime());
            }
        } catch (err) {
            console.error("Attendance error:", err);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, [user]);

    // ------------------ CHECK LEAVE ------------------
    useEffect(() => {
        const checkLeave = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`http://localhost:5000/api/leaves/today/${user._id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                if (data.onLeave) {
                    setOnLeave(true);
                    setLeaveInfo(data.leave);
                } else {
                    setOnLeave(false);
                    setLeaveInfo(null);
                }
            } catch (err) {
                console.error("Leave check error:", err);
            } finally {
                setLoadingLeave(false);
            }
        };
        checkLeave();
    }, [user]);

    // ------------------ TIMER ------------------
    useEffect(() => {
        let interval = null;
        if (checkInTime && !checkOutTime) {
            interval = setInterval(() => setTimer(Math.floor((Date.now() - checkInTime) / 1000)), 1000);
        }
        return () => clearInterval(interval);
    }, [checkInTime, checkOutTime]);

    const formatTime = (seconds) => {
        const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        return `${h}:${m}:${s}`;
    };

    // ------------------ CHECK IN ------------------
    const handleCheckIn = async () => {
        if (onLeave) return alert("🚫 You are on Approved Leave today!");
        if (todayRecord) return alert("Already checked in today!");

        const checkInTimestamp = Date.now();
        setCheckInTime(checkInTimestamp);
        setCheckOutTime(null);
        setTimer(0);

        const token = localStorage.getItem("token");
        const newEntry = {
            name: user?.fullName || "Employee",
            date: today,
            checkIn: new Date(checkInTimestamp).toLocaleTimeString(),
        };

        try {
            const res = await fetch("http://localhost:5000/api/attendance", {
                method: "POST",
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                body: JSON.stringify(newEntry),
            });
            const savedEntry = await res.json();
            // ✅ REFRESH ATTENDANCE FROM BACKEND
            fetchAttendance();
            setTodayRecord(savedEntry);
        } catch (err) {
            console.error("Check-in error:", err);
        }
    };

    // ------------------ CHECK OUT ------------------
    const handleCheckOut = async () => {
        if (onLeave) return alert("🚫 You are on Approved Leave today!");
        if (!checkInTime) return alert("Check in first!");
        if (todayRecord && todayRecord.checkOut) return alert("Already checked out!");

        const outTime = Date.now();
        setCheckOutTime(outTime);

        const newEntry = {
            name: user?.fullName || "Employee",
            date: today,
            checkIn: new Date(checkInTime).toLocaleTimeString(),
            checkOut: new Date(outTime).toLocaleTimeString(),
            totalHours: formatTime(Math.floor((outTime - checkInTime) / 1000)),
        };

        const token = localStorage.getItem("token");
        try {
            const res = await fetch("http://localhost:5000/api/attendance", {
                method: "POST",
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
                body: JSON.stringify(newEntry),
            });
            const savedEntry = await res.json();
            // ✅ REFRESH ATTENDANCE FROM BACKEND
            fetchAttendance();
            setTodayRecord(savedEntry);
        } catch (err) {
            console.error("Check-out error:", err);
        }
    };

    return (
        <Container fluid className="p-3">
            {/* HEADER */}
            <Row className="mb-4">
                <Col>
                    <h3 style={{ fontWeight: 700, letterSpacing: "0.5px" }}>🕒 My Attendance Dashboard</h3>
                    <p className="text-muted">Track your check-ins, check-outs, and attendance history</p>
                </Col>
            </Row>

            {/* TIMER CARD */}
            <Card className="mb-4 shadow-lg border-0 text-center" style={{ borderRadius: "15px", background: "linear-gradient(135deg, #1cc88a, #36b9cc)", color: "#fff" }}>
                <Card.Body>
                    <h1 style={{ fontSize: "3rem", fontWeight: 700 }}>{formatTime(timer)}</h1>

                    {onLeave && (
                        <h5 className="fw-bold mt-2">
                            ❌ On Leave Today <Badge bg="danger">{leaveInfo?.leaveDuration}</Badge>
                        </h5>
                    )}

                    <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
                        <Button
                            size="lg"
                            style={{ background: "linear-gradient(90deg, #4e73df, #1cc88a)", border: "none", boxShadow: "0 5px 15px rgba(0,0,0,0.3)" }}
                            disabled={loadingLeave || onLeave || todayRecord}
                            onClick={handleCheckIn}
                        >
                            ✅ Check In
                        </Button>

                        <Button
                            size="lg"
                            style={{ background: "linear-gradient(90deg, #e74a3b, #f6c23e)", border: "none", boxShadow: "0 5px 15px rgba(0,0,0,0.3)" }}
                            disabled={loadingLeave || onLeave || !checkInTime || todayRecord?.checkOut}
                            onClick={handleCheckOut}
                        >
                            🛑 Check Out
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            {/* ATTENDANCE HISTORY TABLE */}
            <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                <Card.Header className="fw-bold text-white" style={{ background: "linear-gradient(135deg, #4e73df, #1cc88a)" }}>
                    📄 Attendance History
                </Card.Header>
                <Card.Body>
                    <Table hover responsive className="align-middle mb-0">
                        <thead style={{ backgroundColor: "#f8f9fa" }}>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Total Hours</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendanceHistory.map((item, index) => (
                                <tr key={item._id || index}>
                                    <td>{index + 1}</td>
                                    <td>{item.date}</td>
                                    <td>{item.checkIn}</td>
                                    <td>{item.checkOut || "-"}</td>
                                    <td>
                                        <Badge bg="info" text="dark">
                                            {item.totalHours || "-"}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Attendance;