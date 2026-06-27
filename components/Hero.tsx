"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartHandshake,
  Truck,
  ShieldCheck,
  Utensils,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-green-50 to-emerald-100 pt-32 pb-24"
    >
      {/* Background Blobs */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-green-300/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            🚀 Product Proposal for Blinkit
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight text-gray-900 lg:text-7xl">
            Introducing
            <span className="text-green-600"> Blinkit Impact</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
            Why create another food donation app when Blinkit already has the
            trust, delivery network, and millions of users?
            <br />
            <br />
            RESQ transforms Blinkit's logistics into a social impact engine,
            rescuing surplus food and delivering it safely to people and animals
            who need it most.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-xl bg-green-600 px-7 py-4 font-semibold text-white transition hover:bg-green-700">
              Explore the Journey
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-gray-300 px-7 py-4 font-semibold hover:bg-white">
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-green-600">126</h2>
              <p className="text-sm text-gray-500">Meals Saved Today</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-600">22</h2>
              <p className="text-sm text-gray-500">Families Fed</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-600">18kg</h2>
              <p className="text-sm text-gray-500">CO₂ Reduced</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Live Demo</p>
                <h2 className="text-2xl font-bold">
                  Today's Rescue Journey
                </h2>
              </div>

              <div className="h-3 w-3 animate-pulse rounded-full bg-green-500"></div>
            </div>

            <div className="space-y-5">
              <StepCard
                icon={<Utensils size={22} />}
                title="Restaurant Uploads Food"
                subtitle="35 Fresh Meals Ready"
                bg="bg-orange-100"
              />

              <StepCard
                icon={<ShieldCheck size={22} />}
                title="Safety Verification"
                subtitle="AI + Donor Checklist Passed"
                bg="bg-green-100"
              />

              <StepCard
                icon={<Truck size={22} />}
                title="Blinkit Rider Assigned"
                subtitle="ETA 7 Minutes"
                bg="bg-blue-100"
              />

              <StepCard
                icon={<HeartHandshake size={22} />}
                title="Meals Delivered"
                subtitle="Hope Shelter Received Food"
                bg="bg-pink-100"
              />
            </div>

            <div className="mt-8 rounded-2xl bg-green-600 p-6 text-white">
              <p className="text-green-100">Today's Impact</p>

              <h2 className="mt-2 text-4xl font-bold">
                126 Meals Rescued
              </h2>

              <div className="mt-5 h-2 rounded-full bg-green-400">
                <div className="h-full w-4/5 rounded-full bg-white"></div>
              </div>

              <p className="mt-3 text-sm text-green-100">
                82% of today's rescue target achieved
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type StepCardProps = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  bg: string;
};

function StepCard({
  icon,
  title,
  subtitle,
  bg,
}: StepCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-4 rounded-2xl border border-gray-200 p-5"
    >
      <div className={`rounded-xl p-3 ${bg}`}>
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-gray-900">
          {title}
        </h3>

        <p className="text-sm text-gray-500">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}