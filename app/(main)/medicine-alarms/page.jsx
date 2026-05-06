"use client";

import { useState, useEffect } from "react";
import { getAlarms, createAlarm, deleteAlarm, toggleAlarm } from "@/actions/alarms";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Trash2, 
  Clock, 
  Pill, 
  Calendar as CalendarIcon, 
  Bell, 
  BellOff,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const DAYS_OF_WEEK = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
];

export default function MedicineAlarmsPage() {
  const [alarms, setAlarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newAlarm, setNewAlarm] = useState({
    medicineName: "",
    dosage: "",
    time: "",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  });

  useEffect(() => {
    fetchAlarms();
  }, []);

  const fetchAlarms = async () => {
    try {
      const { alarms: fetchedAlarms } = await getAlarms();
      setAlarms(fetchedAlarms || []);
    } catch (error) {
      toast.error("Failed to load alarms");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAlarm = async (e) => {
    e.preventDefault();
    if (!newAlarm.medicineName || !newAlarm.time || newAlarm.days.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const formData = new FormData();
    formData.append("medicineName", newAlarm.medicineName);
    formData.append("dosage", newAlarm.dosage);
    formData.append("time", newAlarm.time);
    newAlarm.days.forEach(day => formData.append("days", day));

    try {
      const result = await createAlarm(formData);
      if (result.success) {
        toast.success("Medicine reminder added successfully");
        setIsAddDialogOpen(false);
        setNewAlarm({
          medicineName: "",
          dosage: "",
          time: "",
          days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        });
        fetchAlarms();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this reminder?")) return;
    try {
      await deleteAlarm(id);
      toast.success("Reminder deleted");
      fetchAlarms();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      await toggleAlarm(id, !currentStatus);
      toast.success(currentStatus ? "Alarm disabled" : "Alarm enabled");
      fetchAlarms();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const toggleDay = (day) => {
    setNewAlarm(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-8 rounded-3xl border-2 border-blue-50 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Bell className="h-8 w-8 text-[#1a73e8]" />
            Medicine Alarms
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Never miss a dose. Set your medication schedule and receive audible alerts.
          </p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="h-14 px-8 rounded-2xl bg-[#1a73e8] hover:bg-[#1557b0] shadow-lg shadow-blue-100 flex items-center gap-2 font-bold text-lg transition-all active:scale-95">
              <Plus className="h-5 w-5" />
              Add Alarm
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-white rounded-3xl border-2 border-blue-50">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-slate-900">New Medicine Reminder</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddAlarm} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">Medicine Name</Label>
                <Input 
                  placeholder="e.g. Amoxicillin" 
                  value={newAlarm.medicineName}
                  onChange={e => setNewAlarm({...newAlarm, medicineName: e.target.value})}
                  className="h-12 rounded-xl bg-slate-50 border-slate-200"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-700">Dosage</Label>
                  <Input 
                    placeholder="e.g. 500mg" 
                    value={newAlarm.dosage}
                    onChange={e => setNewAlarm({...newAlarm, dosage: e.target.value})}
                    className="h-12 rounded-xl bg-slate-50 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-700">Time</Label>
                  <Input 
                    type="time" 
                    value={newAlarm.time}
                    onChange={e => setNewAlarm({...newAlarm, time: e.target.value})}
                    className="h-12 rounded-xl bg-slate-50 border-slate-200"
                    required
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-bold text-slate-700">Repeat on Days</Label>
                <div className="flex flex-wrap gap-2">
                  {DAYS_OF_WEEK.map(day => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                        newAlarm.days.includes(day)
                          ? "bg-[#1a73e8] border-[#1a73e8] text-white shadow-md shadow-blue-100"
                          : "bg-white border-slate-200 text-slate-400 hover:border-blue-200 hover:text-blue-600"
                      )}
                    >
                      {day.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full h-12 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] font-bold text-lg">
                  Save Alarm
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Plus className="h-10 w-10 text-blue-400 animate-spin" />
        </div>
      ) : alarms.length === 0 ? (
        <Card className="border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-3xl p-12 text-center">
          <div className="h-20 w-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-10 w-10 text-slate-300" />
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900 mb-2">No alarms set yet</CardTitle>
          <p className="text-slate-500 max-w-sm mx-auto mb-8">
            Add your first medicine reminder to start receiving alerts.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alarms.map((alarm) => (
            <Card 
              key={alarm.id} 
              className={cn(
                "group relative overflow-hidden rounded-3xl border-2 transition-all hover:shadow-xl hover:shadow-blue-50",
                alarm.isEnabled ? "bg-white border-blue-50" : "bg-slate-50 border-slate-100 opacity-80"
              )}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "h-14 w-14 rounded-2xl flex items-center justify-center",
                    alarm.isEnabled ? "bg-blue-50 text-[#1a73e8]" : "bg-slate-100 text-slate-400"
                  )}>
                    <Pill className="h-7 w-7" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggle(alarm.id, alarm.isEnabled)}
                      className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center transition-all",
                        alarm.isEnabled 
                          ? "bg-green-50 text-green-600 hover:bg-green-100" 
                          : "bg-slate-200 text-slate-500 hover:bg-slate-300"
                      )}
                    >
                      {alarm.isEnabled ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
                    </button>
                    <button
                      onClick={() => handleDelete(alarm.id)}
                      className="h-10 w-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 leading-none mb-1">
                    {alarm.medicineName}
                  </h3>
                  {alarm.dosage && (
                    <p className="text-slate-500 font-bold text-sm">
                      {alarm.dosage}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl">
                    <Clock className="h-4 w-4" />
                    <span className="text-lg font-black">{alarm.time}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 justify-end max-w-[150px]">
                    {alarm.days.length === 7 ? (
                      <Badge variant="outline" className="bg-blue-50 text-[#1a73e8] border-blue-100 font-bold">Everyday</Badge>
                    ) : (
                      alarm.days.map(day => (
                        <span key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                          {day.substring(0, 3)}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
