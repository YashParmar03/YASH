
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Attendancelist from "./Pages/Attendancelist";
import RoleManagement from "./Pages/RoleManagement";
import ManageHR from "./Pages/ManageHR";
import Eprofile from "./Pages/Eprofile";
import Layout from "./Components/Layout";
import Loader from "./Components/Loader"; // ✅ Loader imported
import LeaveApply from "./Pages/LeaveApply";
import ManageEmployees from "./Pages/ManageEmployees";
import Acalender from "./Pages/Acalender";
import LeaveStatus from "./Pages/LeaveStatus";
import Ecalender from "./Pages/Ecalender";
import Attendance from "./Pages/Attendance";
import ProtectedRoute from "./Components/ProtectedRoute";

function AppWrapper() {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    // Show loader on every route change
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 500); // adjust delay
        return () => clearTimeout(timer);
    }, [location]);

    return (
        <>
            {/* GLOBAL LOADER */}
            <Loader loading={loading} />

            <Routes>
                {/* 🔓 Public Route */}
                <Route path="/" element={<Login />} />

                {/* 🔐 Protected Layout (All Logged Users) */}
                <Route element={<ProtectedRoute />}>
                    {/* Layout wraps all protected pages */}
                    <Route element={<Layout />}>
                        {/* COMMON (Admin + HR + Employee) */}
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/Eprofile" element={<Eprofile />} />
                        <Route path="/LeaveStatus" element={<LeaveStatus />} />

                        {/* EMPLOYEE + HR */}
                        <Route element={<ProtectedRoute allowedRoles={["Employee", "HR"]} />}>
                            <Route path="/LeaveApply" element={<LeaveApply />} />
                            <Route path="/Attendance" element={<Attendance />} />
                            <Route path="/Ecalender" element={<Ecalender />} />
                        </Route>

                        {/* HR + ADMIN */}
                        <Route element={<ProtectedRoute allowedRoles={["HR", "Admin"]} />}>
                            <Route path="/Attendancelist" element={<Attendancelist />} />
                            <Route path="/ManageEmployees" element={<ManageEmployees />} />
                            <Route path="/Acalender" element={<Acalender />} />
                        </Route>

                        {/* ADMIN ONLY */}
                        <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
                            <Route path="/ManageHR" element={<ManageHR />} />
                            <Route path="/RoleManagement" element={<RoleManagement />} />
                        </Route>
                    </Route>
                </Route>
            </Routes>
        </>
    );
}

// Wrap AppWrapper with BrowserRouter
function App() {
    return (
        <BrowserRouter>
            <AppWrapper />
        </BrowserRouter>
    );
}

export default App;