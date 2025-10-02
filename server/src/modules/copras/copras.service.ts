export interface Criterion {
  name: string;
  weight: number; // bobot (0–1)
  beneficial: boolean; // true = lebih besar lebih baik, false = lebih kecil lebih baik
}

export interface Alternative {
  name: string;
  values: number[]; // nilai alternatif per kriteria
}

export interface CoprasResult {
  rankings: { name: string; utility: number; rank: number }[];
  details: any;
}

export function coprasCalculate(criteria: Criterion[], alternatives: Alternative[]): CoprasResult {
  const decisionMatrix = alternatives.map(a => a.values);

  // Normalisasi
  const normalized = decisionMatrix[0].map((_, j) => {
    const sum = decisionMatrix.reduce((acc, row) => acc + row[j], 0);
    return alternatives.map(a => a.values[j] / sum);
  });
  const normalizedMatrix = alternatives.map((_, i) =>
    criteria.map((_, j) => normalized[j][i])
  );

  // Weighted
  const weightedMatrix = normalizedMatrix.map(row =>
    row.map((val, j) => val * criteria[j].weight)
  );

  // S+ dan S-
  const sPlus = weightedMatrix.map(row =>
    row.reduce((acc, val, j) => acc + (criteria[j].beneficial ? val : 0), 0)
  );
  const sMinus = weightedMatrix.map(row =>
    row.reduce((acc, val, j) => acc + (!criteria[j].beneficial ? val : 0), 0)
  );

  // Q
  const sumSMinus = sMinus.reduce((acc, v) => acc + v, 0);
  const Q = sPlus.map((val, i) => val + (sumSMinus / sMinus[i]) * sMinus[i]);

  // U
  const Qmax = Math.max(...Q);
  const U = Q.map(val => (val / Qmax) * 100);

  const ranked = alternatives
    .map((alt, i) => ({ name: alt.name, utility: U[i] }))
    .sort((a, b) => b.utility - a.utility)
    .map((alt, i) => ({ ...alt, rank: i + 1 }));

  // 🔎 Format lebih rapi
  return {
    rankings: ranked,
    details: {
      criteria: criteria.map((c, j) => ({
        name: c.name,
        weight: c.weight,
        beneficial: c.beneficial
      })),
      normalizedMatrix: alternatives.map((alt, i) => ({
        alternative: alt.name,
        values: criteria.map((c, j) => ({
          criterion: c.name,
          value: normalizedMatrix[i][j]
        }))
      })),
      weightedMatrix: alternatives.map((alt, i) => ({
        alternative: alt.name,
        values: criteria.map((c, j) => ({
          criterion: c.name,
          value: weightedMatrix[i][j]
        }))
      })),
      sPlus: alternatives.map((alt, i) => ({ alternative: alt.name, value: sPlus[i] })),
      sMinus: alternatives.map((alt, i) => ({ alternative: alt.name, value: sMinus[i] })),
      Q: alternatives.map((alt, i) => ({ alternative: alt.name, value: Q[i] })),
      U: alternatives.map((alt, i) => ({ alternative: alt.name, value: U[i] }))
    }
  };
}
