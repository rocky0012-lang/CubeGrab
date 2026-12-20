
import { useMemo, useState } from "react";
import type { TenantNotificationCardProps } from "@/components/sections/tenant/tenantnotificationcard";
import { useSharedTenantNotifications } from "@/providers/tenant-notifications-provider";

export type TenantNotificationFilterId =
  | "all"
  | "bookings"
  | "messages"
  | "system";

type NotificationType = TenantNotificationCardProps["type"];

export const notificationFilters = [
  { id: "all", label: "All" },
  { id: "bookings", label: "Bookings" },
  { id: "messages", label: "Messages" },
  { id: "system", label: "System" },
] as const;

const filterTypes: Record<
  Exclude<TenantNotificationFilterId, "all">,
  readonly NotificationType[]
> = {
  bookings: ["success", "warning", "error"],
  messages: ["message", "review"],
  system: ["system", "info"],
};


export function useTenantNotifications() {
  const [activeFilter, setActiveFilter] =
    useState<TenantNotificationFilterId>("all");

  const { notifications, clearAll } =
    useSharedTenantNotifications();

  const unreadCount = useMemo(
    () =>
      notifications.filter(
        (notification) => notification.isUnread,
      ).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (activeFilter === "all") {
      return notifications;
    }

    const allowedTypes = filterTypes[activeFilter];

    return notifications.filter((notification) =>
      allowedTypes.includes(notification.type),
    );
  }, [activeFilter, notifications]);

  return {
    activeFilter,
    setActiveFilter,
    notifications: visibleNotifications,
    unreadCount,
    clearAll,
  };
}
