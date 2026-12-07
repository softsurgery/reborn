import { NotificationsPortal } from "@softsurgery/notification-materials/mobile";
import { useNotificationContext } from "@/contexts/NotificationContext";

export default function Screen() {
  const { resetCount } = useNotificationContext();
  return <NotificationsPortal resetCount={resetCount} />;
}
