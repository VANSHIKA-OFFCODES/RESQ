"use client";

import { motion } from "framer-motion";
import {
  ShoppingBasket,
  Pill,
  Printer,
  Ambulance,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: ShoppingBasket,
    title: "Groceries",
    color: "bg-green-100",
    text: "Daily essentials",
  },
  {
    icon: Pill,
    title: "Medicines",
    color: "bg-blue-100",
    text: "Healthcare delivered",
  },
  {
    icon: Printer,
    title: "Print Store",
    color: "bg-yellow-100",
    text: "Instant printing",
  },
  {
    icon: Ambulance,
    title: "Ambulance",
    color: "bg-red-100",
    text: "Emergency booking",
  },
];

export default function BlinkitGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mb-4 text-center text-5xl font-black"
      >
        Blinkit Services
      </motion.h2>

      <p className="mb-14 text-center text-gray-500 text-lg">
        Imagine one more service that creates real social impact.
      </p>

      <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">

        {services.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              key={item.title}
              className="rounded-3xl bg-white p-8 shadow-xl transition"
            >
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}
              >
                <Icon size={32} />
              </div>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-500">
                {item.text}
              </p>
            </motion.div>
          );
        })}

        {/* IMPACT CARD */}

        <motion.div
          whileHover={{
            scale: 1.05,
            y: -10,
          }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 to-emerald-500 p-8 text-white shadow-2xl"
        >
          <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-bold text-green-600">
            NEW
          </div>

          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
            <HeartHandshake size={34} />
          </div>

          <h3 className="text-2xl font-bold">
            Impact
          </h3>

          <p className="mt-4 text-green-100">
            Rescue surplus food using Blinkit's trusted delivery network.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("upload")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-8 flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-green-700"
          >
            Try Feature

            <ArrowRight size={18} />
          </button>
        </motion.div>

      </div>

    </section>
  );
}