"use client";

import Link from "next/link";

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">

      {/* Header */}

      <div className="mb-8">
        <p className="text-green-600 font-semibold text-lg">
          🍱 Food Donation
        </p>

        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Tell us about
          <br />
          your food
        </h1>

        <p className="text-gray-500 mt-4">
          We'll verify it for safety before assigning a delivery partner.
        </p>
      </div>

      {/* Upload Card */}

      <div className="bg-white rounded-3xl shadow-md p-6 space-y-5">

        {/* Upload */}

        <div>
          <label className="font-semibold text-gray-700">
            Upload Photo
          </label>

          <div className="mt-3 border-2 border-dashed border-green-300 rounded-2xl h-44 flex flex-col items-center justify-center bg-green-50 cursor-pointer hover:bg-green-100 transition">

            <div className="text-5xl">
              📷
            </div>

            <p className="mt-3 text-gray-600">
              Tap to upload food image
            </p>

            <input
              type="file"
              className="hidden"
            />

          </div>
        </div>

        {/* Food Name */}

        <div>
          <label className="font-semibold text-gray-700">
            Food Name
          </label>

          <input
            type="text"
            placeholder="Ex. Vegetable Biryani"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Quantity */}

        <div>
          <label className="font-semibold text-gray-700">
            Quantity
          </label>

          <input
            type="text"
            placeholder="Ex. 25 meals"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Food Type */}

        <div>
          <label className="font-semibold text-gray-700">
            Food Type
          </label>

          <select className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500">
            <option>Vegetarian 🥗</option>
            <option>Non-Vegetarian 🍗</option>
          </select>
        </div>

        {/* Preparation */}

        <div>
          <label className="font-semibold text-gray-700">
            Preparation Time
          </label>

          <input
            type="text"
            placeholder="Ex. 2 hours ago"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Packaging */}

        <div>
          <label className="font-semibold text-gray-700">
            Packaging
          </label>

          <select className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500">
            <option>Sealed Containers</option>
            <option>Covered Containers</option>
            <option>Disposable Food Boxes</option>
          </select>
        </div>

      </div>

      {/* Continue Button */}

      <Link href="/verification">
        <button className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg hover:bg-green-700 transition">
          Continue →
        </button>
      </Link>

    </main>
  );
}