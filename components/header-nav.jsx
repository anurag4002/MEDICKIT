"use client";

import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import {
  Calendar,
  CreditCard,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Badge } from "./ui/badge";

export function HeaderNav({ user }) {
  const pathname = usePathname();
  const isReceiptPage = pathname?.startsWith("/receipt/");

  if (isReceiptPage) return null;

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 text-slate-900 z-50 print:hidden transition-all duration-300">
      <nav className="container mx-auto px-6 h-16 flex items-center justify-between max-w-7xl">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-[#1a73e8] rounded-xl p-1.5 shadow-sm group-hover:scale-105 transition-transform">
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

        {/* Center Text */}
        <div className="hidden lg:block text-xs font-bold text-slate-400 uppercase tracking-widest">
          The Future of Healthcare
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4 text-sm font-medium">
          <SignedIn>
            {/* Admin Links */}
            {user?.role === "ADMIN" && (
              <Link href="/admin">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600 hover:bg-slate-50 flex items-center gap-2 font-bold"
                >
                  <ShieldCheck className="h-4 w-4 text-[#1a73e8]" />
                  Admin
                </Button>
              </Link>
            )}

            {/* Doctor Links */}
            {user?.role === "DOCTOR" && (
              <Link href="/doctor">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600 hover:bg-slate-50 flex items-center gap-2 font-bold"
                >
                  <Stethoscope className="h-4 w-4 text-[#1a73e8]" />
                  Dashboard
                </Button>
              </Link>
            )}

            {/* Patient Links */}
            {user?.role === "PATIENT" && (
              <Link href="/appointments">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600 hover:bg-slate-50 flex items-center gap-2 font-bold"
                >
                  <Calendar className="h-4 w-4 text-[#1a73e8]" />
                  My Health
                </Button>
              </Link>
            )}

            {/* Credits/Pricing Badge */}
            {(!user || user?.role !== "ADMIN") && (
              <Link href={user?.role === "PATIENT" ? "/pricing" : "/doctor"}>
                <Badge
                  variant="outline"
                  className="bg-slate-50 border-slate-200 text-slate-900 px-3 py-1 flex items-center gap-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer border shadow-sm"
                >
                  <CreditCard className="h-3.5 w-3.5 text-[#1a73e8]" />
                  <span className="font-black text-[10px] uppercase tracking-wider">
                    {user && user.role !== "ADMIN" ? (
                      <>
                        {user.credits}{" "}
                        <span className="text-slate-400">
                          {user?.role === "PATIENT" ? "Credits" : "Earned"}
                        </span>
                      </>
                    ) : (
                      <>Pricing</>
                    )}
                  </span>
                </Badge>
              </Link>
            )}

            <div className="pl-2 border-l border-slate-100 ml-2">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9 border border-slate-100 shadow-sm",
                  },
                }}
                afterSignOutUrl="/"
              />
            </div>
          </SignedIn>

          <SignedOut>
            <div className="flex items-center gap-6">
              <SignInButton mode="modal">
                <button className="text-slate-500 font-bold hover:text-slate-900 transition-colors">Sign in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button className="bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-full font-bold px-6 shadow-lg shadow-blue-100">
                  Join Now
                </Button>
              </SignUpButton>
            </div>
          </SignedOut>
        </div>
      </nav>
    </header>
  );
}

