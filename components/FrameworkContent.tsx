"use client";

import { Save, Plus, Sparkles, Search, Users, Target, TrendingDown, Layers, Route, TestTube, AlertTriangle, Copy, Check } from "lucide-react";
import { useFramework, categories } from "./FrameworkContext";
import { useEffect, useRef, useState } from "react";
import PrioritizationMatrix from "./PrioritizationMatrix";
import SolutionTracks from "./SolutionTracks";
import ProductAdminPanel from "./ProductAdminPanel";
import UploadAnalytics from "./UploadAnalytics";

const vanityMetrics = [
  "Total Users / Sign-ups",
  "Page Views",
  "Downloads",
  "App Installs",
  "Total Revenue",
  "Registered Accounts",
  "Social Media Followers",
  "Email Subscribers",
  "Monthly Active Users (MAU)",
  "Daily Active Users (DAU)"
];

const deeperInsightMetrics = [
  "Activation Rate (% users who reach first value)",
  "Retention Rate (D2 / D7 / D30)",
  "Time to First Value",
  "Conversion Rate (sign-up → activation)",
  "Revenue per User / per Cohort",
  "Customer Lifetime Value (LTV)",
  "Churn Rate",
  "Net Promoter Score (NPS)",
  "Feature Adoption Rate",
  "Engagement Depth (sessions per user)",
  "Task Completion Rate",
  "Support Ticket Volume",
  "Time to Resolution",
  "User Satisfaction Score",
  "GMV per Merchant / per Cohort",
  "Checkout Conversion Rate",
  "Cart Abandonment Rate",
  "Repeat Purchase Rate",
  "Average Order Value",
  "Active Apps per User",
  "Integration Usage Rate",
  "API Call Success Rate"
];

const businessOutcomeMetrics = [
  "Revenue Growth Rate",
  "Profit Margin",
  "Market Share",
  "Customer Acquisition Cost (CAC)",
  "CAC Payback Period",
  "LTV:CAC Ratio",
  "Monthly Recurring Revenue (MRR)",
  "Annual Recurring Revenue (ARR)",
  "Revenue per Employee",
  "Gross Merchandise Value (GMV)",
  "Take Rate / Commission Rate",
  "Marketplace Transaction Volume",
  "Average Revenue Per User (ARPU)",
  "Revenue Retention Rate",
  "Expansion Revenue",
  "Contraction Revenue",
  "Net Revenue Retention",
  "Gross Revenue Retention",
  "Cost of Goods Sold (COGS)",
  "Operating Margin",
  "EBITDA",
  "Free Cash Flow",
  "Market Penetration Rate",
  "Customer Segment Growth",
  "Product-Market Fit Score",
  "Time to Profitability"
];

interface BaselineMetric {
  name: string;
  definition: string;
  whyItMatters: string;
}

const baselineMetrics = {
  activation: [
    {
      name: "D1 / D2 / D7 Retention Rate",
      definition: "% of new users active again on days 1, 2, 7",
      whyItMatters: "Early signal of product stickiness"
    },
    {
      name: "Activation Rate",
      definition: "% of sign-ups who complete a key action (e.g., add first product)",
      whyItMatters: "Measures 'time-to-first-value' progress"
    },
    {
      name: "TTFV (Time-to-First-Value)",
      definition: "Median time (hours / days) from sign-up → first value event",
      whyItMatters: "Shorter TTFV = faster adoption"
    },
    {
      name: "Onboarding Completion Rate",
      definition: "% completing required setup steps",
      whyItMatters: "Indicates friction in setup"
    },
    {
      name: "Setup Error Rate",
      definition: "% of merchants hitting an error / support ticket in onboarding",
      whyItMatters: "Diagnoses technical or UX blockers"
    },
    {
      name: "First Sale Rate",
      definition: "% of new merchants with ≥ 1 transaction within X days",
      whyItMatters: "Direct proxy for activation success"
    }
  ],
  conversion: [
    {
      name: "CVR (Conversion Rate)",
      definition: "Conversions ÷ Sessions / Starts",
      whyItMatters: "Core efficiency metric"
    },
    {
      name: "Drop-off Rate by Step",
      definition: "% of users who abandon between funnel stages",
      whyItMatters: "Pinpoints friction location"
    },
    {
      name: "AOV (Average Order Value)",
      definition: "GMV ÷ Orders",
      whyItMatters: "Revenue per conversion health"
    },
    {
      name: "Checkout Completion Time",
      definition: "Avg. seconds from cart → confirmation",
      whyItMatters: "Experience smoothness"
    },
    {
      name: "Cart Abandon Rate",
      definition: "1 – (Completed Orders / Carts Created)",
      whyItMatters: "Indicates buyer hesitation"
    }
  ],
  retention: [
    {
      name: "Monthly Active Merchants (MAM)",
      definition: "Distinct active stores per month",
      whyItMatters: "Platform stickiness"
    },
    {
      name: "Retention Cohorts",
      definition: "% of cohort active after N days/weeks",
      whyItMatters: "Long-term value tracking"
    },
    {
      name: "Churn Rate",
      definition: "% of merchants inactive / churned in period",
      whyItMatters: "Health of base"
    },
    {
      name: "Feature Adoption Rate",
      definition: "% of active users using new feature",
      whyItMatters: "Validates value of releases"
    },
    {
      name: "Session Frequency",
      definition: "Avg. sessions / merchant / week",
      whyItMatters: "Engagement depth"
    }
  ],
  ecosystem: [
    {
      name: "App Install CVR",
      definition: "Installs / Visits to listing",
      whyItMatters: "Discovery effectiveness"
    },
    {
      name: "App Retention 90d",
      definition: "% of installed apps still active after 90 days",
      whyItMatters: "App quality & ROI clarity"
    },
    {
      name: "Developer Churn Rate",
      definition: "% of devs not updating / removing apps",
      whyItMatters: "Partner sustainability"
    },
    {
      name: "Avg. App Rating",
      definition: "Mean stars / review count",
      whyItMatters: "Quality signal"
    },
    {
      name: "App GMV Contribution",
      definition: "GMV through app-enabled stores / total GMV",
      whyItMatters: "Business impact"
    }
  ],
  monetization: [
    {
      name: "GMV (Gross Merchandise Value)",
      definition: "Total merchant sales volume",
      whyItMatters: "Top-line growth indicator"
    },
    {
      name: "Take Rate / Revenue per Merchant",
      definition: "Shopify Revenue ÷ Active Merchants",
      whyItMatters: "Monetization efficiency"
    },
    {
      name: "Attach Rate",
      definition: "% of merchants using paid add-ons",
      whyItMatters: "Cross-sell success"
    },
    {
      name: "LTV / CAC Ratio",
      definition: "Lifetime value ÷ Customer acquisition cost",
      whyItMatters: "Sustainable growth check"
    }
  ],
  guardrails: [
    {
      name: "Merchant NPS / CSAT",
      definition: "Net Promoter Score / Customer Satisfaction",
      whyItMatters: "Perceived value & trust"
    },
    {
      name: "Support Ticket Rate",
      definition: "Tickets ÷ Active Users",
      whyItMatters: "Hidden friction"
    },
    {
      name: "Refund / Chargeback Rate",
      definition: "Refunds ÷ Orders",
      whyItMatters: "Buyer trust health"
    },
    {
      name: "Platform Uptime / Error Rate",
      definition: "% of successful requests",
      whyItMatters: "Reliability baseline"
    },
    {
      name: "Policy Violation Rate",
      definition: "Non-compliant apps / stores",
      whyItMatters: "Governance health"
    }
  ]
};

export default function FrameworkContent() {
  const { 
    selectedCategory, 
    answers, 
    updateAnswer, 
    saveAnswers, 
    getCategory,
    generatedQuestions,
    generateQuestionsForCategory
  } = useFramework();

  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedQuestionId, setCopiedQuestionId] = useState<string | null>(null);
  const useCaseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Watch for use case changes in section 1 and generate questions
  useEffect(() => {
    const problemAnswers = answers["problem"] || {};
    const useCase = problemAnswers["use-case"] || "";

    if (useCase && useCase.trim().length > 20) {
      // Clear existing timeout
      if (useCaseTimeoutRef.current) {
        clearTimeout(useCaseTimeoutRef.current);
      }

      // Debounce: wait 2 seconds after user stops typing
      useCaseTimeoutRef.current = setTimeout(async () => {
        setIsGenerating(true);
        
        // Generate questions for all categories except problem and dashboard
        const categoriesToGenerate = categories.filter(cat => cat.id !== "problem" && cat.id !== "dashboard");
        
        await Promise.all(
          categoriesToGenerate.map(cat => 
            generateQuestionsForCategory(cat.id, useCase)
          )
        );

        setIsGenerating(false);
      }, 2000);
    }

    return () => {
      if (useCaseTimeoutRef.current) {
        clearTimeout(useCaseTimeoutRef.current);
      }
    };
  }, [answers["problem"]?.["use-case"], generateQuestionsForCategory]);

  if (!selectedCategory) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Welcome to Interview Framework</h2>
          <p className="text-gray-600 mb-6">Select a category from the left sidebar to get started</p>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  const category = getCategory(selectedCategory);
  if (!category) return null;

  const categoryAnswers = answers[selectedCategory] || {};
  const isMetricsCategory = selectedCategory === "metrics";
  const isPrioritizeCategory = selectedCategory === "prioritize";
  const isDashboardCategory = selectedCategory === "dashboard";
  const isSolutionCategory = selectedCategory === "solution";
  const isValidationCategory = selectedCategory === "validation";
  const isProductAdminCategory = selectedCategory === "feedback";
  const isAnalyticsCategory = selectedCategory === "analytics";

  const frameworkSteps = [
    { icon: Search, text: "I'd start by clarifying the problem — who it affects, where it shows up, and the timeframe." },
    { icon: Users, text: "Then I'd define the users and their jobs to be done." },
    { icon: Target, text: "I'd set a clear north-star metric, inputs, and guardrails." },
    { icon: TrendingDown, text: "Next, I'd diagnose where the biggest drop-offs are in the journey." },
    { icon: Layers, text: "I'd group issues into problem themes, then prioritize them based on impact, confidence, and effort." },
    { icon: Route, text: "From there, I'd design solution tracks — user experience, ecosystem incentives, and data infrastructure — and sequence them in a short-term and long-term roadmap." },
    { icon: TestTube, text: "I'd validate through experiments with clear success thresholds." },
    { icon: AlertTriangle, text: "And finally, I'd call out risks, trade-offs, and how I'd communicate progress and align teams around the merchant outcome." }
  ];

  const insertMetric = (questionId: string, metric: string) => {
    const currentAnswer = categoryAnswers[questionId] || "";
    const newAnswer = currentAnswer.trim()
      ? `${currentAnswer.trim()}\n• ${metric}`
      : `• ${metric}`;
    updateAnswer(selectedCategory, questionId, newAnswer);
  };

  const insertBaselineMetric = (metric: BaselineMetric, type: 'baseline' | 'leading' | 'lagging') => {
    const questionId = type === 'baseline' ? 'baseline' : 'leading-lagging';
    const currentAnswer = categoryAnswers[questionId] || "";
    const metricText = type === 'baseline' 
      ? `${metric.name}: ${metric.definition} (Why: ${metric.whyItMatters})`
      : `${type === 'leading' ? '[Leading]' : '[Lagging]'} ${metric.name}: ${metric.definition} (Why: ${metric.whyItMatters})`;
    const newAnswer = currentAnswer.trim()
      ? `${currentAnswer.trim()}\n• ${metricText}`
      : `• ${metricText}`;
    
    // Update the answer
    updateAnswer(selectedCategory, questionId, newAnswer);
    
    // Scroll to and highlight the target textarea
    setTimeout(() => {
      const textareaId = `textarea-${questionId}`;
      const textarea = document.getElementById(textareaId);
      if (textarea) {
        textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
        textarea.focus();
        // Add a brief highlight effect
        textarea.classList.add('ring-4', 'ring-blue-400');
        setTimeout(() => {
          textarea.classList.remove('ring-4', 'ring-blue-400');
        }, 1000);
      }
    }, 100);
  };

  const copyQuestion = async (questionText: string, questionId: string) => {
    try {
      await navigator.clipboard.writeText(questionText);
      setCopiedQuestionId(questionId);
      setTimeout(() => {
        setCopiedQuestionId(null);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 w-full">
      {/* Main Content */}
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 w-full ${isMetricsCategory || isValidationCategory ? 'lg:flex-1' : ''}`}>
        {/* Header */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 break-words">{category.title}</h2>
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-gray-800 break-words">Goal: {category.goal}</p>
            <p className="text-xs sm:text-sm text-gray-600 italic break-words">"{category.howToTalk}"</p>
          </div>
        </div>

        {/* Generated Questions Banner */}
        {selectedCategory !== "problem" && selectedCategory !== "dashboard" && generatedQuestions[selectedCategory] && generatedQuestions[selectedCategory].length > 0 && (
          <div className="mx-4 sm:mx-6 mt-4 p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-blue-900 mb-2">
                  Suggested Questions Based on Your Use Case
                </h4>
                <div className="space-y-2">
                  {generatedQuestions[selectedCategory].map((question, idx) => (
                    <div key={idx} className="text-sm text-blue-800 bg-white px-3 py-2 rounded border border-blue-100">
                      {question}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generating Indicator */}
        {isGenerating && selectedCategory === "problem" && (
          <div className="mx-4 sm:mx-6 mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-600 animate-pulse" />
            <span className="text-sm text-yellow-800">Generating questions for all sections...</span>
          </div>
        )}

        {/* Prioritization Matrix - Only for section 5 */}
        {isPrioritizeCategory && (
          <div className="px-4 sm:px-6 pt-4 sm:pt-6">
            <PrioritizationMatrix />
          </div>
        )}

        {/* Solution Tracks - Only for section 6 */}
        {isSolutionCategory && (
          <div className="px-4 sm:px-6 pt-4 sm:pt-6">
            <SolutionTracks />
          </div>
        )}

        {/* Product Admin Panel - Only for section 9 */}
        {isProductAdminCategory && (
          <div className="px-4 sm:px-6 pt-4 sm:pt-6">
            <ProductAdminPanel />
          </div>
        )}

        {/* Upload Analytics - Only for section 10 */}
        {isAnalyticsCategory && (
          <div className="px-4 sm:px-6 pt-4 sm:pt-6">
            <UploadAnalytics />
          </div>
        )}

        {/* Framework Overview - Special display for dashboard */}
        {isDashboardCategory && category.questions.find(q => q.id === "overview") && (
          <div className="px-4 sm:px-6 pt-4 pb-2">
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Framework Overview
              </label>
              <div className="grid grid-cols-1 gap-2">
                {frameworkSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-2.5 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="text-xs font-semibold text-gray-700 flex-shrink-0">
                          {index + 1}️⃣
                        </span>
                        <p className="text-xs text-gray-700 leading-snug flex-1">{step.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {category.questions.map((question) => {
            const answer = categoryAnswers[question.id] || "";
            const isUseCase = question.id === "use-case";
            const isOverview = question.id === "overview" && isDashboardCategory;
            
            // Skip questions that are handled by special components
            if (isOverview) return null;
            if (isSolutionCategory && [
              "north-star-alignment",
              "track-ux",
              "track-ecosystem",
              "track-data",
              "track-platform",
              "prioritization-logic",
              "phase-1",
              "phase-2",
              "phase-3",
              "metrics-feedback"
            ].includes(question.id)) return null;
            if (isProductAdminCategory && question.id === "product-notes") return null;
            if (isAnalyticsCategory && question.id === "analytics-notes") return null;
            
            return (
              <div key={question.id} className="space-y-2">
                <div className="flex items-center gap-2 group">
                  <label className="block text-sm font-semibold text-gray-900 flex-1">
                    {question.question}
                  </label>
                  <button
                    onClick={() => copyQuestion(question.question, question.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700"
                    title="Copy question"
                  >
                    {copiedQuestionId === question.id ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {isUseCase ? (
                  <textarea
                    id={`textarea-${question.id}`}
                    value={answer}
                    onChange={(e) => updateAnswer(selectedCategory, question.id, e.target.value)}
                    placeholder={question.placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm transition-all"
                    rows={4}
                  />
                ) : (
                  <textarea
                    id={`textarea-${question.id}`}
                    value={answer}
                    onChange={(e) => updateAnswer(selectedCategory, question.id, e.target.value)}
                    placeholder={question.placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm transition-all"
                    rows={question.id === "summary" || question.id === "prioritization" || question.id === "communication" ? 6 : 4}
                  />
                )}
                {answer && (
                  <div className="text-xs text-gray-500 mt-1">
                    {answer.length} characters
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer with Save Button */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-gray-600">
            Answers are automatically saved to your browser
          </div>
          <button
            onClick={saveAnswers}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-xs sm:text-sm"
          >
            <Save className="w-4 h-4" />
            Save All
          </button>
        </div>
      </div>

      {/* Metrics Panel - Only show for metrics category */}
      {isMetricsCategory && (
        <div className="w-full lg:w-80 bg-white rounded-lg shadow-sm border border-gray-200 h-fit lg:sticky lg:top-4">
          <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
            <h3 className="text-sm font-semibold text-gray-900">Success Metrics Reference</h3>
            <p className="text-xs text-gray-500 mt-1">Click to add to your answers</p>
          </div>

          <div className="p-4 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            {/* Vanity Metrics */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>⚠️</span>
                <span>Vanity Metrics</span>
              </h4>
              <p className="text-xs text-gray-500 mb-3 italic">
                Surface-level metrics that may not reflect true value
              </p>
              <div className="space-y-2">
                {vanityMetrics.map((metric, index) => (
                  <div key={index} className="flex gap-2">
                    <button
                      onClick={() => insertMetric("north-star", metric)}
                      className="flex-1 text-left px-3 py-2 text-xs text-gray-700 bg-gray-50 border border-gray-200 rounded hover:bg-gray-100 hover:border-blue-300 transition-colors flex items-center gap-2"
                      title="Add to North-star metric"
                    >
                      <Plus className="w-3 h-3 text-blue-600 flex-shrink-0" />
                      <span className="flex-1 truncate">{metric}</span>
                    </button>
                    <button
                      onClick={() => insertMetric("lead-metrics", metric)}
                      className="px-2 py-2 text-xs text-gray-600 bg-gray-100 border border-gray-200 rounded hover:bg-gray-200 transition-colors"
                      title="Add to Lead metrics"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Deeper Insight Metrics */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>✅</span>
                <span>Deeper Insight Metrics</span>
              </h4>
              <p className="text-xs text-gray-500 mb-3 italic">
                Metrics that provide actionable insights and reflect real value
              </p>
              <div className="space-y-2">
                {deeperInsightMetrics.map((metric, index) => (
                  <div key={index} className="flex gap-2">
                    <button
                      onClick={() => insertMetric("north-star", metric)}
                      className="flex-1 text-left px-3 py-2 text-xs text-gray-700 bg-green-50 border border-green-200 rounded hover:bg-green-100 hover:border-green-400 transition-colors flex items-center gap-2"
                      title="Add to North-star metric"
                    >
                      <Plus className="w-3 h-3 text-green-600 flex-shrink-0" />
                      <span className="flex-1 truncate">{metric}</span>
                    </button>
                    <button
                      onClick={() => insertMetric("lead-metrics", metric)}
                      className="px-2 py-2 text-xs text-gray-600 bg-green-100 border border-green-200 rounded hover:bg-green-200 transition-colors"
                      title="Add to Lead metrics"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Outcome Metrics */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>💼</span>
                <span>Business Outcome Metrics</span>
              </h4>
              <p className="text-xs text-gray-500 mb-3 italic">
                Metrics that directly measure business performance and financial outcomes
              </p>
              <div className="space-y-2">
                {businessOutcomeMetrics.map((metric, index) => (
                  <div key={index} className="flex gap-2">
                    <button
                      onClick={() => insertMetric("north-star", metric)}
                      className="flex-1 text-left px-3 py-2 text-xs text-gray-700 bg-purple-50 border border-purple-200 rounded hover:bg-purple-100 hover:border-purple-400 transition-colors flex items-center gap-2"
                      title="Add to North-star metric"
                    >
                      <Plus className="w-3 h-3 text-purple-600 flex-shrink-0" />
                      <span className="flex-1 truncate">{metric}</span>
                    </button>
                    <button
                      onClick={() => insertMetric("lead-metrics", metric)}
                      className="px-2 py-2 text-xs text-gray-600 bg-purple-100 border border-purple-200 rounded hover:bg-purple-200 transition-colors"
                      title="Add to Lead metrics"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Baseline Metrics Panel - Only show for validation category */}
      {isValidationCategory && (
        <div className="w-full lg:w-96 bg-white rounded-lg shadow-sm border border-gray-200 h-fit lg:sticky lg:top-4 max-h-[calc(100vh-100px)] overflow-y-auto">
          <div className="px-4 py-3 border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
            <h3 className="text-sm font-semibold text-gray-900">Baseline Metrics Reference</h3>
            <p className="text-xs text-gray-500 mt-1">Click buttons to add to Baseline, Leading, or Lagging indicators</p>
            <div className="mt-2 flex gap-2 text-xs">
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded border border-blue-200">Baseline</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded border border-green-200">Leading</span>
              <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded border border-purple-200">Lagging</span>
            </div>
          </div>

          <div className="p-4 space-y-6">
            {/* Activation & Onboarding */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>🧭</span>
                <span>1. Activation & Onboarding</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.activation.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-blue-50 border border-blue-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversion Funnels */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>💳</span>
                <span>2. Conversion Funnels</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.conversion.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-green-50 border border-green-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Retention & Engagement */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>🛍️</span>
                <span>3. Retention & Engagement</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.retention.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-purple-50 border border-purple-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ecosystem & Partner Health */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>🌎</span>
                <span>4. Ecosystem & Partner Health</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.ecosystem.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-orange-50 border border-orange-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monetization & Revenue */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>💰</span>
                <span>5. Monetization & Revenue</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.monetization.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-yellow-50 border border-yellow-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Trust Guardrails */}
            <div>
              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>🤝</span>
                <span>6. Experience & Trust Guardrails</span>
              </h4>
              <div className="space-y-2">
                {baselineMetrics.guardrails.map((metric, index) => (
                  <div
                    key={index}
                    className="p-3 bg-red-50 border border-red-200 rounded"
                  >
                    <div className="font-medium text-xs text-gray-900 mb-1">{metric.name}</div>
                    <div className="text-xs text-gray-600 mb-1"><strong>Def:</strong> {metric.definition}</div>
                    <div className="text-xs text-gray-500 italic mb-2"><strong>Why:</strong> {metric.whyItMatters}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => insertBaselineMetric(metric, 'baseline')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors border border-blue-700"
                      >
                        Baseline
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'leading')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors border border-green-700"
                      >
                        Leading
                      </button>
                      <button
                        onClick={() => insertBaselineMetric(metric, 'lagging')}
                        className="flex-1 px-2 py-1.5 text-xs font-medium bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors border border-purple-700"
                      >
                        Lagging
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
