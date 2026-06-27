"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function RiderPage() {
  const [assigned, setAssigned] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAssigned(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md">

        {!assigned ? (
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">

            <div className="text-6xl animate-bounce">
              🛵
            </div>

            <h1 className="text-3xl font-bold mt-6 text-gray-900">
              Finding the nearest
              <br />
              delivery partner...
            </h1>

            <p className="text-gray-500 mt-4">
              Matching your verified donation with the closest available rider.
            </p>

            <div className="mt-8 h-3 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-green-600 animate-pulse rounded-full"></div>
            </div>

            <p className="mt-6 text-green-600 font-semibold">
              Searching nearby riders...
            </p>

          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-green-600 font-semibold">
                  ✓ Rider Assigned
                </p>

                <h1 className="text-3xl font-bold mt-2">
                  Arjun
                </h1>

                <p className="text-gray-500 mt-1">
                  Blinkit Delivery Partner
                </p>

              </div>

              <div className="text-6xl">
                🛵
              </div>

            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="bg-slate-100 rounded-2xl p-4 text-center">

                <p className="text-gray-500 text-sm">
                  Rating
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  ⭐ 4.9
                </h2>

              </div>

              <div className="bg-slate-100 rounded-2xl p-4 text-center">

                <p className="text-gray-500 text-sm">
                  ETA
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  7 mins
                </h2>

              </div>

            </div>

            <div className="mt-8 bg-green-50 rounded-2xl p-4">

              <p className="font-semibold text-green-700">
                Delivery Status
              </p>

              <p className="text-gray-600 mt-2">
                Rider is on the way to collect your food donation.
              </p>

            </div>

            <Link href="/tracking">
              <button className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-white text-lg font-semibold hover:bg-green-700 transition">
                Track Delivery →
              </button>
            </Link>

          </div>
        )}

      </div>

    </main>
  );
}