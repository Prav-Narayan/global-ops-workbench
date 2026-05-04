import { useState,useEffect } from "react";
import DashboardCard from "../components/DashboardCard";

type DashboardMetric = {
  title: string;
  count: number;
  trend: string;
  priority: "high" | "medium" | "low";
};

function DashboardPage() {
const [dashboardCards,setDashboardCards] =useState<DashboardMetric[]>([])

const [isLoading,setIsLoading]=useState(true) 

useEffect(()=>{

  fetch("http://localhost:3001/dashboard")
  .then((response)=>response.json())
  .then((data)=>{
     setDashboardCards(data);
   setIsLoading(false);
  })
 
},[])




  return (
    <div className="dashboard-grid">
      {isLoading?(
        <p>Loading dashboard..</p>
      ):(
      dashboardCards.map((card) => (
        <DashboardCard 
        key={card.title}
        title={card.title}
        count={card.count}
        trend={card.trend}
        priority={card.priority}
        />
      ))
    )
    }
    </div>
  );
}
export default DashboardPage;
