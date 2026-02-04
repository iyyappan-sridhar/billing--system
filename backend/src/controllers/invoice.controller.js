import Invoice from "../models/Invoice.js";
import User from "../models/User.js";

/* =====================================================
   CREATE INVOICE (STAFF)
   ===================================================== */
export const createInvoice = async (req, res) => {
  try {
    console.log("CREATE INVOICE BODY:", req.body);

    const {
      staffUsername,
      customer,
      items,
      subtotal,
      gstTotal,
      grandTotal
    } = req.body;

    if (!staffUsername) {
      return res.status(400).json({ message: "Staff username missing" });
    }

    const staff = await User.findOne({ username: staffUsername, role: "STAFF" });
    if (!staff) {
      return res.status(400).json({ message: "Staff not found" });
    }

    const invoice = await Invoice.create({
      staff: staff._id,
      customer,
      items,
      subtotal,
      gstTotal,
      grandTotal,
      status: "CREATED"
    });

    return res.status(201).json({
      message: "Invoice saved successfully",
      invoice
    });
  } catch (err) {
    console.error("INVOICE SAVE ERROR:", err);
    return res.status(500).json({ message: "Invoice save failed" });
  }
};

/* =====================================================
   STAFF → VIEW OWN INVOICES
   ===================================================== */
export const getStaffInvoices = async (req, res) => {
  try {
    const { staffId } = req.params;

    const invoices = await Invoice.find({ staff: staffId })
      .populate("staff", "name email username")
      .sort({ createdAt: -1 });

    res.json(invoices);
  } catch (error) {
    console.error("Get Staff Invoices Error:", error);
    res.status(500).json({ message: "Failed to fetch staff invoices" });
  }
};

/* =====================================================
   ADMIN → VIEW ALL INVOICES
   ===================================================== */
export const getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("staff", "name email username")
      .sort({ createdAt: -1 });

    res.json(invoices);
  } catch (error) {
    console.error("Get All Invoices Error:", error);
    res.status(500).json({ message: "Failed to fetch all invoices" });
  }
};
/* =====================================================
              Reverse request
   ===================================================== */
export const getReverseRequests = async (req, res) => {
  try {
    const invoices = await Invoice.find({
      status: "REVERSE_REQ"
    }).populate({
      path: "staff",
      select: "name email username",
      strictPopulate: false
    });

    res.json(invoices);
  } catch (err) {
    console.error("REVERSE REQUEST FETCH ERROR:", err);
    res.status(500).json({
      message: "Failed to fetch reverse requests"
    });
  }
};



/* =====================================================
   GET SINGLE INVOICE (DETAIL VIEW / PDF)
   ===================================================== */
export const getInvoiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id)
      .populate("staff", "name email username");

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(invoice);
  } catch (error) {
    console.error("Get Invoice Error:", error);
    res.status(500).json({ message: "Failed to fetch invoice" });
  }
};

/* =====================================================
   STAFF → REQUEST INVOICE REVERSE
   ===================================================== */
export const requestReverseInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (invoice.status !== "CREATED") {
      return res.status(400).json({
        message: "Reverse already requested or processed"
      });
    }

    invoice.status = "REVERSE_REQ";
    invoice.reverseReason = reason;

    await invoice.save();

    res.json({ message: "Reverse request sent to admin" });
  } catch (err) {
    console.error("REVERSE REQUEST ERROR:", err);
    res.status(500).json({ message: "Reverse request failed" });
  }
};

/* =====================================================
   ADMIN → APPROVE REVERSE
   ===================================================== */
export const approveReverseInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (invoice.status !== "REVERSE_REQ") {
      return res.status(400).json({
        message: "Invoice not eligible for reverse"
      });
    }

    invoice.status = "REVERSED";
    invoice.reversedAt = new Date();

    await invoice.save();

    res.json({ message: "Invoice reversed successfully" });
  } catch (err) {
    console.error("APPROVE REVERSE ERROR:", err);
    res.status(500).json({ message: "Approve failed" });
  }
};

/* =====================================================
   ADMIN → REJECT REVERSE
   ===================================================== */
export const rejectReverseInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (invoice.status !== "REVERSE_REQ") {
      return res.status(400).json({
        message: "Invoice not eligible for rejection"
      });
    }

    invoice.status = "REJECTED";
    await invoice.save();

    res.json({ message: "Reverse request rejected" });
  } catch (err) {
    console.error("REJECT REVERSE ERROR:", err);
    res.status(500).json({ message: "Reject failed" });
  }
};




/* =====================================================
   ADMIN → VIEW REMOVED (REVERSED) INVOICES
   ===================================================== */
export const getRemovedInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({
      status: "REVERSED"
    })
      .populate("staff", "name email username")
      .sort({ reversedAt: -1 });

    res.json(invoices);
  } catch (err) {
    console.error("GET REMOVED INVOICES ERROR:", err);
    res.status(500).json({
      message: "Failed to fetch removed invoices" 
    });
  }
};


