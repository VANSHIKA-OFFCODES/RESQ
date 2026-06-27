"use client";

import Link from "next/link";

export default function ImpactPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">

      {/* Header */}

      <div className="mb-8">
        <p className="text-green-600 font-semibold text-lg">
          ❤️ Impact
        </p>

        <h1 className="text-4xl font-bold mt-2 leading-tight text-gray-900">
          Your food can
          <br />
          save a life today.
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Every donation reduces food waste and helps people or animals nearby.
        </p>
      </div>

      {/* Feed People Card */}

      <div className="bg-white rounded-3xl shadow-md p-6 mb-6">

        <div className="text-6xl">
          🍲
        </div>

        <h2 className="text-2xl font-bold mt-4">
          Feed People
        </h2>

        <p className="text-gray-500 mt-3 leading-7">
          Donate clean surplus food to NGOs,
          community kitchens and shelters.
        </p>

        <Link href="/upload">
          <button className="mt-6 w-full rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white transition hover:bg-green-700">
            Donate Food
          </button>
        </Link>

      </div>

      {/* Feed Animals Card */}

      <div className="bg-white rounded-3xl shadow-md p-6">

        <div className="text-6xl">
          🐶
        </div>

        <h2 className="text-2xl font-bold mt-4">
          Feed Animals
        </h2>

        <p className="text-gray-500 mt-3 leading-7">
          Donate suitable leftovers to registered
          animal shelters and rescue groups.
        </p>

        <Link href="/upload">
          <button className="mt-6 w-full rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white transition hover:bg-green-700">
            Donate Food
          </button>
        </Link>

      </div>

    </main>
  );
}