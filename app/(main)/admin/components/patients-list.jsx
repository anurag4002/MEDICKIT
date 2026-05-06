"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, Mail, CreditCard, Calendar } from "lucide-react";

export function PatientsList({ patients }) {
  if (!patients || patients.length === 0) {
    return (
      <Card className="border-slate-100">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Users className="h-12 w-12 text-slate-200 mb-4" />
          <p className="text-slate-500 font-medium">No patients found in the system.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
          <Users className="h-7 w-7 text-[#1a73e8]" />
          Registered Patients
          <Badge className="ml-2 bg-blue-50 text-blue-600 border-blue-100">
            {patients.length} Total
          </Badge>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((patient) => (
          <Card key={patient.id} className="border-slate-100 hover:shadow-lg transition-all duration-300 group overflow-hidden bg-white rounded-[24px]">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14 border-2 border-white shadow-sm ring-1 ring-slate-100">
                  <AvatarImage src={patient.imageUrl} />
                  <AvatarFallback className="bg-[#1a73e8] text-white font-bold">
                    {patient.name?.charAt(0) || "P"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg font-black text-slate-900 truncate">
                    {patient.name}
                  </CardTitle>
                  <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                    <Mail className="h-3 w-3" />
                    {patient.email}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <CreditCard className="h-4 w-4 text-blue-400" />
                  Wallet Balance
                </div>
                <Badge variant="outline" className="font-black text-[#1a73e8] bg-blue-50 border-blue-100">
                  {patient.credits} Credits
                </Badge>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  Joined Date
                </div>
                <span className="text-slate-900 font-bold">
                  {new Date(patient.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  System ID: {patient.id.split('-')[0]}...
                </span>
                <Badge className="bg-green-50 text-green-600 border-green-100 text-[10px] font-black uppercase">
                  Active User
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
