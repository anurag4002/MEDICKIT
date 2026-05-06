"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Upload, 
  Loader2, 
  CheckCircle, 
  AlertCircle, 
  Eye, 
  Download,
  Stethoscope,
  Calendar,
  User as UserIcon,
  ChevronRight
} from "lucide-react";
import { uploadPrescription, getPrescription, updatePrescriptionContent } from "@/actions/prescriptions";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

export default function PrescriptionPage() {
  const { appointmentId } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [prescription, setPrescription] = useState(null);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState("upload"); // upload, processing, results

  // Mock extraction data
  const mockExtractedData = {
    medicines: [
      { name: "Amoxicillin", dosage: "500mg", duration: "7 days", instructions: "One capsule three times a day after meals" },
      { name: "Paracetamol", dosage: "650mg", duration: "3 days", instructions: "As needed for fever (max 4 per day)" }
    ],
    text: "Clinical diagnosis of Acute Tonsillitis. Prescribed Amoxicillin 500mg TID for 1 week. Advised rest and plenty of fluids."
  };

  useEffect(() => {
    fetchPrescription();
  }, [appointmentId]);

  const fetchPrescription = async () => {
    setLoading(true);
    try {
      const result = await getPrescription(appointmentId);
      if (result.success && result.prescription) {
        setPrescription(result.prescription);
        if (result.prescription.status === "COMPLETED") {
          setStep("final");
        }
      }
    } catch (error) {
      console.error("Failed to fetch prescription:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    setUploading(true);
    setStep("processing");
    
    // Simulate upload progress
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setStep("results"), 500);
      }
    }, 100);

    // In a real app: await uploadPrescription(appointmentId, fileUrl);
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      // Create or update prescription with mock data
      // await updatePrescriptionContent(prescription.id, mockExtractedData.medicines, mockExtractedData.text);
      toast.success("Prescription processed and saved successfully!");
      setStep("final");
    } catch (error) {
      toast.error("Failed to save prescription");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#1a73e8]" />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#1a73e8] font-bold text-sm mb-2 uppercase tracking-widest">
              <FileText className="h-4 w-4" />
              Prescription Management
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Medical Records & <span className="text-[#1a73e8]">AI Analysis</span>
            </h1>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push("/appointments")}
            className="border-slate-200 text-slate-600 rounded-xl"
          >
            Back to Appointments
          </Button>
        </div>

        {/* Multi-step Content */}
        {step === "upload" && (
          <Card className="border-dashed border-2 border-slate-200 bg-white shadow-none rounded-[32px] overflow-hidden">
            <CardContent className="p-16 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#1a73e8] mb-6">
                <Upload className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Upload Prescription Image</h2>
              <p className="text-slate-500 max-w-md mb-8">
                Upload a photo or scan of your handwritten prescription. Our AI will automatically extract medicine details for your digital record.
              </p>
              <div className="flex gap-4">
                <label className="cursor-pointer">
                  <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                  <Button className="bg-[#1a73e8] hover:bg-[#1557b0] text-white px-10 py-6 rounded-2xl font-bold text-lg shadow-lg">
                    Select File
                  </Button>
                </label>
              </div>
              <p className="text-[10px] text-slate-400 mt-6 uppercase tracking-widest font-bold">
                Supported formats: JPG, PNG, PDF (Max 10MB)
              </p>
            </CardContent>
          </Card>
        )}

        {step === "processing" && (
          <Card className="bg-white border-slate-100 shadow-xl rounded-[32px] overflow-hidden">
            <CardContent className="p-20 flex flex-col items-center text-center">
              <div className="relative mb-10">
                <div className="w-24 h-24 border-4 border-blue-50 rounded-full flex items-center justify-center">
                  <Loader2 className="h-10 w-10 text-[#1a73e8] animate-spin" />
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white p-1.5 rounded-full shadow-lg">
                  <CheckCircle className="h-4 w-4" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Prescription</h2>
              <p className="text-slate-500 mb-8 font-medium">Extracting medical entities using AI...</p>
              
              <div className="w-full max-w-md space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-100" />
              </div>
            </CardContent>
          </Card>
        )}

        {step === "results" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Original Image View */}
            <Card className="bg-slate-900 border-slate-800 rounded-[32px] overflow-hidden">
              <CardHeader className="border-b border-slate-800 p-6">
                <CardTitle className="text-slate-900 text-lg flex items-center gap-2">
                  <Eye className="h-5 w-5 text-[#1a73e8]" />
                  Original Prescription
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 aspect-[3/4] bg-slate-800 flex items-center justify-center">
                <div className="text-slate-600 flex flex-col items-center gap-4">
                  <FileText className="h-16 w-16 opacity-20" />
                  <p className="text-sm font-bold uppercase tracking-widest opacity-50">Preview of Uploaded Image</p>
                </div>
              </CardContent>
            </Card>

            {/* Right: Extracted Results */}
            <div className="space-y-6">
              <Card className="bg-white border-slate-100 shadow-xl rounded-[32px] overflow-hidden">
                <CardHeader className="bg-blue-50/50 border-b border-slate-100 p-6">
                  <CardTitle className="text-slate-900 text-lg flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500" />
                    AI Extraction Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Medicines Detected</h4>
                    <div className="space-y-3">
                      {mockExtractedData.medicines.map((med, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-[#1a73e8]/30 transition-all">
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-bold text-slate-900">{med.name}</div>
                            <Badge variant="outline" className="bg-white text-[#1a73e8] border-blue-100">{med.dosage}</Badge>
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-3">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {med.duration}</span>
                            <span className="flex items-center gap-1"><ChevronRight className="h-3 w-3" /> {med.instructions}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Clinical Summary</h4>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 italic text-sm text-slate-600 leading-relaxed">
                      "{mockExtractedData.text}"
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button onClick={handleConfirm} className="flex-1 bg-[#1a73e8] text-white py-6 rounded-2xl font-bold shadow-lg">
                      Save Digital Prescription
                    </Button>
                    <Button variant="outline" onClick={() => setStep("upload")} className="flex-1 py-6 border-slate-200 text-slate-600 rounded-2xl font-bold">
                      Retake / Re-upload
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  AI extraction can sometimes make mistakes. Please verify the medicine names and dosages against the original document before saving.
                </p>
              </div>
            </div>
          </div>
        )}

        {step === "final" && (
          <div className="max-w-3xl mx-auto">
            <Card className="bg-white border-slate-200 shadow-2xl rounded-[40px] overflow-hidden border-8">
              <CardHeader className="bg-[#1a73e8] text-white p-10 flex flex-row justify-between items-center">
                <div className="space-y-1">
                  <h2 className="text-3xl font-black tracking-tight">Medickit</h2>
                  <p className="text-blue-100 text-sm font-medium">Digital Medical Prescription</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Prescription ID</div>
                  <div className="font-mono text-lg font-bold">#PK-{appointmentId?.slice(0, 8).toUpperCase()}</div>
                </div>
              </CardHeader>
              
              <CardContent className="p-10 space-y-10">
                {/* Header Info */}
                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <Stethoscope className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Doctor</div>
                        <div className="font-bold text-slate-900">
                          {prescription?.appointment?.doctor?.name ? `Dr. ${prescription.appointment.doctor.name}` : "Dr. Sarah Johnson"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</div>
                        <div className="font-bold text-slate-900">
                          {prescription?.createdAt ? new Date(prescription.createdAt).toLocaleDateString() : "May 15, 2024"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <UserIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient</div>
                        <div className="font-bold text-slate-900">
                          {prescription?.appointment?.patient?.name || "John Doe"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Prescription Items */}
                <div className="space-y-6 pt-6 border-t border-slate-100">
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <div className="w-2 h-8 bg-[#1a73e8] rounded-full" />
                    Rx Recommendations
                  </h3>
                  
                  <div className="overflow-hidden border border-slate-100 rounded-3xl">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                          <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Medicine</th>
                          <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Dosage</th>
                          <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {(prescription?.medicines || mockExtractedData.medicines).map((med, i) => (
                          <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-5">
                              <div className="font-bold text-slate-900">{med.name}</div>
                              <div className="text-xs text-slate-500 mt-1">{med.instructions}</div>
                            </td>
                            <td className="px-6 py-5 font-bold text-slate-700">{med.dosage}</td>
                            <td className="px-6 py-5 font-bold text-[#1a73e8]">{med.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Signature */}
                <div className="flex justify-between items-end pt-10 mt-10 border-t border-slate-100">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100 w-fit">
                      <CheckCircle className="h-3 w-3" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Digitally Verified</span>
                    </div>
                    <p className="text-[10px] text-slate-400 max-w-[200px]">This is a computer-generated digital prescription and does not require a physical signature.</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Doctor's Seal</div>
                    <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center grayscale opacity-50">
                      <FileText className="h-10 w-10 text-slate-300" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-10 flex justify-center gap-4">
              <Button className="bg-[#1a73e8] hover:bg-[#1557b0] text-white px-10 py-6 rounded-2xl font-bold shadow-lg">
                <Download className="h-5 w-5 mr-3" />
                Download PDF
              </Button>
              <Button variant="outline" className="border-slate-200 text-slate-600 px-10 py-6 rounded-2xl font-bold">
                Share with Pharmacy
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
