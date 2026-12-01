import React from 'react';

export default function TrackagoHero({
  onStartClick,
  currentTrain
}) {
  const flapLetters = "TRACKORA".split("");

  return (
    <div className="relative h-screen max-h-screen overflow-hidden flex flex-col justify-between bg-[#08090c] px-4 pt-6 pb-4 select-none">
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-30 filter contrast-115"
        style={{
          backgroundImage: `
            radial-gradient(circle at 75% 45%, rgba(245, 158, 11, 0.15), transparent 50%),
            radial-gradient(circle at 20% 70%, rgba(59, 130, 246, 0.1), transparent 50%),
            linear-gradient(to right, rgba(8, 9, 12, 0.92) 0%, rgba(8, 9, 12, 0.4) 50%, rgba(8, 9, 12, 0.85) 100%),
            linear-gradient(to bottom, rgba(8, 9, 12, 0.6) 0%, transparent 25%, transparent 75%, rgba(8, 9, 12, 0.98) 100%),
            url('/images/train_bg.jpg')
          `
        }}
      />

      <div className="absolute left-6 sm:left-14 top-0 bottom-0 pointer-events-none hidden md:block z-0">
        <div className="railway-track-vertical" style={{ left: 0 }} />
        <div className="railway-track-vertical" style={{ left: 54 }} />
        <div className="railway-track-vertical" style={{ left: 108 }} />

        <div className="absolute top-16 left-[45px] w-14 h-14 rounded-lg bg-[#14151a] border border-[#3f3f46] p-0.5 shadow-lg overflow-hidden opacity-90">
          <img
            src="/images/vande_bharat.jpg"
            alt="Vande Bharat Express"
            className="w-full h-full object-cover rounded"
          />
        </div>
        <div className="absolute top-48 left-[99px] w-14 h-14 rounded-lg bg-[#14151a] border border-[#3f3f46] p-0.5 shadow-lg overflow-hidden opacity-90">
          <img
            src="/images/train_coaches.jpg"
            alt="Indian Railways Coaches"
            className="w-full h-full object-cover rounded"
          />
        </div>
        <div className="absolute top-[320px] left-[45px] w-14 h-14 rounded-lg bg-[#14151a] border border-[#3f3f46] p-0.5 shadow-lg overflow-hidden opacity-90">
          <img
            src="/images/locomotives.png"
            alt="Locomotive"
            className="w-full h-full object-cover object-top rounded filter contrast-110"
          />
        </div>
      </div>

      <div className="relative z-10 pt-2 text-center shrink-0">
        <p className="font-mono text-xs tracking-[0.4em] uppercase text-zinc-400 font-light">
          i n d i a n &nbsp; r a i l w a y s
        </p>
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto my-auto flex flex-col items-center justify-center">
        <div className="relative w-full flex items-center justify-center py-2">
          <div className="railway-rails-h" />
          <div className="railway-sleepers-h" />

          <div className="relative z-10 bg-[#0d0e12] px-3 sm:px-4 py-2 rounded-md border border-[#27272a] shadow-2xl flex items-center gap-1 sm:gap-1.5">
            {flapLetters.map((char, index) => (
              <div key={index} className="split-flap-tile">
                <span>{char}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          onClick={onStartClick}
          className="vintage-postcard cursor-pointer mt-3 mb-4 px-5 py-4 w-[270px] sm:w-[300px] transform -rotate-1 border border-stone-300 shadow-xl"
        >
          <span className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-mono text-zinc-400 tracking-widest uppercase">
            click me!
          </span>

          <div className="absolute top-2.5 right-2.5 w-7 h-7 bg-[#881337] text-[#fce7f3] border border-[#9f1239] rounded-sm flex flex-col items-center justify-center text-[7px] font-mono font-bold leading-none shadow-sm">
            <span>5¢</span>
            <span className="text-[6px]">IR</span>
          </div>

          <div className="pr-6 pt-0.5">
            <p className="font-mono text-[11px] text-stone-500 tracking-wide">
              @ we're exploring
            </p>
            <h3 className="font-serif italic text-2xl text-stone-900 font-normal my-0.5">
              India...
            </h3>
            <div className="w-10 h-[1px] bg-stone-300 my-1.5" />
            <p className="text-[10px] font-mono text-stone-600">
              {currentTrain ? (
                <span># Get Details</span>
              ) : (
                <span>7,300+ stations. Routes & schedules.</span>
              )}
            </p>
          </div>
        </div>

        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white tracking-wide font-normal mb-2 drop-shadow-md">
            Journey across India.
          </h2>
          <p className="text-sm sm:text-base font-serif text-zinc-200 tracking-wide font-normal mb-5 drop-shadow leading-relaxed">
            Search any train. Explore routes, schedules & live map.
          </p>

          <div className="flex flex-col items-center">
            <button
              onClick={onStartClick}
              className="minimal-btn py-2.5 sm:py-3 px-8 text-sm sm:text-base tracking-wider shadow-2xl font-medium"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full flex items-center justify-between text-[11px] text-zinc-500 font-mono py-2 border-t border-zinc-800/30 shrink-0">
        <span className="text-zinc-500 tracking-wider">made by Arushv</span>
        <div className="flex items-center gap-1">
          {["H", "A", "C", "K", "R", "A", "I", "L"].map((c, i) => (
            <div
              key={i}
              className="w-4 h-5 bg-[#14151a] border border-[#2d3039] rounded-sm flex items-center justify-center text-[10px] font-bold text-zinc-300"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}