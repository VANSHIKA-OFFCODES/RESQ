"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function VerificationPage() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000),
      setTimeout(() => setStep(2), 2000),
      setTimeout(() => setStep(3), 3000),
      setTimeout(() => setStep(4), 4000),
      setTimeout(() => setStep(5), 5000),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="text-center">

          <div className="text-6xl mb-4">
            🛡️
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Safety Verification
          </h1>

          <p className="text-gray-500 mt-3">
            Checking food quality before assigning a delivery partner...
          </p>

        </div>

        {/* Progress */}

        <div className="mt-8">

          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

            <div
              className="h-full bg-green-600 transition-all duration-700"
              style={{
                width: `${step * 20}%`,
              }}
            />

          </div>

        </div>

        {/* Results */}

        <div className="mt-8 space-y-4 text-lg">

          {step >= 1 && (
            <div className="flex items-center gap-3">
              <span className="text-green-600 text-2xl">✓</span>
              <span>Freshly Prepared</span>
            </div>
          )}

          {step >= 2 && (
            <div className="flex items-center gap-3">
              <span className="text-green-600 text-2xl">✓</span>
              <span>Prepared 2 Hours Ago</span>
            </div>
          )}

          {step >= 3 && (
            <div className="flex items-center gap-3">
              <span className="text-green-600 text-2xl">✓</span>
              <span>Packaging Secure</span>
            </div>
          )}

          {step >= 4 && (
            <div className="flex items-center gap-3">
              <span className="text-green-600 text-2xl">✓</span>
              <span>Temperature Safe</span>
            </div>
          )}

          {step >= 5 && (
            <>
              <div className="mt-6 bg-green-100 rounded-2xl p-4 text-center">

                <div className="text-green-700 font-bold text-xl">
                  LOW RISK
                </div>

                <p className="text-gray-600 mt-2">
                  This donation is suitable for pickup.
                </p>

              </div>

              <Link href="/destination">
                <button className="mt-6 w-full rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white hover:bg-green-700 transition">
                  Continue →
                </button>
              </Link>
            </>
          )}

        </div>

      </div>

    </main>
  );
}