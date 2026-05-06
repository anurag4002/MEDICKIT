import React from "react";
import { checkUser } from "@/lib/checkUser";
import { checkAndAllocateCredits } from "@/actions/credits";
import { HeaderNav } from "./header-nav";

export default async function Header() {
  const user = await checkUser();
  if (user?.role === "PATIENT") {
    await checkAndAllocateCredits(user);
  }

  // Pass serialized user data to the client component
  const serializedUser = user ? {
    role: user.role,
    credits: user.credits
  } : null;

  return <HeaderNav user={serializedUser} />;
}
