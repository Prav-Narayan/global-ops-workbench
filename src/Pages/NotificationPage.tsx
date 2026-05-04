import { useState, useEffect } from "react";

import NotificationCard from "../components/NotificationCard";

function NotificationPage() {
  const [notification, setNotification] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=3")
    .then((response) => response.json())
    .then((data) => {
      const messages = data.map(
        (item: { title: string }) => item.title
      );

      setNotification(messages);
      setIsLoading(false);
    });
}, []);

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
