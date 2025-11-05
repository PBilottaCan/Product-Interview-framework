"use client";

import { useState, useEffect } from "react";
import { useFramework } from "./FrameworkContext";

interface ThemeRating {
  impact: number;
  reach: number;
  complexity: number;
}

interface ThemeRatings {
  [themeId: string]: ThemeRating;
}

const themes = [
  { id: "theme-experience", name: "Experience Theme", description: "Friction, discoverability, UX" },
  { id: "theme-value-clarity", name: "Value Clarity Theme", description: "ROI visibility, benefit communication" },
  { id: "theme-ecosystem", name: "Ecosystem Health Theme", description: "Developer incentives, quality" },
  { id: "theme-data", name: "Data & Observability Theme", description: "Metrics, insights, feedback loops" },
  { id: "theme-platform", name: "Platform Constraints Theme", description: "Tech debt, API limits, compliance" }
];

const scaleLabels = {
  impact: ["Low", "Medium", "High"],
  reach: ["Small", "Medium", "Large"],
  complexity: ["Low", "Medium", "High"]
};

export default function PrioritizationMatrix() {
  const { answers, updateAnswer, selectedCategory } = useFramework();
  const [ratings, setRatings] = useState<ThemeRatings>({});
  
  const categoryAnswers = answers[selectedCategory || ""] || {};
  const savedRatings = categoryAnswers["matrix-ratings"];

  // Load saved ratings
  useEffect(() => {
    if (savedRatings) {
      try {
        setRatings(JSON.parse(savedRatings));
      } catch (e) {
        console.error("Error loading ratings:", e);
      }
    } else {
      // Initialize with example values
      const exampleRatings: ThemeRatings = {
        "theme-experience": { impact: 3, reach: 3, complexity: 2 },
        "theme-value-clarity": { impact: 3, reach: 2, complexity: 1 },
        "theme-ecosystem": { impact: 2, reach: 1, complexity: 3 },
        "theme-data": { impact: 2, reach: 3, complexity: 2 },
        "theme-platform": { impact: 1, reach: 2, complexity: 3 }
      };
      setRatings(exampleRatings);
      updateAnswer(selectedCategory || "", "matrix-ratings", JSON.stringify(exampleRatings));
    }
  }, [savedRatings, selectedCategory, updateAnswer]);

  const updateRating = (themeId: string, metric: "impact" | "reach" | "complexity", value: number) => {
    const newRatings = {
      ...ratings,
      [themeId]: {
        ...ratings[themeId],
        [metric]: value
      }
    };
    setRatings(newRatings);
    updateAnswer(selectedCategory || "", "matrix-ratings", JSON.stringify(newRatings));
  };

  const calculateScore = (rating: ThemeRating): number => {
    // Score = (Impact + Reach) / Complexity
    // Higher score = higher priority
    return (rating.impact + rating.reach) / rating.complexity;
  };

  const getPriorityColor = (score: number): string => {
    if (score >= 2.5) return "bg-green-100 text-green-800 border-green-300";
    if (score >= 1.5) return "bg-yellow-100 text-yellow-800 border-yellow-300";
    return "bg-gray-100 text-gray-800 border-gray-300";
  };

  const sortedThemes = [...themes].sort((a, b) => {
    const scoreA = calculateScore(ratings[a.id] || { impact: 0, reach: 0, complexity: 1 });
    const scoreB = calculateScore(ratings[b.id] || { impact: 0, reach: 0, complexity: 1 });
    return scoreB - scoreA;
  });

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Prioritization Matrix</h3>
        <p className="text-sm text-gray-600 mb-4">
          Rate each theme on Impact, Reach, and Complexity (1-3 scale). Priority score = (Impact + Reach) / Complexity
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b-2 border-gray-300">
              <th className="text-left p-3 text-sm font-semibold text-gray-900 border-r border-gray-300">
                Theme
              </th>
              <th className="text-center p-3 text-sm font-semibold text-gray-900 border-r border-gray-300">
                Impact<br />
                <span className="text-xs font-normal text-gray-500">(1=Low, 2=Med, 3=High)</span>
              </th>
              <th className="text-center p-3 text-sm font-semibold text-gray-900 border-r border-gray-300">
                Reach<br />
                <span className="text-xs font-normal text-gray-500">(1=Small, 2=Med, 3=Large)</span>
              </th>
              <th className="text-center p-3 text-sm font-semibold text-gray-900 border-r border-gray-300">
                Complexity<br />
                <span className="text-xs font-normal text-gray-500">(1=Low, 2=Med, 3=High)</span>
              </th>
              <th className="text-center p-3 text-sm font-semibold text-gray-900">
                Priority Score<br />
                <span className="text-xs font-normal text-gray-500">(Higher = Better)</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedThemes.map((theme, idx) => {
              const rating = ratings[theme.id] || { impact: 1, reach: 1, complexity: 1 };
              const score = calculateScore(rating);
              
              return (
                <tr key={theme.id} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="p-3 border-r border-gray-300">
                    <div className="font-medium text-sm text-gray-900">{theme.name}</div>
                    <div className="text-xs text-gray-500">{theme.description}</div>
                  </td>
                  
                  {/* Impact */}
                  <td className="p-3 border-r border-gray-300">
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3].map((value) => (
                        <button
                          key={value}
                          onClick={() => updateRating(theme.id, "impact", value)}
                          className={`w-8 h-8 rounded border-2 transition-colors ${
                            rating.impact === value
                              ? "bg-blue-600 border-blue-700 text-white font-semibold"
                              : "bg-white border-gray-300 text-gray-600 hover:bg-blue-50 hover:border-blue-400"
                          }`}
                          title={scaleLabels.impact[value - 1]}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </td>
                  
                  {/* Reach */}
                  <td className="p-3 border-r border-gray-300">
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3].map((value) => (
                        <button
                          key={value}
                          onClick={() => updateRating(theme.id, "reach", value)}
                          className={`w-8 h-8 rounded border-2 transition-colors ${
                            rating.reach === value
                              ? "bg-blue-600 border-blue-700 text-white font-semibold"
                              : "bg-white border-gray-300 text-gray-600 hover:bg-blue-50 hover:border-blue-400"
                          }`}
                          title={scaleLabels.reach[value - 1]}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </td>
                  
                  {/* Complexity */}
                  <td className="p-3 border-r border-gray-300">
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3].map((value) => (
                        <button
                          key={value}
                          onClick={() => updateRating(theme.id, "complexity", value)}
                          className={`w-8 h-8 rounded border-2 transition-colors ${
                            rating.complexity === value
                              ? "bg-red-600 border-red-700 text-white font-semibold"
                              : "bg-white border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-400"
                          }`}
                          title={scaleLabels.complexity[value - 1]}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </td>
                  
                  {/* Priority Score */}
                  <td className="p-3">
                    <div className={`text-center px-3 py-2 rounded border-2 font-semibold ${getPriorityColor(score)}`}>
                      {score.toFixed(2)}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Priority Order (Top to Bottom)</h4>
        <ol className="text-sm text-blue-800 space-y-1">
          {sortedThemes.map((theme, idx) => {
            const rating = ratings[theme.id] || { impact: 1, reach: 1, complexity: 1 };
            const score = calculateScore(rating);
            return (
              <li key={theme.id} className="flex items-center gap-2">
                <span className="font-semibold w-6">{idx + 1}.</span>
                <span>{theme.name}</span>
                <span className="text-xs text-blue-600">(Score: {score.toFixed(2)})</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

