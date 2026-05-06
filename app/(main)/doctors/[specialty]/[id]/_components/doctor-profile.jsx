// /app/doctors/[id]/_components/doctor-profile.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Calendar,
  Clock,
  Medal,
  FileText,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SlotPicker } from "./slot-picker";
import { AppointmentForm } from "./appointment-form";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function DoctorProfile({ doctor, availableDays }) {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const router = useRouter();

  // Calculate total available slots
  const totalSlots = availableDays?.reduce(
    (total, day) => total + day.slots.length,
    0
  );

  const toggleBooking = () => {
    setShowBooking(!showBooking);
    if (!showBooking) {
      // Scroll to booking section when expanding
      setTimeout(() => {
        document.getElementById("booking-section")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handleBookingComplete = () => {
    router.push("/appointments");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left column - Doctor Photo and Quick Info */}
      <div className="lg:col-span-1">
        <div className="lg:sticky lg:top-24">
          <Card className="border-slate-100 shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardContent className="pt-10 pb-8 px-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative w-32 h-32 rounded-3xl overflow-hidden mb-6 bg-slate-50 border border-slate-100 shadow-inner">
                  {doctor.imageUrl ? (
                    <img
                      src={doctor.imageUrl}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="h-14 w-14 text-slate-300" />
                    </div>
                  )}
                </div>

                <h2 className="text-2xl font-semibold text-slate-900 mb-2 tracking-tight">
                  Dr. {doctor.name.replace("Dr. ", "")}
                </h2>

                <Badge
                  variant="outline"
                  className="bg-blue-50 border-blue-100 text-blue-700 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6"
                >
                  {doctor.specialty}
                </Badge>

                <div className="flex items-center justify-center gap-2 mb-8 py-3 px-4 bg-slate-50 rounded-xl border border-slate-100 w-full">
                  <Medal className="h-4 w-4 text-blue-600" />
                  <span className="text-slate-600 text-sm font-medium">
                    {doctor.experience} Years Experience
                  </span>
                </div>

                <Button
                  onClick={toggleBooking}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-xl font-semibold shadow-sm transition-all"
                >
                  {showBooking ? (
                    <>
                      Hide Booking
                      <ChevronUp className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Book Appointment
                      <ChevronDown className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right column - Doctor Details and Booking Section */}
      <div className="lg:col-span-2 space-y-8">
        <Card className="border-slate-100 shadow-sm rounded-2xl bg-white overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-xl font-semibold text-slate-900 tracking-tight">
              About the Specialist
            </CardTitle>
            <CardDescription className="text-slate-500 font-normal">
              Professional background and areas of expertise
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <h3 className="text-slate-900 font-semibold tracking-tight">Clinical Profile</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-normal">
                {doctor.description || "Top-rated specialist dedicated to providing exceptional patient care through personalized video consultations."}
              </p>
            </div>

            <Separator className="bg-slate-100" />

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <h3 className="text-slate-900 font-semibold tracking-tight">Current Availability</h3>
              </div>
              {totalSlots > 0 ? (
                <div className="flex items-start gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                  <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-blue-800 text-sm font-medium leading-relaxed">
                    {totalSlots} consultation slots available for booking over the next
                    4 business days.
                  </p>
                </div>
              ) : (
                <Alert className="bg-slate-50 border-slate-200">
                  <AlertCircle className="h-4 w-4 text-slate-400" />
                  <AlertDescription className="text-slate-600 text-sm">
                    No available slots for the next 4 days. Please check back
                    later for updated availability.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Booking Section */}
        {showBooking && (
          <div id="booking-section" className="animate-in fade-in slide-in-from-top-4 duration-300">
            <Card className="border-blue-200 shadow-lg shadow-blue-600/5 rounded-2xl bg-white overflow-hidden border-2">
              <CardHeader className="p-8 pb-4 bg-blue-50/30">
                <CardTitle className="text-xl font-semibold text-slate-900 tracking-tight">
                  Secure Your Consultation
                </CardTitle>
                <CardDescription className="text-slate-600 font-normal">
                  Select a convenient time slot and tell us about your health concerns
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-8 space-y-8">
                {totalSlots > 0 ? (
                  <>
                    {!selectedSlot && (
                      <SlotPicker
                        days={availableDays}
                        onSelectSlot={handleSlotSelect}
                      />
                    )}

                    {selectedSlot && (
                      <AppointmentForm
                        doctorId={doctor.id}
                        slot={selectedSlot}
                        onBack={() => setSelectedSlot(null)}
                        onComplete={handleBookingComplete}
                      />
                    )}
                  </>
                ) : (
                  <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <Calendar className="h-12 w-12 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      No Slots Available
                    </h3>
                    <p className="text-slate-500 text-sm max-w-sm mx-auto">
                      This specialist doesn&apos;t have any available slots for the next 4 days. 
                      Please check back later or explore other specialists.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
