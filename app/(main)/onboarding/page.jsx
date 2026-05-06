"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Stethoscope, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { setUserRole } from "@/actions/onboarding";
import { doctorFormSchema } from "@/lib/schema";
import { SPECIALTIES } from "@/lib/specialities";
import useFetch from "@/hooks/use-fetch";
import { useEffect } from "react";

export default function OnboardingPage() {
  const [step, setStep] = useState("choose-role");
  const router = useRouter();

  // Custom hook for user role server action
  const { loading, data, fn: submitUserRole } = useFetch(setUserRole);

  // React Hook Form setup with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(doctorFormSchema),
    defaultValues: {
      specialty: "",
      experience: undefined,
      credentialUrl: "",
      description: "",
    },
  });

  // Watch specialty value for controlled select component
  const specialtyValue = watch("specialty");

  // Handle patient role selection
  const handlePatientSelection = async () => {
    if (loading) return;

    const formData = new FormData();
    formData.append("role", "PATIENT");

    await submitUserRole(formData);
  };

  useEffect(() => {
    if (data && data?.success) {
      router.push(data.redirect);
    }
  }, [data]);

  // Added missing onDoctorSubmit function
  const onDoctorSubmit = async (data) => {
    if (loading) return;

    const formData = new FormData();
    formData.append("role", "DOCTOR");
    formData.append("specialty", data.specialty);
    formData.append("experience", data.experience.toString());
    formData.append("credentialUrl", data.credentialUrl);
    formData.append("description", data.description);

    await submitUserRole(formData);
  };

  // Role selection screen
  if (step === "choose-role") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          className="border-slate-100 hover:border-blue-200 cursor-pointer transition-all hover:shadow-lg rounded-[24px]"
          onClick={() => !loading && handlePatientSelection()}
        >
          <CardContent className="pt-10 pb-10 flex flex-col items-center text-center">
            <div className="p-5 bg-blue-50 rounded-2xl mb-6">
              <User className="h-10 w-10 text-[#1a73e8]" />
            </div>
            <CardTitle className="text-2xl font-bold text-slate-900 mb-3">
              Join as a Patient
            </CardTitle>
            <CardDescription className="mb-6 text-slate-500 text-sm max-w-[200px]">
              Book appointments, consult with doctors, and manage your health.
            </CardDescription>
            <Button
              className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white py-6 rounded-xl font-bold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Continue as Patient"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card
          className="border-slate-100 hover:border-blue-200 cursor-pointer transition-all hover:shadow-lg rounded-[24px]"
          onClick={() => !loading && setStep("doctor-form")}
        >
          <CardContent className="pt-10 pb-10 flex flex-col items-center text-center">
            <div className="p-5 bg-blue-50 rounded-2xl mb-6">
              <Stethoscope className="h-10 w-10 text-[#1a73e8]" />
            </div>
            <CardTitle className="text-2xl font-bold text-slate-900 mb-3">
              Join as a Doctor
            </CardTitle>
            <CardDescription className="mb-6 text-slate-500 text-sm max-w-[200px]">
              Set your availability, and provide video consultations.
            </CardDescription>
            <Button
              className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white py-6 rounded-xl font-bold"
              disabled={loading}
            >
              Continue as Doctor
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Doctor registration form
  if (step === "doctor-form") {
    return (
      <Card className="border-slate-200 shadow-xl rounded-[32px] overflow-hidden">
        <CardContent className="p-10">
          <div className="mb-8">
            <CardTitle className="text-3xl font-black text-slate-900 mb-2">
              Complete Your Doctor Profile
            </CardTitle>
            <CardDescription className="text-slate-500 font-medium">
              Please provide your professional details for verification to join MEDICKIT
            </CardDescription>
          </div>

          <form onSubmit={handleSubmit(onDoctorSubmit)} className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="specialty" className="font-bold text-slate-700">Medical Specialty</Label>
              <Select
                value={specialtyValue}
                onValueChange={(value) => setValue("specialty", value)}
              >
                <SelectTrigger id="specialty" className="h-12 rounded-xl border-slate-200">
                  <SelectValue placeholder="Select your specialty" />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALTIES.map((spec) => (
                    <SelectItem
                      key={spec.name}
                      value={spec.name}
                      className="flex items-center gap-2"
                    >
                      <span className="text-[#1a73e8]">{spec.icon}</span>
                      {spec.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.specialty && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.specialty.message}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="experience" className="font-bold text-slate-700">Years of Experience</Label>
              <Input
                id="experience"
                type="number"
                placeholder="e.g. 5"
                className="h-12 rounded-xl border-slate-200"
                {...register("experience", { valueAsNumber: true })}
              />
              {errors.experience && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.experience.message}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="credentialUrl" className="font-bold text-slate-700">Link to Credential Document</Label>
              <Input
                id="credentialUrl"
                type="url"
                placeholder="https://example.com/my-medical-degree.pdf"
                className="h-12 rounded-xl border-slate-200"
                {...register("credentialUrl")}
              />
              {errors.credentialUrl && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.credentialUrl.message}
                </p>
              )}
              <p className="text-xs text-slate-400">
                Please provide a link to your medical degree or certification
              </p>
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="font-bold text-slate-700">Description of Your Services</Label>
              <Textarea
                id="description"
                placeholder="Describe your expertise, services, and approach to patient care..."
                rows="4"
                className="rounded-xl border-slate-200"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="pt-4 flex items-center justify-between gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep("choose-role")}
                className="flex-1 h-12 rounded-xl border-slate-200 text-slate-600 font-bold"
                disabled={loading}
              >
                Back
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-xl font-bold shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit for Verification"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }
}
