import PDFDocument from "pdfkit";
import Invoice from "../models/Invoice.js";

export const generatePDF = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate("staff", "name email");

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    const doc = new PDFDocument({ margin: 40 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice_${invoice._id}.pdf`
    );

    doc.pipe(res);

    /* ================= HEADER ================= */
    doc
      .fontSize(18)
      .text("Zylker Electronics Hub", { align: "left" })
      .fontSize(10)
      .text("14B, Northern Street")
      .text("New York, USA")
      .moveDown();

    doc
      .fontSize(22)
      .text("INVOICE", { align: "right" })
      .moveDown();

    /* ================= META ================= */
    doc
      .fontSize(10)
      .text(`Invoice Date: ${new Date(invoice.createdAt).toDateString()}`)
      .text(`Staff: ${invoice.staff.name} (${invoice.staff.email})`)
      .moveDown();

    /* ================= CUSTOMER ================= */
    doc
      .fontSize(12)
      .text("Bill To:", { underline: true })
      .text(invoice.customer.name)
      .text(invoice.customer.address)
      .text(`GST: ${invoice.customer.gst || "-"}`)
      .moveDown();

    /* ================= TABLE HEADER ================= */
    const tableTop = doc.y;
    doc.fontSize(10);

    doc.text("#", 40, tableTop);
    doc.text("Item & Description", 60, tableTop);
    doc.text("Qty", 300, tableTop);
    doc.text("Rate", 350, tableTop);
    doc.text("Amount", 430, tableTop);

    doc.moveTo(40, tableTop + 15)
       .lineTo(550, tableTop + 15)
       .stroke();

    /* ================= TABLE ROWS ================= */
    let y = tableTop + 25;

    invoice.items.forEach((item, index) => {
      doc.text(index + 1, 40, y);
      doc.text(item.description, 60, y);
      doc.text(item.qty, 300, y);
      doc.text(item.price.toFixed(2), 350, y);
      doc.text(item.total.toFixed(2), 430, y);
      y += 20;
    });

    doc.moveDown(2);

    /* ================= TOTALS ================= */
    doc
      .fontSize(11)
      .text(`Sub Total: ₹${invoice.subtotal.toFixed(2)}`, {
        align: "right"
      })
      .text(`GST Total: ₹${invoice.gstTotal.toFixed(2)}`, {
        align: "right"
      })
      .fontSize(13)
      .text(`Grand Total: ₹${invoice.grandTotal.toFixed(2)}`, {
        align: "right",
        underline: true
      });

    doc.moveDown(2);

    /* ================= FOOTER ================= */
    doc
      .fontSize(10)
      .text("Thank you for your business!", { align: "center" });

    doc.end();
  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).json({ message: "PDF generation failed" });
  }
};
