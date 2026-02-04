import express from "express";
import {
  createCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer
} from "../controllers/customer.controller.js";

const router = express.Router();

router.post("/add", createCustomer);
router.get("/list", getCustomers);
router.put("/update/:id", updateCustomer);
router.delete("/delete/:id", deleteCustomer);

export default router;
