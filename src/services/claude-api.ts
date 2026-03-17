// =============================================================================
// TENARAI Palm Reading App - Claude API Service
// =============================================================================
// Calls the Supabase Edge Function 'analyze-palm' which proxies requests
// to the Claude API. This keeps the Anthropic API key server-side only.
// =============================================================================

import type { PalmReadingResult } from '../types/palm';
import { supabase } from './supabase';
import { buildAnalysisRequest } from './palm-analysis';

/**
 * Sends a palm image to the Claude API via a Supabase Edge Function
 * and returns structured palm reading results.
 *
 * @param base64Image - The palm image encoded as a base64 string (without data URI prefix).
 * @param hand - Which hand was photographed.
 * @returns Parsed palm reading result with scores, lines, marks, and character match.
 */
export async function analyzePalmImage(
  base64Image: string,
  hand: 'left' | 'right'
): Promise<PalmReadingResult> {
  try {
    const requestBody = buildAnalysisRequest(base64Image, hand);

    const { data, error } = await supabase.functions.invoke('analyze-palm', {
      body: requestBody,
    });

    if (error) {
      throw new Error(`Edge Function error: ${error.message}`);
    }

    if (!data) {
      throw new Error('Edge Function returned empty response.');
    }

    const result = parseAnalysisResponse(data, hand);
    return result;
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(`Palm analysis failed: ${err.message}`);
    }
    throw new Error('Palm analysis failed: An unknown error occurred.');
  }
}

/**
 * Parses the raw response from the Edge Function into a typed PalmReadingResult.
 * Handles both pre-parsed objects and JSON strings.
 */
function parseAnalysisResponse(
  data: unknown,
  hand: 'left' | 'right'
): PalmReadingResult {
  let parsed: Record<string, unknown>;

  if (typeof data === 'string') {
    try {
      parsed = JSON.parse(data) as Record<string, unknown>;
    } catch {
      throw new Error('Failed to parse Edge Function response as JSON.');
    }
  } else if (typeof data === 'object' && data !== null) {
    parsed = data as Record<string, unknown>;
  } else {
    throw new Error('Unexpected response format from Edge Function.');
  }

  // Validate required top-level fields
  if (!parsed.categories || !Array.isArray(parsed.categories)) {
    throw new Error('Response missing required field: categories');
  }
  if (!parsed.lines || typeof parsed.lines !== 'object') {
    throw new Error('Response missing required field: lines');
  }
  if (!parsed.overallCharacter || typeof parsed.overallCharacter !== 'object') {
    throw new Error('Response missing required field: overallCharacter');
  }

  return {
    categories: parsed.categories,
    specialMarks: (parsed.specialMarks as PalmReadingResult['specialMarks']) ?? [],
    overallCharacter: parsed.overallCharacter as PalmReadingResult['overallCharacter'],
    lines: parsed.lines as PalmReadingResult['lines'],
    hand,
  } as PalmReadingResult;
}
