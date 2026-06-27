"use client";

import Link from "next/link";

const categories = [
  {
    title: "Groceries",
    emoji: "🛒",
  },
  {
    title: "Medicines",
    emoji: "💊",
  },
  {
    title: "Print Store",
    emoji: "📄",
  },
  {
    title: "Ambulance",
    emoji: "🚑",
  },
  {
    title: "Impact",
    emoji: "❤️",
    href: "/impact",
    highlight: true,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}

      <div className="bg-white shadow-sm rounded-b-3xl p-6">

        <p className="text-sm text-gray-500">
          👋 Good Afternoon,
        </p>

        <h1 className="text-2xl font-bold">
          Vanshika
        </h1>

        <p className="text-green-600 font-medium mt-2">
          Delivering to Rohini ▼
        </p>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Search groceries..."
            className="w-full rounded-2xl border border-gray-200 bg-gray-100 px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Categories */}

      <div className="p-6 grid grid-cols-2 gap-5">

        {categories.map((item) => {
          const card = (
            <div
              className={`rounded-3xl p-6 shadow-sm transition hover:scale-105 ${
                item.highlight
                  ? "bg-green-600 text-white"
                  : "bg-white"
              }`}
            >
              <div className="text-5xl">
                {item.emoji}
              </div>

              <h2 className="mt-4 text-lg font-semibold">
                {item.title}
              </h2>
            </div>
          );

          return item.href ? (
            <Link key={item.title} href={item.href}>
              {card}
            </Link>
          ) : (
            <div key={item.title}>
              {card}
            </div>
          );
        })}

      </div>

    </main>
  );
}
