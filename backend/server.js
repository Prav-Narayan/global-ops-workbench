const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/notifications", (req, res) => {
  res.json([
    "Shipment delayed",
    "Plan updated",
    "Case assigned",
  ]);
});

  app.post("/emails",(req,res)=>{
    console.log(req.body);

    res.json({
        message:"Email sent successfully"
    }
        
    )
  })

app.listen(3001, () => {
  console.log("Server running on port 3001");
});