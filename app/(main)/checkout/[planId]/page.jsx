"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Loader2, CreditCard, ShieldCheck } from "lucide-react";
import { purchaseCredits } from "@/actions/purchase";
import { toast } from "sonner";

const plans = {
  starter: {
    name: "Starter",
    price: "$29",
    credits: 5,
    description: "Perfect for occasional check-ups",
  },
  standard: {
    name: "Standard",
    price: "$79",
    credits: 15,
    description: "Best for regular health maintenance",
  },
  premium: {
    name: "Premium",
    price: "$199",
    credits: 40,
    description: "Complete care for you and your family",
  },
};

export default function CheckoutPage() {
  const { planId } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const plan = plans[planId?.toLowerCase()];

  if (!plan) {
    return (
      <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-slate-900">Plan not found</h1>
        <Button onClick={() => router.push("/#pricing")} className="mt-4">
          Return to Pricing
        </Button>
      </div>
    );
  }

  const handlePayment = async () => {
    setLoading(true);
    try {
      const result = await purchaseCredits(planId, plan.credits);
      if (result.success) {
        toast.success("Payment successful! Credits added to your account.");
        router.push("/appointments");
      } else {
        toast.error(result.error || "Payment failed. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b border-slate-100">
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-slate-900">{plan.name} Plan</div>
                    <div className="text-sm text-slate-500">{plan.credits} Consultation Credits</div>
                  </div>
                  <div className="text-xl font-bold text-slate-900">{plan.price}</div>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="font-bold text-slate-900 text-lg">Total</div>
                  <div className="text-2xl font-bold text-[#1a73e8]">{plan.price}</div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                Secure checkout. Your credits will be added instantly after successful payment.
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Payment Method</h2>
            <Card className="border-[#1a73e8] ring-1 ring-[#1a73e8] shadow-md bg-white">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl bg-slate-50 opacity-60">
                  <CreditCard className="h-5 w-5 text-slate-400" />
                  <div className="text-sm font-medium text-slate-500 underline decoration-dotted">
                    Stripe / Credit Card (Coming Soon)
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-100" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-slate-400">Mock Payment</span>
                  </div>
                </div>

                <Button 
                  onClick={handlePayment} 
                  disabled={loading}
                  className="w-full py-6 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-bold text-lg rounded-xl shadow-lg transition-all active:scale-95"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Complete Mock Payment"
                  )}
                </Button>
                
                <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                  By clicking "Complete Mock Payment", you agree to simulate a transaction. 
                  No real money will be charged during this demo.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
