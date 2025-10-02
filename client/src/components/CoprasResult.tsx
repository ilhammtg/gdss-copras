import React from "react";

/** ==== Types sesuai respons backend (versi "rapi" yang kita buat) ==== */
interface Criterion {
  name: string;
  weight: number;
  beneficial: boolean;
}

interface MatrixCell {
  criterion: string;
  value: number;
}

interface MatrixRow {
  alternative: string;
  values: MatrixCell[];
}

interface ScalarRow {
  alternative: string;
  value: number;
}

interface Ranking {
  name: string;
  utility: number;
  rank: number;
}

interface CoprasDetails {
  criteria: Criterion[];
  normalizedMatrix: MatrixRow[];
  weightedMatrix: MatrixRow[];
  sPlus: ScalarRow[];
  sMinus: ScalarRow[];
  Q: ScalarRow[];
  U: ScalarRow[];
}

interface CoprasResult {
  rankings: Ranking[];
  details: CoprasDetails;
}

/** ==== Helpers ==== */
const fmt = (n: number, d = 4) => (Number.isFinite(n) ? n.toFixed(d) : "-");
const yesNo = (b: boolean) => (b ? "↑ Benefit" : "↓ Cost");

/** Tabel sederhana */
function SimpleTable({
  headers,
  rows,
}: {
  headers: React.ReactNode[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2 border-b text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="odd:bg-white even:bg-gray-50">
              {r.map((c, ci) => (
                <td key={ci} className="px-4 py-2 border-b">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** ==== Komponen utama ==== */
export const CoprasResultView: React.FC<{ result: CoprasResult }> = ({ result }) => {
  const { rankings, details } = result;

  return (
    <div className="space-y-10">
      {/* CRITERIA */}
      <section>
        <h2 className="text-xl font-bold mb-3">🧭 Criteria</h2>
        <SimpleTable
          headers={["#", "Criterion", "Weight", "Type"]}
          rows={details.criteria.map((c, i) => [
            i + 1,
            c.name,
            fmt(c.weight, 4),
            <span
              key={c.name}
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                c.beneficial ? "bg-green-100 text-green-700" : "bg-rose-100 text-rose-700"
              }`}
              title={c.beneficial ? "Beneficial (lebih besar lebih baik)" : "Cost (lebih kecil lebih baik)"}
            >
              {yesNo(c.beneficial)}
            </span>,
          ])}
        />
      </section>

      {/* RANKING */}
      <section>
        <h2 className="text-xl font-bold mb-3">🏆 Final Ranking</h2>
        <SimpleTable
          headers={["Rank", "Alternative", "Utility (%)"]}
          rows={rankings.map((r) => [r.rank, r.name, fmt(r.utility, 2)])}
        />
      </section>

      {/* NORMALIZED MATRIX */}
      <section>
        <h2 className="text-xl font-bold mb-3">📊 Normalized Matrix</h2>
        <SimpleTable
          headers={["Alternative", ...details.criteria.map((c) => c.name)]}
          rows={details.normalizedMatrix.map((row) => [
            row.alternative,
            ...row.values.map((v) => fmt(v.value, 6)),
          ])}
        />
      </section>

      {/* WEIGHTED MATRIX */}
      <section>
        <h2 className="text-xl font-bold mb-3">⚖️ Weighted Matrix</h2>
        <SimpleTable
          headers={[
            "Alternative",
            ...details.criteria.map((c) => `${c.name} (w=${fmt(c.weight, 3)})`),
          ]}
          rows={details.weightedMatrix.map((row) => [
            row.alternative,
            ...row.values.map((v) => fmt(v.value, 6)),
          ])}
        />
      </section>

      {/* S+, S-, Q, U */}
      <section>
        <h2 className="text-xl font-bold mb-3">🧮 Aggregates (S⁺, S⁻, Q, U)</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">S⁺ (Sum of Beneficial)</h3>
            <SimpleTable
              headers={["Alternative", "S⁺"]}
              rows={details.sPlus.map((r) => [r.alternative, fmt(r.value, 6)])}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">S⁻ (Sum of Cost)</h3>
            <SimpleTable
              headers={["Alternative", "S⁻"]}
              rows={details.sMinus.map((r) => [r.alternative, fmt(r.value, 6)])}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">Q (Relative Significance)</h3>
            <SimpleTable
              headers={["Alternative", "Q"]}
              rows={details.Q.map((r) => [r.alternative, fmt(r.value, 6)])}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">U (Utility %)</h3>
            <SimpleTable
              headers={["Alternative", "U (%)"]}
              rows={details.U.map((r) => [r.alternative, fmt(r.value, 2)])}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
