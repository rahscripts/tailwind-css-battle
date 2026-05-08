import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ─── Hero Section ─────────────────────────────────── */}
      <section id="hero" className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-[120px]" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(30, 45, 74, 0.3) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-8 animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-medium text-accent">Daily challenges live now</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 animate-slide-up">
              Match the design.{' '}
              <br />
              <span className="text-gradient">Win the class.</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-muted max-w-xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Daily Tailwind CSS challenges. Write the shortest classes to match the target design. Score, compete, and climb the leaderboard.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link
                href="/play"
                id="hero-play-btn"
                className="group px-8 py-4 rounded-xl bg-accent text-bg-primary font-bold text-base hover:bg-accent/90 transition-all duration-200 animate-pulse-glow active:scale-95"
              >
                Play Today&apos;s Challenge
                <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github-btn"
                className="px-6 py-4 rounded-xl bg-bg-elevated text-text-muted font-medium text-sm border border-border hover:border-accent/30 hover:text-text-primary transition-all duration-200"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  Star on GitHub
                </span>
              </a>
            </div>
          </div>

          {/* Demo split screen */}
          <div className="mt-20 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="rounded-2xl border border-border overflow-hidden shadow-2xl shadow-black/40">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-bg-surface border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-danger/60" />
                  <div className="w-3 h-3 rounded-full bg-warning/60" />
                  <div className="w-3 h-3 rounded-full bg-success/60" />
                </div>
                <span className="text-xs text-text-dim ml-2">tailwindduel.com/play</span>
              </div>

              {/* Split screen mock */}
              <div className="grid grid-cols-2 divide-x divide-border">
                {/* Target side */}
                <div className="bg-bg-surface p-8 flex flex-col items-center justify-center min-h-[280px]">
                  <span className="text-[10px] text-text-dim uppercase tracking-wider mb-4">Target</span>
                  <div className="w-36 h-24 rounded-xl bg-sky-400 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white" />
                  </div>
                </div>
                {/* Editor side */}
                <div className="bg-bg-primary p-6 flex flex-col min-h-[280px]">
                  <span className="text-[10px] text-text-dim uppercase tracking-wider mb-3">Your Code</span>
                  <div className="flex-1 rounded-lg bg-bg-surface border border-border p-4">
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-text-dim">class=&quot;</span>
                      <span className="text-accent animate-pulse">|</span>
                      <span className="text-text-dim">&quot;</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-text-dim">Accuracy: <span className="text-success">—</span></span>
                      <span className="text-xs text-text-dim">Score: <span className="text-accent">—</span></span>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-accent/20 text-accent text-xs font-semibold">Submit</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─────────────────────────────────── */}
      <section id="how-it-works" className="py-24 border-t border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How it <span className="text-gradient">works</span>
            </h2>
            <p className="text-text-muted max-w-md mx-auto">Three simple steps to sharpen your Tailwind skills</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'See the target',
                description: 'Each day, a new design challenge appears. Study the target layout you need to match.',
                icon: '🎯',
              },
              {
                step: '02',
                title: 'Write classes',
                description: 'Type Tailwind CSS utility classes to recreate the target. Fewer characters = higher score.',
                icon: '⌨️',
              },
              {
                step: '03',
                title: 'Score & share',
                description: 'Your design is compared pixel-by-pixel. Submit your score and challenge your friends.',
                icon: '🏆',
              },
            ].map((item, i) => (
              <div
                key={item.step}
                className="group relative p-6 rounded-2xl bg-bg-surface/50 border border-border/50 hover:border-accent/20 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-xs text-accent font-bold mb-2">{item.step}</div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>

                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Leaderboard Preview ──────────────────────────── */}
      <section id="leaderboard-preview" className="py-24 border-t border-border/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Today&apos;s <span className="text-gradient">leaders</span>
            </h2>
            <p className="text-text-muted">Top players competing for the daily crown</p>
          </div>

          <div className="rounded-2xl border border-border overflow-hidden bg-bg-surface/30">
            <div className="p-6 text-center">
              <div className="text-4xl mb-3">🏆</div>
              <p className="text-text-muted text-sm mb-4">Play today&apos;s challenge to see the leaderboard</p>
              <Link href="/play" className="inline-block px-6 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium border border-accent/20 hover:bg-accent/20 transition-colors">
                Start Playing
              </Link>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link href="/leaderboard" className="text-sm text-text-muted hover:text-accent transition-colors">
              View full leaderboard →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────────────── */}
      <footer id="footer" className="py-12 border-t border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-accent/20 border border-accent/30 flex items-center justify-center">
                <span className="text-accent font-bold text-[10px]">TD</span>
              </div>
              <span className="text-sm text-text-muted">
                TailwindDuel — Open source, MIT License
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                GitHub
              </a>
              <Link href="/challenges" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                Challenges
              </Link>
              <Link href="/leaderboard" className="text-text-muted hover:text-text-primary transition-colors text-sm">
                Leaderboard
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}