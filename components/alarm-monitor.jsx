"use client";

import { useEffect, useState, useRef } from "react";
import { getAlarms } from "@/actions/alarms";
import { toast } from "sonner";
import { Bell, X, Pill, Volume2 } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export function AlarmMonitor() {
  const [alarms, setAlarms] = useState([]);
  const [activeAlarm, setActiveAlarm] = useState(null);
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const audioRef = useRef(null);
  const lastTriggeredRef = useRef(null);

  useEffect(() => {
    fetchAlarms();
    const interval = setInterval(checkAlarms, 10000); // Check every 10 seconds for better accuracy
    return () => clearInterval(interval);
  }, []);

  const fetchAlarms = async () => {
    try {
      const { alarms: fetchedAlarms } = await getAlarms();
      setAlarms(fetchedAlarms || []);
    } catch (error) {
      console.error("Failed to fetch alarms:", error);
    }
  };

  const checkAlarms = () => {
    const now = new Date();
    const currentTime = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const currentDay = now.toLocaleDateString("en-US", { weekday: "long" });

    if (lastTriggeredRef.current === currentTime) return;

    const dueAlarm = alarms.find((alarm) => {
      return (
        alarm.isEnabled &&
        alarm.time === currentTime &&
        alarm.days.includes(currentDay)
      );
    });

    if (dueAlarm) {
      triggerAlarm(dueAlarm, currentTime);
    }
  };

  const triggerAlarm = (alarm, time) => {
    lastTriggeredRef.current = time;
    setActiveAlarm(alarm);
    setIsAlarmActive(true);
    
    // Attempt to play sound
    if (audioRef.current) {
      audioRef.current.play().catch(e => {
        console.log("Audio play blocked by browser:", e);
        setNeedsInteraction(true);
      });
    }

    toast.error(`MEDICINE TIME: ${alarm.medicineName}`, {
      duration: Infinity,
      className: "bg-red-600 text-white border-none shadow-2xl",
      icon: <Pill className="h-5 w-5 text-white animate-bounce" />,
    });
  };

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsAlarmActive(false);
    setNeedsInteraction(false);
    setActiveAlarm(null);
    toast.dismiss();
  };

  const enableAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setNeedsInteraction(false);
        toast.success("Audio alarms enabled!");
      }).catch(e => toast.error("Please click anywhere on the page to enable sound"));
    }
  };

  if (!isAlarmActive && !needsInteraction) return (
    <audio 
      ref={audioRef} 
      src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" 
      loop 
    />
  );

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-500">
      <audio 
        ref={audioRef} 
        src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" 
        loop 
      />
      
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(26,115,232,0.5)] border-4 border-blue-500/20 animate-in zoom-in-95 duration-300">
        <div className="bg-blue-600 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent animate-pulse"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="h-24 w-24 rounded-full bg-white/20 flex items-center justify-center mb-4 ring-8 ring-white/10 animate-bounce">
              <Bell className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">Medicine Alert!</h2>
          </div>
        </div>

        <div className="p-10 text-center space-y-6">
          {activeAlarm ? (
            <div className="space-y-2">
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">It's time to take your</p>
              <h3 className="text-5xl font-black text-slate-900 tracking-tighter drop-shadow-sm">{activeAlarm.medicineName}</h3>
              {activeAlarm.dosage && (
                <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mt-4">
                  <Pill className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-700 font-black text-lg">{activeAlarm.dosage}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <Volume2 className="h-12 w-12 text-blue-500 mx-auto animate-pulse" />
              <p className="text-slate-600 font-bold text-lg">Click below to enable audible ringtones for your medicine alarms.</p>
            </div>
          )}

          <div className="pt-6 space-y-4">
            {needsInteraction ? (
              <Button 
                onClick={enableAudio}
                className="w-full h-20 rounded-3xl bg-blue-600 hover:bg-blue-700 text-2xl font-black shadow-xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <Volume2 className="h-8 w-8" />
                ENABLE SOUND
              </Button>
            ) : (
              <Button 
                onClick={stopAlarm}
                className="w-full h-20 rounded-3xl bg-blue-600 hover:bg-blue-700 text-2xl font-black shadow-xl shadow-blue-200 transition-all active:scale-95"
              >
                I HAVE TAKEN IT
              </Button>
            )}
            
            {!needsInteraction && (
              <p className="text-slate-400 font-medium animate-pulse">Ringtone playing now...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
