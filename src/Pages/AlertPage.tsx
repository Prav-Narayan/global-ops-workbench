import AlertCard from "../components/AlertCard";

type AlertMetric = {
  title: string;
  priority: "high" | "medium" | "low";
};

function AlertPage() {
  const alerts: AlertMetric[] = [
    { title: "Shipment Delayed", priority: "high" },
    { title: "Email Pending", priority: "low" },
    { title: "Plan Updated", priority: "medium" },
  ];

  return (
    <div>
      {alerts.map((value) => (
        <AlertCard
          key={value.title}
          title={value.title}
          priority={value.priority}
        />
      ))}
    </div>
  );
}
export default AlertPage;
