import { User, Star, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function DoctorCard({ doctor }) {
  return (
    <Card className="border-slate-200 hover:border-blue-200 hover:shadow-md transition-all bg-white rounded-xl overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 overflow-hidden relative">
            {doctor.imageUrl ? (
              <img
                src={doctor.imageUrl}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="h-10 w-10 text-slate-300" />
            )}
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900 text-xl tracking-tight leading-tight">
                  {doctor.name} •
                </h3>
                <p className="text-blue-600 text-xs font-semibold uppercase tracking-wider mt-1">{doctor.specialty}</p>
              </div>
              <Badge
                variant="outline"
                className="bg-blue-50 border-blue-100 text-blue-700 h-7 px-3 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
              >
                <Star className="h-3 w-3 fill-blue-500 text-blue-500" />
                Verified Professional
              </Badge>
            </div>

            <p className="text-sm text-slate-500 font-medium">
              Expertise: {doctor.experience} Years experience
            </p>

            <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 font-normal">
              {doctor.description || "Top-rated specialist dedicated to providing exceptional patient care through personalized video consultations."}
            </p>

            <div className="pt-2">
              <Button
                asChild
                className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 font-semibold rounded-lg shadow-sm transition-all text-sm"
              >
                <Link href={`/doctors/${doctor.specialty}/${doctor.id}`}>
                  <Calendar className="h-4 w-4 mr-2" />
                  View Profile & Book Slot
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
