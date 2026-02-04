import Employee from "../models/Employee.js";

/* CREATE STAFF */
export const createStaff = async (req, res) => {
  try {
    const { name, gender, dob, mobile, email, address, username, password } = req.body;

    const lastEmp = await Employee.findOne().sort({ createdAt: -1 });
    let nextNumber = 1;

    if (lastEmp && lastEmp.employeeId) {
      nextNumber = parseInt(lastEmp.employeeId.replace("EMP", "")) + 1;
    }

    const employeeId = "EMP" + String(nextNumber).padStart(6, "0");

    const staff = await Employee.create({
      employeeId,
      name,
      gender,
      dob,
      mobile,
      email,
      address,
      username,
      password,
      photo: req.file?.filename
    });

    res.json({
      message: "Staff created successfully",
      staff
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create staff failed" });
  }
};
