"use client";

import Link from "next/link";

export default function ImpactReportPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      <div className="max-w-md mx-auto p-6">

        {/* Success */}

        <div className="bg-green-600 rounded-3xl text-white p-8 text-center shadow-xl">

          <div className="text-7xl">
            ❤️
          </div>

          <h1 className="text-4xl font-bold mt-4">
            Thank You!
          </h1>

          <p className="mt-4 text-lg opacity-90">
            Because of you, food didn't become waste today.
          </p>

        </div>

        {/* Impact */}

        <div className="mt-8">

          <h2 className="text-3xl font-bold text-gray-900">
            Your Impact
          </h2>

          <p className="text-gray-500 mt-2">
            Every verified donation creates measurable social and environmental value.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">

          <div className="bg-white rounded-3xl shadow-md p-6 text-center">
            <div className="text-5xl">🍲</div>
            <h3 className="text-3xl font-bold mt-3 text-green-600">35</h3>
            <p className="text-gray-500 mt-2">Meals Saved</p>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6 text-center">
            <div className="text-5xl">👨‍👩‍👧</div>
            <h3 className="text-3xl font-bold mt-3 text-green-600">22</h3>
            <p className="text-gray-500 mt-2">People Fed</p>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6 text-center">
            <div className="text-5xl">🌱</div>
            <h3 className="text-3xl font-bold mt-3 text-green-600">18 kg</h3>
            <p className="text-gray-500 mt-2">CO₂ Prevented</p>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6 text-center">
            <div className="text-5xl">🐶</div>
            <h3 className="text-3xl font-bold mt-3 text-green-600">3</h3>
            <p className="text-gray-500 mt-2">Animals Fed</p>
          </div>

        </div>

        {/* Vision */}

        <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

          <p className="text-green-600 font-bold uppercase tracking-wider">
            Why RESQ?
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-3 leading-tight">
            We didn't build another delivery app.
          </h2>

          <p className="text-gray-600 leading-8 mt-6">
            Every day, perfectly edible food is discarded while nearby people
            and animals go hungry.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Most solutions try to solve this by creating a completely new
            logistics network.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            <span className="font-bold text-gray-900">
              RESQ takes a different approach.
            </span>
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Instead of building another delivery fleet, RESQ acts as an
            intelligent infrastructure layer that verifies surplus food,
            matches it with the right recipient, and leverages existing
            hyperlocal delivery networks to complete the rescue efficiently.
          </p>

          <div className="bg-green-50 rounded-2xl p-5 mt-8 border border-green-200">

            <h3 className="font-bold text-green-700 text-lg">
              Our Vision
            </h3>

            <p className="mt-3 text-gray-700 leading-7">
              Transform every hyperlocal delivery platform into a potential
              food rescue network—reducing waste, feeding communities, and
              creating impact without rebuilding existing infrastructure.
            </p>

          </div>

        </div>

        {/* Restart */}

        <Link href="/">
          <button className="w-full mt-8 bg-green-600 text-white py-4 rounded-2xl text-lg font-semibold hover:bg-green-700 transition">
            Donate Again
          </button>
        </Link>

      </div>
    </main>
  );
}
