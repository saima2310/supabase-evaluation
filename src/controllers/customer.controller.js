const supabase = require("../config/supabase");

exports.registerCustomer = async (req, res) => {
  const { full_name, email, phone } = req.body;

  const { data: existing } = await supabase
    .from("customers")
    .select("id")
    .eq("email", email)
    .single();

  if (existing) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const { error } = await supabase.from("customers").insert([
    { full_name, email, phone }
  ]);

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  res.status(201).json({ message: "Customer registered successfully" });
};

exports.deleteCustomer = async (req, res) => {
  const { customerId } = req.params;

  const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", customerId);

  if (error) {
    return res.status(400).json({ message: "Invalid customer ID" });
  }

  res.json({
    message: "Customer and all related orders deleted (CASCADE)"
  });
};
