
import NotificationList from "./components/NotificationList";
import useNotificationStore from "./store/notificationStore";

export default function App() {
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );
  const clearNotifications = useNotificationStore(
    (state) => state.clearNotifications
  );

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>TaskFlow Notifications</h1>
        <div style={{ marginBottom: "20px" }}>
          <button onClick={() => addNotification("Info notification", "info")}>
            Add Info
          </button>{" "}
          <button onClick={() => addNotification("Error occurred", "error")}>
            Add Error
          </button>{" "}
          <button onClick={() => addNotification("Success message", "success")}>
            Add Success
          </button>{" "}
          <button onClick={clearNotifications}>Clear All</button>
        </div>

        <NotificationList />
      </div>
    </>
  );
}
