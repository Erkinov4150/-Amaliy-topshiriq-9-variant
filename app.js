const express = require("express");
require("./config/db");

const app = express();
app.use(express.json());

app.use("/api/ecommerce-orders", require("./routes/order.routes"));

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
