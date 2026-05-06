import {
  Calendar,
  Video,
  CreditCard,
  User,
  FileText,
  ShieldCheck,
} from "lucide-react";

// JSON data for features
export const features = [
  {
    icon: <User className="h-6 w-6 text-#1a73e8" />,
    title: "Create Your Profile",
    description:
      "Sign up and complete your profile to get personalized healthcare recommendations and services.",
  },
  {
    icon: <Calendar className="h-6 w-6 text-#1a73e8" />,
    title: "Book Appointments",
    description:
      "Browse doctor profiles, check availability, and book appointments that fit your schedule.",
  },
  {
    icon: <Video className="h-6 w-6 text-#1a73e8" />,
    title: "Video Consultation",
    description:
      "Connect with doctors through secure, high-quality video consultations from the comfort of your home.",
  },
  {
    icon: <CreditCard className="h-6 w-6 text-#1a73e8" />,
    title: "Consultation Credits",
    description:
      "Purchase credit packages that fit your healthcare needs with our simple subscription model.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-#1a73e8" />,
    title: "Verified Doctors",
    description:
      "All healthcare providers are carefully vetted and verified to ensure quality care.",
  },
  {
    icon: <FileText className="h-6 w-6 text-#1a73e8" />,
    title: "Medical Documentation",
    description:
      "Access and manage your appointment history, doctor's notes, and medical recommendations.",
  },
];

// JSON data for testimonials
export const testimonials = [
  {
    initials: "SP",
    name: "Sarah P.",
    role: "Patient",
    quote:
      "The video consultation feature saved me so much time. I was able to get medical advice without taking time off work or traveling to a clinic.",
  },
  {
    initials: "DR",
    name: "Dr. Robert M.",
    role: "Cardiologist",
    quote:
      "This platform has revolutionized my practice. I can now reach more patients and provide timely care without the constraints of a physical office.",
  },
  {
    initials: "JT",
    name: "James T.",
    role: "Patient",
    quote:
      "The credit system is so convenient. I purchased a package for my family, and we've been able to consult with specialists whenever needed.",
  },
];

// JSON data for credit system benefits
export const creditBenefits = [
  "Each consultation requires <strong class='text-#1a73e8'>2 credits</strong> regardless of duration",
  "Credits <strong class='text-#1a73e8'>never expire</strong> - use them whenever you need",
  "Monthly subscriptions give you <strong class='text-#1a73e8'>fresh credits every month</strong>",
  "Cancel or change your subscription <strong class='text-#1a73e8'>anytime</strong> without penalties",
];

// Mock Doctors Data for Demo
export const MOCK_DOCTORS = [
  {
    id: "doc-1",
    name: "Dr. Sarah Johnson",
    specialty: "General Medicine",
    experience: 12,
    description: "Experienced general practitioner specializing in family medicine and preventive care. Dedicated to providing holistic healthcare for patients of all ages.",
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    id: "doc-2",
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    experience: 15,
    description: "Board-certified cardiologist with expertise in interventional cardiology and heart failure management. Committed to advanced cardiac care.",
    imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    id: "doc-3",
    name: "Dr. Emily Williams",
    specialty: "Dermatology",
    experience: 8,
    description: "Specialist in clinical and cosmetic dermatology. Expert in treating complex skin conditions and providing personalized skincare regimens.",
    imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&h=200&auto=format&fit=crop",
  },
  {
    id: "doc-4",
    name: "Dr. James Wilson",
    specialty: "Neurology",
    experience: 20,
    description: "Senior neurologist specializing in neuromuscular disorders and headache management. Focused on improving patient quality of life through precise diagnosis.",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&h=200&auto=format&fit=crop",
  },
];
