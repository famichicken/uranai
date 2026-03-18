import { supabase } from './supabase';
import type { PalmAnalysisResult } from '../types/palm';

export async function analyzePalmImage(
  imageBase64: string
): Promise<PalmAnalysisResult> {
  const { data, error } = await supabase.functions.invoke('analyze-palm', {
    body: { imageBase64 },
  });

  if (error) {
    throw new Error(`Palm analysis failed: ${error.message}`);
  }

  if (!data || !data.categories) {
    throw new Error('Invalid analysis response');
  }

  return {
    ...data,
    analyzedAt: new Date().toISOString(),
  } as PalmAnalysisResult;
}
