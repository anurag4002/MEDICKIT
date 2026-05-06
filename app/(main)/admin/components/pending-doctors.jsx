"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, User, Medal, FileText, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { updateDoctorStatus } from "@/actions/admin";
import useFetch from "@/hooks/use-fetch";
import { useEffect } from "react";
import { BarLoader } from "react-spinners";

export function PendingDoctors({ doctors }) {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Custom hook for approve/reject server action
  const {
    loading,
    data,
    fn: submitStatusUpdate,
  } = useFetch(updateDoctorStatus);

  // Open doctor details dialog
  const handleViewDetails = (doctor) => {
    setSelectedDoctor(doctor);
  };

  // Close doctor details dialog
  const handleCloseDialog = () => {
    setSelectedDoctor(null);
  };

  // Handle approve or reject doctor
  const handleUpdateStatus = async (doctorId, status) => {
    if (loading) return;

    const formData = new FormData();
    formData.append("doctorId", doctorId);
    formData.append("status", status);

    await submitStatusUpdate(formData);
  };

  useEffect(() => {
    if (data && data?.success) {
      handleCloseDialog();
    }
  }, [data]);

  return (
    <div>
      <Card className="bg-white border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-50">
          <CardTitle className="text-xl font-black text-slate-900 uppercase tracking-tight">
            Verification Queue
          </CardTitle>
          <CardDescription className="font-medium text-slate-400">
            Reviewing pending medical practitioner applications
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {doctors.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-bold uppercase tracking-widest text-xs">
              All applications have been processed.
            </div>
          ) : (
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className="bg-white border-slate-100 hover:border-blue-200 hover:shadow-md transition-all group"
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 transition-colors group-hover:bg-blue-50 group-hover:border-blue-100">
                          <User className="h-5 w-5 text-slate-400 group-hover:text-[#1a73e8]" />
                        </div>
                        <div>
                          <h3 className="font-black text-slate-900 uppercase tracking-tight leading-tight">
                            {doctor.name}
                          </h3>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                            {doctor.specialty} • {doctor.experience}Y EXPERIENCE
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant="outline"
                          className="bg-amber-50 border-amber-100 text-amber-600 font-black text-[10px] px-2.5 py-0.5 uppercase tracking-widest"
                        >
                          Pending
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetails(doctor)}
                          className="border-slate-200 text-slate-600 font-bold text-xs hover:bg-[#1a73e8] hover:text-white hover:border-[#1a73e8] transition-all"
                        >
                          Review Application
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Doctor Details Dialog */}
      {selectedDoctor && (
        <Dialog open={!!selectedDoctor} onOpenChange={handleCloseDialog}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-slate-900">
                Doctor Verification Details
              </DialogTitle>
              <DialogDescription>
                Review the doctor&apos;s information carefully before making a
                decision
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Basic Info */}
              <div className="flex flex-col md:flex-row gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Full Name
                  </h4>
                  <p className="text-base font-black text-slate-900 uppercase">
                    {selectedDoctor.name}
                  </p>
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Email Address
                  </h4>
                  <p className="text-sm font-bold text-slate-600">
                    {selectedDoctor.email}
                  </p>
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Applied On
                  </h4>
                  <p className="text-sm font-bold text-slate-600">
                    {format(new Date(selectedDoctor.createdAt), "PPP")}
                  </p>
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* Professional Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-50 p-1.5 rounded-lg border border-blue-100">
                    <Medal className="h-4 w-4 text-[#1a73e8]" />
                  </div>
                  <h3 className="text-slate-900 font-black uppercase text-xs tracking-widest">
                    Professional Background
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Medical Specialty
                    </h4>
                    <p className="text-sm font-bold text-slate-600 uppercase">{selectedDoctor.specialty}</p>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Experience
                    </h4>
                    <p className="text-sm font-bold text-slate-600 uppercase">
                      {selectedDoctor.experience} years practice
                    </p>
                  </div>

                  <div className="space-y-1 col-span-2">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Verified Credentials
                    </h4>
                    <div className="flex items-center">
                      <a
                        href={selectedDoctor.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1a73e8] font-bold text-sm hover:underline flex items-center gap-1.5"
                      >
                        Review Digital Document
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* Description */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                    <FileText className="h-4 w-4 text-slate-400" />
                  </div>
                  <h3 className="text-slate-900 font-black uppercase text-xs tracking-widest">
                    Service Description
                  </h3>
                </div>
                <p className="text-sm font-medium text-slate-500 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {selectedDoctor.description}
                </p>
              </div>
            </div>

            {loading && <BarLoader width={"100%"} color="#36d7b7" />}

            <DialogFooter className="flex sm:justify-between">
              <Button
                variant="destructive"
                onClick={() =>
                  handleUpdateStatus(selectedDoctor.id, "REJECTED")
                }
                disabled={loading}
                className="bg-red-600 hover:bg-red-700"
              >
                <X className="mr-2 h-4 w-4" />
                Reject
              </Button>
              <Button
                onClick={() =>
                  handleUpdateStatus(selectedDoctor.id, "VERIFIED")
                }
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Check className="mr-2 h-4 w-4" />
                Approve
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
