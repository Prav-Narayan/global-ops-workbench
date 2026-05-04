type DashboardCardsProps={
    title:string;
    count:number;
    trend:string;
    priority:"high" | "medium" | "low";
    
}

function DashboardCard({title,count,trend,priority}:DashboardCardsProps){
    return(
        <div className="dashboard-card">
      <h3 className="card-title">{title}</h3>
      <p className="card-count">{count}</p>
      <p>Trending at {trend}</p>
      <p className={`priority-badge ${priority}`}>priority {priority}</p>
    </div>
        
    )
}
export default DashboardCard;