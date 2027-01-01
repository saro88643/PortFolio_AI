import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { FileText } from 'lucide-react';

const ResumePage = () => {
  return (
    <PlaceholderPage
      title="Resume Manager & AI PDF Parser"
      description="Upload your PDF resumes and extract structured profile data using Google Gemini AI."
      targetPhase="Phase 3 (Day 03)"
      icon={FileText}
      features={[
        'PDF Drag-and-Drop Uploader (Multer)',
        'pdf-parse Text Extraction Engine',
        'Google Gemini AI JSON Structurer',
        'Parsed Content Preview & Merge Modal',
        'Resume Upload History',
        'Automatic Field Mapping into Master Profile',
      ]}
    />
  );
};

export default ResumePage;
