import { NavLink } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";
import {
    FaTachometerAlt,
    FaFileAlt,
    FaPen,
    FaCalendarAlt,
    FaCheckSquare,
    FaList,
    FaUsers,
    FaUserTie,
    FaShieldAlt,
    FaChartLine
} from "react-icons/fa";

/* NAV ITEM */
const NavItem = ({ to, icon: Icon, label, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `d-flex align-items-center gap-3 px-3 py-2 mb-2 rounded-3 text-decoration-none text-white fw-semibold
            ${isActive ? "bg-gradient-active shadow-sm" : "bg-transparent hover-bg-light"}`
        }
    >
        <Icon size={18} className="text-info" />
        <span>{label}</span>
    </NavLink>
);

/* SIDEBAR CONTENT */
const SidebarContent = ({ onClose }) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user?.role || "Employee";

    return (
        <div className="d-flex flex-column h-100 bg-dark p-3">
            <div className="flex-grow-1 overflow-auto">
                <NavItem to="/Dashboard" icon={FaTachometerAlt} label="Dashboard" onClick={onClose} />

                {["Admin", "HR", "Employee"].includes(role) && (
                    <NavItem to="/LeaveStatus" icon={FaFileAlt} label="Leave Status" onClick={onClose} />
                )}
                {["HR", "Employee"].includes(role) && (
                    <NavItem to="/LeaveApply" icon={FaPen} label="Apply Leave" onClick={onClose} />
                )}
                {["Admin", "HR"].includes(role) && (
                    <NavItem to="/Acalender" icon={FaCalendarAlt} label="Calendar" onClick={onClose} />
                )}
                {role === "Employee" && (
                    <NavItem to="/Ecalender" icon={FaCalendarAlt} label="My Calendar" onClick={onClose} />
                )}
                {["HR", "Employee"].includes(role) && (
                    <NavItem to="/Attendance" icon={FaCheckSquare} label="Attendance" onClick={onClose} />
                )}
                {["Admin", "HR"].includes(role) && (
                    <NavItem to="/Attendancelist" icon={FaList} label="Attendance List" onClick={onClose} />
                )}
                {role === "Admin" && (
                    <>
                        <NavItem to="/ManageHR" icon={FaUserTie} label="Manage HR" onClick={onClose} />
                        <NavItem to="/RoleManagement" icon={FaShieldAlt} label="Role Management" onClick={onClose} />
                    </>
                )}
                {["Admin", "HR"].includes(role) && (
                    <NavItem to="/ManageEmployees" icon={FaUsers} label="Manage Employees" onClick={onClose} />
                )}
            </div>
        </div>
    );
};

/* SIDEBAR MAIN */
const Sidebar = ({ show, setShow }) => (
    <>
        {/* DESKTOP */}
        <div
            className="d-none d-lg-block position-fixed start-0 bg-dark border-end border-secondary shadow-lg"
            style={{ width: "250px", top: "60px", height: "calc(100vh - 60px)" }}
        >
            <SidebarContent />
        </div>

        {/* MOBILE */}
        <Offcanvas show={show} onHide={() => setShow(false)} placement="start" className="bg-dark text-white">
            <Offcanvas.Header closeButton closeVariant="white">
                <Offcanvas.Title className="fw-bold">Menu</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className="p-0">
                <SidebarContent onClose={() => setShow(false)} />
            </Offcanvas.Body>
        </Offcanvas>

        <style>
            {`
                .bg-gradient-active {
                    background: linear-gradient(90deg, #4e73df, #1cc88a);
                    color: #fff !important;
                }
                .hover-bg-light:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                }
            `}
        </style>
    </>
);

export default Sidebar;
