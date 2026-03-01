const Employee = require("../models/Employee");
const bcrypt = require("bcryptjs");

// ================= GET ALL EMPLOYEES =================
exports.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find().select("-password");
        res.status(200).json(employees);
    } catch (err) {
        console.error("Get Employees Error:", err);
        res.status(500).json({ message: "Server error" });
    }
};

// ================= CREATE EMPLOYEE =================
exports.createEmployee = async (req, res) => {
    try {
        const {
            fullName,
            email,
            password,
            department,
            employeeId,
            username,
            mobile,
            designation,
            joiningDate,
            branch,
            role,
            status,
        } = req.body;

        // ✅ Check required fields
        if (!fullName || !email || !password || !department) {
            return res
                .status(400)
                .json({ message: "Full Name, Email, Password, and Department are required" });
        }

        // ✅ Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ Create employee object
        const employee = new Employee({
            fullName,
            email,
            password: hashedPassword,
            department,
            employeeId: employeeId || `EMP-${Date.now()}`, // auto-generate if empty
            username: username || email.split("@")[0], // default username
            mobile: mobile || "",
            designation: designation || "",
            joiningDate: joiningDate || null,
            branch: branch || "",
            role: role || "Employee",
            status: status || "Active",
        });

        await employee.save();
        res.status(201).json({ message: "Employee created successfully", employee });
    } catch (err) {
        console.error("Create Employee Error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// ================= UPDATE EMPLOYEE =================
exports.updateEmployee = async (req, res) => {
    try {
        const data = req.body;

        // Hash password if provided
        if (data.password && data.password !== "") {
            data.password = await bcrypt.hash(data.password, 10);
        } else {
            delete data.password;
        }

        // Ensure role is lowercase if updating
        if (data.role) {
            data.role = data.role.toLowerCase();
        }

        const updated = await Employee.findByIdAndUpdate(req.params.id, data, {
            new: true,
            runValidators: true,
        }).select("-password");

        if (!updated) return res.status(404).json({ message: "Employee not found" });

        res.status(200).json(updated);
    } catch (err) {
        console.error("Update Employee Error:", err);
        res.status(500).json({ message: err.message });
    }
};

// ================= DELETE EMPLOYEE =================
exports.deleteEmployee = async (req, res) => {
    try {
        const emp = await Employee.findByIdAndDelete(req.params.id);
        if (!emp) return res.status(404).json({ message: "Employee not found" });

        res.json({ message: "Employee deleted successfully" });
    } catch (err) {
        console.error("Delete Employee Error:", err);
        res.status(500).json({ message: err.message });
    }
};