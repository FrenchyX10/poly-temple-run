export default function LowPolyTempleRunProject() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-tight bg-gradient-to-r from-amber-300 to-orange-500 text-transparent bg-clip-text">
            LOW POLY TEMPLE RUN
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            A full Temple Run inspired website project concept with low-poly visuals, glowing UI, game cards, leaderboard sections, and playable-style interface design.
          </p>
        </header>

        <section className="grid lg:grid-cols-2 gap-8">
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
            <div className="relative h-[420px] bg-gradient-to-b from-orange-700 via-zinc-900 to-black overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-full bg-amber-400/20 blur-3xl"></div>
              </div>

              <div className="absolute inset-0 flex items-end justify-center pb-10">
                <div className="relative w-[340px] h-[340px]">
                  <div className="absolute left-1/2 top-6 -translate-x-1/2 w-48 h-24 bg-orange-500 clip-path-temple"></div>

                  <div className="absolute left-20 top-20 w-16 h-48 bg-orange-600 rotate-2"></div>
                  <div className="absolute right-20 top-20 w-16 h-48 bg-orange-600 -rotate-2"></div>

                  <div className="absolute left-1/2 top-32 -translate-x-1/2 w-40 h-44 bg-zinc-950 border-4 border-orange-400 rounded-t-3xl"></div>

                  <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-72 h-20 bg-amber-700 rounded-t-3xl"></div>

                  <div className="absolute left-1/2 top-40 -translate-x-1/2 w-10 h-10 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h2 className="text-3xl font-bold mb-4">Game Features</h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  'Low Poly Maps',
                  'Coin System',
                  'Temple Escape',
                  'Character Skins',
                  'Power Ups',
                  'Online Leaderboards',
                ].map((feature) => (
                  <div
                    key={feature}
                    className="bg-zinc-800 rounded-2xl p-4 border border-zinc-700 hover:border-orange-400 transition"
                  >
                    <div className="font-semibold">{feature}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-amber-400 rounded-3xl p-6 text-black shadow-2xl">
              <div className="text-sm font-bold uppercase tracking-widest">
                Adventure Mode
              </div>
              <h3 className="text-4xl font-black mt-2">RUN THE LOST TEMPLE</h3>
              <p className="mt-4 text-black/80">
                Dodge traps, collect gems, jump over lava pits, and survive the endless low-poly jungle world.
              </p>

              <button className="mt-6 bg-black text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform">
                PLAY NOW
              </button>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Forest Escape',
              color: 'from-green-500 to-emerald-800',
              score: '12,420',
            },
            {
              title: 'Lava Temple',
              color: 'from-red-500 to-orange-700',
              score: '25,300',
            },
            {
              title: 'Sky Ruins',
              color: 'from-cyan-400 to-blue-800',
              score: '42,810',
            },
          ].map((mode) => (
            <div
              key={mode.title}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:scale-[1.02] transition-transform"
            >
              <div className={`h-44 bg-gradient-to-br ${mode.color} relative`}>
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-black tracking-wide">
                  {mode.title}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-zinc-400 text-sm">Top Score</div>
                    <div className="text-2xl font-bold">{mode.score}</div>
                  </div>

                  <button className="bg-orange-500 hover:bg-orange-400 transition px-4 py-2 rounded-xl font-bold">
                    Start
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-4xl font-black">Leaderboard</h2>
            <div className="text-zinc-400">Season 9</div>
          </div>

          <div className="space-y-4">
            {[
              ['ShadowRunner', '92,300'],
              ['TempleGhost', '85,110'],
              ['PolyDash', '79,450'],
              ['LavaSprint', '72,000'],
            ].map((player, index) => (
              <div
                key={player[0]}
                className="flex items-center justify-between bg-zinc-800 border border-zinc-700 rounded-2xl p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center font-black text-xl text-black">
                    #{index + 1}
                  </div>

                  <div>
                    <div className="font-bold text-lg">{player[0]}</div>
                    <div className="text-zinc-400 text-sm">Temple Runner</div>
                  </div>
                </div>

                <div className="text-2xl font-black text-amber-300">
                  {player[1]}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-black mb-4">About The Game</h2>
            <p className="text-zinc-400 leading-relaxed">
              This project is a fully styled low-poly Temple Run inspired website concept built with React and Tailwind CSS. It includes a cinematic hero section, game modes, leaderboard cards, glowing effects, and modern game UI styling.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                ['120+', 'Maps'],
                ['48', 'Characters'],
                ['999K', 'Players'],
              ].map((stat) => (
                <div key={stat[1]} className="bg-zinc-800 rounded-2xl p-4 text-center">
                  <div className="text-3xl font-black text-orange-400">
                    {stat[0]}
                  </div>
                  <div className="text-zinc-400 text-sm mt-1">{stat[1]}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="text-orange-400 font-bold uppercase tracking-widest text-sm">
                Download
              </div>
              <h2 className="text-5xl font-black mt-3 leading-tight">
                Start Your Adventure
              </h2>
            </div>

            <div className="space-y-4 mt-8">
              <button className="w-full bg-orange-500 hover:bg-orange-400 transition py-4 rounded-2xl font-black text-lg">
                Download For PC
              </button>

              <button className="w-full bg-zinc-800 hover:bg-zinc-700 transition py-4 rounded-2xl font-black text-lg border border-zinc-700">
                Mobile Version
              </button>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .clip-path-temple {
          clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
        }
      `}</style>
    </div>
  )
}
