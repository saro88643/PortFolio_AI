import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { User } from 'lucide-react';

const ProfilePage = () => {
  return (
    <PlaceholderPage
      title="Master Profile Management"
      description="Central source of truth for your work experience, skills, education, and portfolio data."
      targetPhase="Phase 3 (Day 03)"
      icon={User}
      features={[
        'Personal Information & Social Links',
        'Work Experience & Position History',
        'Skills Categorization & Proficiency',
        'Projects & GitHub Repositories',
        'Education & Certifications',
        'Master Profile Snapshot Versioning',
      ]}
    />
  );
};

export default ProfilePage;
