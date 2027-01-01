import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { Sparkles } from 'lucide-react';

const AIPage = () => {
  return (
    <PlaceholderPage
      title="AI Assistant & Portfolio Reviewer"
      description="Leverage Google Gemini AI to enhance copy, audit portfolio quality, and match job descriptions."
      targetPhase="Phase 8 (Day 08)"
      icon={Sparkles}
      features={[
        'AI Action-Verb Content Enhancer',
        'Automated Portfolio Score Audit (0-100)',
        'Content Quality & Metrics Breakdown',
        'Job Description Keyword Matcher & Gap Analysis',
        'AI Recommendation Cards',
        'One-Click AI Copy Suggestions',
      ]}
    />
  );
};

export default AIPage;
