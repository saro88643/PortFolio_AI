import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { FolderKanban } from 'lucide-react';

const PortfoliosPage = () => {
  return (
    <PlaceholderPage
      title="My Portfolios Manager"
      description="Create, organize, and manage multiple role-oriented portfolios from your single Master Profile."
      targetPhase="Phase 4 (Day 04)"
      icon={FolderKanban}
      features={[
        'Create Role-Tailored Portfolios',
        'Template Selection & Custom Themes',
        'Portfolio Status Management (Draft/Published)',
        'Public URL Slug Customization',
        'Export Portfolio JSON / Static HTML',
        'Duplicate & Snapshot Recovery',
      ]}
    />
  );
};

export default PortfoliosPage;
