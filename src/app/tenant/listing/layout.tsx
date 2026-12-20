import type { ReactNode } from "react";
import { ProfileProvider } from "@/providers/profile-provider";

export default function ListingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ProfileProvider>{children}</ProfileProvider>;
}