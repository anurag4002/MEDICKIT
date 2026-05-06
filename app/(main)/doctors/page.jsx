import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { SPECIALTIES } from "@/lib/specialities";

export default async function DoctorsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col items-center justify-center mb-16 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">Find Your Specialist</h1>
        <p className="text-slate-500 text-lg leading-relaxed font-normal">
          Connect with top-tier verified doctors across multiple specialties for immediate video consultations.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {SPECIALTIES.map((specialty) => (
          <Link key={specialty.name} href={`/doctors/${specialty.name}`}>
            <Card className="hover:border-blue-200 hover:shadow-md transition-all cursor-pointer border-slate-100 h-full group bg-white rounded-xl">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-100 transition-colors">
                  <div className="text-[#1a73e8] h-6 w-6">{specialty.icon}</div>
                </div>
                <h3 className="font-semibold text-slate-900 text-lg tracking-tight group-hover:text-[#1a73e8] transition-colors">{specialty.name}</h3>
                <p className="text-slate-400 text-xs mt-2 font-medium">View Available Doctors</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
