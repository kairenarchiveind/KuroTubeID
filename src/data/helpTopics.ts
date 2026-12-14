import type { Language } from '../types';
import { enSeed } from '../i18n/locales/en';
import { getLocaleHelpTopics, normalizeLanguage } from '../i18n/localeRegistry';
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

const HELP_ID_REMAP: ReadonlyArray<readonly [string, string]> = [
  ['art-akun-', 'art-account-'],
  ['art-nonton-', 'art-watching-'],
  ['art-komentar-', 'art-comments-'],
  ['art-koleksi-', 'art-library-'],
  ['art-keamanan-', 'art-security-'],
  ['art-cari-', 'art-search-'],
  ['art-teknis-', 'art-technical-'],
];

function resolveHelpTopicKey(id: string): string {
  for (const [legacyPrefix, canonicalPrefix] of HELP_ID_REMAP) {
    if (id.startsWith(legacyPrefix)) {
      return canonicalPrefix + id.slice(legacyPrefix.length);
    }
  }
  return id;
}

export function localizeHelpTopic(topic: HelpTopic, language: Language): HelpTopic {
  const norm = normalizeLanguage(language);
  const localizedMap = getLocaleHelpTopics(norm) as Record<
    string,
    {
      title?: string;
      summary?: string;
      prerequisites?: string;
      notes?: string;
      steps?: Array<{ title?: string; description?: string; keywords?: string[] }>;
    }
  >;
  const canonId = resolveHelpTopicKey(topic.id);
  const entry =
    localizedMap[topic.id] ||
    localizedMap[canonId] ||
    enSeed.helpTopics[topic.id] ||
    enSeed.helpTopics[canonId];
  return {
    ...topic,
    title: entry?.title || topic.titleEn || topic.title,
    summary: entry?.summary || topic.summaryEn || topic.summary,
    prerequisites: entry?.prerequisites ?? topic.prerequisitesEn ?? topic.prerequisites,
    notes: entry?.notes ?? topic.notesEn ?? topic.notes,
    steps: topic.steps.map((s, idx) => {
      const locStep = entry?.steps?.[idx];
      return {
        ...s,
        title: locStep?.title || s.titleEn || s.title,
        description: locStep?.description || s.descriptionEn || s.description,
        keywords:
          locStep?.keywords && locStep.keywords.length > 0
            ? locStep.keywords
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
  const enEntry = enSeed.helpTopics[topic.id] || enSeed.helpTopics[resolveHelpTopicKey(topic.id)];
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

