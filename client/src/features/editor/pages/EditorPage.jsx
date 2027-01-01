import React from 'react';
import PlaceholderPage from '../../../components/common/PlaceholderPage';
import { Edit3 } from 'lucide-react';

const EditorPage = () => {
  return (
    <PlaceholderPage
      title="Visual Drag-and-Drop Portfolio Editor"
      description="Canva-like visual editor canvas to customize layout, sections, typography, and themes in real time."
      targetPhase="Phase 5 & 6 (Day 05 & 06)"
      icon={Edit3}
      features={[
        'Interactive dnd-kit Drag and Drop Canvas',
        'Section Sidebar Manager (Hero, About, Skills, Projects, Experience, Contact)',
        'Properties Panel Inspector',
        'Zustand Undo & Redo Command History',
        'Debounced Autosave Engine',
        'Live Device Preview Switcher (Desktop, Tablet, Mobile)',
      ]}
    />
  );
};

export default EditorPage;
