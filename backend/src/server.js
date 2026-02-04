import express from "express";
import mongoose from "mongoose";
import cors from "cors";

/* ===== ROUTES ===== */
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import invoiceRoutes from "./routes/invoice.routes.js";
import pdfRoutes from "./routes/pdf.routes.js";
import customerRoutes from "./routes/customer.routes.js";
 

/* ===== CREATE APP (MUST BE FIRST) ===== */
const app = express();


/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json());
app.use("/api/invoice", invoiceRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/customer", customerRoutes);

/* ===== STATIC (FOR STAFF PHOTOS / INVOICE FILES) ===== */
app.use("/uploads", express.static("uploads"));

/* ===== API ROUTES ===== */
app.use("/api/auth", authRoutes);      // login
app.use("/api/admin", adminRoutes);    // create staff
app.use("/api/invoice", invoiceRoutes);// create/view invoices
app.use("/api/pdf", pdfRoutes);        // invoice pdf

/* ===== DB CONNECTION ===== */
mongoose
  .connect("mongodb://127.0.0.1:27017/billing_system")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

/* ===== START SERVER ===== */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
