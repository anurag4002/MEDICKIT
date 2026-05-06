"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Heart,
  ShieldCheck
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isReceiptPage = pathname?.startsWith("/receipt/");

  if (isReceiptPage) return null;

  if (!isHomePage) {
    return (
      <footer className="bg-slate-950 border-t border-slate-800 py-8 print:hidden">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
          <p>© {currentYear} Medickit Medical Center. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <div className="flex items-center gap-1 text-slate-700">
              Made with <Heart className="h-3 w-3 text-red-500 fill-red-500 mx-1" /> for your health
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-slate-50 text-slate-600 pt-20 pb-10 border-t border-slate-200 print:hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="bg-[#1a73e8] rounded-xl p-1.5 shadow-sm">
                <Image 
                  src="/logo-single.png" 
                  alt="MediKit Logo" 
                  width={24} 
                  height={24} 
                  className="object-contain brightness-0 invert"
                />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900 uppercase italic">MEDICKIT</span>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              Revolutionizing healthcare access through advanced digital consultations and secure medical records. Your health, our priority.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="bg-white p-2.5 rounded-full border border-slate-200 text-slate-400 hover:text-[#1a73e8] hover:border-[#1a73e8] transition-all shadow-sm">
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Find Doctors", "How it Works", "Pricing Plans", "Mobile App"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm font-bold hover:text-[#1a73e8] transition-colors flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8">Support Center</h4>
            <ul className="space-y-4">
              {["Help Center", "Safety Trust", "Terms of Service", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm font-bold hover:text-[#1a73e8] transition-colors flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8">Contact Us</h4>
            <ul className="space-y-6">
              {[
                { Icon: Mail, text: "support@medickit.com" },
                { Icon: Phone, text: "+1 (555) 000-0000" },
                { Icon: MapPin, text: "123 Health Ave, NY 10001" },
              ].map(({ Icon, text }, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="bg-[#1a73e8]/10 p-2 rounded-lg">
                    <Icon className="h-4 w-4 text-[#1a73e8]" />
                  </div>
                  <span className="text-sm font-bold leading-tight">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-10 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
            © {currentYear} Medickit Medical Research Institute.
          </p>
          <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
            <ShieldCheck className="h-4 w-4 text-[#1a73e8]" />
            ISO 27001 SECURE PLATFORM
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
