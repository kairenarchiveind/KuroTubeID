import type { Language } from '../types';
import { enSeed } from '../i18n/locales/en';
import { accountTopics } from './helpTopics/accountTopics';
import { playbackTopics } from './helpTopics/playbackTopics';
import { shortsTopics } from './helpTopics/shortsTopics';
import { creatorTopics } from './helpTopics/creatorTopics';
import { communityTopics } from './helpTopics/communityTopics';
import { walletTopics } from './helpTopics/walletTopics';
import { collectionTopics } from './helpTopics/collectionTopics';
import { securityTopics } from './helpTopics/securityTopics';
import { searchAiTopics } from './helpTopics/searchAiTopics';
import { technicalTopics } from './helpTopics/technicalTopics';
import { stage17ExtensionTopics } from './helpTopics/stage17ExtensionTopics';

export interface HelpStep {
  step: number;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  keywords?: string[];
  keywordsEn?: string[];
}

export interface HelpTopic {
  id: string;
  category: string;
  title: string;
  titleEn?: string;
  summary: string;
  summaryEn?: string;
  prerequisites?: string;
  prerequisitesEn?: string;
  steps: HelpStep[];
  notes?: string;
  notesEn?: string;
  popular?: boolean;
}

export function localizeHelpTopic(topic: HelpTopic, language: Language): HelpTopic {
  if (language !== 'en') return topic;
  const enEntry = enSeed.helpTopics[topic.id];
  return {
    ...topic,
    title: enEntry?.title || topic.titleEn || topic.title,
    summary: enEntry?.summary || topic.summaryEn || topic.summary,
    prerequisites: enEntry?.prerequisites ?? topic.prerequisitesEn ?? topic.prerequisites,
    notes: enEntry?.notes ?? topic.notesEn ?? topic.notes,
    steps: topic.steps.map((s, idx) => {
      const enStep = enEntry?.steps?.[idx];
      return {
        ...s,
        title: enStep?.title || s.titleEn || s.title,
        description: enStep?.description || s.descriptionEn || s.description,
        keywords:
          enStep?.keywords && enStep.keywords.length > 0
            ? enStep.keywords
            : s.keywordsEn && s.keywordsEn.length > 0
              ? s.keywordsEn
              : s.keywords,
      };
    }),
  };
}

const rawTopics: HelpTopic[] = [
  ...stage17ExtensionTopics,
  ...accountTopics,
  ...playbackTopics,
  ...shortsTopics,
  ...creatorTopics,
  ...communityTopics,
  ...walletTopics,
  ...collectionTopics,
  ...securityTopics,
  ...searchAiTopics,
  ...technicalTopics,
].map((topic) => {
  const enEntry = enSeed.helpTopics[topic.id];
  if (!enEntry) return topic;
  return {
    ...topic,
    titleEn: enEntry.title,
    summaryEn: enEntry.summary,
    ...(enEntry.prerequisites !== undefined ? { prerequisitesEn: enEntry.prerequisites } : {}),
    ...(enEntry.notes !== undefined ? { notesEn: enEntry.notes } : {}),
    steps: topic.steps.map((s, idx) => {
      const enStep = enEntry.steps?.[idx];
      if (!enStep) return s;
      return {
        ...s,
        titleEn: enStep.title,
        descriptionEn: enStep.description,
        ...(enStep.keywords !== undefined ? { keywordsEn: enStep.keywords } : {}),
      };
    }),
  };
});

// Runtime deduplication guard guaranteeing zero duplicate IDs or titles
const seenIds = new Set<string>();
const seenTitles = new Set<string>();

export const helpTopics: HelpTopic[] = rawTopics.filter((topic) => {
  const normalizedId = topic.id.trim().toLowerCase();
  const normalizedTitle = topic.title.trim().toLowerCase();
  if (!normalizedId || !normalizedTitle) return false;
  if (seenIds.has(normalizedId) || seenTitles.has(normalizedTitle)) {
    return false;
  }
  seenIds.add(normalizedId);
  seenTitles.add(normalizedTitle);
  return true;
});

export const helpCategories: string[] = Array.from(
  new Set(helpTopics.map((topic) => topic.category))
);

