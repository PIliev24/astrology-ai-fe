"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import SignupForm from "@/components/auth/signup-form";
import { useAuth } from "@/hooks";

function SignupContent() {
  const { user, isLoading } = useAuth();
  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref");

  // Store referral code in sessionStorage for post-signup completion
  useEffect(() => {
    if (refCode) {
      sessionStorage.setItem("referral_code", refCode);
    }
  }, [refCode]);

  if (isLoading || user) {
    return null;
  }

  return <SignupForm />;
}

export default function SignupPage() {
  return (
    <Suspense>
      <SignupContent />
    </Suspense>
  );
}
