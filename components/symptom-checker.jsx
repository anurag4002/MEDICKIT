"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  Search, 
  Stethoscope, 
  ChevronRight, 
  AlertCircle,
  RefreshCw
} from "lucide-react";
import Link from "next/link";

const symptomToSpecialty = {
  "chest pain": "Cardiologist",
  "heart": "Cardiologist",
  "skin": "Dermatologist",
  "rash": "Dermatologist",
  "acne": "Dermatologist",
  "bone": "Orthopedic",
  "joint": "Orthopedic",
  "fracture": "Orthopedic",
  "brain": "Neurologist",
  "headache": "Neurologist",
  "dizziness": "Neurologist",
  "stomach": "Gastroenterologist",
  "digestion": "Gastroenterologist",
  "eye": "Ophthalmologist",
  "vision": "Ophthalmologist",
  "tooth": "Dentist",
  "gum": "Dentist",
  "child": "Pediatrician",
  "baby": "Pediatrician",
  "mental": "Psychiatrist",
  "depression": "Psychiatrist",
  "anxiety": "Psychiatrist",
};

const SymptomChecker = () => {
  const [symptom, setSymptom] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  const handleCheck = () => {
    if (!symptom.trim()) return;

    const lowerSymptom = symptom.toLowerCase();
    let foundSpecialty = "General Physician"; // Default

    for (const [key, specialty] of Object.entries(symptomToSpecialty)) {
      if (lowerSymptom.includes(key)) {
        foundSpecialty = specialty;
        break;
      }
    }

    setRecommendation(foundSpecialty);
  };

  const reset = () => {
    setSymptom("");
    setRecommendation(null);
  };

  return (
    <Card className="w-full bg-white border-slate-200 shadow-sm rounded-xl overflow-hidden border">
      <CardHeader className="bg-blue-600 py-6 text-white text-center">
        <CardTitle className="text-xl font-semibold flex items-center justify-center gap-2 tracking-tight">
          <Stethoscope className="h-5 w-5" />
          Smart Recommender
        </CardTitle>
        <p className="text-blue-50 text-xs mt-1 font-normal opacity-90">
          Identify the right specialist for your symptoms
        </p>
      </CardHeader>
      <CardContent className="p-6">
        {!recommendation ? (
          <div className="space-y-4">
            <div className="relative">
              <Input
                placeholder="Describe symptoms (e.g. skin rash, chest pain)"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                className="pl-10 h-11 border-slate-200 focus:ring-blue-500 rounded-lg text-sm font-normal"
                onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
            <Button 
              onClick={handleCheck}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 font-semibold rounded-lg shadow-sm text-sm"
            >
              Analyze Symptoms
            </Button>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-5 flex items-start gap-4">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-blue-600 shrink-0">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-400 text-[10px] uppercase tracking-wider mb-1">Recommended Specialty</h4>
                <p className="text-slate-900 text-xl font-semibold tracking-tight">
                  {recommendation}
                </p>
                <p className="text-slate-500 text-[11px] mt-2 italic leading-relaxed">
                  *Preliminary suggestion. Not a medical diagnosis.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                asChild
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-11 font-semibold rounded-lg text-sm"
              >
                <Link href={`/doctors?specialty=${recommendation}`}>
                  Find Specialists <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                variant="outline"
                onClick={reset}
                className="h-11 w-11 rounded-lg border-slate-200 text-slate-500 hover:bg-slate-50 shrink-0"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SymptomChecker;
