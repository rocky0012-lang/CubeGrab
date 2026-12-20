"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { TenantNotificationCardProps } from "@/components/sections/tenant/tenantnotificationcard";

// Keep this provider independent of the hook to avoid circular imports.
import {
  CircleAlert,
  CircleCheckBig,
  MessageSquare,
  MonitorDot,
  ShieldAlert,
  Star,
} from "lucide-react";

const mockNotifications = [
  {
    id: "1",
    type: "success",
    icon: CircleCheckBig,
    title: "Booking Confirmed",
    description:
      "Your booking at Modern 2 Bedroom Appt has been confirmed.",
    timeAgo: "2h ago",
    isUnread: true,
  },
  {
    id: "2",
    type: "review",
    icon: Star,
    title: "New Review",
    description: "You received a 5-star review from Daniel.",
    timeAgo: "1h ago",
    isUnread: false,
  },
  {
    id: "3",
    type: "message",
    icon: MessageSquare,
    title: "New Message",
    description:
      "Sarah K. sent you a message about Cozy Airbnb Studio.",
    timeAgo: "5h ago",
    isUnread: false,
  },
  {
    id: "4",
    type: "warning",
    icon: CircleAlert,
    title: "Warning",
    description:
      "Your booking payment time is about to expire.",
    timeAgo: "5h ago",
    isUnread: true,
  },
  {
    id: "5",
    type: "error",
    icon: ShieldAlert,
    title: "Payment Error",
    description:
      "We could not process your payment. Please try again.",
    timeAgo: "5h ago",
    isUnread: false,
  },
  {
    id: "6",
    type: "system",
    icon: MonitorDot,
    title: "System Update",
    description:
      "New features are now available. Check out what's new!",
    timeAgo: "5h ago",
    isUnread: false,
  },
] satisfies TenantNotificationCardProps[];

type TenantNotificationsContextValue = {
  notifications: TenantNotificationCardProps[];
  clearAll: () => void;
};

const TenantNotificationsContext =
  createContext<TenantNotificationsContextValue | null>(null);

export function TenantNotificationsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [notifications, setNotifications] =
    useState<TenantNotificationCardProps[]>(mockNotifications);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const value = useMemo(
    () => ({ notifications, clearAll }),
    [notifications, clearAll],
  );

  return (
    <TenantNotificationsContext.Provider value={value}>
      {children}
    </TenantNotificationsContext.Provider>
  );
}

export function useSharedTenantNotifications() {
  const context = useContext(TenantNotificationsContext);

  if (!context) {
    throw new Error(
      "useSharedTenantNotifications must be used within TenantNotificationsProvider.",
    );
  }

  return context;
}
