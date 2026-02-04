import Customer from "../models/Customer.js";

/* CREATE CUSTOMER */
export const createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.json({ message: "Customer added", customer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Customer create failed" });
  }
};

/* LIST CUSTOMERS */
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};

/* UPDATE CUSTOMER */
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    await Customer.findByIdAndUpdate(id, req.body, {
      new: true
    });

    res.json({ message: "Customer updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};

/* DELETE CUSTOMER */
export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    await Customer.findByIdAndDelete(id);
    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
