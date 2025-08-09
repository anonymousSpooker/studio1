import { generateMotivationalQuote } from '@/ai/flows/generate-motivational-quote';
import { QuoteClient } from '@/components/quote-client';
import { Sparkles } from 'lucide-react';

export default async function Home() {
  const initialQuote = await generateMotivationalQuote({ area: 'life' }).catch(() => ({
    quote: "Welcome to QuoTime! Press play to begin your motivational journey.",
    author: "App"
  }));

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2 font-headline">
          <Sparkles className="w-6 h-6" />
          QuoTime
        </h1>
      </div>
      <QuoteClient initialQuote={initialQuote} />
    </main>
  );
}
