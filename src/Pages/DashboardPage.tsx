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
  setTimeout(()=>{

setDashboardCards([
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
setIsLoading(false);
},2000) 
 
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
