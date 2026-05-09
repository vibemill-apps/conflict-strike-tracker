import { trackerData } from '@/lib/data';

export default function Home() {
  const { headline, summary, sourceUrl, casualties, ceasefire, timeline } = trackerData;

  return (
    <main className="min-h-screen bg-gray-1050 text-gray-100 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm uppercase tracking-widest text-red-400 font-medium">
                Conflict Tracker
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
              {headline}
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl">
              {summary}
            </p>
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Source: BBC News
            </a>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Casualty Counter */}
          <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-red-800/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
            <div className="flex flex-col">
              <span className="text-sm uppercase tracking-wider text-gray-500 mb-1">Killed</span>
              <span className="text-6xl md:text-7xl font-mono font-bold text-red-400 glow-number">
                {casualties.killed}
              </span>
              <span className="text-sm text-gray-400 mt-2">
                +{casualties.injured} injured
              </span>
            </div>
          </div>

          {/* Ceasefire Status */}
          <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-amber-800/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-amber-400" />
            <div className="flex flex-col">
              <span className="text-sm uppercase tracking-wider text-gray-500 mb-1">Ceasefire Status</span>
              <span className="text-2xl font-bold text-amber-400">
                {ceasefire.status}
              </span>
              <span className="text-sm text-gray-400 mt-2">
                Announced {ceasefire.announced}
              </span>
            </div>
          </div>

          {/* Violations Counter */}
          <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-red-800/50 transition-colors">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
            <div className="flex flex-col">
              <span className="text-sm uppercase tracking-wider text-gray-500 mb-1">Ceasefire Violations</span>
              <span className="text-5xl md:text-6xl font-mono font-bold text-red-400">
                {ceasefire.violations}
              </span>
              <span className="text-sm text-gray-400 mt-2">
                since announcement
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold mb-8 text-gray-200 border-l-4 border-red-500 pl-4">
          Recent Timeline
        </h2>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gray-800" />
          <div className="space-y-8">
            {timeline.map((event, index) => (
              <div key={index} className="relative pl-8 md:pl-16">
                {/* Dot */}
                <div className={`absolute left-0 md:left-8 w-4 h-4 rounded-full border-2 -translate-x-1/2 top-1 ${event.type === 'strike' ? 'bg-red-600 border-red-400' : event.type === 'ceasefire' ? 'bg-amber-600 border-amber-400' : 'bg-gray-600 border-gray-400'}`} />
                <div className="bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <time className="text-sm font-mono text-gray-500">{event.date}</time>
                    <span className={`text-xs uppercase tracking-wider px-2 py-0.5 rounded-full ${event.type === 'strike' ? 'bg-red-900/50 text-red-300' : event.type === 'ceasefire' ? 'bg-amber-900/50 text-amber-300' : 'bg-gray-800 text-gray-400'}`}>
                      {event.type}
                    </span>
                  </div>
                  <p className="text-gray-300">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
