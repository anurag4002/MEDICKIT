"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  Bell, 
  Plus, 
  Trash2, 
  Clock, 
  Pill,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";

const MedicineReminder = () => {
  const [reminders, setReminders] = useState([]);
  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("medicine_reminders");
    if (saved) setReminders(JSON.parse(saved));
  }, []);

  // Check for alarms every minute
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      reminders.forEach(rem => {
        if (rem.time === currentTime && !rem.notified) {
          toast.info(`Time to take your ${rem.name}!`, {
            duration: 10000,
            icon: <Pill className="h-5 w-5 text-blue-500" />
          });
          
          // Mark as notified for this minute to avoid multiple toasts
          const updated = reminders.map(r => 
            r.id === rem.id ? { ...r, notified: true } : r
          );
          setReminders(updated);
          localStorage.setItem("medicine_reminders", JSON.stringify(updated));
        }
        
        // Reset notified status when minute changes
        if (rem.time !== currentTime && rem.notified) {
          const updated = reminders.map(r => 
            r.id === rem.id ? { ...r, notified: false } : r
          );
          setReminders(updated);
          localStorage.setItem("medicine_reminders", JSON.stringify(updated));
        }
      });
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [reminders]);

  const addReminder = () => {
    if (!medicine || !time) {
      toast.error("Please fill both fields");
      return;
    }

    const newReminder = {
      id: Date.now(),
      name: medicine,
      time: time,
      notified: false
    };

    const updated = [...reminders, newReminder];
    setReminders(updated);
    localStorage.setItem("medicine_reminders", JSON.stringify(updated));
    
    setMedicine("");
    setTime("");
    toast.success(`Reminder set for ${medicine}`);
  };

  const removeReminder = (id) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    localStorage.setItem("medicine_reminders", JSON.stringify(updated));
    toast.info("Reminder removed");
  };

  return (
    <Card className="w-full bg-white border-slate-200 shadow-sm rounded-xl border overflow-hidden">
      <CardHeader className="bg-blue-600 py-6 text-white text-center">
        <CardTitle className="text-xl font-semibold flex items-center justify-center gap-2 tracking-tight">
          <Bell className="h-5 w-5" />
          Medicine Alarms
        </CardTitle>
        <p className="text-blue-50 text-xs mt-1 font-normal opacity-90">
          Smart scheduling for your daily medication
        </p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 relative">
            <Pill className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Medicine name" 
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
              className="pl-9 h-11 border-slate-200 focus:ring-blue-500 rounded-lg text-sm font-normal"
            />
          </div>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              type="time" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="pl-9 w-full sm:w-36 h-11 border-slate-200 focus:ring-blue-500 rounded-lg text-sm font-normal"
            />
          </div>
          <Button 
            onClick={addReminder}
            size="icon"
            className="h-11 w-11 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm shrink-0"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {reminders.length === 0 ? (
            <div className="text-center py-10 text-slate-400 font-medium bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
              Your schedule is empty
            </div>
          ) : (
            reminders.map((rem) => (
              <div 
                key={rem.id} 
                className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:border-blue-100 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50 p-2 rounded-lg text-blue-600 border border-blue-100/50">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 text-sm tracking-tight">{rem.name}</h5>
                    <div className="flex items-center gap-1.5 text-blue-600 font-semibold text-[10px] bg-blue-50 w-fit px-2 py-0.5 rounded-md mt-1 border border-blue-100/30">
                      <Clock className="h-3 w-3" />
                      {rem.time}
                    </div>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => removeReminder(rem.id)}
                  className="h-9 w-9 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MedicineReminder;
