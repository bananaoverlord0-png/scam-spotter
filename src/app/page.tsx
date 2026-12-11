"use client";

import { useState, useMemo } from "react";
import { scams, type ScamEntry } from "@/data/scams";

export default function Home() {
  const [filter, setFilter] = useState<"all" | "real" | "pop">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ScamEntry | null>(null);

  const filtered = useMemo(() => {
    return scams.filter((s) => {
      const matchesFilter = filter === "all" || s.category === filter;
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.summary.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-neutral-800 px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight">Scam Spotter</h1>
          <p className="mt-2 text-neutral-400 max-w-2xl">
            50 real-world frauds and pop-culture hoaxes that fooled investors, celebrities, governments, and millions of ordinary people. Some looked completely legitimate.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search scams or hoaxes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <div className="flex gap-2">
            {(["all", "real", "pop"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === f
                    ? "bg-amber-500 text-neutral-950"
                    : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                }`}
              >
                {f === "all" ? "All" : f === "real" ? "Real-World" : "Pop-Culture"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {filtered.map((scam) => (
            <button
              key={scam.id}
              onClick={() => setSelected(scam)}
              className="text-left bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-amber-500/50 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-neutral-500">#{scam.id}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        scam.category === "real"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {scam.category === "real" ? "Real" : "Pop"}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        scam.status === "Confirmed"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : scam.status === "Hoax/Myth"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-neutral-700 text-neutral-300"
                      }`}
                    >
                      {scam.status}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold">{scam.name}</h2>
                  <p className="mt-1 text-sm text-neutral-400 line-clamp-2">{scam.summary}</p>
                </div>
                {scam.year && (
                  <span className="text-xs text-neutral-500 shrink-0">{scam.year}</span>
                )}
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-neutral-500 py-12">No matches found.</p>
          )}
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-lg w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-mono text-neutral-500">#{selected.id}</span>
                <h3 className="text-2xl font-bold mt-1">{selected.name}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-neutral-400 hover:text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="flex gap-2 mb-4">
              <span className="text-xs px-2 py-1 rounded-full bg-neutral-800">
                {selected.category === "real" ? "Real-World" : "Pop-Culture"}
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-neutral-800">{selected.status}</span>
              {selected.year && (
                <span className="text-xs px-2 py-1 rounded-full bg-neutral-800">{selected.year}</span>
              )}
            </div>
            <p className="text-neutral-300 leading-relaxed">{selected.summary}</p>
          </div>
        </div>
      )}

      <footer className="border-t border-neutral-800 mt-12 py-6 text-center text-xs text-neutral-500">
        Built from the 50-scam production pack. Always verify before you invest or believe.
      </footer>
    </div>
  );
}
