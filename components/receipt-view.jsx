"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { 
  ShieldCheck, 
  Stethoscope, 
  Users,
  Calendar, 
  Clock, 
  MapPin, 
  Printer,
  Download,
  CreditCard,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReceiptView({ appointment }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto bg-white min-h-screen">
      {/* Controls - Hidden on Print */}
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50 print:hidden">
        <h1 className="text-lg font-bold text-slate-600 uppercase tracking-widest">
          Medical Receipt
        </h1>
        <div className="flex gap-3">
          <Button onClick={handlePrint} variant="outline" className="rounded-full flex items-center gap-2">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button onClick={handlePrint} className="bg-slate-900 hover:bg-black text-white rounded-full flex items-center gap-2 shadow-lg">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* AIIMS Style Receipt */}
      <div className="p-4 print:p-0">
        <div className="border-2 border-slate-900 p-6 relative print:border-none print:p-0">
          <style jsx global>{`
            @media print {
              @page {
                margin: 1cm;
                size: A4;
              }
              body {
                -webkit-print-color-adjust: exact;
              }
            }
          `}</style>
          
          {/* Institutional Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
            <div className="flex justify-center mb-2">
              <div className="bg-slate-900 rounded-lg p-1.5">
                <Image src="/logo-single.png" alt="Logo" width={36} height={36} className="brightness-0 invert" />
              </div>
            </div>
            <h2 className="text-2xl font-black tracking-tighter text-slate-900 uppercase">MEDICKIT MEDICAL CENTER</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mt-0.5">Advanced Digital Healthcare & Research Institute</p>
            <p className="text-[9px] font-bold text-slate-400 mt-1">123 Health Avenue, Medical District, NY 10001 | support@medickit.com</p>
          </div>

          <div className="flex justify-between items-center mb-4 bg-slate-900 text-white px-4 py-1.5">
            <h3 className="text-xs font-black uppercase tracking-widest">Patient Billing Receipt</h3>
            <p className="text-xs font-black uppercase">REC-{appointment.id.split('-')[0].toUpperCase()}</p>
          </div>

          {/* Patient Info Grid */}
          <div className="grid grid-cols-2 border-2 border-slate-900 mb-6">
            <div className="border-r-2 border-slate-900 p-3 space-y-1">
              <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase">
                <span>Patient Name</span>
              </div>
              <p className="text-base font-black text-slate-900 uppercase">{appointment.patient?.name || "John Doe"}</p>
              <p className="text-[10px] font-bold text-slate-500">{appointment.patient?.email}</p>
            </div>
            <div className="p-3 space-y-1">
              <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase">
                <span>Receipt Date</span>
              </div>
              <p className="text-base font-black text-slate-900">
                {new Date(appointment.startTime).toLocaleDateString(undefined, {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric'
                })}
              </p>
              <p className="text-[10px] font-bold text-slate-500">
                Time: {new Date(appointment.startTime).toLocaleTimeString(undefined, {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            <div className="border-t-2 border-r-2 border-slate-900 p-3 space-y-1">
              <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase">
                <span>Doctor / Specialist</span>
              </div>
              <p className="text-base font-black text-slate-900 uppercase">DR. {appointment.doctor?.name || "Michael Chen"}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase">{appointment.doctor?.specialty || "Cardiologist"}</p>
            </div>
            <div className="border-t-2 border-slate-900 p-3 space-y-1">
              <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase">
                <span>Appointment Status</span>
              </div>
              <p className="text-base font-black text-slate-900 uppercase">{appointment.status}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Virtual Video Consultation</p>
            </div>
          </div>

          {/* Billing Table */}
          <div className="border-2 border-slate-900 overflow-hidden mb-6">
            <table className="w-full text-left">
              <thead className="bg-slate-100 border-b-2 border-slate-900">
                <tr>
                  <th className="px-4 py-2 text-[9px] font-black uppercase tracking-widest border-r-2 border-slate-900">Sl. No</th>
                  <th className="px-4 py-2 text-[9px] font-black uppercase tracking-widest border-r-2 border-slate-900">Description of Service</th>
                  <th className="px-4 py-2 text-[9px] font-black uppercase tracking-widest text-right">Amount (Credits)</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-slate-900">
                <tr>
                  <td className="px-4 py-3 text-xs font-black border-r-2 border-slate-900">01</td>
                  <td className="px-4 py-3 text-xs font-bold border-r-2 border-slate-900 uppercase">
                    Online Medical Consultation Fee
                  </td>
                  <td className="px-4 py-3 text-xs font-black text-right">2.00</td>
                </tr>
                <tr className="bg-slate-50">
                  <td colSpan="2" className="px-4 py-2 text-xs font-black text-right border-r-2 border-slate-900 uppercase">Total Amount Paid</td>
                  <td className="px-4 py-2 text-base font-black text-right">2.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Verification & Signatures */}
          <div className="flex justify-between items-center pt-4">
            <div className="text-left">
              <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                <ShieldCheck className="h-3.5 w-3.5" />
                Digitally Verified by MediKit
              </div>
              <p className="text-[9px] font-bold text-slate-400 mt-0.5 italic">*Computer generated receipt, no signature required.</p>
            </div>
            <div className="text-right">
              <div className="inline-block border-b-2 border-slate-900 px-6 pb-0.5 mb-0.5">
                <p className="text-xs font-black uppercase tracking-tighter italic">Medickit Accounts</p>
              </div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Authorized Signatory</p>
            </div>
          </div>
        </div>

        {/* Print Instructions */}
        <div className="text-center mt-6 print:hidden">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <Printer className="h-3 w-3" />
            Optimized for single page A4 printing
          </p>
        </div>
      </div>
    </div>


  );
}
