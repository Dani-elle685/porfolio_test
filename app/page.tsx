export default function Home() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-black text-white">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/30 blur-[140px] animate-pulse" />

        <div className="absolute bottom-[-15%] right-[-10%] h-[550px] w-[550px] rounded-full bg-blue-500/20 blur-[150px] animate-pulse" />

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[120px]" />
      </div>

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-6 py-20 text-center">
        {/* Status badge */}
        <div className="mb-8 animate-[fadeIn_1s_ease-out]">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>

            <span className="text-sm font-medium tracking-wide text-zinc-300">
              Something exciting is coming
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-6xl font-black tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-[110px]">
          <span className="block text-white">COMING</span>

          <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            SOON.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg md:text-xl">
          We&apos;re building something new, bold, and exciting.
          Our new experience is almost ready.
        </p>

        {/* Email section */}
        <div className="mt-10 flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-14 flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 text-sm text-white outline-none backdrop-blur-xl transition placeholder:text-zinc-500 focus:border-purple-400/50 focus:bg-white/10"
          />

          <button className="group h-14 rounded-2xl bg-white px-7 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:bg-zinc-200 active:scale-[0.98]">
            Notify Me
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>

        <p className="mt-4 text-xs text-zinc-600">
          Be the first to know when we launch.
        </p>

        {/* Bottom animated indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Stay tuned
            </span>

            <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
              <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}