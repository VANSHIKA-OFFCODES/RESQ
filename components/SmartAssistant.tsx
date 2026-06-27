"use client";

import { useState } from "react";

export default function SmartAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-green-600 text-white text-3xl shadow-2xl hover:scale-110 transition z-50"
      >
        ✨
      </button>

      {open && (
        <div className="fixed bottom-28 right-6 w-80 bg-white rounded-3xl shadow-2xl p-6 z-50">

          <p className="text-green-600 font-bold">
            Smart Rescue Assistant
          </p>

          <h2 className="text-2xl font-bold mt-3">
            Best Match Found
          </h2>

          <p className="text-gray-500 mt-3 leading-7">
            This donation is ideal for a nearby
            community kitchen based on quantity,
            freshness and delivery distance.
          </p>

          <div className="bg-green-50 rounded-2xl p-4 mt-5">

            <p className="font-semibold">
              Priority
            </p>

            <p className="text-green-600 text-xl font-bold">
              HIGH
            </p>

          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">

            <div className="bg-gray-100 rounded-2xl p-4 text-center">

              <p className="text-gray-500 text-sm">
                ETA
              </p>

              <h3 className="font-bold text-xl">
                18 mins
              </h3>

            </div>

            <div className="bg-gray-100 rounded-2xl p-4 text-center">

              <p className="text-gray-500 text-sm">
                Confidence
              </p>

              <h3 className="font-bold text-xl">
                98%
              </h3>

            </div>

          </div>

          <div className="bg-green-50 rounded-2xl p-4 mt-5">

            <p className="font-semibold">
              Estimated Impact
            </p>

            <p className="mt-2">
              🍲 35 Meals
            </p>

            <p>
              🌱 18 kg CO₂ Saved
            </p>

          </div>

          <button className="w-full mt-6 rounded-2xl bg-green-600 text-white py-3 font-semibold hover:bg-green-700 transition">
            Optimize Route
          </button>

        </div>
      )}
    </>
  );
}