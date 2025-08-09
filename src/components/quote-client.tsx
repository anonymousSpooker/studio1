"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, Loader2 } from 'lucide-react';
import { getNewQuote } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { GenerateMotivationalQuoteOutput } from '@/ai/flows/generate-motivational-quote';

const motivationalAreas = ['career', 'health', 'relationships', 'life', 'success', 'creativity', 'perseverance', 'mindfulness', 'courage'];

interface QuoteClientProps {
  initialQuote: GenerateMotivationalQuoteOutput;
}

export function QuoteClient({ initialQuote }: QuoteClientProps) {
  const [quoteData, setQuoteData] = useState<GenerateMotivationalQuoteOutput>(initialQuote);
  const [isPaused, setIsPaused] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const areaIndexRef = useRef(1); // Start from index 1 since 0 was used for initialQuote

  const fetchQuote = useCallback(async () => {
    if (isFetching) return;
    setIsFetching(true);
    setIsTransitioning(true);

    // Wait for fade-out animation before fetching new quote
    setTimeout(async () => {
      const currentArea = motivationalAreas[areaIndexRef.current];
      areaIndexRef.current = (areaIndexRef.current + 1) % motivationalAreas.length;
      
      try {
        const newQuote = await getNewQuote({ area: currentArea });
        setQuoteData(newQuote);
      } catch (error) {
        console.error("Failed to fetch quote:", error);
        setQuoteData({ quote: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" });
      } finally {
        setIsTransitioning(false);
        // A short delay before setting fetching to false to ensure smooth UI update
        setTimeout(() => setIsFetching(false), 200);
      }
    }, 500);
  }, [isFetching]);

  useEffect(() => {
    if (isPaused || isFetching) {
      return;
    }

    const intervalId = setInterval(fetchQuote, 10000);
    return () => clearInterval(intervalId);
  }, [isPaused, isFetching, fetchQuote]);

  const handleTogglePause = () => {
    if (!isPaused) {
      setIsPaused(true);
    } else {
      setIsPaused(false);
      // Fetch a new quote immediately when un-pausing, if not already fetching
      if (!isFetching) {
        fetchQuote();
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 w-full max-w-3xl">
      <Card className="w-full border-2 border-primary/10 shadow-lg bg-card/50 backdrop-blur-sm rounded-xl">
        <CardContent className="p-8 text-center relative min-h-[250px] flex items-center justify-center">
          <div
            // Use quote as key to re-trigger animation on change
            key={quoteData.quote}
            className={cn(
              'transition-all duration-500 ease-in-out',
              isTransitioning ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
            )}
          >
            <blockquote className="text-2xl md:text-3xl font-headline font-medium text-foreground">
              “{quoteData.quote}”
            </blockquote>
            <cite className="block mt-6 text-lg text-primary font-semibold not-italic">
              — {quoteData.author}
            </cite>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex items-center gap-4">
        <Button 
          onClick={handleTogglePause} 
          size="lg" 
          aria-label={isPaused ? 'Play quote rotation' : 'Pause quote rotation'}
          className="rounded-full w-20 h-20 bg-accent hover:bg-accent/90 text-accent-foreground shadow-xl transform hover:scale-110 transition-transform duration-300 focus-visible:ring-4 focus-visible:ring-accent/50">
          {isFetching ? (
            <Loader2 className="h-8 w-8 animate-spin" aria-label="Loading quote" />
          ) : isPaused ? (
            <Play className="h-8 w-8 ml-1" aria-hidden="true" />
          ) : (
            <Pause className="h-8 w-8" aria-hidden="true" />
          )}
        </Button>
      </div>
    </div>
  );
}
