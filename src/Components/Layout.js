import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import Loader from "./Loader"; // import the Loader component

const Layout = () => {
    const [showSidebar, setShowSidebar] = useState(false);
    const [loading, setLoading] = useState(false);
    const location = useLocation(); // to detect route changes

    // Show loader on page change
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 500); // adjust delay as needed
        return () => clearTimeout(timer);
    }, [location]);

    return (
        <>
            {/* GLOBAL LOADER */}
            <Loader loading={loading} />

            {/* TOP NAVBAR */}
            <Navbar onMenuClick={() => setShowSidebar(true)} />

            {/* SIDEBAR */}
            <Sidebar show={showSidebar} setShow={setShowSidebar} />

            {/* MAIN CONTENT */}
            <main className="container-fluid pt-5 mt-3">
                <div className="row">
                    {/* Desktop Sidebar Space (Matches Sidebar Width 250px) */}
                    <div className="d-none d-lg-block" style={{ width: "250px" }}></div>

                    {/* Page Content */}
                    <div className="col px-3">
                        <Outlet />
                    </div>
                </div>
            </main>
        </>
    );
};

export default Layout;