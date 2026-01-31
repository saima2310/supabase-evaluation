const express = require("express");
const app = express();

app.use(express.json());

app.use("/customers", require("./routes/customer.routes"));
app.use("/orders", require("./routes/order.routes"));

module.exports = app;
