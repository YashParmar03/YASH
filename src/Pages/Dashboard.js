// import { useEffect, useState } from "react";
// import { Card, Row, Col, Container, Spinner } from "react-bootstrap";
// import { Users, Coffee, Briefcase, UserPlus } from "lucide-react";
// import {
//     LineChart,
//     Line,
//     PieChart,
//     Pie,
//     Cell,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Tooltip,
//     ResponsiveContainer,
// } from "recharts";

// /* ---------- STAT CARD ---------- */
// const StatCard = ({ title, value, icon: Icon, bg }) => (
//     <Card className="h-100 border-0 shadow-sm">
//         <Card.Body className="d-flex align-items-center justify-content-between">
//             <div>
//                 <p className="text-muted mb-1 small">{title}</p>
//                 <h4 className="fw-bold mb-0">{value}</h4>
//             </div>

//             <div className={`p-3 rounded-circle ${bg}`}>
//                 <Icon size={24} />
//             </div>
//         </Card.Body>
//     </Card>
// );

// export default function Dashboard() {
//     const [stats, setStats] = useState(null);
//     const [attendanceTrends, setAttendanceTrends] = useState([]);

//     const user = JSON.parse(localStorage.getItem("user"));
//     const role = user?.role; // Admin | HR | Employee

//     useEffect(() => {
//         loadDashboard();
//     }, []);

//     const loadDashboard = async () => {
//         try {
//             const token = localStorage.getItem("token");
//             if (!token) throw new Error("Login required");

//             const res = await fetch("http://localhost:5000/api/employees", {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             });

//             if (!res.ok) throw new Error("Employees API failed");
//             const users = await res.json();

//             const totalEmployees = users.length;

//             const departments = [
//                 { name: "Admin", count: users.filter(u => u.role === "Admin").length },
//                 { name: "HR", count: users.filter(u => u.role === "HR").length },
//                 { name: "Employee", count: users.filter(u => u.role === "Employee").length },
//             ];

//             const onLeaveToday = users.filter(u => u.status === "On Leave").length;

//             const newHiresThisMonth = users.filter(u => {
//                 const joined = new Date(u.joiningDate || u.createdAt);
//                 const now = new Date();
//                 return joined.getMonth() === now.getMonth() &&
//                     joined.getFullYear() === now.getFullYear();
//             }).length;

//             const dashboardStats = {
//                 total_employees: role === "Employee" ? 1 : totalEmployees,
//                 on_leave_today: role === "Employee" ? 0 : onLeaveToday,
//                 new_hires_month: role === "Admin" ? newHiresThisMonth : 0,
//                 open_positions: role === "Admin" ? 3 : 0,
//                 attendance_rate: 92,
//                 departments,
//             };

//             const trends = [
//                 { date: "Mon", rate: 90 },
//                 { date: "Tue", rate: 92 },
//                 { date: "Wed", rate: 88 },
//                 { date: "Thu", rate: 94 },
//                 { date: "Fri", rate: 91 },
//             ];

//             setStats(dashboardStats);
//             setAttendanceTrends(trends);

//         } catch (err) {
//             console.error(err);
//             alert(err.message);
//         }
//     };

//     const COLORS = ["#0d6efd", "#198754", "#ffc107", "#dc3545"];

//     if (!stats) {
//         return (
//             <div className="d-flex justify-content-center align-items-center vh-50">
//                 <Spinner animation="border" />
//             </div>
//         );
//     }

//     return (
//         <Container fluid className="p-3">

//             {/* ---------- HEADER ---------- */}
//             <Row className="mb-4">
//                 <Col>
//                     <h3 className="fw-bold">📊 Dashboard</h3>
//                     <p className="text-muted">
//                         {role === "Admin" && "Admin overview & analytics"}
//                         {role === "HR" && "HR management overview"}
//                         {role === "Employee" && "My work dashboard"}
//                     </p>
//                 </Col>
//             </Row>

//             {/* ---------- STATS CARDS ---------- */}
//             <Row className="g-3 mb-4">
//                 {(role === "Admin" || role === "HR") && (
//                     <Col sm={6} lg={3}>
//                         <StatCard title="Total Employees" value={stats.total_employees} icon={Users} bg="bg-primary text-white" />
//                     </Col>
//                 )}

//                 {(role === "Admin" || role === "HR") && (
//                     <Col sm={6} lg={3}>
//                         <StatCard title="On Leave Today" value={stats.on_leave_today} icon={Coffee} bg="bg-warning text-dark" />
//                     </Col>
//                 )}

//                 {role === "Admin" && (
//                     <Col sm={6} lg={3}>
//                         <StatCard title="New Hires (Month)" value={stats.new_hires_month} icon={UserPlus} bg="bg-success text-white" />
//                     </Col>
//                 )}

//                 {role === "Admin" && (
//                     <Col sm={6} lg={3}>
//                         <StatCard title="Open Positions" value={stats.open_positions} icon={Briefcase} bg="bg-secondary text-white" />
//                     </Col>
//                 )}

//                 {role === "Employee" && (
//                     <Col sm={6} lg={3}>
//                         <StatCard title="My Attendance" value={`${stats.attendance_rate}%`} icon={Coffee} bg="bg-success text-white" />
//                     </Col>
//                 )}
//             </Row>

//             {/* ---------- CHARTS ---------- */}
//             <Row className="g-4 mb-4">
//                 <Col lg={6}>
//                     <Card className="shadow-sm border-0">
//                         <Card.Body>
//                             <h6 className="fw-bold mb-3">Attendance Trends</h6>
//                             <ResponsiveContainer width="100%" height={280}>
//                                 <LineChart data={attendanceTrends}>
//                                     <CartesianGrid strokeDasharray="3 3" />
//                                     <XAxis dataKey="date" />
//                                     <YAxis />
//                                     <Tooltip />
//                                     <Line type="monotone" dataKey="rate" stroke="#0d6efd" strokeWidth={3} />
//                                 </LineChart>
//                             </ResponsiveContainer>
//                         </Card.Body>
//                     </Card>
//                 </Col>

//                 {(role === "Admin" || role === "HR") && (
//                     <Col lg={6}>
//                         <Card className="shadow-sm border-0">
//                             <Card.Body>
//                                 <h6 className="fw-bold mb-3">Department Distribution</h6>
//                                 <ResponsiveContainer width="100%" height={280}>
//                                     <PieChart>
//                                         <Pie data={stats.departments} dataKey="count" nameKey="name" outerRadius={110} label>
//                                             {stats.departments.map((_, i) => (
//                                                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//                                             ))}
//                                         </Pie>
//                                         <Tooltip />
//                                     </PieChart>
//                                 </ResponsiveContainer>
//                             </Card.Body>
//                         </Card>
//                     </Col>
//                 )}
//             </Row>

//             {/* ---------- QUICK STATS ---------- */}
//             <Row className="g-3">
//                 <Col md={4}>
//                     <Card className="text-center border-0 shadow-sm">
//                         <Card.Body>
//                             <p className="text-muted mb-1">Attendance Rate</p>
//                             <h3 className="fw-bold text-primary">{stats.attendance_rate}%</h3>
//                         </Card.Body>
//                     </Card>
//                 </Col>

//                 {(role === "Admin" || role === "HR") && (
//                     <Col md={4}>
//                         <Card className="text-center border-0 shadow-sm">
//                             <Card.Body>
//                                 <p className="text-muted mb-1">Active Employees</p>
//                                 <h3 className="fw-bold text-success">{stats.total_employees}</h3>
//                             </Card.Body>
//                         </Card>
//                     </Col>
//                 )}

//                 {(role === "Admin" || role === "HR") && (
//                     <Col md={4}>
//                         <Card className="text-center border-0 shadow-sm">
//                             <Card.Body>
//                                 <p className="text-muted mb-1">Departments</p>
//                                 <h3 className="fw-bold text-secondary">{stats.departments.length}</h3>
//                             </Card.Body>
//                         </Card>
//                     </Col>
//                 )}
//             </Row>

//         </Container>
//     );
// }




import { useEffect, useState } from "react";
import { Card, Row, Col, Container, Spinner } from "react-bootstrap";
import { Users, Coffee, Briefcase, UserPlus } from "lucide-react";
import {
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

/* ---------- STAT CARD ---------- */
const StatCard = ({ title, value, icon: Icon, bgGradient }) => (
    <Card className="h-100 border-0 shadow-lg" style={{ borderRadius: "15px" }}>
        <Card.Body className="d-flex align-items-center justify-content-between">
            <div>
                <p className="text-muted mb-1 small">{title}</p>
                <h4 className="fw-bold mb-0">{value}</h4>
            </div>
            <div
                className="d-flex align-items-center justify-content-center"
                style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: bgGradient,
                    color: "#fff",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                }}
            >
                <Icon size={28} />
            </div>
        </Card.Body>
    </Card>
);

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [attendanceTrends, setAttendanceTrends] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const role = user?.role;

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) throw new Error("Login required");

            const res = await fetch("http://localhost:5000/api/employees", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error("Employees API failed");

            const users = await res.json();
            const totalEmployees = users.length;
            const departments = [
                { name: "Admin", count: users.filter(u => u.role === "Admin").length },
                { name: "HR", count: users.filter(u => u.role === "HR").length },
                { name: "Employee", count: users.filter(u => u.role === "Employee").length },
            ];
            const onLeaveToday = users.filter(u => u.status === "On Leave").length;
            const newHiresThisMonth = users.filter(u => {
                const joined = new Date(u.joiningDate || u.createdAt);
                const now = new Date();
                return joined.getMonth() === now.getMonth() &&
                    joined.getFullYear() === now.getFullYear();
            }).length;

            setStats({
                total_employees: role === "Employee" ? 1 : totalEmployees,
                on_leave_today: role === "Employee" ? 0 : onLeaveToday,
                new_hires_month: role === "Admin" ? newHiresThisMonth : 0,
                open_positions: role === "Admin" ? 3 : 0,
                attendance_rate: 92,
                departments,
            });

            setAttendanceTrends([
                { date: "Mon", rate: 90 },
                { date: "Tue", rate: 92 },
                { date: "Wed", rate: 88 },
                { date: "Thu", rate: 94 },
                { date: "Fri", rate: 91 },
            ]);
        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    };

    const COLORS = ["#0d6efd", "#198754", "#ffc107", "#dc3545"];

    if (!stats) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-50">
                <Spinner animation="border" />
            </div>
        );
    }

    return (
        <Container fluid className="p-3">

            {/* ---------- HEADER ---------- */}
            <Row className="mb-4">
                <Col>
                    <h3 style={{ fontWeight: 700, letterSpacing: "0.5px" }}>📊 Dashboard</h3>
                    <p className="text-muted">
                        {role === "Admin" && "Admin overview & analytics"}
                        {role === "HR" && "HR management overview"}
                        {role === "Employee" && "My work dashboard"}
                    </p>
                </Col>
            </Row>

            {/* ---------- STATS CARDS ---------- */}
            <Row className="g-3 mb-4">
                {(role === "Admin" || role === "HR") && (
                    <Col sm={6} lg={3}>
                        <StatCard
                            title="Total Employees"
                            value={stats.total_employees}
                            icon={Users}
                            bgGradient="linear-gradient(135deg,#36b9cc,#1cc88a)"
                        />
                    </Col>
                )}

                {(role === "Admin" || role === "HR") && (
                    <Col sm={6} lg={3}>
                        <StatCard
                            title="On Leave Today"
                            value={stats.on_leave_today}
                            icon={Coffee}
                            bgGradient="linear-gradient(135deg,#ffc107,#f6c23e)"
                        />
                    </Col>
                )}

                {role === "Admin" && (
                    <Col sm={6} lg={3}>
                        <StatCard
                            title="New Hires (Month)"
                            value={stats.new_hires_month}
                            icon={UserPlus}
                            bgGradient="linear-gradient(135deg,#198754,#1cc88a)"
                        />
                    </Col>
                )}

                {role === "Admin" && (
                    <Col sm={6} lg={3}>
                        <StatCard
                            title="Open Positions"
                            value={stats.open_positions}
                            icon={Briefcase}
                            bgGradient="linear-gradient(135deg,#6c757d,#343a40)"
                        />
                    </Col>
                )}

                {role === "Employee" && (
                    <Col sm={6} lg={3}>
                        <StatCard
                            title="My Attendance"
                            value={`${stats.attendance_rate}%`}
                            icon={Coffee}
                            bgGradient="linear-gradient(135deg,#198754,#36b9cc)"
                        />
                    </Col>
                )}
            </Row>

            {/* ---------- CHARTS ---------- */}
            <Row className="g-4 mb-4">
                <Col lg={6}>
                    <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                        <Card.Body>
                            <h6 className="fw-bold mb-3">Attendance Trends</h6>
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={attendanceTrends}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="rate" stroke="#0d6efd" strokeWidth={3} dot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </Card.Body>
                    </Card>
                </Col>

                {(role === "Admin" || role === "HR") && (
                    <Col lg={6}>
                        <Card className="shadow-lg border-0" style={{ borderRadius: "12px" }}>
                            <Card.Body>
                                <h6 className="fw-bold mb-3">Department Distribution</h6>
                                <ResponsiveContainer width="100%" height={280}>
                                    <PieChart>
                                        <Pie
                                            data={stats.departments}
                                            dataKey="count"
                                            nameKey="name"
                                            outerRadius={110}
                                            label
                                        >
                                            {stats.departments.map((_, i) => (
                                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Card.Body>
                        </Card>
                    </Col>
                )}
            </Row>

            {/* ---------- QUICK STATS ---------- */}
            <Row className="g-3">
                <Col md={4}>
                    <Card className="text-center border-0 shadow-lg" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#1cc88a,#36b9cc)", color: "#fff" }}>
                        <Card.Body>
                            <p className="mb-1">Attendance Rate</p>
                            <h3 className="fw-bold">{stats.attendance_rate}%</h3>
                        </Card.Body>
                    </Card>
                </Col>

                {(role === "Admin" || role === "HR") && (
                    <Col md={4}>
                        <Card className="text-center border-0 shadow-lg" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#36b9cc,#1cc88a)", color: "#fff" }}>
                            <Card.Body>
                                <p className="mb-1">Active Employees</p>
                                <h3 className="fw-bold">{stats.total_employees}</h3>
                            </Card.Body>
                        </Card>
                    </Col>
                )}

                {(role === "Admin" || role === "HR") && (
                    <Col md={4}>
                        <Card className="text-center border-0 shadow-lg" style={{ borderRadius: "15px", background: "linear-gradient(135deg,#4e73df,#1cc88a)", color: "#fff" }}>
                            <Card.Body>
                                <p className="mb-1">Departments</p>
                                <h3 className="fw-bold">{stats.departments.length}</h3>
                            </Card.Body>
                        </Card>
                    </Col>
                )}
            </Row>
        </Container>
    );
}

export default Dashboard;