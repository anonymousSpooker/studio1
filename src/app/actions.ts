'use server';

import { generateMotivationalQuote } from '@/ai/flows/generate-motivational-quote';
import type { GenerateMotivationalQuoteOutput, GenerateMotivationalQuoteInput } from '@/ai/flows/generate-motivational-quote';

export async function getNewQuote(input: GenerateMotivationalQuoteInput): Promise<GenerateMotivationalQuoteOutput> {
  try {
    const result = await generateMotivationalQuote(input);
    return result;
  } catch (error) {
    console.error('Error generating quote:', error);
    // Return a fallback quote in case of an error to ensure the app remains functional.
    return {
      quote: "The best way to predict the future is to create it.",
      author: "Peter Drucker"
    };
  }
}
