import { useState, useEffect } from "react";

import NotificationCard from "../components/NotificationCard";

function NotificationPage() {
  const [notification, setNotification] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  fetch("http://localhost:3001/notifications")
    .then((response) => response.json())
    .then((data) => {
      setNotification(data);
      setIsLoading(false);
      
  });
      
    },[]);


  return (
    <>
      {isLoading ? (
        <p>Loading Notification</p>
      ) : (
        notification.map((noti) => (
          <NotificationCard key={noti} message={noti} />
        ))
      )}
    </>
  );
}
export default NotificationPage;
