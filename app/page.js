import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartPulse, Sparkles, User, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Pricing from "@/components/pricing";
import SymptomChecker from "@/components/symptom-checker";
import MedicineReminder from "@/components/medicine-reminder";
import { creditBenefits, features, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-white">

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-[#1a73e8]" />
                Healthcare made simple
              </div>
              
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
                  Book trusted doctors <br />
                  <span className="text-[#1a73e8]">online, fast</span>
                </h1>
                <p className="text-slate-500 text-lg md:text-xl max-w-lg leading-relaxed font-normal">
                  Find specialists, choose a convenient time and get consultations 
                  from verified doctors — all from the comfort of your home.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-8 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#1a73e8] text-white hover:bg-[#1557b0] h-12 px-8 rounded-lg shadow-md font-semibold text-base transition-all hover:scale-[1.02]"
                >
                  <Link href="/doctors">
                    Book Appointment
                  </Link>
                </Button>
                <Link href="/doctors" className="bg-slate-50 text-[#1a73e8] border border-blue-100 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-all shadow-sm">
                  Consult Now
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-10 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-[#1a73e8]/10 flex items-center justify-center text-[#1a73e8] group-hover:bg-[#1a73e8] group-hover:text-white transition-colors">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Verified Doctors</div>
                    <div className="text-xs text-slate-400">Thoroughly checked</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-[#1a73e8]/10 flex items-center justify-center text-[#1a73e8] group-hover:bg-[#1a73e8] group-hover:text-white transition-colors">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Global Access</div>
                    <div className="text-xs text-slate-400">Consult from anywhere</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative lg:ml-auto">
              <div className="relative z-10 w-full max-w-[800px] mx-auto">
                <Image
                  src="/banner2.png"
                  alt="Doctor consultation"
                  width={1200}
                  height={900}
                  priority
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-slate-50 border-y border-slate-100 py-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Verified Doctors", value: "500+" },
              { label: "Happy Patients", value: "10k+" },
              { label: "Consultations", value: "25k+" },
              { label: "Satisfaction", value: "99%" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-1">
                <div className="text-2xl font-black text-slate-900">{stat.value}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tools Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <Badge className="bg-blue-50 border-blue-100 text-[#1a73e8] px-3 py-1 rounded-full text-[10px] font-bold mb-4 uppercase tracking-widest">
              Exclusive Medical Tools
            </Badge>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Smart Clinical Assistance</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SymptomChecker />
            <MedicineReminder />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
              Medical Solutions for Everyone
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Everything you need to manage your healthcare journey in one secure platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white border-slate-100 hover:border-[#1a73e8]/30 hover:shadow-lg transition-all shadow-sm rounded-xl flex flex-col"
              >
                <CardHeader className="pb-3 p-6">
                  <div className="bg-blue-50 text-[#1a73e8] p-2.5 rounded-lg w-fit mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-slate-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-1">
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <Link 
                    href={feature.title === "Video Consultation" || feature.title === "Book Appointments" ? "/doctors" : "/onboarding"} 
                    className="text-[#1a73e8] text-xs font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    Get Started <ArrowRight className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
              Start Your Video Consultation in 3 Steps
            </h2>
            <p className="text-slate-500 text-lg font-normal">
              Easy, secure, and professional healthcare at your fingertips.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 bg-blue-50 text-[#1a73e8] rounded-full flex items-center justify-center mx-auto text-xl font-bold border border-blue-100">
                1
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Purchase Credits</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-[250px] mx-auto">
                Select a package and get consultation credits instantly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 bg-blue-50 text-[#1a73e8] rounded-full flex items-center justify-center mx-auto text-xl font-bold border border-blue-100">
                2
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Choose a Doctor</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-[250px] mx-auto">
                Find a specialist and book a convenient time slot.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 bg-blue-50 text-[#1a73e8] rounded-full flex items-center justify-center mx-auto text-xl font-bold border border-blue-100">
                3
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Start Video Call</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-[250px] mx-auto">
                Connect securely for your consultation and get expert advice.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Button
              asChild
              size="lg"
              className="bg-[#1a73e8] text-white hover:bg-[#1557b0] h-12 px-10 rounded-lg font-semibold text-sm shadow-lg"
            >
              <Link href="/doctors">
                Book My Video Consultation Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <Badge
              className="bg-blue-50 border-blue-100 text-[#1a73e8] px-3 py-1 rounded-full text-[10px] font-bold mb-4 uppercase tracking-widest"
            >
              Consultation Plans
            </Badge>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto font-normal">
              Tailored packages for every healthcare need, with no hidden fees.
            </p>
          </div>

          <Pricing />

          {/* Credit System */}
          <Card className="mt-20 bg-slate-50 border-slate-200 shadow-none rounded-2xl border">
            <CardHeader className="p-10 pb-4">
              <CardTitle className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-[#1a73e8]" />
                The Credit System
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {creditBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 p-5 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-[#1a73e8] shrink-0 mt-1">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                    <p
                      className="text-slate-600 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: benefit }}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight">
              What Our Community Says
            </h2>
            <p className="text-slate-400 text-lg">
              Trusted by thousands of patients and doctors worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-slate-800/40 border-slate-700 rounded-2xl shadow-lg"
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#1a73e8] flex items-center justify-center mr-4 shadow-inner">
                      <span className="text-white font-semibold">
                        {testimonial.initials}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm italic leading-relaxed">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight uppercase">
              Join our <span className="text-[#1a73e8]">Medical Community</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium">Choose your path and start your healthcare journey today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* For Patients */}
            <Card className="bg-white border-slate-200 hover:border-[#1a73e8] transition-all group rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl">
              <CardContent className="p-10 text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-[#1a73e8] mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <User className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Login as Patient</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  Book appointments with top specialists, access your medical records, and take control of your health.
                </p>
                <Button asChild className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 rounded-2xl font-bold shadow-lg">
                  <Link href="/onboarding">Enter Patient Portal</Link>
                </Button>
              </CardContent>
            </Card>

            {/* For Doctors */}
            <Card className="bg-white border-slate-200 hover:border-[#1a73e8] transition-all group rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl">
              <CardContent className="p-10 text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-[#1a73e8] mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <Stethoscope className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Login as Doctor</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  Grow your practice, manage digital prescriptions, and provide high-quality video consultations.
                </p>
                <Button asChild className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white py-6 rounded-2xl font-bold shadow-lg">
                  <Link href="/onboarding">Enter Doctor Portal</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-semibold text-slate-900 tracking-tight italic">
              Ready to prioritize <span className="text-[#1a73e8] font-black">your health?</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed font-medium">
              Join thousands of users who have simplified their medical consultations with Medickit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-[#1a73e8] text-white hover:bg-[#1557b0] h-12 px-12 rounded-lg font-semibold text-base shadow-xl"
              >
                <Link href="/sign-up">Get Started Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
