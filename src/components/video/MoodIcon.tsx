import React from 'react';
import {
  Coffee,
  Flame,
  GraduationCap,
  Heart,
  Laugh,
  Moon,
  Sofa,
  Target,
} from 'lucide-react';
import { MoodId } from '../../types';
import { getMoodDefinition, MoodDefinition } from '../../services/moodService';

export const MoodIcon: React.FC<{
  mood?: MoodId | null;
  iconKey?: MoodDefinition['iconKey'];
  className?: string;
}> = ({ mood, iconKey, className = 'w-3.5 h-3.5' }) => {
  const key = iconKey || getMoodDefinition(mood)?.iconKey || 'coffee';
  switch (key) {
    case 'flame':
      return <Flame className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'sofa':
      return <Sofa className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'laugh':
      return <Laugh className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'coffee':
    default:
      return <Coffee className={className} />;
  }
};
