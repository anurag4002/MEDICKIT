"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Clock,
  User,
  Video,
  Stethoscope,
  X,
  Edit,
  Loader2,
  CheckCircle,
  FileText,
  Download,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  cancelAppointment,
  addAppointmentNotes,
  markAppointmentCompleted,
} from "@/actions/doctor";
import { generateVideoToken } from "@/actions/appointments";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { PrescriptionForm } from "./prescription-form";
import { Pill } from "lucide-react";

export function AppointmentCard({
  appointment,
  userRole,
  refetchAppointments,
}) {
  const [open, setOpen] = useState(false);
  const [prescribeOpen, setPrescribeOpen] = useState(false);
  const [action, setAction] = useState(null); // 'cancel', 'notes', 'video', or 'complete'
  const [notes, setNotes] = useState(appointment.notes || "");
  const router = useRouter();

  // UseFetch hooks for server actions
  const {
    loading: cancelLoading,
    fn: submitCancel,
    data: cancelData,
  } = useFetch(cancelAppointment);
  const {
    loading: notesLoading,
    fn: submitNotes,
    data: notesData,
  } = useFetch(addAppointmentNotes);
  const {
    loading: tokenLoading,
    fn: submitTokenRequest,
    data: tokenData,
  } = useFetch(generateVideoToken);
  const {
    loading: completeLoading,
    fn: submitMarkCompleted,
    data: completeData,
  } = useFetch(markAppointmentCompleted);

  // Format date and time
  const formatDateTime = (dateString) => {
    try {
      return format(new Date(dateString), "MMMM d, yyyy 'at' h:mm a");
    } catch (e) {
      return "Invalid date";
    }
  };

  // Format time only
  const formatTime = (dateString) => {
    try {
      return format(new Date(dateString), "h:mm a");
    } catch (e) {
      return "Invalid time";
    }
  };

  // Check if appointment can be marked as completed
  const canMarkCompleted = () => {
    if (userRole !== "DOCTOR" || appointment.status !== "SCHEDULED") {
      return false;
    }
    const now = new Date();
    const appointmentEndTime = new Date(appointment.endTime);
    return now >= appointmentEndTime;
  };

  // Handle cancel appointment
  const handleCancelAppointment = async () => {
    if (cancelLoading) return;

    if (
      window.confirm(
        "Are you sure you want to cancel this appointment? This action cannot be undone."
      )
    ) {
      const formData = new FormData();
      formData.append("appointmentId", appointment.id);
      await submitCancel(formData);
    }
  };

  // Handle mark as completed
  const handleMarkCompleted = async () => {
    if (completeLoading) return;

    // Check if appointment end time has passed
    const now = new Date();
    const appointmentEndTime = new Date(appointment.endTime);

    if (now < appointmentEndTime) {
      alert(
        "Cannot mark appointment as completed before the scheduled end time."
      );
      return;
    }

    if (
      window.confirm(
        "Are you sure you want to mark this appointment as completed? This action cannot be undone."
      )
    ) {
      const formData = new FormData();
      formData.append("appointmentId", appointment.id);
      await submitMarkCompleted(formData);
    }
  };

  // Handle save notes (doctor only)
  const handleSaveNotes = async () => {
    if (notesLoading || userRole !== "DOCTOR") return;

    const formData = new FormData();
    formData.append("appointmentId", appointment.id);
    formData.append("notes", notes);
    await submitNotes(formData);
  };

  // Handle join video call
  const handleJoinVideoCall = async () => {
    if (tokenLoading) return;

    setAction("video");

    const formData = new FormData();
    formData.append("appointmentId", appointment.id);
    await submitTokenRequest(formData);
  };

  // Handle successful operations
  useEffect(() => {
    if (cancelData?.success) {
      toast.success("Appointment cancelled successfully");
      setOpen(false);
      if (refetchAppointments) {
        refetchAppointments();
      } else {
        router.refresh();
      }
    }
  }, [cancelData, refetchAppointments, router]);

  useEffect(() => {
    if (completeData?.success) {
      toast.success("Appointment marked as completed");
      setOpen(false);
      if (refetchAppointments) {
        refetchAppointments();
      } else {
        router.refresh();
      }
    }
  }, [completeData, refetchAppointments, router]);

  useEffect(() => {
    if (notesData?.success) {
      toast.success("Notes saved successfully");
      setAction(null);
      if (refetchAppointments) {
        refetchAppointments();
      } else {
        router.refresh();
      }
    }
  }, [notesData, refetchAppointments, router]);

  useEffect(() => {
    if (tokenData?.success) {
      // Redirect to video call page with token and session ID
      router.push(
        `/video-call?sessionId=${tokenData.videoSessionId}&token=${tokenData.token}&appointmentId=${appointment.id}`
      );
    } else if (tokenData?.error) {
      setAction(null);
    }
  }, [tokenData, appointment.id, router]);

  // Determine if appointment is active (within 30 minutes of start time)
  const isAppointmentActive = () => {
    const now = new Date();
    const appointmentTime = new Date(appointment.startTime);
    const appointmentEndTime = new Date(appointment.endTime);

    // Can join 30 minutes before start until end time
    return (
      (appointmentTime.getTime() - now.getTime() <= 30 * 60 * 1000 &&
        now < appointmentTime) ||
      (now >= appointmentTime && now <= appointmentEndTime)
    );
  };

  // Determine other party information based on user role
  const otherParty =
    userRole === "DOCTOR" ? appointment.patient : appointment.doctor;

  const otherPartyLabel = userRole === "DOCTOR" ? "Patient" : "Doctor";
  const otherPartyIcon = userRole === "DOCTOR" ? <User /> : <Stethoscope />;

  return (
    <>
      <Card className="border-slate-200 hover:border-[#1a73e8]/30 transition-all bg-white shadow-sm overflow-hidden">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 rounded-xl p-3 text-[#1a73e8] shrink-0">
                {otherPartyIcon}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">
                  {userRole === "DOCTOR"
                    ? otherParty.name
                    : `Dr. ${otherParty.name}`}
                </h3>
                {userRole === "DOCTOR" && (
                  <p className="text-sm text-slate-500">
                    {otherParty.email}
                  </p>
                )}
                {userRole === "PATIENT" && (
                  <p className="text-sm text-slate-500 font-medium text-[#1a73e8]">
                    {otherParty.specialty}
                  </p>
                )}
                <div className="flex flex-col gap-1.5 mt-3">
                  <div className="flex items-center text-sm text-slate-500">
                    <Calendar className="h-4 w-4 mr-2 text-[#1a73e8]" />
                    <span>{formatDateTime(appointment.startTime)}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-500">
                    <Clock className="h-4 w-4 mr-2 text-[#1a73e8]" />
                    <span>
                      {formatTime(appointment.startTime)} -{" "}
                      {formatTime(appointment.endTime)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 items-end">
              <Badge
                variant="outline"
                className={
                  appointment.status === "COMPLETED"
                    ? "bg-blue-50 border-blue-100 text-blue-700"
                    : appointment.status === "CANCELLED"
                    ? "bg-red-50 border-red-100 text-red-700"
                    : "bg-blue-50 border-blue-100 text-[#1a73e8]"
                }
              >
                {appointment.status}
              </Badge>
              <div className="flex gap-2 mt-2 flex-wrap justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-200 text-slate-600 hover:bg-slate-50"
                  onClick={() => window.open(`/receipt/${appointment.id}`, "_blank")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Receipt
                </Button>
                {userRole === "DOCTOR" && (
                  <Button
                    size="sm"
                    className="bg-[#1a73e8] hover:bg-[#1557b0] text-white shadow-sm font-bold"
                    onClick={() => setPrescribeOpen(true)}
                  >
                    <Pill className="h-4 w-4 mr-2" />
                    Prescribe
                  </Button>
                )}
                {appointment.status === "COMPLETED" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-blue-200 text-[#1a73e8] hover:bg-blue-50"
                    onClick={() => router.push(`/prescriptions/${appointment.id}`)}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Prescription
                  </Button>
                )}
                {appointment.status === "SCHEDULED" && isAppointmentActive() && (
                  <Button
                    size="sm"
                    onClick={handleJoinVideoCall}
                    disabled={tokenLoading || action === "video"}
                    className="bg-[#1a73e8] hover:bg-[#1557b0] text-white shadow-md font-bold animate-pulse"
                  >
                    {tokenLoading || action === "video" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Video className="h-4 w-4 mr-2" />
                        Join Call
                      </>
                    )}
                  </Button>
                )}
                {canMarkCompleted() && (
                  <Button
                    size="sm"
                    onClick={handleMarkCompleted}
                    disabled={completeLoading}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {completeLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Complete
                      </>
                    )}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-200 text-slate-600"
                  onClick={() => setOpen(true)}
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointment Details Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-white border-slate-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900">
              Appointment Details
            </DialogTitle>
            <DialogDescription className="text-slate-500">
              {appointment.status === "SCHEDULED"
                ? "Manage your upcoming appointment"
                : "View appointment information"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Party Info & Time */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {otherPartyLabel}
                  </h4>
                  <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-[#1a73e8] border border-slate-100 shadow-sm">
                      {otherPartyIcon}
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold">
                        {userRole === "DOCTOR"
                          ? otherParty.name
                          : `Dr. ${otherParty.name}`}
                      </p>
                      <p className="text-slate-500 text-xs">
                        {userRole === "DOCTOR" ? otherParty.email : otherParty.specialty}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Scheduled Time
                  </h4>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center text-sm text-slate-600 font-medium">
                      <Calendar className="h-4 w-4 text-[#1a73e8] mr-3" />
                      {formatDateTime(appointment.startTime)}
                    </div>
                    <div className="flex items-center text-sm text-slate-600 font-medium">
                      <Clock className="h-4 w-4 text-[#1a73e8] mr-3" />
                      {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Status & Actions */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Status
                  </h4>
                  <Badge
                    variant="outline"
                    className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                      appointment.status === "COMPLETED"
                        ? "bg-blue-50 border-blue-100 text-blue-700"
                        : appointment.status === "CANCELLED"
                        ? "bg-red-50 border-red-100 text-red-700"
                        : "bg-blue-50 border-blue-100 text-[#1a73e8]"
                    }`}
                  >
                    {appointment.status}
                  </Badge>
                </div>

                {appointment.status === "SCHEDULED" && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Video Consultation
                    </h4>
                    <Button
                      className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white shadow-md font-bold h-12 rounded-xl transition-all active:scale-[0.98]"
                      disabled={!isAppointmentActive() || action === "video" || tokenLoading}
                      onClick={handleJoinVideoCall}
                    >
                      {tokenLoading || action === "video" ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Preparing Call...
                        </>
                      ) : (
                        <>
                          <Video className="h-5 w-5 mr-3" />
                          {isAppointmentActive() ? "Join Video Call" : "Available 30m before"}
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {appointment.status === "COMPLETED" && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Medical Records
                    </h4>
                    <Button
                      variant="outline"
                      className="w-full border-[#1a73e8] text-[#1a73e8] hover:bg-blue-50 font-bold h-12 rounded-xl"
                      onClick={() => {
                        setOpen(false);
                        router.push(`/prescriptions/${appointment.id}`);
                      }}
                    >
                      <FileText className="h-5 w-5 mr-3" />
                      View Prescription
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Description and Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {appointment.patientDescription && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Patient Description
                  </h4>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 min-h-[120px]">
                    <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                      {appointment.patientDescription}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Doctor Notes
                  </h4>
                  {userRole === "DOCTOR" && action !== "notes" && appointment.status !== "CANCELLED" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setAction("notes")}
                      className="h-7 text-[#1a73e8] hover:bg-blue-50 font-bold text-[10px]"
                    >
                      <Edit className="h-3 w-3 mr-1.5" />
                      {appointment.notes ? "EDIT NOTES" : "ADD NOTES"}
                    </Button>
                  )}
                </div>

                {userRole === "DOCTOR" && action === "notes" ? (
                  <div className="space-y-3">
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Enter clinical notes..."
                      className="bg-white border-slate-200 rounded-xl min-h-[120px] focus:ring-[#1a73e8]"
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setAction(null);
                          setNotes(appointment.notes || "");
                        }}
                        disabled={notesLoading}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveNotes}
                        disabled={notesLoading}
                        className="bg-[#1a73e8] text-white rounded-lg"
                      >
                        {notesLoading ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 min-h-[120px]">
                    {appointment.notes ? (
                      <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                        {appointment.notes}
                      </p>
                    ) : (
                      <p className="text-slate-400 italic text-sm">No notes provided.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
            {/* Prescription Section */}
            {appointment.prescriptions?.[0]?.medicines && (
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Pill className="h-3 w-3 text-[#1a73e8]" />
                  Prescribed Medicines
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {appointment.prescriptions[0].medicines.map((med, i) => (
                    <div key={i} className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-sm border border-blue-50">
                        <Pill className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <p className="font-bold text-slate-900 text-sm">{med.name}</p>
                          <Badge variant="outline" className="text-[10px] bg-white border-blue-200 text-blue-600 px-2 py-0 h-5">
                            {med.dosage}
                          </Badge>
                        </div>
                        <div className="mt-1 flex flex-col gap-1">
                          <p className="text-[11px] text-slate-500 font-medium">Duration: {med.duration}</p>
                          <p className="text-[11px] text-slate-600 italic">"{med.instructions}"</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="border-t border-slate-100 pt-6 flex sm:justify-between items-center">
            <div className="flex gap-3">
              {appointment.status === "SCHEDULED" && (
                <Button
                  variant="outline"
                  onClick={handleCancelAppointment}
                  disabled={cancelLoading}
                  className="border-red-100 text-red-600 hover:bg-red-50 hover:border-red-200 rounded-xl font-bold"
                >
                  {cancelLoading ? "Cancelling..." : "Cancel Appointment"}
                </Button>
              )}
            </div>
            <Button
              onClick={() => setOpen(false)}
              className="bg-slate-900 text-white hover:bg-slate-800 px-8 rounded-xl font-bold"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <PrescriptionForm 
        appointmentId={appointment.id} 
        open={prescribeOpen} 
        setOpen={setPrescribeOpen}
        onComplete={() => {
          if (refetchAppointments) refetchAppointments();
          else router.refresh();
        }}
      />
    </>
  );
}
