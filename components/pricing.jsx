import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    credits: "5 Credits",
    description: "Perfect for occasional check-ups",
    features: [
      "Access to General Practitioners",
      "Standard Video Consultations",
      "Basic Health Tracking",
      "24/7 Support",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: "$79",
    credits: "15 Credits",
    description: "Best for regular health maintenance",
    features: [
      "Access to Specialists",
      "HD Video Consultations",
      "Family Health Profiles",
      "Priority Appointment Booking",
      "Medical Records Storage",
    ],
    buttonText: "Go Standard",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "$199",
    credits: "40 Credits",
    description: "Complete care for you and your family",
    features: [
      "Top-tier Specialist Access",
      "Instant Emergency Consults",
      "Advanced Health Analytics",
      "Dedicated Health Manager",
      "Home Lab Test Integration",
    ],
    buttonText: "Go Premium",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
      {plans.map((plan, index) => (
        <Card 
          key={index} 
          className={`relative border-slate-100 shadow-sm bg-white transition-all duration-300 hover:shadow-xl hover:border-[#1a73e8]/30 ${plan.popular ? 'ring-2 ring-[#1a73e8] border-[#1a73e8]' : ''}`}
        >
          {plan.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a73e8] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
              Most Popular
            </div>
          )}
          <CardContent className="p-6 md:p-8 flex flex-col h-full">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                <span className="text-slate-500 text-sm">/month</span>
              </div>
              <div className="text-[#1a73e8] font-semibold mb-4">{plan.credits}</div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {plan.description}
              </p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, fIndex) => (
                <li key={fIndex} className="flex items-start gap-3 text-sm text-slate-600">
                  <div className="bg-blue-50 p-1 rounded-full shrink-0">
                    <Check className="h-3 w-3 text-[#1a73e8]" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button 
              asChild
              className={`w-full py-6 font-bold transition-all duration-300 rounded-xl ${plan.popular ? 'bg-[#1a73e8] hover:bg-[#1557b0] text-white shadow-lg' : 'bg-white hover:bg-blue-50 text-[#1a73e8] border border-blue-100'}`}
            >
              <Link href={`/checkout/${plan.id}`}>
                {plan.buttonText}
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Pricing;

