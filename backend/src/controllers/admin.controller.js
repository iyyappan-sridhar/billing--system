import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Employee from "../models/Employee.js";
import Invoice from "../models/Invoice.js";

/* ================================
   CREATE STAFF (EMPLOYEE MASTER)
================================ */
export const createStaff = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      name,
      gender,
      dob,
      mobile,
      email,
      address,
      username,
      password
    } = req.body;

    if (!name || !username || !password || !email) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Photo required" });
    }

    // Check username exists
    const exists = await Employee.findOne({ username });
    if (exists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    // Generate Employee ID
    const lastEmp = await Employee.findOne().sort({ createdAt: -1 });
    let nextNumber = 1;

    if (lastEmp && lastEmp.employeeId) {
      nextNumber = parseInt(lastEmp.employeeId.replace("EMP", "")) + 1;
    }

    const employeeId = "EMP" + String(nextNumber).padStart(6, "0");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save Employee
    const staff = await Employee.create({
      employeeId,
      name,
      gender,
      dob,
      mobile,
      email,
      address,
      username,
      password: hashedPassword,
      photo: req.file.filename,
      role: "STAFF"
    });

    res.json({
      message: "Staff created successfully",
      staff
    });

  } catch (err) {
    console.error("CREATE STAFF ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   STAFF LIST (ADMIN VIEW)
================================ */
export const getStaffList = async (req, res) => {
  try {
    const staff = await Employee.find()
      .select("employeeId name gender dob mobile email address username photo createdAt");

    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Failed to load staff list" });
  }
};

/* ================================
   AUTO GENERATE NEXT EMPLOYEE ID
================================ */
export const getNextEmployeeId = async (req, res) => {
  try {
    const lastEmp = await Employee.findOne().sort({ createdAt: -1 });

    let nextNumber = 1;

    if (lastEmp && lastEmp.employeeId) {
      const num = parseInt(lastEmp.employeeId.replace("EMP", ""));
      nextNumber = num + 1;
    }

    const nextId = "EMP" + String(nextNumber).padStart(6, "0");

    res.json({ employeeId: nextId });
  } catch (err) {
    res.status(500).json({ message: "Failed to generate employee ID" });
  }
};

/* ================================
   APPROVE REVERSE INVOICE
================================ */
export const approveReverseInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    invoice.status = "REVERSED";
    invoice.reversedAt = new Date();

    await invoice.save();

    res.json({ message: "Invoice reversed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Approval failed" });
  }
};

/* ================================
   REJECT REVERSE INVOICE
================================ */
export const rejectReverseInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    invoice.status = "REJECTED";

    await invoice.save();

    res.json({ message: "Reverse request rejected" });
  } catch (err) {
    res.status(500).json({ message: "Rejection failed" });
  }
};
