const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/notifications", (req, res) => {
  res.json([
    "Shipment delayed",
    "Plan updated",
    "Case assigned",
  ]);
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});