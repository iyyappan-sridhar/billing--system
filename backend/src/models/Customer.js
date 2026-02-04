import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    customerCode: {
      type: String,
      unique: true
    },
    name: String,
    email: String,
    phone: String,
    address: String,
    gst: String
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);
