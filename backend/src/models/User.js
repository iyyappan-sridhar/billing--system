import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  username: { type: String, unique: true },
  email: String,
  password: String,
  photo: String,
  role: { type: String, default: "STAFF" }
});

export default mongoose.model("User", userSchema);
