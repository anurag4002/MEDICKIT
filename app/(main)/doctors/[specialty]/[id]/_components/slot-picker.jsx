"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SlotPicker({ days, onSelectSlot }) {
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Find first day with slots as default tab
  const firstDayWithSlots =
    days.find((day) => day.slots.length > 0)?.date || days[0]?.date;
  const [activeTab, setActiveTab] = useState(firstDayWithSlots);

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const confirmSelection = () => {
    if (selectedSlot) {
      onSelectSlot(selectedSlot);
    }
  };

  return (
    <div className="space-y-10">
      <Tabs
        defaultValue={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="w-full justify-start overflow-x-auto h-14 bg-slate-50 p-1.5 rounded-2xl border border-slate-100 mb-6">
          {days.map((day) => (
            <TabsTrigger
              key={day.date}
              value={day.date}
              disabled={day.slots.length === 0}
              className={`px-6 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 font-semibold text-slate-500 transition-all ${
                day.slots.length === 0 ? "opacity-30 cursor-not-allowed" : ""
              }`}
            >
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-0.5">
                  {format(new Date(day.date), "EEE")}
                </span>
                <span className="text-sm">
                  {format(new Date(day.date), "MMM d")}
                </span>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {days.map((day) => (
          <TabsContent key={day.date} value={day.date} className="mt-0 focus-visible:outline-none">
            {day.slots.length === 0 ? (
              <div className="text-center py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm font-medium">
                  No availability on this business day.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1 w-8 bg-blue-600 rounded-full" />
                  <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
                    {day.displayDate}
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {day.slots.map((slot) => (
                    <div
                      key={slot.startTime}
                      className={`relative cursor-pointer group p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                        selectedSlot?.startTime === slot.startTime
                          ? "bg-blue-50 border-blue-500 shadow-md shadow-blue-500/10 scale-[1.02]"
                          : "bg-white border-slate-100 hover:border-blue-200 hover:bg-blue-50/30"
                      }`}
                      onClick={() => handleSlotSelect(slot)}
                    >
                      <Clock
                        className={`h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                          selectedSlot?.startTime === slot.startTime
                            ? "text-blue-600"
                            : "text-slate-300 group-hover:text-blue-400"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold transition-colors pl-4 ${
                          selectedSlot?.startTime === slot.startTime
                            ? "text-blue-700"
                            : "text-slate-600 group-hover:text-blue-600"
                        }`}
                      >
                        {format(new Date(slot.startTime), "h:mm a")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      <div className="flex justify-between items-center pt-8 border-t border-slate-100">
        <div className="text-sm text-slate-500">
          {selectedSlot ? (
            <p className="font-medium text-slate-700">
              Selected: <span className="text-blue-600 font-bold">{format(new Date(selectedSlot.startTime), "h:mm a")}</span>
            </p>
          ) : (
            <p>Please select a convenient time slot</p>
          )}
        </div>
        <Button
          onClick={confirmSelection}
          disabled={!selectedSlot}
          className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-10 rounded-xl font-bold shadow-md transition-all active:scale-95 disabled:bg-slate-100 disabled:text-slate-300"
        >
          Confirm Time Slot
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
