import React from 'react';

export interface GuideProps {
  onBack?: () => void;
}

export interface ManualSection {
  title: string;
  content: string;
}

export interface DeviceConfig {
  id: string;
  name: string;
  manufacturer: string;
  category: string;
  description: string;
  version: string;
  accentColor: string;
  component: React.ComponentType<GuideProps>;
  icon?: React.ReactNode;
  workflows: string[];
}
