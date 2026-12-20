import { Suspense } from "react";
import React from 'react'
import type { Viewport } from "next";
import MessagesPage from '@/components/sections/tenant/messagespage';

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

const MessagePage = () => {
  return <Suspense fallback={null}><MessagesPage /></Suspense>;
}

export default MessagePage
