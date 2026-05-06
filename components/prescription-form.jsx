"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  Trash2, 
  Pill, 
  Clock, 
  Calendar,
  Save,
  Loader2
} from "lucide-react";
import { savePrescription } from "@/actions/prescriptions";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export function PrescriptionForm({ appointmentId, open, setOpen, onComplete }) {
  const [loading, setLoading] = useState(false);
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "", instructions: "" }
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "", instructions: "" }]);
  };

  const removeMedicine = (index) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const updateMedicine = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Filter out empty medicines
    const validMedicines = medicines.filter(m => m.name.trim() !== "");
    if (validMedicines.length === 0) {
      toast.error("Please add at least one medicine");
      return;
    }

    setLoading(true);
    try {
      const result = await savePrescription(appointmentId, validMedicines);
      if (result.success) {
        toast.success("Prescription saved successfully!");
        setOpen(false);
        if (onComplete) onComplete();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error("Failed to save prescription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-2 border-blue-50 rounded-[32px] p-0">
        <DialogHeader className="bg-[#1a73e8] text-white p-8">
          <DialogTitle className="text-2xl font-bold flex items-center gap-3">
            <Pill className="h-7 w-7" />
            Create Digital Prescription
          </DialogTitle>
          <p className="text-blue-100 text-sm">Add medications and instructions for this patient.</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="space-y-6">
            {medicines.map((med, index) => (
              <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group animate-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-slate-400 uppercase tracking-widest">Medicine Name</Label>
                    <Input 
                      placeholder="e.g. Paracetamol"
                      value={med.name}
                      onChange={(e) => updateMedicine(index, "name", e.target.value)}
                      className="h-12 rounded-xl border-slate-200 focus:ring-[#1a73e8]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-slate-400 uppercase tracking-widest">Dosage</Label>
                    <Input 
                      placeholder="e.g. 500mg, Twice a day"
                      value={med.dosage}
                      onChange={(e) => updateMedicine(index, "dosage", e.target.value)}
                      className="h-12 rounded-xl border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-slate-400 uppercase tracking-widest">Duration</Label>
                    <Input 
                      placeholder="e.g. 5 days, 1 week"
                      value={med.duration}
                      onChange={(e) => updateMedicine(index, "duration", e.target.value)}
                      className="h-12 rounded-xl border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-slate-400 uppercase tracking-widest">Instructions</Label>
                    <Input 
                      placeholder="e.g. After meals, avoid cold water"
                      value={med.instructions}
                      onChange={(e) => updateMedicine(index, "instructions", e.target.value)}
                      className="h-12 rounded-xl border-slate-200"
                    />
                  </div>
                </div>

                {medicines.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMedicine(index)}
                    className="absolute -top-3 -right-3 h-8 w-8 bg-white text-red-500 rounded-full shadow-md border border-red-50 flex items-center justify-center hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={addMedicine}
            className="w-full h-14 rounded-2xl border-2 border-dashed border-slate-200 text-slate-500 hover:border-[#1a73e8] hover:text-[#1a73e8] hover:bg-blue-50 transition-all font-bold flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Add Another Medicine
          </Button>

          <DialogFooter className="pt-4">
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-16 rounded-2xl bg-[#1a73e8] hover:bg-[#1557b0] text-lg font-black shadow-lg shadow-blue-100 transition-all active:scale-95 flex items-center gap-3"
            >
              {loading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <>
                  <Save className="h-6 w-6" />
                  Save Prescription
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
