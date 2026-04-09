"use client";

import { Suspense } from "react";
import Login from "@/page-components/Login";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-charcoal flex items-center justify-center">Loading...</div>}>
      <Login />
    </Suspense>
  );
}
