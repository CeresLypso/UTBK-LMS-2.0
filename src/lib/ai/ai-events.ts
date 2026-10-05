'use client';

import { AiMode, AiQuestionContext } from '@/types/ai';

export const AI_INSTINCT_EVENT_NAME = 'snbt_open_ai_instinct';
export const AI_INSTINCT_CLOSE_EVENT_NAME = 'snbt_close_ai_instinct';

export interface OpenAiInstinctDetail {
  mode?: AiMode;
  question?: AiQuestionContext;
  questionContext?: AiQuestionContext;
  prompt?: string;
  autoSend?: boolean;
  autoTriggerPrompt?: string;
  targetUniversity?: string;
  targetMajor?: string;
}

/**
 * Triggers the AI Instinct Drawer to open anywhere in the application.
 * Can pass question context, specific mode, or auto-submit prompt.
 */
export function openAiInstinct(detail?: OpenAiInstinctDetail): void {
  if (typeof window === 'undefined') return;
  const event = new CustomEvent<OpenAiInstinctDetail>(AI_INSTINCT_EVENT_NAME, {
    detail: detail || {},
  });
  window.dispatchEvent(event);
}

/**
 * Closes the AI Instinct Drawer.
 */
export function closeAiInstinct(): void {
  if (typeof window === 'undefined') return;
  const event = new CustomEvent(AI_INSTINCT_CLOSE_EVENT_NAME);
  window.dispatchEvent(event);
}
