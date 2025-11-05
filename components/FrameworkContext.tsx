"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

export interface Question {
  id: string;
  question: string;
  placeholder?: string;
}

export interface CategoryData {
  id: string;
  title: string;
  goal: string;
  howToTalk: string;
  questions: Question[];
  summaryTemplate: string;
}

export interface AnswerData {
  [categoryId: string]: {
    [questionId: string]: string;
  };
}

export interface GeneratedQuestions {
  [categoryId: string]: string[];
}

interface FrameworkContextType {
  selectedCategory: string | null;
  setSelectedCategory: (id: string | null) => void;
  answers: AnswerData;
  updateAnswer: (categoryId: string, questionId: string, answer: string) => void;
  saveAnswers: () => void;
  getCategory: (id: string) => CategoryData | undefined;
  generatedQuestions: GeneratedQuestions;
  generateQuestionsForCategory: (categoryId: string, useCase: string) => Promise<void>;
}

const FrameworkContext = createContext<FrameworkContextType | undefined>(undefined);

export const categories: CategoryData[] = [
  {
    id: "dashboard",
    title: "0️⃣ Interview Dashboard",
    goal: "Overview of the complete problem-solving framework approach.",
    howToTalk: "This dashboard provides a high-level overview of how I break down product problems systematically.",
    summaryTemplate: "I follow an 8-step framework that ensures I frame problems correctly, understand users deeply, measure outcomes, diagnose systematically, prioritize strategically, design comprehensively, validate rigorously, and communicate effectively.",
    questions: [
      {
        id: "overview",
        question: "Framework Overview",
        placeholder: "I'd start by clarifying the problem — who it affects, where it shows up, and the timeframe.\n\n2️⃣ Then I'd define the users and their jobs to be done.\n\n3️⃣ I'd set a clear north-star metric, inputs, and guardrails.\n\n4️⃣ Next, I'd diagnose where the biggest drop-offs are in the journey.\n\n5️⃣ I'd group issues into problem themes, then prioritize them based on impact, confidence, and effort.\n\n6️⃣ From there, I'd design solution tracks — user experience, ecosystem incentives, and data infrastructure — and sequence them in a short-term and long-term roadmap.\n\n7️⃣ I'd validate through experiments with clear success thresholds.\n\n8️⃣ And finally, I'd call out risks, trade-offs, and how I'd communicate progress and align teams around the merchant outcome."
      },
      {
        id: "notes",
        question: "Additional Notes",
        placeholder: "Add any additional notes, reminders, or context for this interview..."
      }
    ]
  },
  {
    id: "problem",
    title: "1️⃣ Problem Clarification & Scope Framing",
    goal: "Prove that you don't jump into solutioning — you frame the box first.",
    howToTalk: "I'd start by clarifying what problem we're really solving. I want to understand whether this is a merchant-side issue, a buyer-side issue, or a broader ecosystem challenge. I'd also want to know how big the scope is — are we focused on a region, a specific segment, or all merchants? And what's the time horizon — do we want a quick 6-month impact, or a long-term platform improvement?",
    summaryTemplate: "So we're focusing on [segment] where [metric] has dropped by [X%] over [timeframe], and we want to see improvement within [Y months].",
    questions: [
      {
        id: "use-case",
        question: "Problem Scenario / Use Case",
        placeholder: "Describe the problem scenario and context..."
      },
      {
        id: "who-affected",
        question: "Who is directly affected — merchants, buyers, or developers?",
        placeholder: "Identify the primary and secondary stakeholders..."
      },
      {
        id: "metric-trigger",
        question: "Which metric or trend triggered this problem?",
        placeholder: "What specific metric or trend highlighted this issue?"
      },
      {
        id: "scope",
        question: "Is it global, or limited to a market/segment?",
        placeholder: "Define the scope: global, regional, or specific segment (e.g., SMB vs enterprise)?"
      },
      {
        id: "constraints",
        question: "What constraints exist — technical, regulatory, or resource?",
        placeholder: "List any technical, regulatory, policy, or resource constraints..."
      },
      {
        id: "time-horizon",
        question: "What's the expected time horizon for meaningful impact?",
        placeholder: "6-month quick impact or long-term platform improvement?"
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "So we're focusing on [segment] where [metric] has dropped by [X%] over [timeframe], and we want to see improvement within [Y months]."
      }
    ]
  },
  {
    id: "users",
    title: "2️⃣ User & Jobs-to-Be-Done Analysis",
    goal: "Root the problem in user behavior and needs.",
    howToTalk: "Once I've clarified the scope, I'd identify who the core user is and what job they're trying to get done. I like to use a jobs-to-be-done lens — what progress are they trying to make with Shopify, and where are they getting stuck?",
    summaryTemplate: "Our merchant's job is to [launch a store quickly / reach international buyers / find the right apps]. Their pain is [complexity / lack of trust / missing insight].",
    questions: [
      {
        id: "primary-users",
        question: "Who are the primary and secondary users?",
        placeholder: "Identify primary and secondary users, decision makers vs end users..."
      },
      {
        id: "main-goal",
        question: "What is their main goal or motivation?",
        placeholder: "What progress are users trying to make? What outcome are they seeking?"
      },
      {
        id: "blockers",
        question: "What is currently preventing them from achieving it?",
        placeholder: "What friction, blockers, or pain points prevent users from achieving their goal?"
      },
      {
        id: "value-definition",
        question: "How do they define success or 'value realized'?",
        placeholder: "What does success look like from the user's perspective? When do they feel value?"
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "Our merchant's job is to [launch a store quickly / reach international buyers / find the right apps]. Their pain is [complexity / lack of trust / missing insight]."
      }
    ]
  },
  {
    id: "metrics",
    title: "3️⃣ Define Success Metrics & Guardrails",
    goal: "Show that you're outcome-oriented and data-driven.",
    howToTalk: "Next, I'd define what success looks like. I'd start with a north-star metric — the ultimate outcome we want to move — and then break it into a few input metrics that we can influence more directly. I'd also identify guardrails so we don't harm trust or performance while improving the main metric.",
    summaryTemplate: "I'd optimize for [north-star], driven by [inputs], while watching [guardrails] so we don't create negative side effects.",
    questions: [
      {
        id: "north-star",
        question: "North-Star Metric",
        placeholder: "e.g., D2 retention, checkout conversion, GMV per merchant, activation rate..."
      },
      {
        id: "input-metrics",
        question: "Input Metrics (leading indicators)",
        placeholder: "e.g., activation %, app installs, time-to-first-value, session completion rate..."
      },
      {
        id: "guardrails",
        question: "Guardrails (protect against negative outcomes)",
        placeholder: "e.g., performance (load time), trust (refund rate), NPS or support tickets..."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "I'd optimize for [north-star], driven by [inputs], while watching [guardrails] so we don't create negative side effects."
      }
    ]
  },
  {
    id: "diagnosis",
    title: "4️⃣ Diagnose & Map the Problem Space",
    goal: "Demonstrate systems thinking — understand where the breakdown happens.",
    howToTalk: "Now that I know what success looks like, I'd map the end-to-end journey and identify where the biggest drop-offs or friction points are. I'd look at data funnels, user feedback, and segment analysis to isolate what's truly broken.",
    summaryTemplate: "The largest gap seems to be between [stage A → stage B], driven mostly by [friction or unclear value].",
    questions: [
      {
        id: "funnel-view",
        question: "Funnel View: Where is the biggest drop-off?",
        placeholder: "Awareness → Activation → Retention → Expansion. Identify the biggest gap..."
      },
      {
        id: "friction-or-value",
        question: "Is the issue friction (too hard to complete) or value clarity (don't see benefit)?",
        placeholder: "Analyze whether the problem is friction (too many steps, slow, confusing) or value clarity (unclear ROI, benefit not obvious)..."
      },
      {
        id: "segment-patterns",
        question: "Are there patterns by region, device, or merchant type?",
        placeholder: "Do some segments perform much better than others? What patterns emerge?"
      },
      {
        id: "problem-type",
        question: "Is the problem technical, experiential, or structural (policy/incentives)?",
        placeholder: "Classify the root cause: technical (bugs, performance), experiential (UX, friction), or structural (policy, incentives)..."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "The largest gap seems to be between [stage A → stage B], driven mostly by [friction or unclear value]."
      }
    ]
  },
  {
    id: "prioritize",
    title: "5️⃣ Prioritize Problem Themes",
    goal: "Pick your battles — show judgment and strategic focus.",
    howToTalk: "Usually, multiple issues surface. I'd group them into themes, then prioritize which ones to solve first based on impact, confidence, and effort. My goal here is to find the smallest set of themes that unlock the biggest improvement.",
    summaryTemplate: "So the first themes I'd tackle are [Theme A, Theme B] because they directly affect our main metric with manageable effort, while preparing groundwork for [Theme C].",
    questions: [
      {
        id: "theme-experience",
        question: "Experience Theme (friction, discoverability, UX)",
        placeholder: "Friction in onboarding, poor discoverability, complex workflows..."
      },
      {
        id: "theme-value-clarity",
        question: "Value Clarity Theme (ROI visibility, benefit communication)",
        placeholder: "Merchants don't see ROI quickly, unclear value proposition..."
      },
      {
        id: "theme-ecosystem",
        question: "Ecosystem Health Theme (developer incentives, quality)",
        placeholder: "Developer incentives, app quality, partner alignment..."
      },
      {
        id: "theme-data",
        question: "Data & Observability Theme (metrics, insights)",
        placeholder: "Missing metrics, blind spots, lack of feedback loops..."
      },
      {
        id: "theme-platform",
        question: "Platform Constraints Theme (tech debt, API limits)",
        placeholder: "Tech debt, API limits, scalability issues, compliance..."
      },
      {
        id: "prioritization",
        question: "Prioritization: Impact, Confidence, Effort",
        placeholder: "Rank themes by: Impact (leverage on north-star), Confidence (certainty it works), Effort (resources needed). Then prioritize high-impact, low-effort first, then structural enablers, then longer-term changes."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "So the first themes I'd tackle are [Theme A, Theme B] because they directly affect our main metric with manageable effort, while preparing groundwork for [Theme C]."
      }
    ]
  },
  {
    id: "solution",
    title: "6️⃣ Solution Tracks & Roadmap",
    goal: "Show that you think in systems not features, can organize work across teams, understand short-term wins vs long-term bets, and communicate a clear plan executives and engineers can both follow.",
    howToTalk: "After identifying the key problem themes, I'd structure the solution across three main tracks. First, a User Experience track to remove friction and make the value obvious — those are our fastest wins. Second, a Data & Observability track to measure what's working and close the feedback loop. Third, an Ecosystem track to align incentives so partners and merchants grow together. I'd prioritize the high-impact, low-effort UX fixes first, instrument everything, and then tackle the ecosystem and infrastructure work that compounds over time.",
    summaryTemplate: "I'd start with data and quick UX fixes in the first quarter, then roll out larger incentive or ecosystem work once we have feedback loops in place.",
    questions: [
      {
        id: "north-star-alignment",
        question: "1. North-Star Alignment",
        placeholder: "Before listing solutions, I'd anchor back to our goal — improving [metric] for [user] by [timehorizon]. Everything I propose will ladder up to that measurable outcome."
      },
      {
        id: "track-ux",
        question: "Track A: User Experience — 'Make it easy & valuable'",
        placeholder: "Fix usability friction and value clarity. Examples: improve onboarding flow, clarify ROI, simplify setup, add smart defaults. Why: Directly moves adoption, activation, or conversion metrics. Measures: Completion %, time-to-first-value, conversion rate."
      },
      {
        id: "track-ecosystem",
        question: "Track B: Ecosystem / Incentive — 'Align partner behavior'",
        placeholder: "Adjust developer, partner, or channel economics and visibility. Examples: better ranking algorithms, new partner rewards, policy simplification. Why: Ensures long-term sustainability, not just one-off growth. Measures: partner retention, quality score, ecosystem revenue share."
      },
      {
        id: "track-data",
        question: "Track C: Data & Observability — 'See & learn faster'",
        placeholder: "Instrument metrics and feedback loops. Examples: telemetry events, dashboards, A/B infra, automated health score. Why: Without measurement, we can't iterate confidently. Measures: data coverage %, time-to-insight, experimentation velocity."
      },
      {
        id: "track-platform",
        question: "Track D: Platform / Infrastructure — 'Enable scaling' (if applicable)",
        placeholder: "Remove technical or policy blockers. Examples: new APIs, performance improvements, compliance automation. Why: Enables speed and reliability across the above tracks. Measures: uptime, build cycle time, latency, issue rate."
      },
      {
        id: "prioritization-logic",
        question: "2. Prioritization Logic Within Tracks",
        placeholder: "I'd rank opportunities by which track has the highest leverage on our north-star metric and the least effort to test. Typically: Quick UX wins that remove friction immediately, then data instrumentation to validate progress, and finally ecosystem/incentive and platform work that compound over time."
      },
      {
        id: "phase-1",
        question: "Phase 1 (0-3 months): Foundations & Quick Wins",
        placeholder: "Data + small UX fixes. Example deliverables: Instrument key funnels; simplify step 1 of flow. Expected outcome: Early signal, baseline metrics. Quantify: +X % engagement or +Y % conversion."
      },
      {
        id: "phase-2",
        question: "Phase 2 (3-6 months): Experience & Adoption",
        placeholder: "Deeper UX / value clarity / personalization. Example deliverables: Redesign onboarding, targeted recommendations. Expected outcome: Activation ↑ 10–15 pts. Quantify: +Z points NPS or +N % retention."
      },
      {
        id: "phase-3",
        question: "Phase 3 (6-12 months): Scale & Ecosystem Alignment",
        placeholder: "Incentive / infra / policy work. Example deliverables: Partner program revamp, new APIs. Expected outcome: Sustainable growth, flywheel health ↑. Quantify: Sustainable flywheel (e.g., merchant LTV ↑ 10 %)."
      },
      {
        id: "metrics-feedback",
        question: "3. Connect Back to Metrics and Feedback Loops",
        placeholder: "All tracks feed into the same outcome — increasing [metric]. I'd measure progress continuously, feed learnings back into the next cycle, and sunset anything that doesn't move the metric."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "I'd start with data and quick UX fixes in the first quarter, then roll out larger incentive or ecosystem work once we have feedback loops in place."
      }
    ]
  },
  {
    id: "validation",
    title: "7️⃣ Validation & Measurement Plan",
    goal: "Show you'll measure impact and learn fast.",
    howToTalk: "Before shipping anything, I'd establish baselines for all key metrics. Then I'd run experiments or phased rollouts to validate if our changes drive real impact.",
    summaryTemplate: "Success means a measurable lift in [metric] of [X%] within [timeframe], validated through controlled tests or cohort analysis.",
    questions: [
      {
        id: "baseline",
        question: "Establish Baseline Metrics",
        placeholder: "e.g., current D2 retention = 50%, checkout CVR = 65%, activation rate = 30%..."
      },
      {
        id: "experiment-design",
        question: "Design A/B tests or pilots",
        placeholder: "How will we test? A/B test, phased rollout, cohort analysis? What's the test design?"
      },
      {
        id: "leading-lagging",
        question: "Track leading and lagging indicators",
        placeholder: "Leading: activation %, session completion. Lagging: retention, LTV, revenue..."
      },
      {
        id: "success-thresholds",
        question: "Define success thresholds",
        placeholder: "e.g., +5 pts retention without harming NPS, 10% improvement in activation, maintain guardrails..."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "Success means a measurable lift in [metric] of [X%] within [timeframe], validated through controlled tests or cohort analysis."
      }
    ]
  },
  {
    id: "risks",
    title: "8️⃣ Risks, Trade-offs & Communication",
    goal: "Finish with maturity — you see around corners and lead alignment.",
    howToTalk: "Finally, I'd look at trade-offs and ensure we communicate clearly across teams. Every change has ripple effects — we need to balance speed, trust, and scalability.",
    summaryTemplate: "The north star stays merchant success. Every team — engineering, data, partnerships — rallies around that shared goal.",
    questions: [
      {
        id: "tradeoff-speed-quality",
        question: "Speed vs Quality trade-off",
        placeholder: "How do we balance shipping fast vs. building robust solutions?"
      },
      {
        id: "tradeoff-short-long",
        question: "Short-term metrics vs long-term ecosystem health",
        placeholder: "How do we balance quick wins vs. sustainable long-term improvements?"
      },
      {
        id: "tradeoff-experience-flexibility",
        question: "User experience vs platform flexibility",
        placeholder: "How do we balance optimized UX vs. platform flexibility for developers/partners?"
      },
      {
        id: "tradeoff-innovation-compliance",
        question: "Innovation vs compliance/security",
        placeholder: "How do we balance moving fast vs. maintaining security and compliance?"
      },
      {
        id: "communication",
        question: "Communication: Craft narrative and align stakeholders",
        placeholder: "Simple narrative around user benefit (not just metrics). How to align engineering, data, partnerships, execs around shared goal."
      },
      {
        id: "summary",
        question: "Summary Output",
        placeholder: "The north star stays merchant success. Every team — engineering, data, partnerships — rallies around that shared goal."
      }
    ]
  },
  {
    id: "feedback",
    title: "9️⃣ Product Admin Panel",
    goal: "Curate and manage product information for the Product Detail Page (PDP) experience.",
    howToTalk: "This admin panel allows you to manage product information including descriptions, images, dimensions, and pricing - typical fields you'd see in a Product Detail Page (PDP) experience.",
    summaryTemplate: "Product admin panel for managing PDP content including description, images, and dimensions.",
    questions: [
      {
        id: "product-notes",
        question: "Implementation Notes & Code Snippet",
        placeholder: "Add any implementation notes, code snippets, or technical specifications for the product admin panel..."
      }
    ]
  },
  {
    id: "analytics",
    title: "🔟 Upload Performance Analytics",
    goal: "Monitor and analyze image upload performance metrics by file format.",
    howToTalk: "This analytics dashboard tracks upload rates, success/failure rates, and performance metrics broken down by file extension format (JPEG, PNG, HEIC, etc.).",
    summaryTemplate: "Upload analytics showing performance metrics and failure rates by file format.",
    questions: [
      {
        id: "analytics-notes",
        question: "Analytics Insights & Recommendations",
        placeholder: "Document insights, trends, or recommendations based on the upload performance data..."
      }
    ]
  }
];

export function FrameworkProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerData>({});
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestions>({});

  // Load saved answers and generated questions from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const savedAnswers = localStorage.getItem("frameworkAnswers");
    if (savedAnswers) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (e) {
        console.error("Error loading saved answers:", e);
      }
    }

    const savedGenerated = localStorage.getItem("generatedQuestions");
    if (savedGenerated) {
      try {
        setGeneratedQuestions(JSON.parse(savedGenerated));
      } catch (e) {
        console.error("Error loading generated questions:", e);
      }
    }
  }, []);

  const updateAnswer = (categoryId: string, questionId: string, answer: string) => {
    setAnswers(prev => {
      const newAnswers = {
        ...prev,
        [categoryId]: {
          ...prev[categoryId],
          [questionId]: answer
        }
      };
      // Auto-save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem("frameworkAnswers", JSON.stringify(newAnswers));
      }
      return newAnswers;
    });
  };

  const saveAnswers = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("frameworkAnswers", JSON.stringify(answers));
    }
  };

  const getCategory = (id: string) => {
    return categories.find(cat => cat.id === id);
  };

  const generateQuestionsForCategory = useCallback(async (categoryId: string, useCase: string) => {
    if (!useCase || !useCase.trim()) return;

    const category = getCategory(categoryId);
    if (!category) return;

    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          useCase: useCase.trim(),
          categoryId,
          categoryTitle: category.title,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedQuestions(prev => {
          const newQuestions = {
            ...prev,
            [categoryId]: data.questions || []
          };
          if (typeof window !== 'undefined') {
            localStorage.setItem("generatedQuestions", JSON.stringify(newQuestions));
          }
          return newQuestions;
        });
      }
    } catch (error) {
      console.error("Error generating questions:", error);
    }
  }, []);

  return (
    <FrameworkContext.Provider
      value={{
        selectedCategory,
        setSelectedCategory,
        answers,
        updateAnswer,
        saveAnswers,
        getCategory,
        generatedQuestions,
        generateQuestionsForCategory
      }}
    >
      {children}
    </FrameworkContext.Provider>
  );
}

export function useFramework() {
  const context = useContext(FrameworkContext);
  if (context === undefined) {
    throw new Error("useFramework must be used within a FrameworkProvider");
  }
  return context;
}
