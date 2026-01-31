const supabase = require("../config/supabase");

exports.createOrder = async (req, res) => {
  const { product_name, quantity, price, customerId } = req.body;

  const { error } = await supabase.from("orders").insert([
    {
      product_name,
      quantity,
      price,
      customer_id: customerId
    }
  ]);

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.status(201).json({ message: "Order created successfully" });
};

exports.getCustomerOrders = async (req, res) => {
  const { customerId } = req.params;

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("customer_id", customerId);

  if (error) {
    return res.status(400).json({ message: "Invalid customer ID" });
  }

  res.json(data);
};

exports.updateOrder = async (req, res) => {
  const { orderId } = req.params;

  const { data, error } = await supabase
    .from("orders")
    .update(req.body)
    .eq("id", orderId)
    .select();

  if (!data || data.length === 0) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json({ message: "Order updated successfully" });
};

exports.deleteOrder = async (req, res) => {
  const { orderId } = req.params;

  const { error } = await supabase
    .from("orders")
    .delete()
    .eq("id", orderId);

  if (error) {
    return res.status(400).json({ message: "Invalid order ID" });
  }

  res.json({ message: "Order deleted successfully" });
};
