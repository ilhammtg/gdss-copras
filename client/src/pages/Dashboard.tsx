import React, { useState } from "react";
import { CoprasResultView } from "../components/CoprasResult";
import { CoprasCharts } from "../components/CoprasCharts";

interface CriterionInput {
  name: string;
  weight: number;
  beneficial: boolean;
}

interface AlternativeInput {
  name: string;
  values: number[];
}

export default function Dashboard() {
  const [criteria, setCriteria] = useState<CriterionInput[]>([
    { name: "Expected Return", weight: 0.3, beneficial: true },
    { name: "Risk", weight: 0.25, beneficial: false },
    { name: "Liquidity", weight: 0.2, beneficial: true },
    { name: "Market Cap", weight: 0.25, beneficial: true },
  ]);

  const [alternatives, setAlternatives] = useState<AlternativeInput[]>([
    { name: "AAPL", values: [12.5, 5.3, 8.0, 2500000] },
    { name: "TSLA", values: [15.0, 8.1, 7.5, 900000] },
    { name: "BTC", values: [18.0, 12.0, 6.0, 600000] },
  ]);

  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // ==========================================================
  // === COPRAS CALCULATION (Backend call)
  // ==========================================================
  const fetchResult = async () => {
    setError(null);
    setSaveMessage(null);

    const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
    if (Math.abs(totalWeight - 1.0) > 0.001) {
      setError(`❌ Total weight harus = 1.0 (saat ini ${totalWeight.toFixed(3)})`);
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/copras/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ criteria, alternatives }),
      });

      const data = await res.json();
      console.log("DEBUG fetchResult:", res.status, data);

      if (!res.ok) {
        throw new Error(data.error || data.message || "Terjadi kesalahan di server COPRAS.");
      }

      setResult(data);
    } catch (err) {
      console.error("❌ Failed to fetch COPRAS result:", err);
      setError(err instanceof Error ? err.message : "Gagal menghitung COPRAS");
    }
  };

  // ==========================================================
  // === SAVE SESSION (Manual Save ke DB)
  // ==========================================================
  const saveSession = async () => {
    if (!result) {
      setSaveMessage("⚠️ Hitung COPRAS dulu sebelum simpan.");
      return;
    }

    setSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch("http://localhost:4000/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "68dc0e4babaf0ebc43e50488", // pastikan ini ada di DB
          criteria,
          alternatives,
          result,
        }),
      });

      const data = await res.json();
      console.log("DEBUG saveSession:", res.status, data);

      if (!res.ok) {
        throw new Error(data.error || data.message || "Gagal simpan session");
      }

      setSaveMessage("✅ Session berhasil disimpan");
    } catch (err) {
      console.error("❌ Failed to save session:", err);
      setSaveMessage("❌ " + (err instanceof Error ? err.message : "Unknown error"));
    } finally {
      setSaving(false);
    }
  };

  // ==========================================================
  // === RENDER
  // ==========================================================
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">📊 COPRAS Decision Dashboard</h1>

      {/* Error */}
      {error && (
        <div className="p-3 bg-red-100 text-red-800 rounded border border-red-300">
          {error}
        </div>
      )}

      {/* Criteria Table */}
      <section>
        <h2 className="text-xl font-semibold mb-2">🧭 Criteria</h2>
        <table className="table-auto w-full border border-gray-300 text-sm mb-2">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">Name</th>
              <th className="px-2 py-1 border">Weight</th>
              <th className="px-2 py-1 border">Type</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((c, i) => (
              <tr key={i}>
                <td className="px-2 py-1 border">
                  <input
                    value={c.name}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[i].name = e.target.value;
                      setCriteria(updated);
                    }}
                    className="w-full border px-1 py-0.5"
                  />
                </td>
                <td className="px-2 py-1 border">
                  <input
                    type="number"
                    step="0.01"
                    value={c.weight}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[i].weight = parseFloat(e.target.value);
                      setCriteria(updated);
                    }}
                    className="w-full border px-1 py-0.5"
                  />
                </td>
                <td className="px-2 py-1 border">
                  <select
                    value={c.beneficial ? "true" : "false"}
                    onChange={(e) => {
                      const updated = [...criteria];
                      updated[i].beneficial = e.target.value === "true";
                      setCriteria(updated);
                    }}
                    className="w-full border px-1 py-0.5"
                  >
                    <option value="true">↑ Beneficial</option>
                    <option value="false">↓ Cost</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Alternatives */}
      <section>
        <h2 className="text-xl font-semibold mb-2">🏷️ Alternatives</h2>
        <table className="table-auto w-full border border-gray-300 text-sm mb-2">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">Alternative</th>
              {criteria.map((c, i) => (
                <th key={i} className="px-2 py-1 border">{c.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {alternatives.map((a, ai) => (
              <tr key={ai}>
                <td className="px-2 py-1 border">
                  <input
                    value={a.name}
                    onChange={(e) => {
                      const updated = [...alternatives];
                      updated[ai].name = e.target.value;
                      setAlternatives(updated);
                    }}
                    className="w-full border px-1 py-0.5"
                  />
                </td>
                {a.values.map((v, ci) => (
                  <td key={ci} className="px-2 py-1 border">
                    <input
                      type="number"
                      step="0.01"
                      value={v}
                      onChange={(e) => {
                        const updated = [...alternatives];
                        updated[ai].values[ci] = parseFloat(e.target.value);
                        setAlternatives(updated);
                      }}
                      className="w-full border px-1 py-0.5"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Button Hitung */}
      <button
        onClick={fetchResult}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        🚀 Hitung COPRAS
      </button>

      {/* Hasil */}
      {result && (
        <section className="mt-6 space-y-6">
          <CoprasResultView result={result} />
          <CoprasCharts result={result} />

          {/* Save Session */}
          <div className="flex items-center gap-3">
            <button
              onClick={saveSession}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              💾 {saving ? "Menyimpan..." : "Save Session"}
            </button>
            {saveMessage && <span>{saveMessage}</span>}
          </div>
        </section>
      )}
    </div>
  );
}
