"use client";

import Link from "next/link";
import { useState } from "react";

const destinations = [
  {
    emoji: "👨‍👩‍👧",
    title: "Feed Hungry Families",
    subtitle: "Nearby verified families in need",
  },
  {
    emoji: "🏢",
    title: "NGOs & Shelters",
    subtitle: "Partner organizations and shelters",
  },
  {
    emoji: "🍛",
    title: "Community Kitchens",
    subtitle: "Serve larger groups quickly",
  },
  {
    emoji: "🎓",
    title: "Student Hostels",
    subtitle: "Support students facing food insecurity",
  },
  {
    emoji: "🐶",
    title: "Feed Stray Animals",
    subtitle: "Animal shelters & feeding volunteers",
  },
];

export default function DestinationPage() {
  const [selected, setSelected] = useState("");

  return (
    <main className="min-h-screen bg-slate-50 p-6">

      {/* Header */}

      <div className="mb-8">

        <p className="text-green-600 font-semibold">
          🎯 Destination
        </p>

        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Where should
          <br />
          your food go?
        </h1>

        <p className="mt-4 text-gray-500 leading-7">
          We'll prioritize the nearest verified recipient based on
          freshness, distance and urgency.
        </p>

      </div>

      {/* Cards */}

      <div className="space-y-4">

        {destinations.map((item) => (

          <button
            key={item.title}
            onClick={() => setSelected(item.title)}
            className={`w-full rounded-3xl bg-white p-5 shadow-md transition-all text-left border-2 ${
              selected === item.title
                ? "border-green-600 bg-green-50"
                : "border-transparent hover:border-green-300"
            }`}
          >

            <div className="flex items-center gap-5">

              <div className="text-5xl">
                {item.emoji}
              </div>

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h2>

                <p className="text-gray-500 mt-1">
                  {item.subtitle}
                </p>

              </div>

            </div>

          </button>

        ))}

      </div>

      {/* Continue */}

      <Link href="/rider">

        <button
          disabled={!selected}
          className={`mt-8 w-full rounded-2xl py-4 text-lg font-semibold transition ${
            selected
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue →
        </button>

      </Link>

    </main>
  );
}