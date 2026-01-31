exports.validateCustomer = (req, res, next) => {
  const { full_name, email, phone } = req.body;

  if (!full_name || !email || !phone) {
    return res.status(400).json({
      message: "full_name, email and phone are required"
    });
  }
  next();
};
