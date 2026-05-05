type Case={
  id:string,
  type:string,
  priority:string,
  status:string
}

import { useState,useEffect } from "react";
import CaseCard from "../components/CaseCard";

function CasesPage() {

  const [cases, setCases] = useState<Case[]>([]);
const [isLoading, setIsLoading] = useState(true);

 const [filter, setFilter] = useState<"ALL" | "Open" | "Closed" | "In Review">(
    "ALL",
  );

useEffect(() => {
  let url = "http://localhost:3001/cases";

  if (filter !== "ALL") {
    url = `http://localhost:3001/cases?status=${filter}`;
  }

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      setCases(data);
      setIsLoading(false);
    });
}, [filter]);

 if (isLoading) {
    return <p>Loading cases...</p>;
 }

 



  return (
    <div className="cases-Page">
      <div className="case-filter">
        <button onClick={() => setFilter("ALL")}>ALL</button>
        <button onClick={() => setFilter("Open")}>Open</button>
        <button onClick={() => setFilter("Closed")}>Closed</button>
        <button onClick={() => setFilter("In Review")}>In Review</button>
      </div>

      <div className="case-header">
        <p>Case ID</p>
        <p>Type</p>
        <p>Priority</p>
        <p>Status</p>
      </div>

      {cases.map((ticket) => (
        <CaseCard
          key={ticket.id}
          id={ticket.id}
          type={ticket.type}
          priority={ticket.priority}
          status={ticket.status}
        />
      ))}

     
    </div>
  );
}
export default CasesPage;
