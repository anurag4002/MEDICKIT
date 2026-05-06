import { redirect } from "next/navigation";
import { getDoctorsBySpecialty } from "@/actions/doctors-listing";
import { DoctorCard } from "../components/doctor-card";
import { PageHeader } from "@/components/page-header";
import { User } from "lucide-react";

export default async function DoctorSpecialtyPage({ params }) {
  const { specialty } = await params;

  // Redirect to main doctors page if no specialty is provided
  if (!specialty) {
    redirect("/doctors");
  }

  // Fetch doctors by specialty
  const { doctors, error } = await getDoctorsBySpecialty(specialty);

  if (error) {
    console.error("Error fetching doctors:", error);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <PageHeader
        title={specialty.split("%20").join(" ")}
        backLink="/doctors"
        backLabel="All Specialties"
      />

      {doctors && doctors.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 max-w-2xl mx-auto">
          <div className="bg-white h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
            <User className="h-8 w-8 text-slate-300" />
          </div>
          <h3 className="text-2xl font-semibold text-slate-900 mb-3 tracking-tight">
            No doctors available yet
          </h3>
          <p className="text-slate-500 max-w-sm mx-auto leading-relaxed">
            There are currently no verified specialists in this category. Please check back later or explore other specialties.
          </p>
        </div>
      )}
    </div>
  );
}
