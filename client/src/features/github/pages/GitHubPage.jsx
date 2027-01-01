import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { Github } from 'lucide-react';

const GitHubPage = () => {
  return (
    <PlaceholderPage
      title="GitHub OAuth & Project Importer"
      description="Connect your GitHub account to automatically import public repositories into portfolio projects."
      targetPhase="Phase 7 (Day 07)"
      icon={Github}
      features={[
        'GitHub OAuth 2.0 Integration',
        'AES-256 Encrypted Token Storage',
        'Public Repository Sync Engine',
        'Star Count, Language & Topic Extractor',
        'One-Click Project Import to Master Profile',
        'Auto-updating Repository Stats',
      ]}
    />
  );
};

export default GitHubPage;
