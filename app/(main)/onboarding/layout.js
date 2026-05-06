import { getCurrentUser } from "@/actions/onboarding";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Onboarding - Medickit",
  description: "Complete your profile to get started with Medickit",
};

export default async function OnboardingLayout({ children }) {
  // Get complete user profile
  const user = await getCurrentUser();

  // Redirect users who have already completed onboarding (commented for screenshot access)
  /*
  if (user) {
    if (user.role === "PATIENT") {
      redirect("/doctors");
    } else if (user.role === "DOCTOR") {
      if (user.verificationStatus === "VERIFIED") {
        redirect("/doctor");
      } else {
        redirect("/doctor/verification");
      }
    } else if (user.role === "ADMIN") {
      redirect("/admin");
    }
  }
  */

  return (
    <div className="container mx-auto px-4 py-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Welcome to <span className="text-[#1a73e8]">MEDICKIT</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium">
            Choose your role to get started with professional healthcare
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}
