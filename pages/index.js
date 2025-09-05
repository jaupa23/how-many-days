import { useState, useEffect } from "react";

// Utility function to calculate days difference
function getDaysDiff(targetDate) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Countdown component
function Countdown({ label, date }) {
  const [days, setDays] = useState(getDaysDiff(date));

  useEffect(() => {
    const interval = setInterval(() => {
      setDays(getDaysDiff(date));
    }, 1000 * 60 * 60); // update every hour
    return () => clearInterval(interval);
  }, [date]);

  return (
    <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105 border border-gray-700/50 text-center">
      <h2 className="text-xl font-semibold mb-2 tracking-wide text-gray-200">
        {label}
      </h2>
      <p className="text-3xl font-mono font-bold text-green-400 drop-shadow-sm">
        {days} days
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-gray-100 py-10 px-4">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-white drop-shadow-lg">
        How Many Days Until…
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <Countdown label="4/20/2069 🌿" date={new Date("2069-04-20")} />
        <Countdown label="Christmas 🎄" date={new Date("2025-12-25")} />
        <Countdown label="Next Friday the 13th 🔪" date={new Date("2026-02-13")} />
        <Countdown label="Since Vine died 😢" date={new Date("2017-01-17")} />
        <Countdown label="GTA 6 Release (est. 2025) 🎮" date={new Date("2025-10-01")} />
        <Countdown label="Elon Musk’s Mars Deadline 🚀" date={new Date("2029-01-01")} />
        <Countdown label="Harambe 🦍" date={new Date("2016-05-28")} />
        <Countdown label="Shrek 5 Rumored Release 🧅" date={new Date("2026-07-01")} />
      </div>
    </div>
  );
}