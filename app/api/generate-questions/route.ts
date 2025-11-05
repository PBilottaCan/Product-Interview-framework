import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { useCase, categoryId, categoryTitle } = await request.json();

    if (!useCase || !categoryId) {
      return NextResponse.json(
        { error: 'Use case and category ID are required' },
        { status: 400 }
      );
    }

    // Generate contextual questions based on the use case and category
    const generatedQuestions = generateContextualQuestions(useCase, categoryId, categoryTitle);

    return NextResponse.json({ questions: generatedQuestions });
  } catch (error) {
    console.error('Error generating questions:', error);
    return NextResponse.json(
      { error: 'Failed to generate questions' },
      { status: 500 }
    );
  }
}

function generateContextualQuestions(useCase: string, categoryId: string, categoryTitle: string): string[] {
  const lowerUseCase = useCase.toLowerCase();
  
  // Extract key terms from use case
  const isMarketplace = lowerUseCase.includes('marketplace') || lowerUseCase.includes('app store') || lowerUseCase.includes('platform');
  const isEcommerce = lowerUseCase.includes('ecommerce') || lowerUseCase.includes('shop') || lowerUseCase.includes('store');
  const isSaaS = lowerUseCase.includes('saas') || lowerUseCase.includes('subscription');
  const isB2B = lowerUseCase.includes('b2b') || lowerUseCase.includes('business') || lowerUseCase.includes('enterprise');
  const isB2C = lowerUseCase.includes('b2c') || lowerUseCase.includes('consumer') || lowerUseCase.includes('customer');
  const hasRetention = lowerUseCase.includes('retention') || lowerUseCase.includes('churn') || lowerUseCase.includes('engagement');
  const hasGrowth = lowerUseCase.includes('growth') || lowerUseCase.includes('acquisition') || lowerUseCase.includes('scale');

  const questions: string[] = [];

  switch (categoryId) {
    case 'problem':
      questions.push('Who is directly affected by this problem?');
      questions.push('Which metric or trend specifically triggered this issue?');
      questions.push('Is this a global issue or limited to specific segments?');
      questions.push('What are the key constraints (technical, regulatory, resource)?');
      questions.push('What time horizon are we targeting for meaningful impact?');
      break;
    case 'users':
      if (isMarketplace) {
        questions.push('Who are the supply-side participants (sellers, developers, creators)?');
        questions.push('Who are the demand-side participants (buyers, merchants, users)?');
        questions.push('What jobs do each group need to accomplish?');
      } else if (isEcommerce) {
        questions.push('Who are the primary shoppers (demographics, behavior patterns)?');
        questions.push('What are merchants trying to achieve with their stores?');
        questions.push('What jobs do buyers hire this platform to do?');
      } else if (isB2B) {
        questions.push('Who are the decision makers vs. end users?');
        questions.push('What jobs do different roles need to accomplish?');
        questions.push('What are the key user personas and their pain points?');
      } else {
        questions.push('Who are the primary users and their key characteristics?');
        questions.push('What are the main jobs-to-be-done for these users?');
        questions.push('Are there secondary or indirect users to consider?');
      }
      break;

    case 'metrics':
      if (hasRetention) {
        questions.push('What is the current retention rate at D7, D30, D90?');
        questions.push('What leading indicators predict retention?');
        questions.push('What is the churn rate by user segment?');
      }
      if (hasGrowth) {
        questions.push('What is the current acquisition rate?');
        questions.push('What is the CAC and how does it vary by channel?');
        questions.push('What is the conversion rate from sign-up to activation?');
      }
      if (isMarketplace) {
        questions.push('What is the GMV and take rate?');
        questions.push('What is the supply-to-demand ratio?');
        questions.push('What is the transaction success rate?');
      }
      if (isSaaS) {
        questions.push('What is the MRR and ARR?');
        questions.push('What is the net revenue retention?');
        questions.push('What is the LTV:CAC ratio?');
      }
      questions.push('What is the north star metric that captures overall value?');
      questions.push('What guardrail metrics protect against negative outcomes?');
      break;

    case 'diagnosis':
      if (hasRetention) {
        questions.push('Where in the user journey do we see the biggest drop-off?');
        questions.push('Is the issue friction (too many steps) or value clarity (unclear ROI)?');
        questions.push('Do certain user segments retain better than others?');
      }
      if (hasGrowth) {
        questions.push('Is the issue acquisition, activation, or retention?');
        questions.push('Where in the funnel do we lose the most users?');
        questions.push('Are there segments that perform significantly better?');
      }
      questions.push('What are the known constraints (tech debt, compliance, contracts)?');
      questions.push('What data do we have vs. what we need to diagnose?');
      break;

    case 'prioritize':
      questions.push('What are the main problem themes (Experience, Value Clarity, Ecosystem, Data, Platform)?');
      questions.push('Which themes have the highest impact on the north-star metric?');
      questions.push('What themes can we tackle with high confidence and manageable effort?');
      questions.push('How should we sequence themes (quick wins first, then structural enablers)?');
      break;

    case 'solution':
      if (isMarketplace) {
        questions.push('How can we improve discovery and matching?');
        questions.push('What ecosystem changes would improve supply/demand balance?');
        questions.push('How can we improve trust and quality signals?');
      }
      if (hasRetention) {
        questions.push('How can we reduce friction in the key user journey?');
        questions.push('How can we increase value clarity and ROI visibility?');
        questions.push('What onboarding improvements would increase activation?');
      }
      questions.push('What user experience track changes would address the biggest pain point?');
      questions.push('What data/observability track needs to be built?');
      questions.push('What ecosystem/incentive track changes would shift behavior?');
      questions.push('How should we sequence solutions across 0-3, 3-6, and 6-12 month horizons?');
      break;

    case 'validation':
      questions.push('What is the current baseline for the key metric?');
      questions.push('Can we A/B test this, or do we need to ship and monitor?');
      questions.push('How quickly will we see signal (days, weeks, months)?');
      questions.push('What guardrail metrics need to be monitored?');
      questions.push('What are the success thresholds for scaling?');
      break;

    case 'risks':
      if (isMarketplace) {
        questions.push('What are the risks of ecosystem backlash?');
        questions.push('How do we maintain trust while improving?');
      }
      questions.push('What are the performance/reliability risks?');
      questions.push('What are the user trust risks?');
      questions.push('What trade-offs exist between speed, quality, and ecosystem health?');
      questions.push('What communication plan aligns stakeholders?');
      break;
  }

  // Add category-specific generic questions if we don't have enough
  if (questions.length < 3) {
    questions.push(`What specific questions should we ask about ${categoryTitle}?`);
    questions.push('What are the key unknowns we need to validate?');
  }

  return questions.slice(0, 5); // Return top 5 most relevant
}

