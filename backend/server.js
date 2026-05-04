const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/notifications", (req, res) => {
  res.json(["Shipment delayed", "Plan updated", "Case assigned"]);
});

app.post("/emails", (req, res) => {
  console.log(req.body);

  res.json({
    message: "Email sent successfully",
  });
});

app.get("/dashboard", (req, res) => {
  res.json([
    {
      title: "Open Cases",
      count: 1245,
      trend: "+12%",
      priority: "high",
    },
    {
      title: "Pending Emails",
      count: 45,
      trend: "-3%",
      priority: "low",
    },
    {
      title: "Active Plans",
      count: 300,
      trend: "+8%",
      priority: "medium",
    },
    {
      title: "Alerts",
      count: 12,
      trend: "+20%",
      priority: "high",
    },
  ]);
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
