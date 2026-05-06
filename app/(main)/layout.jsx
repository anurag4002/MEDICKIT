import React from "react";
import { Chatbot } from "@/components/chatbot";
import { AlarmMonitor } from "@/components/alarm-monitor";

const MainLayout = ({ children }) => {
  return (
    <div className="container mx-auto my-20">
      {children}
      <Chatbot />
      <AlarmMonitor />
    </div>
  );
};

export default MainLayout;
