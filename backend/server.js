const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

 let cases = [
    {
      id: "C101",
      type: "Delay",
      priority: "High",
      status: "Open",
    },
    {
      id: "C102",
      type: "Missing",
      priority: "Medium",
      status: "Closed",
    },
    {
      id: "C103",
      type: "Refund",
      priority: "High",
      status: "Open",
    },
    {
      id: "C104",
      type: "Damage",
      priority: "Low",
      status: "In Review",
    },
  ];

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

app.get("/cases", (req, res) => {
 
const status = req.query.status;
const priority = req.query.priority;


let filteredCases = cases;

if (status) {
  filteredCases = filteredCases.filter(
    (item) => item.status === status
  );
}

if (priority) {
  filteredCases = filteredCases.filter(
    (item) => item.priority === priority
  );
}

const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;

const start = (page - 1) * limit;
const end = start + limit;

filteredCases = filteredCases.slice(start, end);

res.json(filteredCases);
});

app.get("/cases/:id",(req,res)=>{

  const id=req.params.id;

  const caseItem=cases.find((item)=>item.id===id);

  res.json(caseItem);

})

app.put("/cases/:id",(req,res)=>{
  const id=req.params.id;
  const newStatus=req.body.status;

  const caseItem=cases.find((item)=>item.id===id);

  caseItem.status=newStatus;

  res.json(caseItem);

})

app.delete("/cases/:id", (req, res) => {
  const id = req.params.id;

  cases = cases.filter(
    (item) => item.id !== id
  );

  res.json({
    message: "Case deleted successfully",
  });
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
