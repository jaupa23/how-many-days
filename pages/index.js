import Head from "next/head";
import { useState, useEffect } from "react";

/** -------- helpers -------- */
function getDaysDiff(targetDate) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/** -------- components -------- */
function Countdown({ label, date }) {
  // always show a positive number (works for both "Until" and "Since")
  const [days, setDays] = useState(Math.abs(getDaysDiff(date)));

  useEffect(() => {
    const id = setInterval(() => {
      setDays(Math.abs(getDaysDiff(date)));
    }, 1000 * 60 * 60); // update every hour
    return () => clearInterval(id);
  }, [date]);

  return (
    <div className="relative overflow-hidden p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105 border border-gray-700/50 text-center">
      {/* subtle sheen sweep */}
      <span className="sheen" aria-hidden="true" />
      <h2 className="text-xl font-semibold mb-2 tracking-wide text-gray-200">
        {label}
      </h2>
      <p className="text-3xl font-mono font-bold text-green-400 drop-shadow-sm">
        {days} days
      </p>

      {/* scoped CSS for sheen */}
      <style jsx>{`
        .sheen {
          position: absolute;
          top: -50%;
          left: -150%;
          width: 50%;
          height: 200%;
          transform: rotate(25deg);
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.08) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          animation: sheen 6s infinite;
          pointer-events: none;
        }
        @keyframes sheen {
          0% {
            left: -150%;
          }
          100% {
            left: 200%;
          }
        }
      `}</style>
    </div>
  );
}

/** -------- page -------- */
export default function Home() {
  return (
    <>
      {/* SEO */}
      <Head>
        <title>Countdown Memes – Funny “How Many Days” Timers</title>
        <meta
          name="description"
          content="How many days until 4/20/2069? Since Harambe? Until GTA 6? A clean, dark-mode list of the internet’s funniest meme countdowns."
        />
        <link rel="canonical" href="https://countdown-memes.vercel.app" />
        <meta property="og:title" content="Countdown Memes – Funny Timers" />
        <meta
          property="og:description"
          content="Harambe, Vine, 4/20/2069, Friday the 13th, Star Wars Day, and more. The cleanest meme countdowns on the web."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://countdown-memes.vercel.app" />
        {/* Using a built-in asset for now; replace with your own OG image later */}
        <meta
          property="og:image"
          content="https://countdown-memes.vercel.app/vercel.svg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index,follow" />
        {/* Basic JSON-LD for a website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Countdown Memes",
              url: "https://countdown-memes.vercel.app",
              description:
                "A clean, dark-mode list of funny meme countdown timers.",
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-gray-100 py-10 px-4">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-white drop-shadow-lg">
          Countdown Memes ⏳😂
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Meme-ish & seasonal */}
          <Countdown label="4/20/2069 🌿" date={new Date("2069-04-20")} />
          <Countdown label="Christmas 🎄" date={new Date("2025-12-25")} />
          <Countdown label="Halloween 🎃" date={new Date("2025-10-31")} />
          <Countdown label="New Year’s Day 🎆" date={new Date("2026-01-01")} />
          <Countdown label="Next Friday the 13th 🔪" date={new Date("2026-02-13")} />
          <Countdown label="Star Wars Day (May the 4th) ✨" date={new Date("2026-05-04")} />
          <Countdown label="Next Pi Day 🥧" date={new Date("2026-03-14")} />
          <Countdown label="Next Leap Day 🐸" date={new Date("2028-02-29")} />

          {/* Internet culture / gaming */}
          <Countdown label="Since Vine died 😢" date={new Date("2017-01-17")} />
          <Countdown label="Since Harambe 🦍" date={new Date("2016-05-28")} />
          <Countdown label="GTA 6 Release (est. 2025) 🎮" date={new Date("2025-10-01")} />
          <Countdown label="Minecraft 20th Anniversary ⛏️" date={new Date("2029-11-18")} />
          <Countdown label="The Simpsons Ep. 1000 (est.) 📺" date={new Date("2037-01-01")} />

          {/* Events / fun */}
          <Countdown label="Next Solar Eclipse 🌑" date={new Date("2026-08-12")} />
          <Countdown label="Area 51 Naruto Run Anniversary 🏃‍♂️" date={new Date("2025-09-20")} />
          <Countdown label="Talk Like a Pirate Day ☠️" date={new Date("2025-09-19")} />
        </div>
      </div>
    </>
  );
}