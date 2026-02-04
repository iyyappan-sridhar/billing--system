import express from "express";
import upload from "../utils/upload.js";
import { getNextEmployeeId, createStaff } from "../controllers/admin.controller.js";

const router = express.Router();

/* ============================
   CREATE STAFF
============================ */
router.post(
  "/create-staff",
  upload.single("photo"), // must match frontend key
  createStaff
);

/* ============================
   STAFF LIST
============================ */




router.get("/next-employee-id", getNextEmployeeId);


export default router;
