"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Ban, Loader2, User, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { updateDoctorActiveStatus } from "@/actions/admin";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";

export function VerifiedDoctors({ doctors }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [targetDoctor, setTargetDoctor] = useState(null);
  const [actionType, setActionType] = useState(null);

  const {
    loading,
    data,
    fn: submitStatusUpdate,
  } = useFetch(updateDoctorActiveStatus);

  const filteredDoctors = doctors.filter((doctor) => {
    const query = searchTerm.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialty.toLowerCase().includes(query) ||
      doctor.email.toLowerCase().includes(query)
    );
  });

  const handleStatusChange = async (doctor, suspend) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${suspend ? "suspend" : "reinstate"} ${
        doctor.name
      }?`
    );
    if (!confirmed || loading) return;

    const formData = new FormData();
    formData.append("doctorId", doctor.id);
    formData.append("suspend", suspend ? "true" : "false");

    setTargetDoctor(doctor);
    setActionType(suspend ? "SUSPEND" : "REINSTATE");

    await submitStatusUpdate(formData);
  };

  useEffect(() => {
    if (data?.success && targetDoctor && actionType) {
      const actionVerb = actionType === "SUSPEND" ? "Suspended" : "Reinstated";
      toast.success(`${actionVerb} ${targetDoctor.name} successfully!`);
      setTargetDoctor(null);
      setActionType(null);
    }
  }, [data]);

  return (
    <div>
      <Card className="bg-white border-slate-200 shadow-sm">
        <CardHeader className="border-b border-slate-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Medical Registry
              </CardTitle>
              <CardDescription className="font-medium text-slate-400">
                Managing verified practitioners on the platform
              </CardDescription>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <Input
                placeholder="Search by name or specialty..."
                className="pl-9 bg-slate-50 border-slate-200 text-sm font-medium focus:bg-white transition-all rounded-xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-bold uppercase tracking-widest text-xs">
              {searchTerm
                ? "No matching practitioners found."
                : "Registry is currently empty."}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredDoctors.map((doctor) => {
                const isSuspended = doctor.verificationStatus === "REJECTED";
                return (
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
                            <p className="text-[10px] font-bold text-slate-300 mt-1 uppercase tracking-widest">
                              {doctor.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {isSuspended ? (
                            <>
                              <Badge
                                variant="outline"
                                className="bg-red-50 border-red-100 text-red-600 font-black text-[10px] px-2.5 py-0.5 uppercase tracking-widest"
                              >
                                Suspended
                              </Badge>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handleStatusChange(doctor, false)
                                }
                                disabled={loading}
                                className="border-slate-200 text-slate-600 font-bold text-xs hover:bg-[#1a73e8] hover:text-white hover:border-[#1a73e8] transition-all"
                              >
                                {loading && targetDoctor?.id === doctor.id ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <Check className="h-4 w-4 mr-1" />
                                )}
                                Reinstate
                              </Button>
                            </>
                          ) : (
                            <>
                              <Badge
                                variant="outline"
                                className="bg-blue-50 border-blue-100 text-[#1a73e8] font-black text-[10px] px-2.5 py-0.5 uppercase tracking-widest"
                              >
                                Active
                              </Badge>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusChange(doctor, true)}
                                disabled={loading}
                                className="border-red-100 text-red-500 font-bold text-xs hover:bg-red-500 hover:text-white hover:border-red-500 transition-all"
                              >
                                {loading && targetDoctor?.id === doctor.id ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <Ban className="h-4 w-4 mr-1" />
                                )}
                                Suspend Account
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
