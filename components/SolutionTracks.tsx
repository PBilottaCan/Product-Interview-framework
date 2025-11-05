"use client";

import { useState, useEffect } from "react";
import { useFramework } from "./FrameworkContext";
import { Route, Users, BarChart3, Server, ArrowRight, Target, TrendingUp, Users2, Zap } from "lucide-react";

interface TrackData {
  id: string;
  name: string;
  subtitle: string;
  icon: any;
  description: string;
  examples: string;
  why: string;
  measures: string;
}

const tracks: TrackData[] = [
  {
    id: "track-ux",
    name: "Track A: User Experience",
    subtitle: "Make it easy & valuable",
    icon: Users,
    description: "Fix usability friction and value clarity",
    examples: "Improve onboarding flow, clarify ROI, simplify setup, add smart defaults",
    why: "Directly moves adoption, activation, or conversion metrics",
    measures: "Completion %, time-to-first-value, conversion rate"
  },
  {
    id: "track-ecosystem",
    name: "Track B: Ecosystem / Incentive",
    subtitle: "Align partner behavior",
    icon: Route,
    description: "Adjust developer, partner, or channel economics and visibility",
    examples: "Better ranking algorithms, new partner rewards, policy simplification",
    why: "Ensures long-term sustainability, not just one-off growth",
    measures: "Partner retention, quality score, ecosystem revenue share"
  },
  {
    id: "track-data",
    name: "Track C: Data & Observability",
    subtitle: "See & learn faster",
    icon: BarChart3,
    description: "Instrument metrics and feedback loops",
    examples: "Telemetry events, dashboards, A/B infra, automated health score",
    why: "Without measurement, we can't iterate confidently",
    measures: "Data coverage %, time-to-insight, experimentation velocity"
  },
  {
    id: "track-platform",
    name: "Track D: Platform / Infrastructure",
    subtitle: "Enable scaling",
    icon: Server,
    description: "Remove technical or policy blockers",
    examples: "New APIs, performance improvements, compliance automation",
    why: "Enables speed and reliability across the above tracks",
    measures: "Uptime, build cycle time, latency, issue rate"
  }
];

interface PhaseData {
  id: string;
  duration: string;
  focus: string;
  deliverables: string;
  outcome: string;
  quantify: string;
}

const phases: PhaseData[] = [
  {
    id: "phase-1",
    duration: "0-3 months",
    focus: "Foundations & Quick Wins",
    deliverables: "Instrument key funnels; simplify step 1 of flow",
    outcome: "Early signal, baseline metrics",
    quantify: "+X % engagement or +Y % conversion"
  },
  {
    id: "phase-2",
    duration: "3-6 months",
    focus: "Experience & Adoption",
    deliverables: "Redesign onboarding, targeted recommendations",
    outcome: "Activation ↑ 10–15 pts",
    quantify: "+Z points NPS or +N % retention"
  },
  {
    id: "phase-3",
    duration: "6-12 months",
    focus: "Scale & Ecosystem Alignment",
    deliverables: "Partner program revamp, new APIs",
    outcome: "Sustainable growth, flywheel health ↑",
    quantify: "Sustainable flywheel (e.g., merchant LTV ↑ 10 %)"
  }
];

export default function SolutionTracks() {
  const { answers, updateAnswer, selectedCategory } = useFramework();
  const categoryAnswers = answers[selectedCategory || ""] || {};

  const getTrackAnswer = (trackId: string) => {
    return categoryAnswers[trackId] || "";
  };

  const getPhaseAnswer = (phaseId: string) => {
    return categoryAnswers[phaseId] || "";
  };

  return (
    <div className="space-y-6">
      {/* North Star Alignment */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">North-Star Alignment</h3>
            <textarea
              value={categoryAnswers["north-star-alignment"] || ""}
              onChange={(e) => updateAnswer(selectedCategory || "", "north-star-alignment", e.target.value)}
              placeholder="Before listing solutions, I'd anchor back to our goal — improving [metric] for [user] by [timehorizon]..."
              className="w-full px-3 py-2 text-sm border border-blue-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Solution Tracks */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Solution Tracks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tracks.map((track) => {
            const Icon = track.icon;
            const trackAnswer = getTrackAnswer(track.id);
            
            return (
              <div key={track.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900">{track.name}</h4>
                    <p className="text-xs text-gray-600 italic">"{track.subtitle}"</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div>
                    <label className="text-gray-600 font-medium block mb-1">Description:</label>
                    <p className="text-gray-500 mb-2">{track.description}</p>
                  </div>
                  <div>
                    <label className="text-gray-600 font-medium block mb-1">Examples:</label>
                    <p className="text-gray-500 mb-2">{track.examples}</p>
                  </div>
                  <div>
                    <label className="text-gray-600 font-medium block mb-1">Why:</label>
                    <p className="text-gray-500 mb-2">{track.why}</p>
                  </div>
                  <div>
                    <label className="text-gray-600 font-medium block mb-1">Measures:</label>
                    <p className="text-gray-500 mb-2">{track.measures}</p>
                  </div>
                  <div>
                    <label className="text-gray-600 font-medium block mb-1">Your Solution Details:</label>
                    <textarea
                      value={trackAnswer}
                      onChange={(e) => updateAnswer(selectedCategory || "", track.id, e.target.value)}
                      placeholder={`Describe your specific ${track.name.toLowerCase()} approach...`}
                      className="w-full mt-1 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Prioritization Logic */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-yellow-900 mb-3">Prioritization Logic Within Tracks</h3>
        
        {/* Track Prioritization Matrix */}
        <div className="mb-4 bg-white rounded-lg border border-yellow-200 p-4">
          <h4 className="text-xs font-semibold text-gray-700 mb-3">Prioritize Tracks: Impact × Confidence × Effort</h4>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-300">
                  <th className="text-left p-2 font-semibold text-gray-900 border-r border-gray-300">Track</th>
                  <th className="text-center p-2 font-semibold text-gray-900 border-r border-gray-300">
                    Impact<br />
                    <span className="text-xs font-normal text-gray-500">(1=Low, 2=Med, 3=High)</span>
                  </th>
                  <th className="text-center p-2 font-semibold text-gray-900 border-r border-gray-300">
                    Confidence<br />
                    <span className="text-xs font-normal text-gray-500">(1=Low, 2=Med, 3=High)</span>
                  </th>
                  <th className="text-center p-2 font-semibold text-gray-900 border-r border-gray-300">
                    Effort<br />
                    <span className="text-xs font-normal text-gray-500">(1=Low, 2=Med, 3=High)</span>
                  </th>
                  <th className="text-center p-2 font-semibold text-gray-900">
                    Priority Score<br />
                    <span className="text-xs font-normal text-gray-500">(Impact + Confidence + Effort)</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {tracks.map((track, idx) => {
                  const Icon = track.icon;
                  const trackKey = `track-priority-${track.id}`;
                  const priorityData = categoryAnswers[trackKey];
                  let impact = 2, confidence = 2, effort = 2;
                  
                  if (priorityData) {
                    try {
                      const parsed = JSON.parse(priorityData);
                      impact = parsed.impact || 2;
                      confidence = parsed.confidence || 2;
                      effort = parsed.effort || 2;
                    } catch {
                      // If not JSON, try to parse as simple string
                    }
                  }
                  
                  const score = (impact + confidence + effort).toFixed(0);
                  
                  const updatePriority = (field: 'impact' | 'confidence' | 'effort', value: number) => {
                    const newData = { impact, confidence, effort, [field]: value };
                    updateAnswer(selectedCategory || "", trackKey, JSON.stringify(newData));
                  };
                  
                  const getScoreColor = (score: number) => {
                    if (score >= 8) return "bg-green-100 text-green-800 border-green-300";
                    if (score >= 6) return "bg-yellow-100 text-yellow-800 border-yellow-300";
                    return "bg-gray-100 text-gray-800 border-gray-300";
                  };
                  
                  return (
                    <tr key={track.id} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="p-2 border-r border-gray-300">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-blue-600" />
                          <span className="font-medium text-gray-900">{track.name.split(':')[0]}</span>
                        </div>
                      </td>
                      
                      {/* Impact */}
                      <td className="p-2 border-r border-gray-300">
                        <div className="flex items-center justify-center gap-1">
                          {[1, 2, 3].map((value) => (
                            <button
                              key={value}
                              onClick={() => updatePriority('impact', value)}
                              className={`w-7 h-7 rounded border-2 transition-colors ${
                                impact === value
                                  ? "bg-blue-600 border-blue-700 text-white font-semibold"
                                  : "bg-white border-gray-300 text-gray-600 hover:bg-blue-50 hover:border-blue-400"
                              }`}
                              title={value === 1 ? "Low" : value === 2 ? "Medium" : "High"}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                      </td>
                      
                      {/* Confidence */}
                      <td className="p-2 border-r border-gray-300">
                        <div className="flex items-center justify-center gap-1">
                          {[1, 2, 3].map((value) => (
                            <button
                              key={value}
                              onClick={() => updatePriority('confidence', value)}
                              className={`w-7 h-7 rounded border-2 transition-colors ${
                                confidence === value
                                  ? "bg-green-600 border-green-700 text-white font-semibold"
                                  : "bg-white border-gray-300 text-gray-600 hover:bg-green-50 hover:border-green-400"
                              }`}
                              title={value === 1 ? "Low" : value === 2 ? "Medium" : "High"}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                      </td>
                      
                      {/* Effort */}
                      <td className="p-2 border-r border-gray-300">
                        <div className="flex items-center justify-center gap-1">
                          {[1, 2, 3].map((value) => (
                            <button
                              key={value}
                              onClick={() => updatePriority('effort', value)}
                              className={`w-7 h-7 rounded border-2 transition-colors ${
                                effort === value
                                  ? "bg-red-600 border-red-700 text-white font-semibold"
                                  : "bg-white border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-400"
                              }`}
                              title={value === 1 ? "Low" : value === 2 ? "Medium" : "High"}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                      </td>
                      
                      {/* Priority Score */}
                      <td className="p-2">
                        <div className={`text-center px-2 py-1 rounded border-2 font-semibold ${getScoreColor(parseFloat(score))}`}>
                          {score} ({impact}+{confidence}+{effort})
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Priority Order Summary */}
          <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 rounded">
            <h4 className="text-xs font-semibold text-yellow-900 mb-2">Priority Order (Highest to Lowest):</h4>
            <ol className="text-xs text-yellow-800 space-y-1">
              {[...tracks].sort((a, b) => {
                const getScore = (track: typeof tracks[0]) => {
                  const trackKey = `track-priority-${track.id}`;
                  const priorityData = categoryAnswers[trackKey];
                  if (priorityData) {
                    try {
                      const parsed = JSON.parse(priorityData);
                      const impact = parsed.impact || 2;
                      const confidence = parsed.confidence || 2;
                      const effort = parsed.effort || 2;
                      return impact + confidence + effort;
                    } catch {
                      return 0;
                    }
                  }
                  return 0;
                };
                return getScore(b) - getScore(a);
              }).map((track, idx) => {
                const trackKey = `track-priority-${track.id}`;
                const priorityData = categoryAnswers[trackKey];
                let score = 0;
                if (priorityData) {
                  try {
                    const parsed = JSON.parse(priorityData);
                    const impact = parsed.impact || 2;
                    const confidence = parsed.confidence || 2;
                    const effort = parsed.effort || 2;
                    score = impact + confidence + effort;
                  } catch {}
                }
                return (
                  <li key={track.id} className="flex items-center gap-2">
                    <span className="font-semibold w-6">{idx + 1}.</span>
                    <span>{track.name.split(':')[0]}</span>
                    <span className="text-yellow-600">(Score: {score.toFixed(2)})</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        
        {/* Additional Notes */}
        <div>
          <label className="text-xs font-semibold text-yellow-900 block mb-2">Your Prioritization Rationale:</label>
          <textarea
            value={categoryAnswers["prioritization-logic"] || ""}
            onChange={(e) => updateAnswer(selectedCategory || "", "prioritization-logic", e.target.value)}
            placeholder="I'd rank opportunities by which track has the highest leverage on our north-star metric and the least effort to test. Typically: Quick UX wins that remove friction immediately, then data instrumentation to validate progress, and finally ecosystem/incentive and platform work that compounds over time."
            className="w-full px-3 py-2 text-sm border border-yellow-200 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none bg-white"
            rows={4}
          />
        </div>
      </div>

      {/* Roadmap Phases */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Roadmap Phases</h3>
        <div className="space-y-4">
          {phases.map((phase, index) => {
            const phaseAnswer = getPhaseAnswer(phase.id);
            return (
              <div key={phase.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-sm font-semibold text-purple-700">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Phase {index + 1}: {phase.duration}</h4>
                    <p className="text-xs text-gray-600">{phase.focus}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs mb-3">
                  <div>
                    <span className="text-gray-600 font-medium">Example Deliverables: </span>
                    <span className="text-gray-500">{phase.deliverables}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">Expected Outcome: </span>
                    <span className="text-gray-500">{phase.outcome}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 font-medium">Quantify: </span>
                    <span className="text-gray-500">{phase.quantify}</span>
                  </div>
                </div>
                
                <div>
                  <label className="text-gray-600 font-medium block mb-1 text-sm">Your Phase {index + 1} Details:</label>
                  <textarea
                    value={phaseAnswer}
                    onChange={(e) => updateAnswer(selectedCategory || "", phase.id, e.target.value)}
                    placeholder={`Describe your Phase ${index + 1} deliverables, outcomes, and quantified results...`}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Feedback Loop */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <ArrowRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-green-900 mb-2">Connect Back to Metrics and Feedback Loops</h3>
            <textarea
              value={categoryAnswers["metrics-feedback"] || ""}
              onChange={(e) => updateAnswer(selectedCategory || "", "metrics-feedback", e.target.value)}
              placeholder="All tracks feed into the same outcome — increasing [metric]. I'd measure progress continuously..."
              className="w-full px-3 py-2 text-sm border border-green-200 rounded focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

