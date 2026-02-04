import express from "express";
import {
  createInvoice,
  getStaffInvoices,
  getAllInvoices,
  getInvoiceById,
  requestReverseInvoice,
  approveReverseInvoice,
  rejectReverseInvoice,
  getReverseRequests,
  getRemovedInvoices
} from "../controllers/invoice.controller.js";

const router = express.Router();

/* ===== CREATE & LIST ===== */
router.post("/create", createInvoice);
router.get("/staff/:staffId", getStaffInvoices);
router.get("/all", getAllInvoices);

/* ===== REVERSE FLOW (STATIC PATHS FIRST) ===== */
router.get("/reverse-requests", getReverseRequests);
router.get("/removed", getRemovedInvoices);

router.put("/reverse-request/:id", requestReverseInvoice);
router.put("/reverse-approve/:id", approveReverseInvoice);
router.put("/reverse-reject/:id", rejectReverseInvoice);

/* ===== SINGLE INVOICE (ALWAYS LAST) ===== */
router.get("/:id", getInvoiceById);

export default router;
