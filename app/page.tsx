"use client";
import { useState } from "react";

export default function MetricsGlossaryPage() {
  const [metrics, setMetrics] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!metrics.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metrics }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">📚</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              AI Business Metrics Glossary & Definition Builder
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            Define your business metrics and get a comprehensive, structured glossary with formulas, benchmarks, and category organization.
          </p>
        </div>

        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <label className="block text-sm font-medium text-gray-300 mb-2">Business Metrics</label>
          <textarea
            className="w-full h-44 bg-gray-900/80 border border-gray-600 rounded-xl p-4 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            placeholder={`List your business metrics (one per line or as a description):\n\nMRR, ARR, Churn Rate, CAC, LTV, ARPU, DAU, MAU, WAU\nConversion Rate, NPS, CSAT, Gross Margin, NRR, Payback Period...`}
            value={metrics}
            onChange={(e) => setMetrics(e.target.value)}
          />
          <button
            onClick={generate}
            disabled={loading}
            className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all"
          >
            {loading ? "⏳ Building Glossary..." : "📚 Build Glossary"}
          </button>
          {error && <p className="mt-3 text-red-400 text-sm">⚠️ {error}</p>}
        </div>

        {result && (
          <div className="space-y-6">
            {result.overview && (
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-4 text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Total Metrics</p>
                  <p className="text-3xl font-bold text-indigo-400">{result.overview.totalMetrics}</p>
                </div>
                <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-4 text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Categories</p>
                  <p className="text-lg font-bold text-indigo-300">{result.overview.categories?.length}</p>
                </div>
                <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-4 text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Coverage Score</p>
                  <p className="text-3xl font-bold text-indigo-400">{result.overview.coverageScore}%</p>
                </div>
              </div>
            )}

            {result.metrics && (
              <div className="space-y-3">
                {result.metrics.map((m: any, i: number) => (
                  <div key={i} className="bg-gray-800/60 border border-gray-700 rounded-2xl p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-indigo-200">{m.term}</h3>
                        <span className="text-xs bg-indigo-900/40 text-indigo-300 px-2 py-0.5 rounded-full">{m.category}</span>
                      </div>
                      <div className="text-right text-xs text-gray-500">
                        <p>{m.unit}</p>
                        <p>{m.frequency}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 mb-2">{m.definition}</p>
                    {m.formula && (
                      <div className="bg-gray-950 rounded-lg p-2 mb-2">
                        <p className="text-xs text-gray-500 mb-1">Formula</p>
                        <code className="text-xs text-cyan-300 font-mono">{m.formula}</code>
                      </div>
                    )}
                    {m.benchmarks && (
                      <div className="flex gap-4 mt-2">
                        <div className="text-center">
                          <p className="text-xs text-green-400">Good</p>
                          <p className="text-sm font-bold text-green-300">{m.benchmarks.good}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-yellow-400">Industry Avg</p>
                          <p className="text-sm font-bold text-yellow-300">{m.benchmarks.industryAvg}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-red-400">Warning</p>
                          <p className="text-sm font-bold text-red-300">{m.benchmarks.warning}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
