"use client";

import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { Loader2, Clock, ArrowLeft, Calendar, CreditCard } from "lucide-react";
import { bookAppointment } from "@/actions/appointments";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";

export function AppointmentForm({ doctorId, slot, onBack, onComplete }) {
  const [description, setDescription] = useState("");

  // Use the useFetch hook to handle loading, data, and error states
  const { loading, data, fn: submitBooking } = useFetch(bookAppointment);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create form data
    const formData = new FormData();
    formData.append("doctorId", doctorId);
    formData.append("startTime", slot.startTime);
    formData.append("endTime", slot.endTime);
    formData.append("description", description);

    // Submit booking using the function from useFetch
    await submitBooking(formData);
  };

  // Handle response after booking attempt
  useEffect(() => {
    if (data) {
      if (data.success) {
        toast.success("Appointment booked successfully!");
        onComplete();
      }
    }
  }, [data]);

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
        <div className="flex items-center text-slate-700">
          <Calendar className="h-5 w-5 text-blue-600 mr-3" />
          <span className="font-semibold tracking-tight">
            {format(new Date(slot.startTime), "EEEE, MMMM d, yyyy")}
          </span>
        </div>
        <div className="flex items-center text-slate-600">
          <Clock className="h-5 w-5 text-blue-600 mr-3" />
          <span className="text-sm font-medium">{slot.formatted}</span>
        </div>
        <div className="flex items-center text-slate-600">
          <CreditCard className="h-5 w-5 text-blue-600 mr-3" />
          <span className="text-sm">
            Consultation Fee: <span className="text-blue-700 font-bold">2 credits</span>
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="description" className="text-sm font-semibold text-slate-900">
          Medical Concern & Notes (Optional)
        </Label>
        <Textarea
          id="description"
          placeholder="Briefly describe your symptoms or what you'd like to discuss with the specialist..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500/10 h-32 rounded-xl text-sm leading-relaxed transition-all"
        />
        <p className="text-xs text-slate-400 font-medium italic">
          * This information is encrypted and only shared with your assigned doctor.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-slate-100">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          disabled={loading}
          className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 h-12 rounded-xl px-6 font-medium transition-all"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Slots
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-12 rounded-xl font-bold shadow-lg shadow-blue-600/10 transition-all active:scale-95"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Complete Booking"
          )}
        </Button>
      </div>
    </form>
  );
}
