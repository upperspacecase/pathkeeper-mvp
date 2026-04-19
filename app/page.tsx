import DemoPlayer from "./DemoPlayer";

const CLUBS = [
  "PEAK WARDENS",
  "LAKELAND SOLO SOCIETY",
  "SNOWDONIA SOLOS",
  "DARK PEAK NIGHT WALKERS",
  "DALES 24",
  "HIGHLAND QUIET MILE",
];

function ClubLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center h-10 px-4 opacity-70">
      <svg
        width="160"
        height="28"
        viewBox="0 0 160 28"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={name}
      >
        <text
          x="80"
          y="18"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-inter), sans-serif"
          letterSpacing="2"
          fill="#0B0B0B"
        >
          {name}
        </text>
        <line
          x1="10"
          y1="24"
          x2="150"
          y2="24"
          stroke="#0B0B0B"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* 1. HERO */}
      <section className="px-6 pt-20 pb-16 md:pt-28 md:pb-20 max-w-4xl mx-auto w-full">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-[#0B0B0B]">
          Tell one person where you&rsquo;re walking.
          <br />
          We&rsquo;ll raise the alarm if you don&rsquo;t come back.
        </h1>
        <p className="mt-6 text-base md:text-lg text-[#0B0B0B]/75 max-w-2xl leading-relaxed">
          SMS-native check-ins for UK solo hill-walkers. Log your route and ETA
          in 15 seconds. If you don&rsquo;t check in by your return time, your
          contact gets an automatic text with your last-known pin. No app for
          them. No beacon to charge.
        </p>

        {/* TODO: replace TODO_FORMSPREE_ID with a real Formspree form ID before launch. */}
        <form
          action="https://formspree.io/f/TODO_FORMSPREE_ID"
          method="POST"
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl"
        >
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.co.uk"
            className="flex-1 h-12 px-4 rounded-md border border-[#0B0B0B]/20 bg-white/60 text-base text-[#0B0B0B] placeholder:text-[#0B0B0B]/40 focus:outline-none focus:border-[#0B0B0B]"
          />
          <button
            type="submit"
            className="h-12 px-6 rounded-md bg-[#D94F2A] text-[#F5F4EF] font-semibold tracking-wide hover:bg-[#B8411F] transition-colors"
          >
            Join the waitlist
          </button>
        </form>
        <p className="mt-3 text-sm text-[#0B0B0B]/55">
          Free beta for the first 500 walkers. Peak District launch first.
        </p>
      </section>

      {/* 2. REMOTION DEMO */}
      <section className="px-6 pb-20 max-w-4xl mx-auto w-full">
        <div className="rounded-2xl border border-[#0B0B0B]/10 bg-[#EFE9DC] p-4 md:p-6">
          <DemoPlayer />
        </div>
      </section>

      {/* 3. LOGO STRIP */}
      <section className="px-6 py-16 border-t border-b border-[#0B0B0B]/10">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs tracking-[0.25em] text-[#0B0B0B]/55 mb-8">
            WALKED BY MEMBERS OF
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 items-center justify-items-center">
            {CLUBS.map((c) => (
              <ClubLogo key={c} name={c} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="mt-auto px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#0B0B0B]/70">
          <span className="font-semibold text-[#0B0B0B]">PathKeeper</span>
          <a href="#" className="hover:text-[#0B0B0B]">Privacy</a>
          <span className="opacity-40">·</span>
          <a href="#" className="hover:text-[#0B0B0B]">Safety Principles</a>
          <span className="opacity-40">·</span>
          <a href="#" className="hover:text-[#0B0B0B]">About</a>
          <span className="opacity-40">·</span>
          <a href="#" className="hover:text-[#0B0B0B]">Contact</a>
          <span className="opacity-40">·</span>
          <a href="#" className="hover:text-[#0B0B0B]">@pathkeeperuk</a>
        </div>
      </footer>
    </main>
  );
}
