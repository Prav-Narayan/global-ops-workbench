
import { useState } from "react";
import CaseCard from "../components/CaseCard";

function CasesPage() {
  const cases = [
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

  const [filter,setFilter]=useState<"ALL" | "Open" | "Closed" | "In Review">("ALL")

  let filteredCases=cases;

  if(filter!=="ALL"){
    filteredCases=cases.filter((status)=>status.status===filter)
  }

  return (
    <div className="cases-Page">

        <div className="case-filter">

         <button onClick={()=>setFilter("ALL")}>ALL</button>
      <button onClick={()=>(setFilter("Open"))}>Open</button>
      <button onClick={()=>(setFilter("Closed"))}>Closed</button>
      <button onClick={()=>(setFilter("In Review"))}>In Review</button>
      </div>

        <div className="case-header">
      <p>Case ID</p>
      <p>Type</p>
      <p>Priority</p>
      <p>Status</p>
    </div>

      {filteredCases.map((ticket) => (
        
        <div >
          <CaseCard
            key={ticket.id}
            id={ticket.id}
            type={ticket.type}
            priority={ticket.priority}
            status={ticket.status}
          />
        </div>
      ))}

     
    </div>
  );
}
export default CasesPage;
