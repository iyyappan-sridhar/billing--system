import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employeeId: { type: String, unique: true },
    name: String,
    gender: String,
    dob: Date,
    mobile: String,
    email: String,
    address: String,
    username: { type: String, unique: true },
    password: String,
    photo: String,
    role: { type: String, default: "STAFF" }
  },
  { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
