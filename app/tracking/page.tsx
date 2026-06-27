"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function TrackingPage() {
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const timers = [
      setTimeout(() => setProgress(2), 2000),
      setTimeout(() => setProgress(3), 4000),
      setTimeout(() => setProgress(4), 6000),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const steps = [
    {
      title: "Donation Confirmed",
      subtitle: "Food verified and accepted",
      icon: "🍱",
    },
    {
      title: "Rider En Route",
      subtitle: "Heading to pickup location",
      icon: "🛵",
    },
    {
      title: "Picked Up",
      subtitle: "Donation safely collected",
      icon: "📦",
    },
    {
      title: "Delivered",
      subtitle: "Recipient received the food",
      icon: "❤️",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6">

      <div className="max-w-md mx-auto">

        <h1 className="text-4xl font-bold text-gray-900">
          Live Tracking
        </h1>

        <p className="text-gray-500 mt-3">
          Your donation is making its way to someone who needs it.
        </p>

        {/* Status Card */}

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

          <div className="flex justify-between">

            <div>
              <p className="text-gray-500 text-sm">
                Estimated Arrival
              </p>

              <h2 className="text-3xl font-bold mt-1">
                7 mins
              </h2>
            </div>

            <div className="text-6xl">
              🛵
            </div>

          </div>

        </div>

        {/* Timeline */}

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">

          {steps.map((step, index) => {

            const completed = index + 1 <= progress;

            return (

              <div
                key={step.title}
                className="flex gap-4"
              >

                <div className="flex flex-col items-center">

                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                      completed
                        ? "bg-green-600 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    {step.icon}
                  </div>

                  {index !== steps.length - 1 && (
                    <div
                      className={`w-1 h-16 ${
                        completed
                          ? "bg-green-600"
                          : "bg-gray-200"
                      }`}
                    />
                  )}

                </div>

                <div className="pb-10">

                  <h2 className="font-bold text-lg">
                    {step.title}
                  </h2>

                  <p className="text-gray-500">
                    {step.subtitle}
                  </p>

                </div>

              </div>

            );

          })}

        </div>

        {/* Mission Card */}

        <div className="bg-green-50 rounded-3xl p-6 mt-6">

          <h2 className="font-bold text-xl text-green-700">
            Mission Status
          </h2>

          <p className="mt-3 text-gray-700 leading-7">
            Your donation is being transported using an existing
            hyperlocal delivery network, helping reduce waste while
            reaching people faster.
          </p>

        </div>

        {progress === 4 && (
          <Link href="/impact-report">
            <button className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white hover:bg-green-700 transition">
              View Your Impact →
            </button>
          </Link>
        )}

      </div>

    </main>
  );
}