import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

interface Ranking {
  name: string;
  utility: number;
  rank: number;
}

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

interface CoprasDetails {
  criteria: Criterion[];
  weightedMatrix: MatrixRow[];
}

interface CoprasResult {
  rankings: Ranking[];
  details: CoprasDetails;
}

export const CoprasCharts: React.FC<{ result: CoprasResult }> = ({ result }) => {
  const { rankings, details } = result;

  // Data untuk bar chart (ranking)
  const rankingData = rankings.map(r => ({
    name: r.name,
    Utility: parseFloat(r.utility.toFixed(2)),
  }));

  // Data untuk radar chart (ambil dari weightedMatrix)
  const radarData = details.criteria.map((c, ci) => {
    const row: any = { criterion: c.name };
    details.weightedMatrix.forEach((alt) => {
      row[alt.alternative] = alt.values[ci].value;
    });
    return row;
  });

  return (
    <div className="grid md:grid-cols-2 gap-8 mt-8">
      {/* Bar Chart Ranking */}
      <div className="w-full h-80 border rounded-xl p-4 bg-white shadow">
        <h3 className="font-semibold mb-2">🏆 Ranking (Utility %)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rankingData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Utility" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart Comparison */}
      <div className="w-full h-80 border rounded-xl p-4 bg-white shadow">
        <h3 className="font-semibold mb-2">📊 Criteria Comparison</h3>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart outerRadius="70%" data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="criterion" />
            <PolarRadiusAxis />
            {details.weightedMatrix.map((alt, idx) => (
              <Radar
                key={alt.alternative}
                name={alt.alternative}
                dataKey={alt.alternative}
                stroke={["#3b82f6", "#ef4444", "#10b981", "#f59e0b"][idx % 4]}
                fill={["#3b82f6", "#ef4444", "#10b981", "#f59e0b"][idx % 4]}
                fillOpacity={0.4}
              />
            ))}
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
