import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    /* ===============================
       STAFF REFERENCE
    =============================== */
    staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    /* ===============================
       CUSTOMER DETAILS
    =============================== */
    customer: {
      name: {
        type: String,
        required: true
      },
      address: {
        type: String
      },
      gst: {
        type: String
      }
    },

    /* ===============================
       INVOICE ITEMS
    =============================== */
    items: [
      {
        description: {
          type: String,
          required: true
        },
        qty: {
          type: Number,
          required: true
        },
        price: {
          type: Number,
          required: true
        },
        gst: {
          type: Number,
          required: true
        },
        total: {
          type: Number,
          required: true
        }
      }
    ],

    /* ===============================
       AMOUNTS
    =============================== */
    subtotal: {
      type: Number,
      required: true
    },
    gstTotal: {
      type: Number,
      required: true
    },
    grandTotal: {
      type: Number,
      required: true
    },

    /* ===============================
       INVOICE STATUS (ERP FLOW)
    =============================== */
    status: {
      type: String,
      enum: ["CREATED", "REVERSE_REQ", "REVERSED", "REJECTED"],
      default: "CREATED"
    },

    /* ===============================
       REVERSE AUDIT DETAILS
    =============================== */
    reverseReason: {
      type: String
    },

    reversedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Invoice", invoiceSchema);
  